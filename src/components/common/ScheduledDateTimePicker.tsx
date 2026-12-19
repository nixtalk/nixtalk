import React, { useMemo } from 'react';
import { Calendar, Clock, Globe2, AlertCircle } from 'lucide-react';
import { SmartSelect } from './SmartSelect';
import {
  formatScheduledRoomTimes,
  getBrowserTimeZone,
  getSupportedTimeZones,
  utcIsoToZonedDateAndTime,
  zonedDateTimeToUtcIso,
} from '../../lib/voiceRoomService';

export interface ScheduledDateTimePickerProps {
  date: string;
  time: string;
  timeZone: string;
  onDateChange: (date: string) => void;
  onTimeChange: (time: string) => void;
  onTimeZoneChange: (timeZone: string) => void;
  idPrefix: string;
  required?: boolean;
  label?: string;
}

export const ScheduledDateTimePicker: React.FC<ScheduledDateTimePickerProps> = ({
  date,
  time,
  timeZone,
  onDateChange,
  onTimeChange,
  onTimeZoneChange,
  idPrefix,
  required = false,
  label = 'Scheduled Start Date & Time',
}) => {
  const browserTimeZone = useMemo(() => getBrowserTimeZone(), []);
  const timeZoneOptions = useMemo(
    () =>
      getSupportedTimeZones(timeZone).map(tz => ({
        value: tz,
        label: tz.replace(/_/g, ' '),
      })),
    [timeZone]
  );

  const todayInZone = useMemo(() => {
    return utcIsoToZonedDateAndTime(new Date().toISOString(), timeZone).date || undefined;
  }, [timeZone]);

  const preview = useMemo(() => {
    if (!date || !time || !timeZone) return null;
    try {
      const iso = zonedDateTimeToUtcIso(date, time, timeZone);
      const formatted = formatScheduledRoomTimes(iso, timeZone, browserTimeZone);
      const hostFormatted = formatScheduledRoomTimes(iso, timeZone, timeZone);
      return {
        ok: true as const,
        iso,
        hostLabel: hostFormatted.localLabel,
        viewerLabel: formatted.localLabel,
        showViewerZone: timeZone.toLowerCase() !== browserTimeZone.toLowerCase(),
      };
    } catch (err: any) {
      return {
        ok: false as const,
        message: err?.message || 'Please choose a valid future date and time.',
      };
    }
  }, [browserTimeZone, date, time, timeZone]);

  const dateId = `${idPrefix}-date`;
  const timeId = `${idPrefix}-time`;
  const tzId = `${idPrefix}-timezone`;

  return (
    <div className="p-3.5 rounded-2xl bg-[#F5F3FF] dark:bg-[#130F35] border border-[#7655F6]/30 space-y-3">
      <div className="text-xs font-bold text-[#25213D] dark:text-white">
        {label} {required && <span className="text-rose-500">*</span>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1">
          <label
            htmlFor={dateId}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300"
          >
            <Calendar className="w-3.5 h-3.5 text-[#7655F6] dark:text-[#A085FF]" aria-hidden="true" />
            Date
          </label>
          <input
            id={dateId}
            type="date"
            value={date}
            min={todayInZone}
            onChange={e => onDateChange(e.target.value)}
            required={required}
            className="w-full min-h-[44px] px-3 py-2 text-xs sm:text-sm rounded-xl bg-white dark:bg-[#18143F] border border-[#E2E8F0] dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6] focus:ring-2 focus:ring-[#7655F6]/20"
          />
        </div>

        <div className="space-y-1">
          <label
            htmlFor={timeId}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300"
          >
            <Clock className="w-3.5 h-3.5 text-[#7655F6] dark:text-[#A085FF]" aria-hidden="true" />
            Time
          </label>
          <input
            id={timeId}
            type="time"
            step={60}
            value={time}
            onChange={e => onTimeChange(e.target.value)}
            required={required}
            className="w-full min-h-[44px] px-3 py-2 text-xs sm:text-sm rounded-xl bg-white dark:bg-[#18143F] border border-[#E2E8F0] dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6] focus:ring-2 focus:ring-[#7655F6]/20"
          />
        </div>
      </div>

      <div className="space-y-1">
        <label
          htmlFor={tzId}
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300"
        >
          <Globe2 className="w-3.5 h-3.5 text-[#7655F6] dark:text-[#A085FF]" aria-hidden="true" />
          Host Timezone
        </label>
        <SmartSelect
          id={tzId}
          ariaLabel="Host timezone"
          value={timeZone}
          onChange={onTimeZoneChange}
          options={timeZoneOptions}
          className="w-full min-h-[44px] px-3 py-2 text-xs font-medium rounded-xl bg-white dark:bg-[#18143F] border border-[#E2E8F0] dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6] focus:ring-2 focus:ring-[#7655F6]/20"
        />
      </div>

      {preview && preview.ok && (
        <div className="pt-1 space-y-0.5 text-[11px] text-slate-600 dark:text-slate-300 tabular-nums">
          <div>
            Host time ({timeZone}): <span className="font-semibold text-[#25213D] dark:text-white">{preview.hostLabel}</span>
          </div>
          {preview.showViewerZone && (
            <div>
              Your local time ({browserTimeZone}): <span className="font-semibold text-[#25213D] dark:text-white">{preview.viewerLabel}</span>
            </div>
          )}
        </div>
      )}

      {preview && !preview.ok && (
        <div className="flex items-start gap-1.5 text-[11px] text-rose-600 dark:text-rose-400">
          <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{preview.message}</span>
        </div>
      )}
    </div>
  );
};
