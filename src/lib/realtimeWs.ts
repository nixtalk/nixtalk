import type { IncomingMessage, Server as HttpServer } from 'http';
import type { Duplex } from 'stream';
import { WebSocketServer, WebSocket } from 'ws';

export interface VerifiedWsUser {
  uid: string;
  email_verified?: boolean;
  name?: string;
  email?: string;
  [key: string]: unknown;
}

export interface RoomDisconnectCallbackParams {
  roomId: string;
  uid: string;
  remainingWsPeerUids: string[];
  explicitLeave: boolean;
}

export interface AttachRealtimeWsOptions {
  verifyToken: (token: string) => Promise<VerifiedWsUser>;
  onUserToken?: (uid: string, token: string) => void;
  onRoomEmptyOrUserDisconnected?: (params: RoomDisconnectCallbackParams) => Promise<void> | void;
  disconnectGraceMs?: number;
  heartbeatIntervalMs?: number;
  pongTimeoutMs?: number;
}

export interface RoomPeerInfo {
  uid: string;
  role: string;
  isMuted: boolean;
  isSpeaking: boolean;
  displayName?: string;
}

export interface RealtimeWsController {
  close: () => Promise<void>;
  markUserLeftRoom: (roomId: string, uid: string) => void;
  getOnlineUids: () => string[];
  getRoomPeers: (roomId: string) => RoomPeerInfo[];
  getRoomPeerUids: (roomId: string) => string[];
}

interface ClientConn {
  ws: WebSocket;
  uid: string | null;
  idToken: string | null;
  displayName?: string;
  joinedRooms: Set<string>;
  lastPongAt: number;
  authTimer: ReturnType<typeof setTimeout> | null;
}

interface RoomPeerEntry {
  role: string;
  isMuted: boolean;
  isSpeaking: boolean;
  displayName?: string;
  sockets: Set<ClientConn>;
}

interface CallSessionInfo {
  callerUid: string;
  recipientUid: string;
  createdAt: number;
}

interface BufferedCallSignal {
  fromUid: string;
  kind: string;
  payload: unknown;
  bufferedAt: number;
}

interface BufferedCallInvite {
  call: Record<string, unknown>;
  bufferedAt: number;
}

const VALID_ROOM_SIGNAL_TYPES = new Set(['offer', 'answer', 'ice']);
const VALID_CALL_SIGNAL_KINDS = new Set([
  'offer',
  'answer',
  'ice',
  'renegotiate',
  'screen_share',
  'mute',
]);
const VALID_CALL_STATUSES = new Set([
  'ringing',
  'accepted',
  'declined',
  'ended',
  'missed',
]);
const VALID_CALL_MEDIA_KINDS = new Set([
  'audio',
  'screen',
  'camera',
  'screen_stop',
  'media_ready',
]);

function isValidSafeId(id: unknown): id is string {
  return (
    typeof id === 'string' &&
    id.length > 0 &&
    id.length <= 128 &&
    !id.includes('/') &&
    !id.includes('..') &&
    /^[\w\-.:@]+$/.test(id)
  );
}

function sendJson(ws: WebSocket, payload: unknown): boolean {
  if (ws.readyState !== WebSocket.OPEN) return false;
  try {
    ws.send(JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}

export function attachRealtimeWebSocketServer(
  httpServer: HttpServer,
  options: AttachRealtimeWsOptions,
): RealtimeWsController {
  const disconnectGraceMs = options.disconnectGraceMs ?? 10_000;
  const heartbeatIntervalMs = options.heartbeatIntervalMs ?? 15_000;
  const pongTimeoutMs = options.pongTimeoutMs ?? 35_000;

  const wss = new WebSocketServer({ noServer: true, maxPayload: 512 * 1024 });
  const allClients = new Set<ClientConn>();
  const userSockets = new Map<string, Set<ClientConn>>();
  const roomPeers = new Map<string, Map<string, RoomPeerEntry>>();
  const disconnectTimers = new Map<string, ReturnType<typeof setTimeout>>();
  const callSessions = new Map<string, CallSessionInfo>();
  const bufferedCallSignals = new Map<string, BufferedCallSignal[]>();
  const bufferedCallInvites = new Map<string, BufferedCallInvite[]>();
  const readyCallPeers = new Set<string>();

  const pruneStaleState = () => {
    const now = Date.now();
    for (const [key, list] of bufferedCallSignals.entries()) {
      const fresh = list.filter((item) => now - item.bufferedAt < 45_000);
      if (fresh.length === 0) bufferedCallSignals.delete(key);
      else bufferedCallSignals.set(key, fresh);
    }
    for (const [uid, invites] of bufferedCallInvites.entries()) {
      const fresh = invites.filter((item) => now - item.bufferedAt < 35_000);
      if (fresh.length === 0) bufferedCallInvites.delete(uid);
      else bufferedCallInvites.set(uid, fresh);
    }
    if (callSessions.size > 2000) {
      for (const [cid, info] of callSessions.entries()) {
        if (now - info.createdAt > 2 * 60 * 60 * 1000) {
          callSessions.delete(cid);
        }
      }
    }
    if (readyCallPeers.size > 4000) {
      readyCallPeers.clear();
    }
  };

  const getRoomPeerUids = (roomId: string): string[] => {
    const map = roomPeers.get(roomId);
    return map ? Array.from(map.keys()) : [];
  };

  const getRoomPeers = (roomId: string): RoomPeerInfo[] => {
    const map = roomPeers.get(roomId);
    if (!map) return [];
    return Array.from(map.entries()).map(([uid, entry]) => ({
      uid,
      role: entry.role,
      isMuted: entry.isMuted,
      isSpeaking: entry.isSpeaking,
      displayName: entry.displayName,
    }));
  };

  const broadcastToRoom = (
    roomId: string,
    payload: unknown,
    excludeUid?: string,
  ) => {
    const map = roomPeers.get(roomId);
    if (!map) return;
    for (const [peerUid, entry] of map.entries()) {
      if (excludeUid && peerUid === excludeUid) continue;
      for (const sock of entry.sockets) {
        sendJson(sock.ws, payload);
      }
    }
  };

  const sendToUser = (targetUid: string, payload: unknown): number => {
    const sockets = userSockets.get(targetUid);
    if (!sockets || sockets.size === 0) return 0;
    let delivered = 0;
    for (const conn of sockets) {
      if (sendJson(conn.ws, payload)) {
        delivered += 1;
      }
    }
    return delivered;
  };

  const clearDisconnectTimer = (roomId: string, uid: string) => {
    const key = `${roomId}:${uid}`;
    const existing = disconnectTimers.get(key);
    if (existing) {
      clearTimeout(existing);
      disconnectTimers.delete(key);
    }
  };

  const removeUserFromRoomInternal = (
    roomId: string,
    uid: string,
    optionsLeave: { explicit: boolean; socketOnly?: ClientConn },
  ) => {
    const map = roomPeers.get(roomId);
    if (!map) {
      if (optionsLeave.explicit) {
        clearDisconnectTimer(roomId, uid);
        void options.onRoomEmptyOrUserDisconnected?.({
          roomId,
          uid,
          remainingWsPeerUids: [],
          explicitLeave: true,
        });
      }
      return;
    }

    const entry = map.get(uid);
    if (!entry) {
      if (optionsLeave.explicit) {
        clearDisconnectTimer(roomId, uid);
        void options.onRoomEmptyOrUserDisconnected?.({
          roomId,
          uid,
          remainingWsPeerUids: Array.from(map.keys()),
          explicitLeave: true,
        });
      }
      return;
    }

    if (optionsLeave.socketOnly && !optionsLeave.explicit) {
      entry.sockets.delete(optionsLeave.socketOnly);
      if (entry.sockets.size > 0) {
        return; // User still has another live socket in this room
      }
    } else {
      for (const sock of entry.sockets) {
        sock.joinedRooms.delete(roomId);
      }
      entry.sockets.clear();
    }

    map.delete(uid);
    if (map.size === 0) {
      roomPeers.delete(roomId);
    }

    broadcastToRoom(roomId, {
      type: 'room_peer_left',
      roomId,
      uid,
    });

    const remainingWsPeerUids = getRoomPeerUids(roomId);
    clearDisconnectTimer(roomId, uid);

    if (optionsLeave.explicit) {
      void options.onRoomEmptyOrUserDisconnected?.({
        roomId,
        uid,
        remainingWsPeerUids,
        explicitLeave: true,
      });
      return;
    }

    const timerKey = `${roomId}:${uid}`;
    const timer = setTimeout(() => {
      disconnectTimers.delete(timerKey);
      const currentMap = roomPeers.get(roomId);
      if (currentMap?.has(uid)) {
        return; // User reconnected within grace window
      }
      void options.onRoomEmptyOrUserDisconnected?.({
        roomId,
        uid,
        remainingWsPeerUids: getRoomPeerUids(roomId),
        explicitLeave: false,
      });
    }, disconnectGraceMs);
    disconnectTimers.set(timerKey, timer);
  };

  const handleMessage = async (conn: ClientConn, rawData: string) => {
    let msg: Record<string, unknown>;
    try {
      const parsed = JSON.parse(rawData);
      if (!parsed || typeof parsed !== 'object') return;
      msg = parsed as Record<string, unknown>;
    } catch {
      return;
    }

    const type = typeof msg.type === 'string' ? msg.type : '';
    conn.lastPongAt = Date.now();

    if (type === 'auth') {
      const idToken = typeof msg.idToken === 'string' ? msg.idToken.trim() : '';
      if (!idToken || idToken.length > 8192) {
        sendJson(conn.ws, { type: 'auth_error', error: 'Invalid token' });
        conn.ws.close(4001, 'Unauthorized');
        return;
      }

      try {
        const verified = await options.verifyToken(idToken);
        if (!verified || !isValidSafeId(verified.uid)) {
          sendJson(conn.ws, { type: 'auth_error', error: 'Invalid user' });
          conn.ws.close(4001, 'Unauthorized');
          return;
        }
        if (verified.email_verified !== true) {
          sendJson(conn.ws, {
            type: 'auth_error',
            code: 'email_not_verified',
            error: 'Email verification is required before connecting.',
          });
          conn.ws.close(4003, 'Email verification required');
          return;
        }

        const prevUid = conn.uid;
        if (prevUid && prevUid !== verified.uid) {
          userSockets.get(prevUid)?.delete(conn);
        }

        conn.uid = verified.uid;
        conn.idToken = idToken;
        conn.displayName =
          typeof msg.displayName === 'string' && msg.displayName.trim()
            ? msg.displayName.trim().slice(0, 80)
            : typeof verified.name === 'string'
              ? verified.name
              : undefined;

        if (conn.authTimer) {
          clearTimeout(conn.authTimer);
          conn.authTimer = null;
        }

        let set = userSockets.get(verified.uid);
        if (!set) {
          set = new Set();
          userSockets.set(verified.uid, set);
        }
        set.add(conn);

        options.onUserToken?.(verified.uid, idToken);
        sendJson(conn.ws, { type: 'auth_ok', uid: verified.uid });

        // Replay any recent buffered incoming call invites for this user
        const pendingInvites = bufferedCallInvites.get(verified.uid);
        if (pendingInvites && pendingInvites.length > 0) {
          const now = Date.now();
          for (const item of pendingInvites) {
            if (now - item.bufferedAt < 30_000) {
              sendJson(conn.ws, { type: 'call_incoming', call: item.call });
            }
          }
          bufferedCallInvites.delete(verified.uid);
        }
      } catch {
        sendJson(conn.ws, { type: 'auth_error', error: 'Auth verification failed' });
        conn.ws.close(4001, 'Unauthorized');
      }
      return;
    }

    if (!conn.uid) {
      sendJson(conn.ws, { type: 'error', error: 'Authentication required' });
      return;
    }

    const uid = conn.uid;

    if (type === 'presence_ping') {
      sendJson(conn.ws, { type: 'presence_pong', ts: Date.now() });
      return;
    }

    if (type === 'presence_query') {
      const requested = Array.isArray(msg.uids) ? msg.uids : null;
      const onlineUids = requested
        ? requested.filter(
            (id): id is string =>
              typeof id === 'string' && (userSockets.get(id)?.size ?? 0) > 0,
          )
        : Array.from(userSockets.keys());
      sendJson(conn.ws, { type: 'presence_state', onlineUids });
      return;
    }

    if (type === 'room_join') {
      const roomId = msg.roomId;
      if (!isValidSafeId(roomId)) return;

      clearDisconnectTimer(roomId, uid);
      let map = roomPeers.get(roomId);
      if (!map) {
        map = new Map();
        roomPeers.set(roomId, map);
      }

      const role =
        typeof msg.role === 'string' && msg.role.trim()
          ? msg.role.trim().slice(0, 32)
          : 'listener';
      const isMuted = Boolean(msg.isMuted);
      const isSpeaking = Boolean(msg.isSpeaking);
      const displayName =
        typeof msg.displayName === 'string' && msg.displayName.trim()
          ? msg.displayName.trim().slice(0, 80)
          : conn.displayName;

      let entry = map.get(uid);
      const isNewPeerInRoom = !entry;
      if (!entry) {
        entry = {
          role,
          isMuted,
          isSpeaking,
          displayName,
          sockets: new Set(),
        };
        map.set(uid, entry);
      } else {
        entry.role = role;
        entry.isMuted = isMuted;
        entry.isSpeaking = isSpeaking;
        if (displayName) entry.displayName = displayName;
      }

      entry.sockets.add(conn);
      conn.joinedRooms.add(roomId);

      const otherPeers = getRoomPeers(roomId).filter((p) => p.uid !== uid);
      sendJson(conn.ws, {
        type: 'room_peers',
        roomId,
        peers: otherPeers,
      });

      const peerPayload: RoomPeerInfo = {
        uid,
        role: entry.role,
        isMuted: entry.isMuted,
        isSpeaking: entry.isSpeaking,
        displayName: entry.displayName,
      };
      broadcastToRoom(
        roomId,
        {
          type: isNewPeerInRoom ? 'room_peer_joined' : 'room_peer_state',
          roomId,
          ...(isNewPeerInRoom ? { peer: peerPayload } : peerPayload),
        },
        uid,
      );
      return;
    }

    if (type === 'room_leave') {
      const roomId = msg.roomId;
      if (!isValidSafeId(roomId)) return;
      conn.joinedRooms.delete(roomId);
      removeUserFromRoomInternal(roomId, uid, { explicit: true });
      return;
    }

    if (type === 'room_state') {
      const roomId = msg.roomId;
      if (!isValidSafeId(roomId)) return;
      const entry = roomPeers.get(roomId)?.get(uid);
      if (!entry) return;

      if (typeof msg.role === 'string' && msg.role.trim()) {
        entry.role = msg.role.trim().slice(0, 32);
      }
      if (typeof msg.isMuted === 'boolean') {
        entry.isMuted = msg.isMuted;
      }
      if (typeof msg.isSpeaking === 'boolean') {
        entry.isSpeaking = msg.isSpeaking;
      }

      broadcastToRoom(
        roomId,
        {
          type: 'room_peer_state',
          roomId,
          uid,
          role: entry.role,
          isMuted: entry.isMuted,
          isSpeaking: entry.isSpeaking,
        },
        uid,
      );
      return;
    }

    if (type === 'room_signal') {
      const { roomId, targetUid, signalType, payload } = msg;
      if (
        !isValidSafeId(roomId) ||
        !isValidSafeId(targetUid) ||
        targetUid === uid ||
        typeof signalType !== 'string' ||
        !VALID_ROOM_SIGNAL_TYPES.has(signalType)
      ) {
        return;
      }

      const map = roomPeers.get(roomId);
      if (!map || !map.has(uid)) return;
      const targetEntry = map.get(targetUid);
      if (!targetEntry) return;

      for (const targetSock of targetEntry.sockets) {
        sendJson(targetSock.ws, {
          type: 'room_signal',
          roomId,
          fromUid: uid,
          signalType,
          payload,
        });
      }
      return;
    }

    if (type === 'call_invite') {
      const callObj =
        msg.call && typeof msg.call === 'object'
          ? (msg.call as Record<string, unknown>)
          : null;
      if (!callObj) return;
      const callId = callObj.id;
      const recipientUid = callObj.recipientUid;
      const callerUid = callObj.callerUid;
      if (
        !isValidSafeId(callId) ||
        !isValidSafeId(recipientUid) ||
        callerUid !== uid ||
        recipientUid === uid
      ) {
        return;
      }

      pruneStaleState();
      callSessions.set(callId, {
        callerUid: uid,
        recipientUid,
        createdAt: Date.now(),
      });

      const delivered = sendToUser(recipientUid, {
        type: 'call_incoming',
        call: callObj,
      });

      if (delivered === 0) {
        const list = bufferedCallInvites.get(recipientUid) || [];
        list.push({ call: callObj, bufferedAt: Date.now() });
        bufferedCallInvites.set(recipientUid, list.slice(-5));
      }
      return;
    }

    if (type === 'call_ready') {
      const callId = msg.callId;
      if (!isValidSafeId(callId)) return;
      const readyKey = `${callId}:${uid}`;
      readyCallPeers.add(readyKey);

      const buffered = bufferedCallSignals.get(readyKey);
      if (buffered && buffered.length > 0) {
        const now = Date.now();
        for (const sig of buffered) {
          if (now - sig.bufferedAt < 45_000) {
            sendJson(conn.ws, {
              type: 'call_signal',
              callId,
              fromUid: sig.fromUid,
              kind: sig.kind,
              payload: sig.payload,
            });
          }
        }
        bufferedCallSignals.delete(readyKey);
      }
      return;
    }

    if (type === 'call_status') {
      const { callId, status, targetUid } = msg;
      if (
        !isValidSafeId(callId) ||
        typeof status !== 'string' ||
        !VALID_CALL_STATUSES.has(status)
      ) {
        return;
      }

      const session = callSessions.get(callId);
      let resolvedTarget: string | null = null;

      if (session) {
        if (session.callerUid !== uid && session.recipientUid !== uid) {
          return;
        }
        resolvedTarget =
          session.callerUid === uid ? session.recipientUid : session.callerUid;
      } else if (isValidSafeId(targetUid) && targetUid !== uid) {
        resolvedTarget = targetUid;
      }

      if (!resolvedTarget) return;

      if (status === 'declined' || status === 'ended' || status === 'missed') {
        bufferedCallSignals.delete(`${callId}:${uid}`);
        bufferedCallSignals.delete(`${callId}:${resolvedTarget}`);
        readyCallPeers.delete(`${callId}:${uid}`);
        readyCallPeers.delete(`${callId}:${resolvedTarget}`);
      }

      sendToUser(resolvedTarget, {
        type: 'call_status',
        callId,
        fromUid: uid,
        status,
      });
      return;
    }

    if (type === 'call_signal') {
      const { callId, targetUid, kind, payload } = msg;
      if (
        !isValidSafeId(callId) ||
        !isValidSafeId(targetUid) ||
        targetUid === uid ||
        typeof kind !== 'string' ||
        !VALID_CALL_SIGNAL_KINDS.has(kind)
      ) {
        return;
      }

      const session = callSessions.get(callId);
      if (session) {
        const isValidParticipants =
          (session.callerUid === uid && session.recipientUid === targetUid) ||
          (session.recipientUid === uid && session.callerUid === targetUid);
        if (!isValidParticipants) return;
      }

      const delivered = sendToUser(targetUid, {
        type: 'call_signal',
        callId,
        fromUid: uid,
        kind,
        payload,
      });

      const targetReadyKey = `${callId}:${targetUid}`;
      if (delivered === 0 || !readyCallPeers.has(targetReadyKey)) {
        pruneStaleState();
        let list = bufferedCallSignals.get(targetReadyKey) || [];
        if (kind === 'offer' || kind === 'answer' || kind === 'screen_share' || kind === 'renegotiate') {
          list = list.filter(item => !(item.fromUid === uid && item.kind === kind));
        }
        list.push({
          fromUid: uid,
          kind,
          payload,
          bufferedAt: Date.now(),
        });
        while (list.length > 80) {
          const iceIdx = list.findIndex(item => item.kind === 'ice');
          if (iceIdx >= 0) {
            list.splice(iceIdx, 1);
          } else {
            list.shift();
          }
        }
        bufferedCallSignals.set(targetReadyKey, list);
      }
      return;
    }

    if (type === 'room_audio') {
      const { roomId, data, sampleRate } = msg;
      if (
        !isValidSafeId(roomId) ||
        typeof data !== 'string' ||
        data.length === 0 ||
        data.length > 64_000
      ) {
        return;
      }
      const map = roomPeers.get(roomId);
      if (!map || !map.has(uid)) return;
      const sr =
        typeof sampleRate === 'number' && Number.isFinite(sampleRate) && sampleRate >= 8000 && sampleRate <= 48000
          ? Math.round(sampleRate)
          : 16000;

      broadcastToRoom(
        roomId,
        {
          type: 'room_audio',
          roomId,
          fromUid: uid,
          sampleRate: sr,
          data,
        },
        uid,
      );
      return;
    }

    if (type === 'call_media') {
      const { callId, targetUid, kind, data, sampleRate } = msg;
      if (
        !isValidSafeId(callId) ||
        !isValidSafeId(targetUid) ||
        targetUid === uid ||
        typeof kind !== 'string' ||
        !VALID_CALL_MEDIA_KINDS.has(kind)
      ) {
        return;
      }

      const session = callSessions.get(callId);
      if (session) {
        const isValidParticipants =
          (session.callerUid === uid && session.recipientUid === targetUid) ||
          (session.recipientUid === uid && session.callerUid === targetUid);
        if (!isValidParticipants) return;
      }

      if (kind === 'audio') {
        if (typeof data !== 'string' || data.length === 0 || data.length > 64_000) {
          return;
        }
        const sr =
          typeof sampleRate === 'number' && Number.isFinite(sampleRate) && sampleRate >= 8000 && sampleRate <= 48000
            ? Math.round(sampleRate)
            : 16000;
        sendToUser(targetUid, {
          type: 'call_media',
          callId,
          fromUid: uid,
          kind,
          sampleRate: sr,
          data,
        });
        return;
      }

      if (kind === 'screen' || kind === 'camera') {
        if (
          typeof data !== 'string' ||
          data.length === 0 ||
          data.length > 320_000 ||
          !data.startsWith('data:image/jpeg;base64,')
        ) {
          return;
        }
        sendToUser(targetUid, {
          type: 'call_media',
          callId,
          fromUid: uid,
          kind,
          data,
        });
        return;
      }

      sendToUser(targetUid, {
        type: 'call_media',
        callId,
        fromUid: uid,
        kind,
      });
      return;
    }
  };

  wss.on('connection', (ws: WebSocket) => {
    const conn: ClientConn = {
      ws,
      uid: null,
      idToken: null,
      joinedRooms: new Set(),
      lastPongAt: Date.now(),
      authTimer: setTimeout(() => {
        if (!conn.uid && ws.readyState === WebSocket.OPEN) {
          ws.close(4001, 'Auth timeout');
        }
      }, 10_000),
    };
    allClients.add(conn);

    ws.on('pong', () => {
      conn.lastPongAt = Date.now();
    });

    ws.on('message', (data) => {
      const raw = typeof data === 'string' ? data : data.toString('utf8');
      void handleMessage(conn, raw);
    });

    ws.on('close', () => {
      allClients.delete(conn);
      if (conn.authTimer) {
        clearTimeout(conn.authTimer);
        conn.authTimer = null;
      }

      const uid = conn.uid;
      if (uid) {
        const set = userSockets.get(uid);
        if (set) {
          set.delete(conn);
          if (set.size === 0) {
            userSockets.delete(uid);
          }
        }

        for (const roomId of Array.from(conn.joinedRooms)) {
          removeUserFromRoomInternal(roomId, uid, {
            explicit: false,
            socketOnly: conn,
          });
        }
      }
      conn.joinedRooms.clear();
    });

    ws.on('error', () => {
      // Handled via close listener
    });
  });

  const heartbeatInterval = setInterval(() => {
    const now = Date.now();
    for (const conn of allClients) {
      if (now - conn.lastPongAt > pongTimeoutMs) {
        try {
          conn.ws.terminate();
        } catch {
          // ignore
        }
        continue;
      }
      if (conn.ws.readyState === WebSocket.OPEN) {
        try {
          conn.ws.ping();
        } catch {
          // ignore
        }
      }
    }
  }, heartbeatIntervalMs);

  const onUpgrade = (request: IncomingMessage, socket: Duplex, head: Buffer) => {
    let pathname = '';
    try {
      const parsedUrl = new URL(
        request.url || '/',
        `http://${request.headers.host || 'localhost'}`,
      );
      pathname = parsedUrl.pathname;
    } catch {
      return;
    }

    if (pathname !== '/ws') {
      return; // Leave non-/ws upgrades (e.g., Vite HMR) intact
    }

    wss.handleUpgrade(request, socket, head, (ws) => {
      wss.emit('connection', ws, request);
    });
  };

  httpServer.on('upgrade', onUpgrade);

  return {
    close: async () => {
      clearInterval(heartbeatInterval);
      httpServer.off('upgrade', onUpgrade);
      for (const timer of disconnectTimers.values()) {
        clearTimeout(timer);
      }
      disconnectTimers.clear();
      for (const conn of allClients) {
        if (conn.authTimer) clearTimeout(conn.authTimer);
        try {
          conn.ws.close(1001, 'Server shutting down');
        } catch {
          // ignore
        }
      }
      allClients.clear();
      userSockets.clear();
      roomPeers.clear();
      await new Promise<void>((resolve) => {
        wss.close(() => resolve());
      });
    },
    markUserLeftRoom: (roomId: string, uid: string) => {
      if (!isValidSafeId(roomId) || !isValidSafeId(uid)) return;
      removeUserFromRoomInternal(roomId, uid, { explicit: true });
    },
    getOnlineUids: () => Array.from(userSockets.keys()),
    getRoomPeers,
    getRoomPeerUids,
  };
}
