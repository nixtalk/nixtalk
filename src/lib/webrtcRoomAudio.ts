import { ICE_SERVERS, fetchDynamicIceServers } from './webrtcCallManager';
import { realtimeWsClient } from './realtimeWsClient';
import { PcmAudioPlayer, PcmAudioStreamer } from './wsMediaRelay';

export interface WebRTCRoomAudioCallbacks {
  onStatusPatch: (patch: {
    isConnected?: boolean;
    activeSpeakers?: string[];
    participantMuteMap?: Record<string, boolean>;
    isAudioPlaybackBlocked?: boolean;
  }) => void;
}

interface PeerConnectionRecord {
  uid: string;
  pc: RTCPeerConnection;
  pendingCandidates: RTCIceCandidateInit[];
  makingOffer: boolean;
  audioEl: HTMLAudioElement | null;
  remoteAnalyser: AnalyserNode | null;
  remoteStream: MediaStream;
  isPolite: boolean;
}

export class WebRTCRoomAudioManager {
  private roomId: string = '';
  private localUid: string = '';
  private canPublish: boolean = false;
  private isMuted: boolean = true;
  private localMicTrack: MediaStreamTrack | null = null;
  private peers = new Map<string, PeerConnectionRecord>();
  private unsubs: Array<() => void> = [];
  private callbacks: WebRTCRoomAudioCallbacks;
  private participantMuteMap: Record<string, boolean> = {};
  private remoteSpeakingUids = new Set<string>();
  private localSpeaking = false;
  private playbackBlocked = false;
  private vadTimer: ReturnType<typeof setInterval> | null = null;
  private sharedAudioCtx: AudioContext | null = null;
  private disconnected = false;
  private resolvedIceServers: RTCIceServer[] = ICE_SERVERS;
  private relayStreamer: PcmAudioStreamer | null = null;
  private relayPlayer: PcmAudioPlayer | null = null;
  private relayCheckTimer: ReturnType<typeof setInterval> | null = null;
  private peerJoinedAt = new Map<string, number>();

  constructor(callbacks: WebRTCRoomAudioCallbacks) {
    this.callbacks = callbacks;
  }

  public async connect(params: {
    roomId: string;
    uid: string;
    displayName?: string;
    canPublish: boolean;
    localMicTrack?: MediaStreamTrack | null;
    isMuted?: boolean;
  }): Promise<boolean> {
    this.cleanup(false);
    this.disconnected = false;
    this.roomId = params.roomId;
    this.localUid = params.uid;
    this.canPublish = params.canPublish;
    this.localMicTrack = params.localMicTrack || null;
    this.isMuted = params.isMuted !== undefined ? params.isMuted : !this.localMicTrack;
    this.resolvedIceServers = await fetchDynamicIceServers();
    if (this.disconnected) return false;

    this.unsubs.push(
      realtimeWsClient.on('room_peers', (msg) => {
        if (this.disconnected || msg.roomId !== this.roomId) return;
        const peersList = Array.isArray(msg.peers) ? msg.peers : [];
        for (const p of peersList) {
          if (!p?.uid || p.uid === this.localUid) continue;
          this.participantMuteMap[p.uid] = Boolean(p.isMuted);
          const rec = this.getOrCreatePeer(p.uid);
          if (this.localUid < p.uid) {
            void this.sendOfferToPeer(rec);
          }
        }
        this.emitStatus({ participantMuteMap: { ...this.participantMuteMap }, isConnected: true });
      }),
      realtimeWsClient.on('room_peer_joined', (msg) => {
        if (this.disconnected || msg.roomId !== this.roomId) return;
        const p = msg.peer;
        if (!p?.uid || p.uid === this.localUid) return;
        this.participantMuteMap[p.uid] = Boolean(p.isMuted);
        const rec = this.getOrCreatePeer(p.uid);
        if (this.localUid < p.uid) {
          void this.sendOfferToPeer(rec);
        }
        this.emitStatus({ participantMuteMap: { ...this.participantMuteMap } });
      }),
      realtimeWsClient.on('room_peer_left', (msg) => {
        if (this.disconnected || msg.roomId !== this.roomId) return;
        if (msg.uid) {
          this.removePeer(msg.uid);
        }
      }),
      realtimeWsClient.on('room_peer_state', (msg) => {
        if (this.disconnected || msg.roomId !== this.roomId) return;
        if (msg.uid && msg.uid !== this.localUid) {
          if (typeof msg.isMuted === 'boolean') {
            this.participantMuteMap[msg.uid] = msg.isMuted;
            this.emitStatus({ participantMuteMap: { ...this.participantMuteMap } });
          }
          if (typeof msg.isSpeaking === 'boolean') {
            if (msg.isSpeaking) this.remoteSpeakingUids.add(msg.uid);
            else this.remoteSpeakingUids.delete(msg.uid);
            this.emitActiveSpeakers();
          }
        }
      }),
      realtimeWsClient.on('room_signal', (msg) => {
        if (this.disconnected || msg.roomId !== this.roomId) return;
        void this.handleRoomSignal(msg);
      }),
      realtimeWsClient.on('room_audio', (msg) => {
        if (this.disconnected || msg.roomId !== this.roomId) return;
        const fromUid = msg.fromUid;
        if (!fromUid || fromUid === this.localUid || !msg.data) return;
        if (this.isPeerWebRtcConnected(fromUid)) return;
        if (!this.relayPlayer) {
          this.relayPlayer = new PcmAudioPlayer((blocked) => {
            this.playbackBlocked = blocked;
            this.emitStatus({ isAudioPlaybackBlocked: blocked });
          });
        }
        this.relayPlayer.playChunk(fromUid, msg.data, msg.sampleRate || 16000);
      }),
      realtimeWsClient.on('auth_ok', () => {
        if (this.disconnected || !this.roomId) return;
        // Rejoin WS room cleanly after reconnect
        realtimeWsClient.send({
          type: 'room_join',
          roomId: this.roomId,
          role: this.canPublish ? 'speaker' : 'listener',
          isMuted: this.isMuted,
        });
      }),
    );

    realtimeWsClient.setUser(params.uid, params.displayName);
    const authed = await realtimeWsClient.connect();

    realtimeWsClient.send({
      type: 'room_join',
      roomId: this.roomId,
      role: this.canPublish ? 'speaker' : 'listener',
      isMuted: this.isMuted,
      displayName: params.displayName,
    });

    this.startRemoteVadLoop();
    this.startRelayFallbackWatcher();
    this.emitStatus({ isConnected: true, isAudioPlaybackBlocked: this.playbackBlocked });
    return authed;
  }

  public setLocalSpeaking(speaking: boolean): void {
    if (this.localSpeaking === speaking) return;
    this.localSpeaking = speaking;
    if (this.roomId && !this.disconnected) {
      realtimeWsClient.send({
        type: 'room_state',
        roomId: this.roomId,
        isSpeaking: speaking,
        isMuted: this.isMuted,
      });
    }
    this.emitActiveSpeakers();
  }

  public async setCanPublish(canPublish: boolean): Promise<void> {
    this.canPublish = canPublish;
    if (this.disconnected || !this.roomId) return;
    realtimeWsClient.send({
      type: 'room_state',
      roomId: this.roomId,
      role: canPublish ? 'speaker' : 'listener',
      isMuted: this.isMuted,
    });
    this.syncRelayStreamerState();
    for (const rec of this.peers.values()) {
      await this.syncLocalTrackOnPeer(rec, true);
    }
  }

  public async setLocalMicTrack(track: MediaStreamTrack | null, isMuted?: boolean): Promise<void> {
    this.localMicTrack = track;
    this.isMuted = isMuted !== undefined ? isMuted : !track;

    if (this.roomId && !this.disconnected) {
      realtimeWsClient.send({
        type: 'room_state',
        roomId: this.roomId,
        role: this.canPublish ? 'speaker' : 'listener',
        isMuted: this.isMuted,
      });
    }

    this.syncRelayStreamerState();
    for (const rec of this.peers.values()) {
      await this.syncLocalTrackOnPeer(rec, true);
    }
  }

  public async unlockAudio(): Promise<boolean> {
    let allOk = true;
    if (this.sharedAudioCtx && this.sharedAudioCtx.state === 'suspended') {
      await this.sharedAudioCtx.resume().catch(() => {});
    }
    if (this.relayPlayer) {
      const ok = await this.relayPlayer.unlock();
      if (!ok) allOk = false;
    }
    for (const rec of this.peers.values()) {
      if (rec.audioEl) {
        try {
          rec.audioEl.muted = false;
          await rec.audioEl.play();
        } catch {
          allOk = false;
        }
      }
    }
    if (allOk) {
      this.playbackBlocked = false;
      this.emitStatus({ isAudioPlaybackBlocked: false });
    }
    return allOk;
  }

  public disconnect(): void {
    this.cleanup(true);
  }

  private isPeerWebRtcConnected(uid: string): boolean {
    const rec = this.peers.get(uid);
    if (!rec) return false;
    return (
      rec.pc.connectionState === 'connected' ||
      rec.pc.iceConnectionState === 'connected' ||
      rec.pc.iceConnectionState === 'completed'
    );
  }

  private startRelayFallbackWatcher(): void {
    if (this.relayCheckTimer) clearInterval(this.relayCheckTimer);
    this.relayCheckTimer = setInterval(() => {
      if (this.disconnected) return;
      this.syncRelayStreamerState();
    }, 1500);
  }

  private syncRelayStreamerState(): void {
    if (this.disconnected || !this.roomId) return;
    const now = Date.now();
    const needsRelay = Array.from(this.peers.keys()).some(uid => {
      if (this.isPeerWebRtcConnected(uid)) return false;
      const joinedAt = this.peerJoinedAt.get(uid) ?? now;
      const rec = this.peers.get(uid);
      return (
        rec?.pc.connectionState === 'failed' ||
        rec?.pc.iceConnectionState === 'failed' ||
        now - joinedAt >= 4500
      );
    });

    const canSendAudio =
      needsRelay &&
      this.canPublish &&
      !this.isMuted &&
      Boolean(this.localMicTrack && this.localMicTrack.readyState === 'live');

    if (canSendAudio && this.localMicTrack) {
      if (!this.relayStreamer) {
        this.relayStreamer = new PcmAudioStreamer();
      }
      this.relayStreamer.setMuted(false);
      this.relayStreamer.start(new MediaStream([this.localMicTrack]), (data, sampleRate) => {
        if (this.disconnected || !this.roomId || this.isMuted || !this.canPublish) return;
        if (realtimeWsClient.getBufferedAmount() > 192_000) return;
        realtimeWsClient.send({
          type: 'room_audio',
          roomId: this.roomId,
          sampleRate,
          data,
        });
      });
    } else if (this.relayStreamer) {
      this.relayStreamer.stop();
    }
  }

  private getOrCreatePeer(remoteUid: string): PeerConnectionRecord {
    const existing = this.peers.get(remoteUid);
    if (existing) return existing;

    const pc = new RTCPeerConnection({
      iceServers: this.resolvedIceServers,
      iceCandidatePoolSize: 6,
    });

    const record: PeerConnectionRecord = {
      uid: remoteUid,
      pc,
      pendingCandidates: [],
      makingOffer: false,
      audioEl: null,
      remoteAnalyser: null,
      remoteStream: new MediaStream(),
      isPolite: this.localUid > remoteUid,
    };

    this.peers.set(remoteUid, record);
    this.peerJoinedAt.set(remoteUid, Date.now());

    const initialTransceiver = pc.addTransceiver('audio', {
      direction: this.canPublish && this.localMicTrack ? 'sendrecv' : 'recvonly',
    });
    if (this.canPublish && this.localMicTrack && this.localMicTrack.readyState === 'live') {
      void initialTransceiver.sender.replaceTrack(this.localMicTrack).catch(() => {});
    }

    pc.onicecandidate = (evt) => {
      if (evt.candidate && !this.disconnected && this.roomId) {
        realtimeWsClient.send({
          type: 'room_signal',
          roomId: this.roomId,
          targetUid: remoteUid,
          signalType: 'ice',
          payload: evt.candidate.toJSON(),
        });
      }
    };

    pc.ontrack = (evt) => {
      if (this.disconnected) return;
      if (evt.track.kind !== 'audio') return;

      const stream = new MediaStream([evt.track]);
      record.remoteStream = stream;
      this.attachRemoteAudioElement(record, stream);
      this.attachRemoteAnalyser(record, stream);
    };

    pc.onconnectionstatechange = () => {
      if (this.disconnected) return;
      if (pc.connectionState === 'failed' && this.localUid < remoteUid) {
        void this.sendOfferToPeer(record, true);
      }
    };

    pc.oniceconnectionstatechange = () => {
      if (this.disconnected) return;
      if (pc.iceConnectionState === 'failed' && this.localUid < remoteUid) {
        void this.sendOfferToPeer(record, true);
      }
    };

    return record;
  }

  private async syncLocalTrackOnPeer(
    rec: PeerConnectionRecord,
    allowRenegotiate: boolean,
  ): Promise<void> {
    if (this.disconnected) return;
    const pc = rec.pc;
    const audioTransceiver =
      pc
        .getTransceivers()
        .find((t) => t.sender?.track?.kind === 'audio' || t.receiver?.track?.kind === 'audio') ||
      pc.addTransceiver('audio', {
        direction: this.canPublish && this.localMicTrack ? 'sendrecv' : 'recvonly',
      });

    const hasLiveLocalTrack = Boolean(
      this.canPublish && this.localMicTrack && this.localMicTrack.readyState === 'live',
    );
    const desiredDirection: RTCRtpTransceiverDirection = hasLiveLocalTrack
      ? 'sendrecv'
      : 'recvonly';

    const dirChanged = audioTransceiver.direction !== desiredDirection;
    audioTransceiver.direction = desiredDirection;

    await audioTransceiver.sender
      .replaceTrack(hasLiveLocalTrack ? this.localMicTrack : null)
      .catch(() => {});

    if (
      allowRenegotiate &&
      dirChanged &&
      pc.signalingState === 'stable' &&
      (pc.localDescription || pc.remoteDescription)
    ) {
      await this.sendOfferToPeer(rec);
    }
  }

  private async sendOfferToPeer(
    rec: PeerConnectionRecord,
    iceRestart = false,
  ): Promise<void> {
    if (this.disconnected || rec.makingOffer) return;
    try {
      rec.makingOffer = true;
      await this.syncLocalTrackOnPeer(rec, false);
      const offer = await rec.pc.createOffer(iceRestart ? { iceRestart: true } : {});
      if (rec.pc.signalingState !== 'stable') return;
      await rec.pc.setLocalDescription(offer);
      realtimeWsClient.send({
        type: 'room_signal',
        roomId: this.roomId,
        targetUid: rec.uid,
        signalType: 'offer',
        payload: { type: offer.type, sdp: offer.sdp },
      });
    } catch (err) {
      console.warn('[WebRTCRoomAudio]: Offer error:', err);
    } finally {
      rec.makingOffer = false;
    }
  }

  private async handleRoomSignal(msg: any): Promise<void> {
    const fromUid = msg.fromUid;
    if (!fromUid || fromUid === this.localUid) return;
    const rec = this.getOrCreatePeer(fromUid);
    const pc = rec.pc;

    try {
      if (msg.signalType === 'offer' && msg.payload?.sdp) {
        const offerCollision = rec.makingOffer || pc.signalingState !== 'stable';
        if (offerCollision && !rec.isPolite) {
          return;
        }
        await pc.setRemoteDescription(new RTCSessionDescription(msg.payload));
        await this.drainCandidates(rec);
        await this.syncLocalTrackOnPeer(rec, false);
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);
        realtimeWsClient.send({
          type: 'room_signal',
          roomId: this.roomId,
          targetUid: fromUid,
          signalType: 'answer',
          payload: { type: answer.type, sdp: answer.sdp },
        });
      } else if (msg.signalType === 'answer' && msg.payload?.sdp) {
        if (pc.signalingState === 'have-local-offer') {
          await pc.setRemoteDescription(new RTCSessionDescription(msg.payload));
          await this.drainCandidates(rec);
        }
      } else if (msg.signalType === 'ice' && msg.payload) {
        if (!pc.remoteDescription || !pc.remoteDescription.type) {
          rec.pendingCandidates.push(msg.payload);
        } else {
          await pc.addIceCandidate(new RTCIceCandidate(msg.payload)).catch(() => {});
        }
      }
    } catch (err) {
      console.warn('[WebRTCRoomAudio]: Signal handling notice:', err);
    }
  }

  private async drainCandidates(rec: PeerConnectionRecord): Promise<void> {
    if (!rec.pc.remoteDescription || rec.pendingCandidates.length === 0) return;
    const queued = rec.pendingCandidates.splice(0, rec.pendingCandidates.length);
    for (const c of queued) {
      await rec.pc.addIceCandidate(new RTCIceCandidate(c)).catch(() => {});
    }
  }

  private attachRemoteAudioElement(rec: PeerConnectionRecord, stream: MediaStream): void {
    if (typeof document === 'undefined') return;
    const elId = `webrtc-room-audio-${rec.uid}`;
    let el = rec.audioEl || (document.getElementById(elId) as HTMLAudioElement | null);
    if (!el) {
      el = document.createElement('audio');
      el.id = elId;
      document.body.appendChild(el);
    }
    el.autoplay = true;
    (el as any).playsInline = true;
    el.setAttribute('playsinline', '');
    el.muted = false;
    el.volume = 1.0;
    el.srcObject = stream;
    rec.audioEl = el;

    el.play()
      .then(() => {
        if (this.playbackBlocked) {
          this.playbackBlocked = false;
          this.emitStatus({ isAudioPlaybackBlocked: false });
        }
      })
      .catch(() => {
        this.playbackBlocked = true;
        this.emitStatus({ isAudioPlaybackBlocked: true });
      });
  }

  private attachRemoteAnalyser(rec: PeerConnectionRecord, stream: MediaStream): void {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      if (!this.sharedAudioCtx || this.sharedAudioCtx.state === 'closed') {
        this.sharedAudioCtx = new AudioCtx();
      }
      if (this.sharedAudioCtx.state === 'suspended') {
        void this.sharedAudioCtx.resume().catch(() => {});
      }
      const source = this.sharedAudioCtx.createMediaStreamSource(stream);
      const analyser = this.sharedAudioCtx.createAnalyser();
      analyser.fftSize = 128;
      source.connect(analyser);
      rec.remoteAnalyser = analyser;
    } catch {
      // ignore if audio context restricted until tap
    }
  }

  private startRemoteVadLoop(): void {
    if (this.vadTimer) clearInterval(this.vadTimer);
    this.vadTimer = setInterval(() => {
      if (this.disconnected) return;
      let changed = false;
      for (const [uid, rec] of this.peers.entries()) {
        if (!rec.remoteAnalyser) continue;
        const buf = new Uint8Array(rec.remoteAnalyser.frequencyBinCount);
        rec.remoteAnalyser.getByteFrequencyData(buf);
        let sum = 0;
        for (let i = 0; i < buf.length; i++) sum += buf[i];
        const avg = sum / (buf.length || 1);
        const speaking = avg > 14 && !this.participantMuteMap[uid];
        if (speaking && !this.remoteSpeakingUids.has(uid)) {
          this.remoteSpeakingUids.add(uid);
          changed = true;
        } else if (!speaking && this.remoteSpeakingUids.has(uid)) {
          this.remoteSpeakingUids.delete(uid);
          changed = true;
        }
      }
      if (changed) {
        this.emitActiveSpeakers();
      }
    }, 180);
  }

  private emitActiveSpeakers(): void {
    const active = new Set<string>(this.remoteSpeakingUids);
    if (this.localSpeaking && this.localUid) {
      active.add(this.localUid);
    }
    this.emitStatus({ activeSpeakers: Array.from(active) });
  }

  private emitStatus(patch: Parameters<WebRTCRoomAudioCallbacks['onStatusPatch']>[0]): void {
    this.callbacks.onStatusPatch(patch);
  }

  private removePeer(uid: string): void {
    const rec = this.peers.get(uid);
    if (!rec) return;
    try {
      rec.pc.close();
    } catch {
      // ignore
    }
    if (rec.audioEl) {
      try {
        rec.audioEl.srcObject = null;
        rec.audioEl.parentNode?.removeChild(rec.audioEl);
      } catch {
        // ignore
      }
    }
    this.peers.delete(uid);
    this.remoteSpeakingUids.delete(uid);
    this.emitActiveSpeakers();
  }

  private cleanup(sendLeaveSignal: boolean): void {
    this.disconnected = true;
    const prevRoomId = this.roomId;

    for (const unsub of this.unsubs) {
      try {
        unsub();
      } catch {
        // ignore
      }
    }
    this.unsubs = [];

    if (this.vadTimer) {
      clearInterval(this.vadTimer);
      this.vadTimer = null;
    }

    if (this.relayCheckTimer) {
      clearInterval(this.relayCheckTimer);
      this.relayCheckTimer = null;
    }
    if (this.relayStreamer) {
      this.relayStreamer.stop();
      this.relayStreamer = null;
    }
    if (this.relayPlayer) {
      this.relayPlayer.destroy();
      this.relayPlayer = null;
    }
    this.peerJoinedAt.clear();

    for (const uid of Array.from(this.peers.keys())) {
      this.removePeer(uid);
    }
    this.peers.clear();

    if (this.sharedAudioCtx && this.sharedAudioCtx.state !== 'closed') {
      this.sharedAudioCtx.close().catch(() => {});
      this.sharedAudioCtx = null;
    }

    this.remoteSpeakingUids.clear();
    this.participantMuteMap = {};
    this.localSpeaking = false;
    this.playbackBlocked = false;

    if (sendLeaveSignal && prevRoomId) {
      realtimeWsClient.send({ type: 'room_leave', roomId: prevRoomId });
    }
    this.roomId = '';
  }
}
