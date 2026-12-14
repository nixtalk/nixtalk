/**
 * WebRTC 1:1 Real-Time Audio & Video Call Manager
 * Provides standard, cross-browser WebRTC PeerConnection with Firestore signaling,
 * ICE candidate exchange, SDP offer/answer negotiation, and connection recovery.
 */
import {
  doc,
  collection,
  setDoc,
  addDoc,
  onSnapshot,
  getDoc,
  updateDoc,
  serverTimestamp,
  Unsubscribe,
} from 'firebase/firestore';
import { db, auth } from './firebase';
import { realtimeWsClient } from './realtimeWsClient';

export async function fetchDynamicIceServers(): Promise<RTCIceServer[]> {
  try {
    const idToken = await auth?.currentUser?.getIdToken().catch(() => null);
    if (!idToken || typeof fetch !== 'function') return ICE_SERVERS;

    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 1200) : null;
    try {
      const res = await fetch('/api/rtc/ice-servers', {
        headers: { Authorization: `Bearer ${idToken}` },
        ...(controller ? { signal: controller.signal } : {}),
      });
      if (!res.ok) return ICE_SERVERS;
      const json = await res.json();
      if (Array.isArray(json?.iceServers) && json.iceServers.length > 0) {
        return json.iceServers;
      }
    } finally {
      if (timer) clearTimeout(timer);
    }
  } catch {
    // non-fatal: fall back to static ICE_SERVERS
  }
  return ICE_SERVERS;
}

export const ICE_SERVERS: RTCIceServer[] = [
  { urls: ['stun:stun.cloudflare.com:3478'] },
  { urls: ['stun:global.stun.twilio.com:3478'] },
  { urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] },
  { urls: ['stun:stun2.l.google.com:19302', 'stun:stun3.l.google.com:19302'] },
  { urls: ['stun:stun4.l.google.com:19302'] },
  { urls: ['stun:stun.services.mozilla.com'] },
];

export interface WebRTCCallCallbacks {
  onRemoteStream: (stream: MediaStream) => void;
  onConnectionStateChange?: (state: RTCPeerConnectionState) => void;
  onIceConnectionStateChange?: (state: RTCIceConnectionState) => void;
  onRemoteScreenShareChange?: (active: boolean) => void;
  onCallStatusSignal?: (status: string) => void;
  onError?: (err: Error) => void;
}

export class WebRTCCallManager {
  private pc: RTCPeerConnection | null = null;
  private localStream: MediaStream | null = null;
  private remoteStream: MediaStream = typeof MediaStream !== 'undefined' ? new MediaStream() : ({} as any);
  private callId: string;
  private isCaller: boolean;
  private callbacks: WebRTCCallCallbacks;
  private partnerUid: string | null = null;
  private unsubs: Unsubscribe[] = [];
  private isDestroyed: boolean = false;
  private pendingCandidates: RTCIceCandidateInit[] = [];
  private lastAppliedAnswerSdp: string = '';
  private lastAppliedOfferSdp: string = '';
  private screenAudioSender: RTCRtpSender | null = null;
  private iceDisconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private activeVideoTrack: MediaStreamTrack | null = null;
  private hasAnsweredOnce: boolean = false;
  private pendingRenegotiation: boolean = false;
  private processedCandidates: Set<string> = new Set();
  private iceRestartAttempts: number = 0;
  private readonly maxIceRestartAttempts: number = 2;
  private lastIceRestartAt: number = 0;
  private lastAudioStatsBytes: number = 0;
  private lastAudioStatsAt: number = 0;

  constructor(
    callId: string,
    isCaller: boolean,
    callbacks: WebRTCCallCallbacks,
    partnerUid?: string | null
  ) {
    this.callId = callId;
    this.isCaller = isCaller;
    this.callbacks = callbacks;
    this.partnerUid = partnerUid || null;
  }

  public setPartnerUid(uid: string | null): void {
    this.partnerUid = uid || null;
  }

  public isPeerConnected(): boolean {
    if (!this.pc || this.isDestroyed) return false;
    return (
      this.pc.connectionState === 'connected' ||
      this.pc.iceConnectionState === 'connected' ||
      this.pc.iceConnectionState === 'completed'
    );
  }

  private emitWsSignal(
    kind: 'offer' | 'answer' | 'ice' | 'renegotiate' | 'screen_share',
    payload: any
  ): void {
    if (this.isDestroyed) return;
    realtimeWsClient.send({
      type: 'call_signal',
      callId: this.callId,
      ...(this.partnerUid ? { targetUid: this.partnerUid } : {}),
      kind,
      payload,
    });
  }

  /**
   * Queue or immediately add remote ICE candidate
   */
  private async addOrQueueIceCandidate(candidateData: any): Promise<void> {
    if (!this.pc || this.isDestroyed || !candidateData) return;

    const candStr = candidateData.candidate || (typeof candidateData === 'string' ? candidateData : JSON.stringify(candidateData));
    const candKey = `${candStr}_${candidateData.sdpMid || ''}_${candidateData.sdpMLineIndex ?? ''}`;
    if (this.processedCandidates.has(candKey)) return;
    this.processedCandidates.add(candKey);

    // If remote description is not set yet, store in queue to prevent drop
    if (!this.pc.remoteDescription || !this.pc.remoteDescription.type) {
      console.log('[WebRTC]: Remote description not set yet. Queuing ICE candidate.');
      this.pendingCandidates.push(candidateData);
      return;
    }

    try {
      await this.pc.addIceCandidate(new RTCIceCandidate(candidateData));
      console.log('[WebRTC]: Remote ICE candidate added successfully.');
    } catch (iceErr) {
      console.warn('[WebRTC]: Error adding ICE candidate:', iceErr);
    }
  }

  /**
   * Drain and apply all queued candidates once remote description is set
   */
  private async drainPendingCandidates(): Promise<void> {
    if (!this.pc || !this.pc.remoteDescription || this.pendingCandidates.length === 0) return;
    console.log(`[WebRTC]: Draining ${this.pendingCandidates.length} queued ICE candidate(s)...`);
    const candidates = [...this.pendingCandidates];
    this.pendingCandidates = [];

    for (const cand of candidates) {
      try {
        await this.pc.addIceCandidate(new RTCIceCandidate(cand));
      } catch (err) {
        console.warn('[WebRTC]: Error adding queued candidate:', err);
      }
    }
  }

  /**
   * Initialize PeerConnection with standard STUN servers and local tracks
   */
  public async initialize(localStream: MediaStream, isVideoCall: boolean): Promise<void> {
    if (this.isDestroyed || this.pc) return;
    this.localStream = localStream;
    this.remoteStream = new MediaStream();

    console.log(`[WebRTC]: Initializing PeerConnection for call ${this.callId} (isCaller: ${this.isCaller})`);

    const iceServers = await fetchDynamicIceServers();
    if (this.isDestroyed || this.pc) return;

    this.pc = new RTCPeerConnection({
      iceServers,
      iceCandidatePoolSize: 10,
    });

    this.pc.onsignalingstatechange = () => {
      if (!this.pc || this.isDestroyed) return;
      if (this.pc.signalingState === 'stable' && this.pendingRenegotiation) {
        this.pendingRenegotiation = false;
        void this.triggerRenegotiation();
      }
    };

    // 1. Configure transceivers:
    // - Caller creates/binds audio & video sendrecv transceivers upfront so the initial SDP offer contains both m-lines cleanly.
    // - Callee MUST wait until setRemoteDescription(offer) associates the offered transceivers before binding local tracks;
    //   pre-allocating transceivers before setRemoteDescription causes unmatched/stopped m-lines on mobile Safari & Android Chrome (one-way audio/video).
    this.activeVideoTrack = localStream.getVideoTracks()[0] || null;
    if (this.isCaller) {
      await this.bindLocalTracksToTransceivers(true);
      this.configureAudioSenderBitrate();
    }

    // 2. Handle incoming remote tracks
    this.pc.ontrack = (event: RTCTrackEvent) => {
      console.log(`[WebRTC]: Remote track received: ${event.track.kind} (${event.track.id})`);

      if (!this.remoteStream.getTracks().some(t => t.id === event.track.id)) {
        this.remoteStream.addTrack(event.track);
      }

      const emitFreshStream = () => {
        if (this.isDestroyed) return;
        const liveTracks = this.remoteStream.getTracks().filter(t => t.readyState !== 'ended');
        this.callbacks.onRemoteStream(new MediaStream(liveTracks));
      };

      emitFreshStream();

      event.track.onunmute = () => {
        console.log(`[WebRTC]: Track ${event.track.id} unmuted!`);
        emitFreshStream();
      };
      event.track.onmute = () => {
        emitFreshStream();
      };
      event.track.onended = () => {
        this.remoteStream.removeTrack(event.track);
        emitFreshStream();
      };
    };

    // 3. Monitor connection states
    this.pc.onconnectionstatechange = () => {
      if (!this.pc || this.isDestroyed) return;
      console.log(`[WebRTC]: Connection state -> ${this.pc.connectionState}`);
      this.callbacks.onConnectionStateChange?.(this.pc.connectionState);

      if (this.pc.connectionState === 'connected') {
        this.iceRestartAttempts = 0;
        if (this.iceDisconnectTimer) {
          clearTimeout(this.iceDisconnectTimer);
          this.iceDisconnectTimer = null;
        }
      }

      if (this.pc.connectionState === 'failed') {
        console.warn('[WebRTC]: Connection failed, attempting ICE restart...');
        void this.attemptIceRestart();
      }
    };

    this.pc.oniceconnectionstatechange = () => {
      if (!this.pc || this.isDestroyed) return;
      console.log(`[WebRTC]: ICE connection state -> ${this.pc.iceConnectionState}`);
      this.callbacks.onIceConnectionStateChange?.(this.pc.iceConnectionState);

      if (this.pc.iceConnectionState === 'connected' || this.pc.iceConnectionState === 'completed') {
        this.iceRestartAttempts = 0;
        if (this.iceDisconnectTimer) {
          clearTimeout(this.iceDisconnectTimer);
          this.iceDisconnectTimer = null;
        }
      } else if (this.pc.iceConnectionState === 'disconnected') {
        if (!this.iceDisconnectTimer) {
          this.iceDisconnectTimer = setTimeout(() => {
            this.iceDisconnectTimer = null;
            if (
              this.pc &&
              !this.isDestroyed &&
              (this.pc.iceConnectionState === 'disconnected' || this.pc.iceConnectionState === 'failed')
            ) {
              this.attemptIceRestart();
            }
          }, 3500);
        }
      } else if (this.pc.iceConnectionState === 'failed') {
        this.attemptIceRestart();
      }
    };

    // 4. Handle local ICE candidates (primary fast WebSocket + optional Firestore backup)
    const myCandidateCollection = this.isCaller ? 'callerCandidates' : 'calleeCandidates';
    this.pc.onicecandidate = async (event: RTCPeerConnectionIceEvent) => {
      if (event.candidate && !this.isDestroyed) {
        const candidateJson = event.candidate.toJSON();
        this.emitWsSignal('ice', candidateJson);
        if (!this.callId.startsWith('ws_call_')) {
          try {
            await addDoc(collection(db, 'calls', this.callId, myCandidateCollection), candidateJson);
          } catch (err) {
            console.warn('[WebRTC]: Failed to save local ICE candidate to Firestore:', err);
          }
        }
      }
    };

    // 4b. Listen for real-time WebSocket call signals (sub-5ms offer/answer/ICE/renegotiate/screen_share)
    const unsubWsSignal = realtimeWsClient.on('call_signal', async msg => {
      if (this.isDestroyed || !this.pc || msg?.callId !== this.callId) return;
      if (!this.partnerUid && msg.fromUid) {
        this.partnerUid = msg.fromUid;
      }
      const { kind, payload } = msg;
      try {
        if (kind === 'offer' && !this.isCaller && payload?.sdp) {
          if (payload.sdp === this.lastAppliedOfferSdp && this.pc.localDescription?.sdp) {
            this.emitWsSignal('answer', {
              type: this.pc.localDescription.type,
              sdp: this.pc.localDescription.sdp,
            });
          } else if (this.pc.signalingState === 'stable' || !this.pc.remoteDescription) {
            await this.applyOffer({ type: (payload.type || 'offer') as RTCSdpType, sdp: payload.sdp });
          }
        } else if (kind === 'answer' && this.isCaller && payload?.sdp && payload.sdp !== this.lastAppliedAnswerSdp) {
          if (this.pc.signalingState === 'have-local-offer' || !this.pc.currentRemoteDescription) {
            this.lastAppliedAnswerSdp = payload.sdp;
            await this.pc.setRemoteDescription(new RTCSessionDescription(payload));
            await this.drainPendingCandidates();
          }
        } else if (kind === 'ice' && payload) {
          await this.addOrQueueIceCandidate(payload);
        } else if (kind === 'renegotiate' && this.isCaller) {
          if (this.pc.signalingState === 'stable') {
            await this.triggerRenegotiation();
          } else {
            this.pendingRenegotiation = true;
          }
        } else if (kind === 'screen_share') {
          this.callbacks.onRemoteScreenShareChange?.(Boolean(payload?.active));
        }
      } catch (wsErr) {
        console.warn('[WebRTC WS Signal Notice]:', wsErr);
      }
    });
    this.unsubs.push(unsubWsSignal);

    const unsubWsStatus = realtimeWsClient.on('call_status', msg => {
      if (this.isDestroyed || msg?.callId !== this.callId) return;
      if (msg.status) {
        this.callbacks.onCallStatusSignal?.(String(msg.status));
      }
      // Guarantee late-mounting callee receives Caller's current offer immediately upon accept
      if (
        msg.status === 'accepted' &&
        this.isCaller &&
        this.pc?.localDescription?.sdp &&
        !this.lastAppliedAnswerSdp
      ) {
        this.emitWsSignal('offer', {
          type: this.pc.localDescription.type,
          sdp: this.pc.localDescription.sdp,
        });
      }
    });
    this.unsubs.push(unsubWsStatus);

    const unsubWsAuth = realtimeWsClient.on('auth_ok', () => {
      if (this.isDestroyed || !this.pc) return;
      realtimeWsClient.send({ type: 'call_ready', callId: this.callId });
      if (this.isCaller && this.pc.localDescription?.sdp && !this.lastAppliedAnswerSdp) {
        this.emitWsSignal('offer', {
          type: this.pc.localDescription.type,
          sdp: this.pc.localDescription.sdp,
        });
      } else if (!this.isCaller && this.pc.localDescription?.sdp) {
        this.emitWsSignal('answer', {
          type: this.pc.localDescription.type,
          sdp: this.pc.localDescription.sdp,
        });
      }
    });
    this.unsubs.push(unsubWsAuth);

    await realtimeWsClient.waitForAuth(1500);
    if (this.isDestroyed || !this.pc) return;

    // 5. Start Negotiation
    if (this.isCaller) {
      await this.startCallerFlow(isVideoCall);
    } else {
      await this.startCalleeFlow();
    }

    // Request replay of any buffered WebSocket offer/ICE signals sent before modal mount
    realtimeWsClient.send({ type: 'call_ready', callId: this.callId });
  }

  /**
   * Bind local microphone & camera tracks onto PeerConnection transceivers safely.
   */
  private async bindLocalTracksToTransceivers(createIfMissing: boolean): Promise<void> {
    if (!this.pc || this.isDestroyed) return;

    const audioTrack = this.localStream?.getAudioTracks()[0] || null;
    const videoTrack = this.activeVideoTrack || this.localStream?.getVideoTracks()[0] || null;

    let audioTransceiver = this.pc
      .getTransceivers()
      .find(
        t =>
          t.sender !== this.screenAudioSender &&
          (t.receiver?.track?.kind === 'audio' || t.sender?.track?.kind === 'audio')
      );

    if (!audioTransceiver && createIfMissing) {
      audioTransceiver = this.pc.addTransceiver('audio', { direction: 'sendrecv' });
    }
    if (audioTransceiver) {
      if (audioTransceiver.direction !== 'sendrecv') {
        audioTransceiver.direction = 'sendrecv';
      }
      if (
        audioTrack &&
        (audioTransceiver.sender.track !== audioTrack ||
          audioTransceiver.sender.track.readyState === 'ended')
      ) {
        await audioTransceiver.sender
          .replaceTrack(audioTrack)
          .catch(e => console.warn('[WebRTC]: Replace audio track notice:', e));
      }
    }

    let videoTransceiver = this.pc
      .getTransceivers()
      .find(t => t.receiver?.track?.kind === 'video' || t.sender?.track?.kind === 'video');

    if (!videoTransceiver && createIfMissing) {
      videoTransceiver = this.pc.addTransceiver('video', { direction: 'sendrecv' });
    }
    if (videoTransceiver) {
      if (videoTransceiver.direction !== 'sendrecv') {
        videoTransceiver.direction = 'sendrecv';
      }
      if (
        videoTrack &&
        (videoTransceiver.sender.track !== videoTrack ||
          videoTransceiver.sender.track.readyState === 'ended')
      ) {
        await videoTransceiver.sender
          .replaceTrack(videoTrack)
          .catch(e => console.warn('[WebRTC]: Replace video track notice:', e));
      }
    }
  }

  private configureAudioSenderBitrate(): void {
    if (!this.pc || this.isDestroyed) return;
    const audioSender = this.pc
      .getSenders()
      .find(s => s !== this.screenAudioSender && s.track?.kind === 'audio');
    if (audioSender && typeof audioSender.setParameters === 'function') {
      try {
        const params = audioSender.getParameters();
        if (!params.encodings || params.encodings.length === 0) {
          params.encodings = [{}];
        }
        params.encodings[0].maxBitrate = 40000;
        audioSender.setParameters(params).catch(() => {});
      } catch (e) {
        console.warn('[WebRTC]: Audio sender bitrate configuration notice:', e);
      }
    }
  }

  /**
   * Optimize Opus SDP for speech clarity (in-band FEC, continuous audio transmission)
   */
  private optimizeSdpForSpeech(sdp: string): string {
    if (!sdp) return sdp;
    const lines = sdp.split('\r\n');
    let opusPt: string | null = null;

    for (const line of lines) {
      if (line.includes('a=rtpmap:') && line.toLowerCase().includes('opus/48000')) {
        const parts = line.split(' ')[0];
        opusPt = parts.split(':')[1];
        break;
      }
    }

    if (!opusPt) return sdp;

    const modified = lines.map(line => {
      if (line.startsWith(`a=fmtp:${opusPt}`)) {
        if (!line.includes('useinbandfec')) {
          return `${line};useinbandfec=1`;
        }
      }
      return line;
    });

    return modified.join('\r\n');
  }

  /**
   * Caller Flow: Create SDP Offer and wait for SDP Answer
   */
  private async startCallerFlow(isVideoCall: boolean): Promise<void> {
    if (!this.pc) return;

    try {
      const offer = await this.pc.createOffer({
        offerToReceiveAudio: true,
        offerToReceiveVideo: true, // Always negotiate video channel to allow dynamic screen sharing & camera upgrade
      });

      const optimizedSdp = this.optimizeSdpForSpeech(offer.sdp || '');
      const optimizedOffer = new RTCSessionDescription({ type: offer.type, sdp: optimizedSdp });
      await this.pc.setLocalDescription(optimizedOffer);

      this.emitWsSignal('offer', {
        type: optimizedOffer.type,
        sdp: optimizedOffer.sdp,
      });

      if (!this.callId.startsWith('ws_call_')) {
        const callRef = doc(db, 'calls', this.callId);
        // Keep initial 'incoming' status intact so callee's incoming subscription reliably fires
        try {
          await updateDoc(callRef, {
            offer: {
              type: optimizedOffer.type,
              sdp: optimizedOffer.sdp,
            },
            updatedAt: serverTimestamp(),
          });
          console.log('[WebRTC Caller]: Initial SDP Offer written to Firestore.');
        } catch (fsErr) {
          console.warn('[WebRTC Caller]: Firestore offer write notice (WS active):', fsErr);
        }

        // Listen for remote answer on the call doc (including re-negotiations)
        const unsubCall = onSnapshot(callRef, async (snapshot) => {
          if (!snapshot.exists() || this.isDestroyed || !this.pc) return;
          const data = snapshot.data();

          if (data?.answer?.sdp && data.answer.sdp !== this.lastAppliedAnswerSdp) {
            if (this.pc.signalingState === 'have-local-offer' || !this.pc.currentRemoteDescription) {
              this.lastAppliedAnswerSdp = data.answer.sdp;
              console.log('[WebRTC Caller]: Applying SDP Answer from callee...');
              try {
                const answerDesc = new RTCSessionDescription(data.answer);
                await this.pc.setRemoteDescription(answerDesc);
                await this.drainPendingCandidates();
                console.log('[WebRTC Caller]: Remote description set successfully.');
              } catch (descErr: any) {
                console.error('[WebRTC Caller]: Error setting remote description:', descErr);
              }
            }
          }

          // Callee requested dynamic track addition / renegotiation
          if (data?.renegotiateRequested && this.pc.signalingState === 'stable') {
            console.log('[WebRTC Caller]: Callee requested renegotiation. Creating updated offer...');
            try {
              const reOffer = await this.pc.createOffer({ offerToReceiveVideo: true, offerToReceiveAudio: true });
              const optimizedReSdp = this.optimizeSdpForSpeech(reOffer.sdp || '');
              const optimizedReOffer = new RTCSessionDescription({ type: reOffer.type, sdp: optimizedReSdp });
              await this.pc.setLocalDescription(optimizedReOffer);
              this.emitWsSignal('offer', {
                type: optimizedReOffer.type,
                sdp: optimizedReOffer.sdp,
              });
              await updateDoc(callRef, {
                offer: { type: optimizedReOffer.type, sdp: optimizedReOffer.sdp },
                renegotiateRequested: null,
                updatedAt: serverTimestamp(),
              }).catch(() => {});
            } catch (reErr) {
              console.warn('[WebRTC Caller]: Renegotiation offer error:', reErr);
            }
          }
        });
        this.unsubs.push(unsubCall);

        // Listen for callee's ICE candidates
        const calleeCandidatesCol = collection(db, 'calls', this.callId, 'calleeCandidates');
        const unsubCandidates = onSnapshot(calleeCandidatesCol, (snapshot) => {
          snapshot.docChanges().forEach(async (change) => {
            if (change.type === 'added' && this.pc && !this.isDestroyed) {
              const candidateData = change.doc.data();
              await this.addOrQueueIceCandidate(candidateData);
            }
          });
        });
        this.unsubs.push(unsubCandidates);
      }
    } catch (err: any) {
      console.error('[WebRTC Caller Flow Error]:', err);
      this.callbacks.onError?.(err);
    }
  }

  /**
   * Callee Flow: Read SDP Offer, set remote description, and create SDP Answer
   */
  private async startCalleeFlow(): Promise<void> {
    if (!this.pc) return;

    try {
      console.log('[WebRTC Callee]: Subscribing to SDP Offer updates from caller...');
      if (!this.callId.startsWith('ws_call_')) {
        const callRef = doc(db, 'calls', this.callId);

        // Subscribe to caller's offer updates (initial offer + dynamic screen share / video offers)
        const unsubOffer = onSnapshot(callRef, async (snapshot) => {
          if (!snapshot.exists() || this.isDestroyed || !this.pc) return;
          const data = snapshot.data();
          const offer = data?.offer;

          if (offer?.sdp && offer.sdp !== this.lastAppliedOfferSdp) {
            if (this.pc.signalingState === 'stable' || !this.pc.remoteDescription) {
              console.log('[WebRTC Callee]: Applying new SDP Offer from caller...');
              await this.applyOffer({ type: offer.type as RTCSdpType, sdp: offer.sdp });
            }
          }
        });
        this.unsubs.push(unsubOffer);

        // Immediate check in case caller already wrote initial offer before snapshot attached
        getDoc(callRef).then(async (snap) => {
          if (!snap.exists() || this.isDestroyed || !this.pc) return;
          const offer = snap.data()?.offer;
          if (offer?.sdp && offer.sdp !== this.lastAppliedOfferSdp) {
            if (this.pc.signalingState === 'stable' || !this.pc.remoteDescription) {
              await this.applyOffer({ type: offer.type as RTCSdpType, sdp: offer.sdp });
            }
          }
        }).catch(() => {});

        // Listen for caller's ICE candidates
        const callerCandidatesCol = collection(db, 'calls', this.callId, 'callerCandidates');
        const unsubCandidates = onSnapshot(callerCandidatesCol, (snapshot) => {
          snapshot.docChanges().forEach(async (change) => {
            if (change.type === 'added' && this.pc && !this.isDestroyed) {
              const candidateData = change.doc.data();
              await this.addOrQueueIceCandidate(candidateData);
            }
          });
        });
        this.unsubs.push(unsubCandidates);
      }
    } catch (err: any) {
      console.error('[WebRTC Callee Flow Error]:', err);
      this.callbacks.onError?.(err);
    }
  }

  public async applyOffer(offer: { type: RTCSdpType; sdp: string }): Promise<void> {
    if (!this.pc || this.isDestroyed || !offer?.sdp) return;
    if (offer.sdp === this.lastAppliedOfferSdp) {
      if (this.pc.localDescription?.sdp) {
        this.emitWsSignal('answer', {
          type: this.pc.localDescription.type,
          sdp: this.pc.localDescription.sdp,
        });
      }
      return;
    }
    this.lastAppliedOfferSdp = offer.sdp;

    console.log('[WebRTC Callee]: Setting remote description from SDP Offer...');
    await this.pc.setRemoteDescription(new RTCSessionDescription(offer));
    await this.drainPendingCandidates();

    // Bind local mic & video tracks onto the negotiated remote-offer transceivers AFTER setRemoteDescription
    await this.bindLocalTracksToTransceivers(false);
    this.configureAudioSenderBitrate();

    console.log('[WebRTC Callee]: Creating SDP Answer...');
    const answer = await this.pc.createAnswer();
    const optimizedSdp = this.optimizeSdpForSpeech(answer.sdp || '');
    const optimizedAnswer = new RTCSessionDescription({ type: answer.type, sdp: optimizedSdp });
    await this.pc.setLocalDescription(optimizedAnswer);

    this.emitWsSignal('answer', {
      type: optimizedAnswer.type,
      sdp: optimizedAnswer.sdp,
    });

    const callRef = doc(db, 'calls', this.callId);
    const answerUpdate: Record<string, any> = {
      answer: {
        type: optimizedAnswer.type,
        sdp: optimizedAnswer.sdp,
      },
      updatedAt: serverTimestamp(),
    };
    if (!this.hasAnsweredOnce) {
      this.hasAnsweredOnce = true;
      answerUpdate.status = 'accepted';
      answerUpdate.startedAt = serverTimestamp();
    }
    if (!this.callId.startsWith('ws_call_')) {
      try {
        await updateDoc(callRef, answerUpdate);
        console.log('[WebRTC Callee]: SDP Answer written to Firestore.');
      } catch (fsErr) {
        console.warn('[WebRTC Callee]: Firestore answer write notice (WS active):', fsErr);
      }
    }
  }


  /**
   * Fetch live WebRTC audio diagnostic statistics
   */
  public async getAudioStats(): Promise<{
    bitrateKbps: number;
    packetLossPct: number;
    jitterMs: number;
    rttMs: number;
    codec: string;
  } | null> {
    if (!this.pc) return null;
    try {
      const stats = await this.pc.getStats();
      let bitrateKbps = 32;
      let packetLossPct = 0;
      let jitterMs = 0;
      let rttMs = 0;
      let codec = 'Opus 48kHz';

      stats.forEach(report => {
        if (report.type === 'inbound-rtp' && report.kind === 'audio') {
          if (typeof report.bytesReceived === 'number') {
            const now = Date.now();
            if (this.lastAudioStatsAt > 0 && now > this.lastAudioStatsAt) {
              const deltaBytes = Math.max(0, report.bytesReceived - this.lastAudioStatsBytes);
              const deltaSecs = (now - this.lastAudioStatsAt) / 1000;
              if (deltaSecs > 0) {
                bitrateKbps = Math.round((deltaBytes * 8) / (deltaSecs * 1000));
              }
            }
            this.lastAudioStatsBytes = report.bytesReceived;
            this.lastAudioStatsAt = now;
          }
          if (typeof report.packetsLost === 'number' && typeof report.packetsReceived === 'number') {
            const total = report.packetsLost + report.packetsReceived;
            packetLossPct = total > 0 ? Math.round((report.packetsLost / total) * 100) : 0;
          }
          if (typeof report.jitter === 'number') {
            jitterMs = Math.round(report.jitter * 1000);
          }
        }
        if (report.type === 'candidate-pair' && report.state === 'succeeded') {
          if (typeof report.currentRoundTripTime === 'number') {
            rttMs = Math.round(report.currentRoundTripTime * 1000);
          }
        }
      });

      return { bitrateKbps, packetLossPct, jitterMs, rttMs, codec };
    } catch {
      return null;
    }
  }

  /**
   * Attempt ICE restart upon connection recovery (capped with cooldown to avoid infinite offer loops)
   */
  private async attemptIceRestart(): Promise<void> {
    if (!this.pc || this.isDestroyed) return;
    if (!this.isCaller) {
      // Callee cannot issue offer without caller; notify caller/relay layer on failure
      this.callbacks.onError?.(new Error('Peer connection ICE negotiation failed (callee).'));
      return;
    }
    const now = Date.now();
    if (now - this.lastIceRestartAt < 2500) return;
    if (this.iceRestartAttempts >= this.maxIceRestartAttempts) {
      this.callbacks.onError?.(
        new Error('Peer connection ICE negotiation failed after maximum restart attempts (TURN relay may be required).')
      );
      return;
    }
    this.iceRestartAttempts += 1;
    this.lastIceRestartAt = now;
    try {
      console.log(`[WebRTC]: Initiating ICE restart offer (${this.iceRestartAttempts}/${this.maxIceRestartAttempts})...`);
      const offer = await this.pc.createOffer({ iceRestart: true });
      await this.pc.setLocalDescription(offer);
      this.emitWsSignal('offer', { type: offer.type, sdp: offer.sdp });
      if (!this.callId.startsWith('ws_call_')) {
        await updateDoc(doc(db, 'calls', this.callId), {
          offer: { type: offer.type, sdp: offer.sdp },
          updatedAt: serverTimestamp(),
        }).catch(() => {});
      }
    } catch (err) {
      console.warn('[WebRTC]: ICE restart failed:', err);
      this.callbacks.onError?.(err instanceof Error ? err : new Error('ICE restart failed.'));
    }
  }

  /**
   * Toggle local audio mute
   */
  public setAudioEnabled(enabled: boolean): void {
    if (this.localStream) {
      this.localStream.getAudioTracks().forEach(track => {
        track.enabled = enabled;
      });
    }
  }

  /**
   * Toggle local video
   */
  public setVideoEnabled(enabled: boolean): void {
    if (this.localStream) {
      this.localStream.getVideoTracks().forEach(track => {
        track.enabled = enabled;
      });
    }
  }

  /**
   * Replace or add active video track (e.g. camera flip, camera upgrade, or screen sharing)
   * Forces transceiver direction = 'sendrecv' and renegotiates if needed so RTP frames always transmit.
   */
  public async replaceVideoTrack(newTrack: MediaStreamTrack | null): Promise<void> {
    this.activeVideoTrack = newTrack;
    if (!this.pc || this.isDestroyed) return;

    const videoTransceiver = this.pc.getTransceivers().find(
      t => t.receiver.track.kind === 'video' || t.sender.track?.kind === 'video'
    );

    let needsRenegotiation = false;

    if (videoTransceiver) {
      const hadPreviousTrack = Boolean(videoTransceiver.sender.track);
      console.log(`[WebRTC]: Replacing active video track on transceiver sender with ${newTrack ? newTrack.id : 'null'}`);
      if (newTrack && videoTransceiver.direction !== 'sendrecv') {
        videoTransceiver.direction = 'sendrecv';
      }
      await videoTransceiver.sender.replaceTrack(newTrack);
      const curDir = videoTransceiver.currentDirection;
      if (newTrack && ((curDir !== 'sendrecv' && curDir !== 'sendonly') || !hadPreviousTrack)) {
        needsRenegotiation = true;
      }
    } else if (newTrack && (this.isCaller || this.pc.remoteDescription)) {
      console.log(`[WebRTC]: Adding new video track to peer connection (${newTrack.id})`);
      const stream = this.localStream || new MediaStream([newTrack]);
      this.pc.addTrack(newTrack, stream);
      needsRenegotiation = true;
    }

    if (needsRenegotiation) {
      if (this.pc.signalingState === 'stable') {
        await this.triggerRenegotiation();
      } else {
        this.pendingRenegotiation = true;
      }
    }
  }

  /**
   * Replace or bind an audio microphone track after initial receive-only connection or retry.
   */
  public async replaceAudioTrack(newTrack: MediaStreamTrack | null): Promise<void> {
    if (!this.pc || this.isDestroyed) return;
    if (newTrack) {
      if (!this.localStream) {
        this.localStream = new MediaStream([newTrack]);
      } else if (!this.localStream.getAudioTracks().some(t => t.id === newTrack.id)) {
        this.localStream.addTrack(newTrack);
      }
    }

    const audioTransceiver = this.pc.getTransceivers().find(
      t =>
        (t.receiver.track.kind === 'audio' || t.sender.track?.kind === 'audio') &&
        t.sender !== this.screenAudioSender
    );

    let needsRenegotiation = false;
    if (audioTransceiver) {
      const hadPreviousTrack = Boolean(audioTransceiver.sender.track);
      if (newTrack && audioTransceiver.direction !== 'sendrecv') {
        audioTransceiver.direction = 'sendrecv';
      }
      await audioTransceiver.sender.replaceTrack(newTrack);
      this.configureAudioSenderBitrate();
      const curDir = audioTransceiver.currentDirection;
      if (newTrack && ((curDir !== 'sendrecv' && curDir !== 'sendonly') || !hadPreviousTrack)) {
        needsRenegotiation = true;
      }
    } else if (newTrack && (this.isCaller || this.pc.remoteDescription)) {
      const stream = this.localStream || new MediaStream([newTrack]);
      this.pc.addTrack(newTrack, stream);
      this.configureAudioSenderBitrate();
      needsRenegotiation = true;
    }

    if (needsRenegotiation) {
      if (this.pc.signalingState === 'stable') {
        await this.triggerRenegotiation();
      } else {
        this.pendingRenegotiation = true;
      }
    }
  }

  /**
   * Publish or clear an optional Screen System Audio track via a dedicated secondary audio sender
   * so microphone audio remains cleanly separated.
   */
  public async setScreenShareAudioTrack(audioTrack: MediaStreamTrack | null): Promise<void> {
    if (!this.pc || this.isDestroyed) return;

    if (this.screenAudioSender) {
      await this.screenAudioSender.replaceTrack(audioTrack).catch(() => {});
      return;
    }

    if (!audioTrack) return;

    const transceiver = this.pc.addTransceiver(audioTrack, {
      direction: 'sendonly',
      streams: [new MediaStream([audioTrack])],
    });
    this.screenAudioSender = transceiver.sender;
    if (this.pc.signalingState === 'stable') {
      await this.triggerRenegotiation();
    } else {
      this.pendingRenegotiation = true;
    }
  }

  private async triggerRenegotiation(): Promise<void> {
    if (!this.pc || this.isDestroyed || this.pc.signalingState !== 'stable') return;
    if (this.isCaller) {
      try {
        const offer = await this.pc.createOffer({ offerToReceiveVideo: true, offerToReceiveAudio: true });
        const optimizedSdp = this.optimizeSdpForSpeech(offer.sdp || '');
        const optimizedOffer = new RTCSessionDescription({ type: offer.type, sdp: optimizedSdp });
        await this.pc.setLocalDescription(optimizedOffer);
        this.emitWsSignal('offer', { type: optimizedOffer.type, sdp: optimizedOffer.sdp });
        if (!this.callId.startsWith('ws_call_')) {
          await updateDoc(doc(db, 'calls', this.callId), {
            offer: { type: optimizedOffer.type, sdp: optimizedOffer.sdp },
            updatedAt: serverTimestamp(),
          }).catch(() => {});
        }
      } catch (err) {
        console.warn('[WebRTC]: Re-offer notice during track addition:', err);
      }
    } else {
      this.emitWsSignal('renegotiate', { requestedAt: Date.now() });
      if (!this.callId.startsWith('ws_call_')) {
        try {
          await updateDoc(doc(db, 'calls', this.callId), {
            renegotiateRequested: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          console.warn('[WebRTC]: Callee renegotiate request notice:', err);
        }
      }
    }
  }

  /**
   * Clean up all tracks, peer connection, and listeners
   */
  public destroy(): void {
    this.isDestroyed = true;
    if (this.iceDisconnectTimer) {
      clearTimeout(this.iceDisconnectTimer);
      this.iceDisconnectTimer = null;
    }
    console.log(`[WebRTC]: Cleaning up call manager for ${this.callId}`);

    this.unsubs.forEach(unsub => {
      try { unsub(); } catch {}
    });
    this.unsubs = [];

    if (this.pc) {
      try {
        this.pc.close();
      } catch (err) {
        console.warn('[WebRTC]: Error closing PeerConnection:', err);
      }
      this.pc = null;
    }

    this.screenAudioSender = null;
    this.activeVideoTrack = null;
    this.pendingCandidates = [];
    this.processedCandidates.clear();
    this.lastAppliedAnswerSdp = '';
    this.lastAppliedOfferSdp = '';

    if (this.localStream) {
      this.localStream.getTracks().forEach(track => {
        try { track.stop(); } catch {}
      });
      this.localStream = null;
    }

    if (this.remoteStream && typeof this.remoteStream.getTracks === 'function') {
      this.remoteStream.getTracks().forEach(track => {
        try {
          track.onunmute = null;
          track.onmute = null;
          track.onended = null;
          track.stop();
        } catch {}
      });
    }
  }
}
