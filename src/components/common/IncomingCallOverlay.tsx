import React, { useEffect, useState, useRef } from 'react';
import { Phone, PhoneOff, Video, X, Shield } from 'lucide-react';
import { FirestoreCall, respondToCall } from '../../lib/callService';
import { Avatar } from './Avatar';
import {
  useUsersLiveMap,
  resolveLiveAvatarUrl,
  resolveLiveDisplayName,
} from '../../hooks/useUserPresence';

interface IncomingCallOverlayProps {
  call: FirestoreCall;
  onAccept: (call: FirestoreCall) => void;
  onDecline: () => void;
}

export const IncomingCallOverlay: React.FC<IncomingCallOverlayProps> = ({
  call,
  onAccept,
  onDecline,
}) => {
  const [ringingTime, setRingingTime] = useState(0);
  const ringAudioCtxRef = useRef<AudioContext | null>(null);
  const ringIntervalRef = useRef<any>(null);
  const liveCallerMap = useUsersLiveMap(call.callerUid ? [call.callerUid] : []);
  const callerAvatar = resolveLiveAvatarUrl(liveCallerMap, call.callerUid, call.callerAvatar);
  const callerName = resolveLiveDisplayName(liveCallerMap, call.callerUid, call.callerName);

  // Web Audio WhatsApp-style incoming chime (initialized ONCE per call)
  useEffect(() => {
    setRingingTime(0);
    let cancelled = false;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        ringAudioCtxRef.current = ctx;
        if (ctx.state === 'suspended') {
          ctx.resume().catch(() => {});
        }
        const playChime = () => {
          if (cancelled || !ringAudioCtxRef.current || ringAudioCtxRef.current.state === 'closed') return;
          if (ringAudioCtxRef.current.state === 'suspended') {
            ringAudioCtxRef.current.resume().catch(() => {});
          }
          const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
          notes.forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.value = freq;
            gain.gain.setValueAtTime(0.12, ctx.currentTime + idx * 0.12);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.12 + 0.35);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(ctx.currentTime + idx * 0.12);
            osc.stop(ctx.currentTime + idx * 0.12 + 0.35);
          });
        };
        playChime();
        ringIntervalRef.current = setInterval(playChime, 2200);
      }
    } catch {}

    const timer = setInterval(() => {
      setRingingTime(prev => prev + 1);
    }, 1000);

    return () => {
      cancelled = true;
      clearInterval(timer);
      if (ringIntervalRef.current) {
        clearInterval(ringIntervalRef.current);
        ringIntervalRef.current = null;
      }
      if (ringAudioCtxRef.current) {
        try {
          if (ringAudioCtxRef.current.state !== 'closed') {
            ringAudioCtxRef.current.close();
          }
        } catch {}
        ringAudioCtxRef.current = null;
      }
    };
  }, [call.id]);

  // Auto-decline cleanly at 35 seconds without recreating AudioContext
  useEffect(() => {
    if (ringingTime >= 35) {
      handleDecline();
    }
  }, [ringingTime]);

  const stopTone = () => {
    if (ringIntervalRef.current) {
      clearInterval(ringIntervalRef.current);
      ringIntervalRef.current = null;
    }
    if (ringAudioCtxRef.current) {
      try {
        if (ringAudioCtxRef.current.state !== 'closed') {
          ringAudioCtxRef.current.close();
        }
      } catch {}
      ringAudioCtxRef.current = null;
    }
  };

  const handleAccept = async () => {
    stopTone();
    await respondToCall(call.id, 'accepted', call.callerUid);
    onAccept(call);
  };

  const handleDecline = async () => {
    stopTone();
    await respondToCall(call.id, 'declined', call.callerUid);
    onDecline();
  };

  return (
    <div className="fixed inset-0 z-[2999] flex flex-col justify-between items-center bg-linear-to-b from-[#111B21] via-[#0B141A] to-[#0A1014] text-white p-5 sm:p-12 pt-safe pb-safe animate-in fade-in duration-300 select-none">
      {/* Top Header */}
      <div className="w-full max-w-md flex items-center justify-between pt-3 gap-2">
        <div className="flex items-center gap-1.5 text-xs text-white/70 font-semibold min-w-0">
          <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="truncate">NixTalk Call · End-to-end encrypted</span>
        </div>
        <button
          type="button"
          onClick={handleDecline}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition-colors cursor-pointer shrink-0"
          aria-label="Decline call"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Centered Caller Info with Pulsating Rings */}
      <div className="w-full max-w-sm flex flex-col items-center text-center space-y-6">
        <div className="relative flex items-center justify-center">
          <div className="absolute w-48 h-48 rounded-full bg-emerald-500/15 animate-ping" />
          <div className="absolute w-40 h-40 rounded-full border border-emerald-500/30 scale-125 animate-pulse" />
          <Avatar
            src={callerAvatar}
            name={callerName}
            size="xl"
            isSpeaking={true}
          />
        </div>

        <div className="space-y-1.5 px-2">
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight break-words">
            {callerName}
          </h2>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold">
            {call.type === 'video' ? <Video className="w-3.5 h-3.5" /> : <Phone className="w-3.5 h-3.5" />}
            <span>Incoming {call.type === 'video' ? 'Video' : 'Voice'} Call</span>
          </div>
        </div>
      </div>

      {/* Action Buttons: Decline (Red) and Accept (Green) */}
      <div className="w-full max-w-xs flex items-center justify-around pb-6 sm:pb-8">
        <div className="flex flex-col items-center gap-2.5">
          <button
            type="button"
            onClick={handleDecline}
            className="w-16 h-16 rounded-full bg-rose-600 hover:bg-rose-500 text-white flex items-center justify-center shadow-xl shadow-rose-600/40 transition-transform active:scale-90 cursor-pointer"
            title="Decline Call"
          >
            <PhoneOff className="w-7 h-7" />
          </button>
          <span className="text-xs font-semibold text-rose-300">Decline</span>
        </div>

        <div className="flex flex-col items-center gap-2.5">
          <button
            type="button"
            onClick={handleAccept}
            className="w-16 h-16 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center shadow-xl shadow-[#25D366]/40 transition-transform active:scale-90 cursor-pointer animate-bounce"
            title="Accept Call"
          >
            {call.type === 'video' ? <Video className="w-7 h-7" /> : <Phone className="w-7 h-7" />}
          </button>
          <span className="text-xs font-semibold text-emerald-300">Accept</span>
        </div>
      </div>
    </div>
  );
};
