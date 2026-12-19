import React, { useEffect, useState } from 'react';
import {
  subscribeUserRoomInvitations,
  respondToRoomInvitation,
  RoomInvitation,
} from '../../lib/voiceRoomService';
import { Radio, Users, Check, X, Clock, Sparkles, Handshake, PhoneCall } from 'lucide-react';
import { Avatar } from './Avatar';
import {
  useUsersLiveMap,
  resolveLiveAvatarUrl,
  resolveLiveDisplayName,
} from '../../hooks/useUserPresence';

interface RoomInvitationsBannerProps {
  currentUserId: string;
  onAcceptRoom: (roomId: string) => void;
}

export const RoomInvitationsBanner: React.FC<RoomInvitationsBannerProps> = ({
  currentUserId,
  onAcceptRoom,
}) => {
  const [invitations, setInvitations] = useState<RoomInvitation[]>([]);
  const [now, setNow] = useState<number>(Date.now());

  useEffect(() => {
    if (!currentUserId || currentUserId === 'user_current') {
      setInvitations([]);
      return;
    }

    const unsubscribe = subscribeUserRoomInvitations(currentUserId, invs => {
      setInvitations(invs);
    });

    return () => unsubscribe();
  }, [currentUserId]);

  // Live timer tick every second for progress/time remaining
  useEffect(() => {
    if (invitations.length === 0) return;
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, [invitations.length]);

  const senderUids = React.useMemo(
    () => (invitations[0]?.senderUid ? [invitations[0].senderUid] : []),
    [invitations]
  );
  const liveSenderMap = useUsersLiveMap(senderUids);

  if (invitations.length === 0) return null;

  const currentInvite = invitations[0];
  const senderAvatar = resolveLiveAvatarUrl(liveSenderMap, currentInvite.senderUid, currentInvite.senderAvatar);
  const senderName = resolveLiveDisplayName(liveSenderMap, currentInvite.senderUid, currentInvite.senderName);
  const remainingMs = Math.max(0, currentInvite.expiresAt - now);
  const remainingSeconds = Math.ceil(remainingMs / 1000);
  
  // Auto-decline if expired locally to avoid stale UI
  if (remainingSeconds <= 0 && invitations.length > 0) {
    // Optionally trigger a silent decline or just wait for Firestore sync
  }

  const progressPercent = Math.min(100, Math.max(0, (remainingMs / 120000) * 100));

  const handleAccept = async () => {
    await respondToRoomInvitation(currentUserId, currentInvite.id, 'accepted');
    onAcceptRoom(currentInvite.roomId);
  };

  const handleDecline = async () => {
    await respondToRoomInvitation(currentUserId, currentInvite.id, 'declined');
  };

  const isHandshake = currentInvite.role === 'handshake';

  return (
    <div className="fixed top-0 left-0 right-0 z-[1000] p-2 pt-safe sm:p-4 pointer-events-none flex justify-center">
      <div className="w-full max-w-2xl pointer-events-auto bg-slate-900/90 dark:bg-indigo-950/90 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl overflow-hidden animate-in slide-in-from-top duration-500 ease-out">
        <div className="relative px-4 py-3 sm:px-6 sm:py-4">
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Avatar / Icon Section */}
            <div className="relative shrink-0">
              <Avatar src={senderAvatar} name={senderName} size="md" />
              <div className={`absolute -bottom-1 -right-1 p-1.5 rounded-full text-white shadow-md ${isHandshake ? 'bg-amber-500' : 'bg-emerald-500'}`}>
                {isHandshake ? <Handshake className="w-3 h-3" /> : <Radio className="w-3 h-3 animate-pulse" />}
              </div>
            </div>

            {/* Content Section */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wider uppercase flex items-center gap-1.5 ${isHandshake ? 'bg-amber-500/20 text-amber-300' : 'bg-indigo-500/20 text-indigo-200'}`}>
                  {isHandshake ? <Sparkles className="w-3 h-3" /> : <Users className="w-3 h-3" />}
                  {isHandshake ? 'Handshake Request' : 'Room Invitation'}
                </span>
                {invitations.length > 1 && (
                  <span className="text-[10px] font-bold text-slate-400 bg-white/5 px-2 py-0.5 rounded-full">
                    +{invitations.length - 1} more
                  </span>
                )}
              </div>

              <h3 className="text-sm sm:text-base font-bold text-white truncate leading-tight">
                <span className="text-indigo-300">{senderName}</span>
                {isHandshake ? ' wants to connect with you' : ' invited you to join'}
              </h3>
              
              {!isHandshake && (
                <p className="text-xs text-slate-300 font-medium truncate mt-0.5">
                  "{currentInvite.roomTitle}"
                </p>
              )}
              
              {currentInvite.roomTopic && !isHandshake && (
                <p className="text-[10px] text-slate-400 italic truncate mt-0.5">
                  Topic: {currentInvite.roomTopic}
                </p>
              )}
            </div>

            {/* Timer & Actions Desktop */}
            <div className="hidden sm:flex flex-col items-end gap-2">
              <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-black/30 border border-white/10">
                <Clock className="w-3 h-3 text-amber-400" />
                <span className="text-xs font-mono font-bold text-white leading-none">{remainingSeconds}s</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleDecline}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-bold transition-all border border-white/10 active:scale-95 cursor-pointer"
                >
                  Decline
                </button>
                <button
                  onClick={handleAccept}
                  className="px-5 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-black transition-all shadow-lg shadow-indigo-500/25 active:scale-95 cursor-pointer"
                >
                  {isHandshake ? 'Accept Request' : 'Join Room'}
                </button>
              </div>
            </div>
          </div>

          {/* Actions Mobile */}
          <div className="flex sm:hidden items-center gap-2 mt-3 pt-3 border-t border-white/10">
             <div className="flex items-center gap-1.5 px-2.5 min-h-[44px] rounded-lg bg-black/30 flex-shrink-0">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-xs font-mono font-bold text-white">{remainingSeconds}s</span>
              </div>
              <button
                onClick={handleDecline}
                className="flex-1 min-h-[44px] py-2 rounded-xl bg-white/5 text-white text-xs font-bold border border-white/10 cursor-pointer"
              >
                Decline
              </button>
              <button
                onClick={handleAccept}
                className="flex-[1.5] min-h-[44px] py-2 rounded-xl bg-indigo-500 text-white text-xs font-black shadow-lg shadow-indigo-500/25 cursor-pointer"
              >
                {isHandshake ? 'Accept' : 'Join Room'}
              </button>
          </div>
        </div>

        {/* Bottom Progress Bar */}
        <div className="h-1 w-full bg-white/5">
          <div
            className={`h-full transition-all duration-1000 ease-linear ${remainingSeconds < 10 ? 'bg-rose-500' : 'bg-indigo-400'}`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
};
