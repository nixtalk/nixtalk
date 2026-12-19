import React from 'react';
import { Radio, Lock, Users, Calendar, Bell, BellOff, UserPlus, UserCheck, Info } from 'lucide-react';
import { Avatar } from '../common/Avatar';
import { Button } from '../common/Button';
import { formatScheduledRoomTimes } from '../../lib/voiceRoomService';

interface RoomPreviewCardProps {
  room: {
    id: string;
    title: string;
    topic?: string;
    language: string;
    languageFlag?: string;
    category?: string;
    level?: string;
    visibility?: 'public' | 'followers_only' | 'private';
    hostUserId: string;
    hostName: string;
    hostAvatar?: string;
    participantsCount: number;
    maxParticipants: number;
    speakerUids?: string[];
    speakersCount?: number;
    status?: string;
    scheduledStartTime?: string;
    scheduledTimeZone?: string;
    interestedUids?: string[];
    interestedCount?: number;
    isInterested?: boolean;
    isHostFollowed?: boolean;
  };
  liveHostName: string;
  liveHostAvatar?: string;
  isHostOnline: boolean;
  currentUserId?: string;
  onJoinRoom: (roomId: string) => void;
  onViewDetails?: (room: any) => void;
  onToggleReminder?: (room: any, nextInterested: boolean) => void;
  isInterested?: boolean;
  isReminderSubmitting?: boolean;
  isHostFollowed?: boolean;
  onFollowHost?: (hostUid: string, hostName: string, hostAvatar?: string, currentlyFollowing?: boolean) => void;
  isFollowSubmitting?: boolean;
  isScheduled?: boolean;
}

export const RoomPreviewCard: React.FC<RoomPreviewCardProps> = ({
  room,
  liveHostName,
  liveHostAvatar,
  isHostOnline,
  currentUserId,
  onJoinRoom,
  onViewDetails,
  onToggleReminder,
  isInterested,
  isReminderSubmitting = false,
  isHostFollowed,
  onFollowHost,
  isFollowSubmitting = false,
  isScheduled = false,
}) => {
  const speakersCount =
    typeof room.speakersCount === 'number'
      ? room.speakersCount
      : Array.isArray(room.speakerUids)
      ? room.speakerUids.length
      : 1;
  const maxP = room.maxParticipants || 25;
  const participants = room.participantsCount || 1;
  const isFull = !isScheduled && participants >= maxP;
  const isOwnRoom = Boolean(currentUserId && room.hostUserId === currentUserId);

  const effectiveInterested =
    typeof isInterested === 'boolean'
      ? isInterested
      : Boolean(
          room.isInterested ??
            (currentUserId && Array.isArray(room.interestedUids)
              ? room.interestedUids.includes(currentUserId)
              : false)
        );
  const interestedCount =
    typeof room.interestedCount === 'number'
      ? room.interestedCount
      : Array.isArray(room.interestedUids)
      ? room.interestedUids.length
      : 0;
  const effectiveFollowingHost =
    typeof isHostFollowed === 'boolean' ? isHostFollowed : Boolean(room.isHostFollowed);

  const formattedTime = isScheduled
    ? formatScheduledRoomTimes(room.scheduledStartTime, room.scheduledTimeZone)
    : null;

  return (
    <article className="flex flex-col justify-between p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] hover:border-[#7655F6]/50 transition-colors gap-3">
      <div className="space-y-1.5 min-w-0">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-[#25213D] dark:text-slate-200 truncate">
            {room.languageFlag || '🌐'} {room.language}
            {room.level ? <span className="text-slate-400"> · {room.level}</span> : null}
            {room.category ? (
              <>
                <span className="text-slate-400"> · </span>
                <span className="text-[#7655F6] dark:text-[#A085FF]">{room.category}</span>
              </>
            ) : null}
          </span>

          {isScheduled ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400 shrink-0">
              <Calendar className="w-3 h-3" />
              Scheduled
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#24C58A] shrink-0">
              <Radio className="w-3 h-3" />
              LIVE
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onViewDetails?.(room)}
          className={`text-left w-full min-w-0 ${onViewDetails ? 'cursor-pointer group' : 'cursor-default'}`}
        >
          <h3 className="text-sm sm:text-[15px] font-bold text-[#25213D] dark:text-white tracking-tight line-clamp-1 group-hover:text-[#7655F6] dark:group-hover:text-[#A085FF] transition-colors">
            {room.title}
          </h3>
          {room.topic && (
            <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
              {room.topic}
            </p>
          )}
        </button>

        {isScheduled && formattedTime && (
          <div className="text-[11px] text-slate-600 dark:text-slate-300 space-y-0.5 pt-0.5 tabular-nums">
            <div className="font-semibold text-[#25213D] dark:text-slate-100">
              {formattedTime.localLabel}
            </div>
            {formattedTime.showHostZone && formattedTime.hostLabel && (
              <div className="text-slate-500 dark:text-slate-400">
                Host time: {formattedTime.hostLabel}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-2.5 pt-2.5 border-t border-slate-100 dark:border-[#2B2363]">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <Avatar
            src={liveHostAvatar || room.hostAvatar || ''}
            name={liveHostName}
            size="xs"
            isOnline={isHostOnline}
          />
          <div className="min-w-0 flex-1">
            <div className="text-xs font-semibold text-[#25213D] dark:text-white truncate flex items-center gap-1">
              <span className="truncate">{liveHostName}</span>
              {room.visibility === 'followers_only' && (
                <Lock className="w-3 h-3 text-slate-400 shrink-0" aria-label="Followers only" />
              )}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums flex items-center gap-1">
              <Users className="w-3 h-3 shrink-0" />
              <span className="truncate">
                {isScheduled
                  ? `${interestedCount} interested`
                  : `${participants}/${maxP} · ${speakersCount} speaking`}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {!isOwnRoom && onFollowHost && (
            <button
              type="button"
              disabled={isFollowSubmitting}
              onClick={() =>
                onFollowHost(room.hostUserId, liveHostName, liveHostAvatar, effectiveFollowingHost)
              }
              aria-label={
                effectiveFollowingHost ? `Unfollow host ${liveHostName}` : `Follow host ${liveHostName}`
              }
              title={effectiveFollowingHost ? 'Following host' : 'Follow host'}
              className={`min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                effectiveFollowingHost
                  ? 'border-[#7655F6]/40 bg-[#F5F3FF] dark:bg-[#7655F6]/15 text-[#7655F6] dark:text-[#A085FF]'
                  : 'border-slate-200 dark:border-[#2B2363] text-slate-500 hover:text-[#7655F6] hover:border-[#7655F6]/50'
              }`}
            >
              {effectiveFollowingHost ? (
                <UserCheck className="w-4 h-4" />
              ) : (
                <UserPlus className="w-4 h-4" />
              )}
            </button>
          )}

          {onViewDetails && (
            <button
              type="button"
              onClick={() => onViewDetails(room)}
              aria-label={`View details for ${room.title}`}
              title="Room details"
              className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] rounded-xl border border-slate-200 dark:border-[#2B2363] text-slate-500 hover:text-[#7655F6] hover:border-[#7655F6]/50 flex items-center justify-center transition-colors cursor-pointer"
            >
              <Info className="w-4 h-4" />
            </button>
          )}

          {isScheduled ? (
            onToggleReminder ? (
              <Button
                type="button"
                variant={effectiveInterested ? 'primary' : 'outline'}
                size="sm"
                isLoading={isReminderSubmitting}
                leftIcon={
                  effectiveInterested ? (
                    <BellOff className="w-3.5 h-3.5" />
                  ) : (
                    <Bell className="w-3.5 h-3.5" />
                  )
                }
                onClick={() => onToggleReminder(room, !effectiveInterested)}
                className="min-h-[44px] sm:min-h-[36px] px-3 whitespace-nowrap text-xs"
              >
                {effectiveInterested ? 'Reminding' : 'Remind Me'}
              </Button>
            ) : null
          ) : (
            <Button
              type="button"
              variant={isFull ? 'outline' : 'primary'}
              size="sm"
              disabled={isFull}
              onClick={() => onJoinRoom(room.id)}
              className="min-h-[44px] sm:min-h-[36px] px-4 whitespace-nowrap"
            >
              {isFull ? 'Full' : 'Join'}
            </Button>
          )}
        </div>
      </div>
    </article>
  );
};
