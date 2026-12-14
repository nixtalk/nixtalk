import { auth } from './firebase';

type WsMessageHandler = (msg: any) => void;

class RealtimeWsClient {
  private ws: WebSocket | null = null;
  private isConnecting = false;
  private isAuthed = false;
  private activeUid: string | null = null;
  private displayName: string | undefined;
  private reconnectAttempts = 0;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private pingTimer: ReturnType<typeof setInterval> | null = null;
  private outboundQueue: Record<string, unknown>[] = [];
  private listeners = new Map<string, Set<WsMessageHandler>>();
  private authWaiters: Array<(authed: boolean) => void> = [];
  private manualDisconnected = false;
  private forceTokenRefreshNext = false;
  private onlineListenerBound = false;

  public getUid(): string | null {
    return this.activeUid;
  }

  public isAuthenticated(): boolean {
    return Boolean(this.ws && this.ws.readyState === WebSocket.OPEN && this.isAuthed);
  }

  public getBufferedAmount(): number {
    return this.ws?.bufferedAmount ?? 0;
  }

  public setUser(uid: string | null, displayName?: string): void {
    if (!uid) {
      this.disconnect();
      return;
    }
    const uidChanged = this.activeUid !== uid;
    this.activeUid = uid;
    this.displayName = displayName;
    this.manualDisconnected = false;
    if (uidChanged && this.ws) {
      this.cleanupSocketOnly();
    }
    void this.connect();
  }

  public async connect(): Promise<boolean> {
    if (typeof window === 'undefined' || typeof WebSocket === 'undefined') {
      return false;
    }
    const currentUid = this.activeUid || auth.currentUser?.uid || null;
    if (!currentUid) {
      return false;
    }
    this.activeUid = currentUid;
    this.manualDisconnected = false;

    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }

    if (typeof window !== 'undefined' && !this.onlineListenerBound) {
      this.onlineListenerBound = true;
      window.addEventListener('online', () => {
        if (this.activeUid && !this.manualDisconnected && !this.isAuthenticated()) {
          this.reconnectAttempts = 0;
          void this.connect();
        }
      });
      if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState !== 'visible') return;
          if (!this.activeUid || this.manualDisconnected) return;
          if (!this.isAuthenticated()) {
            this.reconnectAttempts = 0;
            void this.connect();
          } else if (this.ws && this.ws.readyState === WebSocket.OPEN) {
            try {
              this.ws.send(JSON.stringify({ type: 'presence_ping' }));
            } catch {
              this.cleanupSocketOnly();
              this.reconnectAttempts = 0;
              void this.connect();
            }
          }
        });
      }
    }

    if (this.ws && this.ws.readyState === WebSocket.OPEN && this.isAuthed) {
      return true;
    }

    if (this.isConnecting) {
      return this.waitForAuth(5000);
    }

    this.isConnecting = true;
    this.isAuthed = false;

    try {
      const shouldForceRefresh = this.forceTokenRefreshNext;
      this.forceTokenRefreshNext = false;
      const idToken = auth.currentUser ? await auth.currentUser.getIdToken(shouldForceRefresh) : '';
      if (!idToken || this.manualDisconnected) {
        this.isConnecting = false;
        this.resolveAuthWaiters(false);
        return false;
      }

      const wsProto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsUrl = `${wsProto}//${window.location.host}/ws`;
      const socket = new WebSocket(wsUrl);
      this.ws = socket;

      socket.onopen = () => {
        if (this.ws !== socket) return;
        this.reconnectAttempts = 0;
        try {
          socket.send(
            JSON.stringify({
              type: 'auth',
              idToken,
              displayName: this.displayName || auth.currentUser?.displayName || undefined,
            }),
          );
        } catch {
          // ignore
        }
      };

      socket.onmessage = (evt) => {
        if (this.ws !== socket) return;
        let msg: any = null;
        try {
          msg = JSON.parse(String(evt.data));
        } catch {
          return;
        }
        if (!msg || typeof msg !== 'object') return;

        if (msg.type === 'auth_ok') {
          this.isConnecting = false;
          this.isAuthed = true;
          this.startPingLoop();
          this.flushOutboundQueue();
          this.resolveAuthWaiters(true);
          this.emitLocal('auth_ok', msg);
          return;
        }

        if (msg.type === 'auth_error') {
          this.isConnecting = false;
          this.isAuthed = false;
          this.forceTokenRefreshNext = true;
          this.resolveAuthWaiters(false);
          return;
        }

        if (typeof msg.type === 'string') {
          this.emitLocal(msg.type, msg);
        }
      };

      socket.onerror = () => {
        // Handled by onclose
      };

      socket.onclose = () => {
        if (this.ws !== socket) return;
        this.ws = null;
        this.isConnecting = false;
        const wasAuthed = this.isAuthed;
        this.isAuthed = false;
        this.stopPingLoop();
        if (!wasAuthed) {
          this.resolveAuthWaiters(false);
        }
        this.emitLocal('disconnected', {});

        if (!this.manualDisconnected && this.activeUid) {
          this.scheduleReconnect();
        }
      };

      return this.waitForAuth(5000);
    } catch {
      this.isConnecting = false;
      this.resolveAuthWaiters(false);
      if (!this.manualDisconnected && this.activeUid) {
        this.scheduleReconnect();
      }
      return false;
    }
  }

  public disconnect(): void {
    this.manualDisconnected = true;
    this.activeUid = null;
    this.outboundQueue = [];
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    this.cleanupSocketOnly();
  }

  public send(payload: Record<string, unknown>): boolean {
    if (this.ws && this.ws.readyState === WebSocket.OPEN && this.isAuthed) {
      try {
        this.ws.send(JSON.stringify(payload));
        return true;
      } catch {
        return false;
      }
    }

    // Do not buffer ephemeral real-time PCM/frame chunks into offline queue
    if (payload.type === 'call_media' || payload.type === 'room_audio') {
      if (this.activeUid && !this.isConnecting && !this.manualDisconnected) {
        void this.connect();
      }
      return false;
    }

    if (this.outboundQueue.length < 100) {
      this.outboundQueue.push(payload);
    }
    if (this.activeUid && !this.isConnecting && !this.manualDisconnected) {
      void this.connect();
    }
    return false;
  }

  public on(eventType: string, handler: WsMessageHandler): () => void {
    let set = this.listeners.get(eventType);
    if (!set) {
      set = new Set();
      this.listeners.set(eventType, set);
    }
    set.add(handler);
    return () => {
      set?.delete(handler);
      if (set && set.size === 0) {
        this.listeners.delete(eventType);
      }
    };
  }

  public async waitForAuth(timeoutMs = 5000): Promise<boolean> {
    if (this.isAuthenticated()) return true;
    return new Promise((resolve) => {
      let done = false;
      const timer = setTimeout(() => {
        if (done) return;
        done = true;
        resolve(this.isAuthenticated());
      }, timeoutMs);

      this.authWaiters.push((ok) => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        resolve(ok);
      });
    });
  }

  private emitLocal(eventType: string, msg: any): void {
    const handlers = this.listeners.get(eventType);
    if (!handlers) return;
    for (const h of Array.from(handlers)) {
      try {
        h(msg);
      } catch (err) {
        console.warn('[RealtimeWS]: Listener error:', err);
      }
    }
  }

  private flushOutboundQueue(): void {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN || !this.isAuthed) return;
    const queued = this.outboundQueue.splice(0, this.outboundQueue.length);
    for (const item of queued) {
      try {
        this.ws.send(JSON.stringify(item));
      } catch {
        break;
      }
    }
  }

  private resolveAuthWaiters(ok: boolean): void {
    const waiters = this.authWaiters.splice(0, this.authWaiters.length);
    for (const fn of waiters) {
      fn(ok);
    }
  }

  private startPingLoop(): void {
    this.stopPingLoop();
    this.pingTimer = setInterval(() => {
      if (this.ws && this.ws.readyState === WebSocket.OPEN && this.isAuthed) {
        try {
          this.ws.send(JSON.stringify({ type: 'presence_ping' }));
        } catch {
          // ignore
        }
      }
    }, 20_000);
  }

  private stopPingLoop(): void {
    if (this.pingTimer) {
      clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
  }

  private scheduleReconnect(): void {
    if (this.reconnectTimer || this.manualDisconnected || !this.activeUid) return;
    const delay = Math.min(15_000, 800 * Math.pow(1.6, this.reconnectAttempts));
    this.reconnectAttempts += 1;
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      if (!this.manualDisconnected && this.activeUid) {
        void this.connect();
      }
    }, delay);
  }

  private cleanupSocketOnly(): void {
    this.isConnecting = false;
    this.isAuthed = false;
    this.stopPingLoop();
    if (this.ws) {
      try {
        this.ws.close(1000, 'Client reset');
      } catch {
        // ignore
      }
      this.ws = null;
    }
    this.resolveAuthWaiters(false);
  }
}

export const realtimeWsClient = new RealtimeWsClient();
