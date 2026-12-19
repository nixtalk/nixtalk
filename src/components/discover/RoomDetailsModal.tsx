import React, { useEffect, useState } from 'react';
import {
  Radio,
  Calendar,
  Users,
  Lock,
  Globe2,
  Bell,
  BellOff,
  UserPlus,
  UserCheck,
  Play,
  Trash2,
  Clock,
  AlertCircle,
} from 'lucide-react';
import { Modal } from '../common/Modal';
import { Avatar } from '../common/Avatar';
import { Button } from '../common/Button';
import { formatScheduledRoomTimes } from '../../lib/voiceRoomService';

interface RoomDetailsModalProps {
  room: any | null;
  isOpen: boolean;
  onClose: () => void;
  currentUserId?: string;
  liveHostName: string;
  liveHostAvatar?: string;
  isHostOnline: boolean;
  isHostFollowed: boolean;
  isFollowSubmitting?: boolean;
  isInterested: boolean;
  isReminderSubmitting?: boolean;
  onJoinRoom: (roomId: string) => void;
  onFollowHost: (
    hostUid: string,
    hostName: string,
    hostAvatar?: string,
    currentlyFollowing?: boolean
  ) => void;
  onViewHostProfile?: (hostUid: string) => void;
  onToggleReminder: (room: any, nextInterested: boolean) => void;
  onStartScheduledRoom?: (room: any) => Promise<void>;
  onRescheduleRoom?: (room: any, newStartIso: string, timeZone: string) => Promise<void>;
  onCancelRoom?: (room: any) => Promise<void>;
}

function toDatetimeLocalValue(iso?: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

export const RoomDetailsModal: React.FC<RoomDetailsModalProps> = ({
  room,
  isOpen,
  onClose,
  currentUserId,
  liveHostName,
  liveHostAvatar,
  isHostOnline,
  isHostFollowed,
  isFollowSubmitting = false,
  isInterested,
  isReminderSubmitting = false,
  onJoinRoom,
  onFollowHost,
  onViewHostProfile,
  onToggleReminder,
  onStartScheduledRoom,
  onRescheduleRoom,
  onCancelRoom,
}) => {
  const [showRescheduleForm, setShowRescheduleForm] = useState(false);
  const [newDateTime, setNewDateTime] = useState('');
  const [confirmingCancel, setConfirmingCancel] = useState(false);
  const [hostActionBusy, setHostActionBusy] = useState(false);
  const [hostActionError, setHostActionError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && room) {
      setShowRescheduleForm(false);
      setConfirmingCancel(false);
      setHostActionError(null);
      setNewDateTime(toDatetimeLocalValue(room.scheduledStartTime));
    }
  }, [isOpen, room?.id, room?.scheduledStartTime]);

  if (!room) return null;

  const isScheduled = room.status === 'scheduled' || Boolean(room.isScheduled);
  const isHost = Boolean(
    currentUserId && (room.hostUserId === currentUserId || room.currentHostUid === currentUserId)
  );
  const participants = room.participantsCount || 1;
  const maxP = room.maxParticipants || 25;
  const speakersCount =
    typeof room.speakersCount === 'number'
      ? room.speakersCount
      : Array.isArray(room.speakerUids)
      ? room.speakerUids.length
      : 1;
  const interestedCount =
    typeof room.interestedCount === 'number'
      ? room.interestedCount
      : Array.isArray(room.interestedUids)
      ? room.interestedUids.length
      : 0;
  const isFull = !isScheduled && participants >= maxP;
  const formattedTime = isScheduled
    ? formatScheduledRoomTimes(room.scheduledStartTime, room.scheduledTimeZone)
    : null;

  const handleStartNow = async () => {
    if (!onStartScheduledRoom || hostActionBusy) return;
    setHostActionBusy(true);
    setHostActionError(null);
    try {
      await onStartScheduledRoom(room);
      onClose();
    } catch (err: any) {
      setHostActionError(err?.message || 'Could not start this room right now.');
    } finally {
      setHostActionBusy(false);
    }
  };

  const handleRescheduleSubmit = async () => {
    if (!onRescheduleRoom || !newDateTime || hostActionBusy) return;
    const parsed = new Date(newDateTime);
    if (Number.isNaN(parsed.getTime())) {
      setHostActionError('Please enter a valid future date and time.');
      return;
    }
    setHostActionBusy(true);
    setHostActionError(null);
    try {
      const tz =
        room.scheduledTimeZone ||
        (typeof Intl !== 'undefined'
          ? Intl.DateTimeFormat().resolvedOptions().timeZone
          : 'UTC');
      await onRescheduleRoom(room, parsed.toISOString(), tz);
      setShowRescheduleForm(false);
    } catch (err: any) {
      setHostActionError(err?.message || 'Could not reschedule this session.');
    } finally {
      setHostActionBusy(false);
    }
  };

  const handleCancelConfirm = async () => {
    if (!onCancelRoom || hostActionBusy) return;
    setHostActionBusy(true);
    setHostActionError(null);
    try {
      await onCancelRoom(room);
      setConfirmingCancel(false);
      onClose();
    } catch (err: any) {
      setHostActionError(err?.message || 'Could not cancel this session.');
    } finally {
      setHostActionBusy(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isScheduled ? 'Scheduled Session' : 'Voice Room Details'}>
      <div className="space-y-4">
        {/* Status & Metadata */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-2 font-semibold">
            {isScheduled ? (
              <span className="inline-flex items-center gap-1.5 text-amber-600 dark:text-amber-400">
                <Calendar className="w-3.5 h-3.5" />
                Scheduled
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-[#24C58A]">
                <Radio className="w-3.5 h-3.5" />
                LIVE NOW
              </span>
            )}
            <span className="text-slate-300 dark:text-slate-600">·</span>
            <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300">
              {room.visibility === 'followers_only' ? (
                <>
                  <Lock className="w-3.5 h-3.5" />
                  Followers only
                </>
              ) : (
                <>
                  <Globe2 className="w-3.5 h-3.5" />
                  Public
                </>
              )}
            </span>
          </div>

          <span className="text-xs font-semibold text-[#7655F6] dark:text-[#A085FF]">
            {room.languageFlag || '🌐'} {room.language}
            {room.level ? ` · ${room.level}` : ''}
          </span>
        </div>

        {/* Title & Description */}
        <div className="space-y-1.5">
          <h3 className="text-base sm:text-lg font-bold text-[#25213D] dark:text-white leading-snug">
            {room.title}
          </h3>
          {room.category && (
            <div className="text-xs font-semibold text-[#7655F6] dark:text-[#A085FF]">
              {room.category}
            </div>
          )}
          {room.topic && (
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {room.topic}
            </p>
          )}
        </div>

        {/* Schedule or Live Attendance Block */}
        <div className="p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-[#130F35] border border-[#E2E8F0] dark:border-[#2B2363] space-y-1.5 text-xs">
          {isScheduled && formattedTime ? (
            <>
              <div className="flex items-center gap-2 font-bold text-[#25213D] dark:text-white tabular-nums">
                <Clock className="w-4 h-4 text-[#7655F6] shrink-0" />
                <span>Your time: {formattedTime.localLabel}</span>
              </div>
              {formattedTime.showHostZone && formattedTime.hostLabel && (
                <div className="pl-6 text-slate-500 dark:text-slate-400 tabular-nums">
                  Host timezone ({formattedTime.hostTimeZone}): {formattedTime.hostLabel}
                </div>
              )}
              <div className="pl-6 text-slate-600 dark:text-slate-300 tabular-nums flex items-center gap-1.5 pt-0.5">
                <Users className="w-3.5 h-3.5 text-slate-400" />
                <span>
                  {interestedCount} {interestedCount === 1 ? 'person interested' : 'people interested'}
                </span>
              </div>
            </>
          ) : (
            <div className="flex flex-wrap items-center gap-3 text-slate-700 dark:text-slate-200 tabular-nums font-medium">
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-4 h-4 text-[#7655F6]" />
                {participants}/{maxP} participants
              </span>
              <span className="text-slate-300 dark:text-slate-600">·</span>
              <span>{speakersCount} speaking</span>
            </div>
          )}
        </div>

        {/* Host Row */}
        <div className="flex items-center justify-between gap-3 p-3 rounded-2xl border border-[#E2E8F0] dark:border-[#2B2363]">
          <button
            type="button"
            onClick={() => onViewHostProfile?.(room.hostUserId)}
            className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer"
          >
            <Avatar
              src={liveHostAvatar || room.hostAvatar || ''}
              name={liveHostName}
              size="md"
              isOnline={isHostOnline}
            />
            <div className="min-w-0">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Host</div>
              <div className="text-sm font-bold text-[#25213D] dark:text-white truncate">
                {liveHostName}
              </div>
            </div>
          </button>

          {!isHost && (
            <Button
              type="button"
              variant={isHostFollowed ? 'outline' : 'secondary'}
              size="sm"
              disabled={isFollowSubmitting}
              leftIcon={
                isHostFollowed ? (
                  <UserCheck className="w-3.5 h-3.5" />
                ) : (
                  <UserPlus className="w-3.5 h-3.5" />
                )
              }
              onClick={() =>
                onFollowHost(room.hostUserId, liveHostName, liveHostAvatar, isHostFollowed)
              }
              className="min-h-[44px] sm:min-h-[36px] shrink-0 text-xs"
            >
              {isHostFollowed ? 'Following' : 'Follow Host'}
            </Button>
          )}
        </div>

        {/* Host Error Notice */}
        {hostActionError && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-xs text-rose-600 dark:text-rose-400 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{hostActionError}</span>
          </div>
        )}

        {/* Host Reschedule Form */}
        {isHost && isScheduled && showRescheduleForm && (
          <div className="p-3.5 rounded-2xl bg-[#F5F3FF] dark:bg-[#130F35] border border-[#7655F6]/30 space-y-2.5">
            <label className="text-xs font-bold text-[#25213D] dark:text-white block">
              Pick New Date &amp; Time
            </label>
            <input
              type="datetime-local"
              value={newDateTime}
              onChange={e => setNewDateTime(e.target.value)}
              className="w-full min-h-[44px] px-3 py-2 text-xs rounded-xl bg-white dark:bg-[#18143F] border border-[#E2E8F0] dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6]"
            />
            <div className="flex items-center justify-end gap-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setShowRescheduleForm(false)}
                className="min-h-[44px] sm:min-h-[36px]"
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="primary"
                size="sm"
                isLoading={hostActionBusy}
                onClick={handleRescheduleSubmit}
                className="min-h-[44px] sm:min-h-[36px]"
              >
                Save New Time
              </Button>
            </div>
          </div>
        )}

        {/* Host Cancel Confirmation */}
        {isHost && isScheduled && confirmingCancel && (
          <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 space-y-2.5">
            <p className="text-xs font-semibold text-rose-700 dark:text-rose-300">
              Cancel this scheduled session? Interested members will receive an in-app notice.
            </p>
            <div className="flex items-center justify-end gap-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setConfirmingCancel(false)}
                className="min-h-[44px] sm:min-h-[36px]"
              >
                Keep Session
              </Button>
              <Button
                type="button"
                variant="primary"
                size="sm"
                isLoading={hostActionBusy}
                onClick={handleCancelConfirm}
                className="min-h-[44px] sm:min-h-[36px] !bg-rose-600 hover:!bg-rose-700"
              >
                Confirm Cancel
              </Button>
            </div>
          </div>
        )}

        {/* Primary Action Footer */}
        <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-[#E2E8F0] dark:border-[#2B2363]">
          {isScheduled ? (
            isHost ? (
              <>
                {onCancelRoom && !confirmingCancel && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    leftIcon={<Trash2 className="w-3.5 h-3.5 text-rose-500" />}
                    onClick={() => {
                      setShowRescheduleForm(false);
                      setConfirmingCancel(true);
                    }}
                    className="min-h-[44px] text-rose-600 dark:text-rose-400"
                  >
                    Cancel Session
                  </Button>
                )}
                {onRescheduleRoom && !showRescheduleForm && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    leftIcon={<Calendar className="w-3.5 h-3.5" />}
                    onClick={() => {
                      setConfirmingCancel(false);
                      setShowRescheduleForm(true);
                    }}
                    className="min-h-[44px]"
                  >
                    Reschedule
                  </Button>
                )}
                {onStartScheduledRoom && (
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    isLoading={hostActionBusy}
                    leftIcon={<Play className="w-3.5 h-3.5" />}
                    onClick={handleStartNow}
                    className="min-h-[44px] px-5"
                  >
                    Start Now
                  </Button>
                )}
              </>
            ) : (
              <Button
                type="button"
                variant={isInterested ? 'outline' : 'primary'}
                size="sm"
                isLoading={isReminderSubmitting}
                leftIcon={
                  isInterested ? (
                    <BellOff className="w-4 h-4" />
                  ) : (
                    <Bell className="w-4 h-4" />
                  )
                }
                onClick={() => onToggleReminder(room, !isInterested)}
                className="min-h-[44px] px-5"
              >
                {isInterested ? 'Cancel Reminder' : 'Set Reminder'}
              </Button>
            )
          ) : (
            <Button
              type="button"
              variant="primary"
              size="sm"
              disabled={isFull}
              onClick={() => {
                onClose();
                onJoinRoom(room.id);
              }}
              className="min-h-[44px] px-6"
            >
              {isFull ? 'Room is Full' : 'Join Voice Room'}
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
};
