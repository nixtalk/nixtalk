import React from 'react';
import {
  WifiOff,
  RotateCcw,
  Clock,
  CheckCircle2,
  Eye,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export type MessageStatus = 'sending' | 'uploading' | 'sent' | 'delivered' | 'read' | 'failed' | 'offline';

interface StatusIndicatorProps {
  status: MessageStatus;
  uploadProgress?: number;
  onRetry?: () => void;
}

const SendingPulse = ({ label = 'Sending' }: { label?: string }) => (
  <span
    title={`${label}...`}
    className="inline-flex items-center gap-1 text-[10px] font-medium text-white/85 tabular-nums"
  >
    <span className="relative flex w-2.5 h-2.5 items-center justify-center">
      <motion.span
        className="absolute w-full h-full rounded-full bg-white/60"
        initial={{ scale: 0.6, opacity: 0.9 }}
        animate={{ scale: 1.6, opacity: 0 }}
        transition={{ duration: 1.1, repeat: Infinity, ease: 'easeOut' }}
      />
      <span className="w-1.5 h-1.5 rounded-full bg-white" />
    </span>
    <span>{label}</span>
  </span>
);

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({ status, uploadProgress, onRetry }) => {
  return (
    <div className="inline-flex items-center justify-end min-h-[18px]">
      <AnimatePresence mode="wait">
        <motion.div
          key={status}
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.88 }}
          transition={{ duration: 0.18, ease: 'backOut' }}
          className="inline-flex items-center"
        >
          {/* Condition 0a: Uploading Media */}
          {status === 'uploading' && (
            <SendingPulse
              label={
                typeof uploadProgress === 'number' && uploadProgress > 0 && uploadProgress < 100
                  ? `Uploading ${uploadProgress}%`
                  : 'Uploading'
              }
            />
          )}

          {/* Condition 0b: Optimistic Sending */}
          {status === 'sending' && <SendingPulse label="Sending" />}

          {/* Condition 1: Network Failure / Message Not Sent */}
          {status === 'failed' && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onRetry?.();
              }}
              title="Message not sent due to network error — Tap to retry"
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-500 text-white hover:bg-rose-400 active:scale-95 transition-all text-[10px] font-bold shadow-sm cursor-pointer"
            >
              <WifiOff className="w-3 h-3 shrink-0" />
              <span>Not sent</span>
              {onRetry && (
                <>
                  <span aria-hidden="true">·</span>
                  <RotateCcw className="w-2.5 h-2.5 shrink-0" />
                  <span>Retry</span>
                </>
              )}
            </button>
          )}

          {/* Condition 2: Sent while Recipient is Offline */}
          {(status === 'sent' || status === 'offline') && (
            <span
              title="Sent • Recipient is currently offline"
              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-white/10 text-white/75 text-[10px] font-medium"
            >
              <Clock className="w-2.5 h-2.5 shrink-0" />
              <span>Offline</span>
            </span>
          )}

          {/* Condition 3: Delivered (Recipient Online, Hasn't Opened/Seen Yet) */}
          {status === 'delivered' && (
            <span
              title="Delivered • Recipient is online (not seen yet)"
              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-sky-400/20 border border-sky-300/40 text-sky-100 text-[10px] font-semibold"
            >
              <CheckCircle2 className="w-3 h-3 shrink-0 text-sky-200" />
              <span>Delivered</span>
            </span>
          )}

          {/* Condition 4: Seen / Read — Unmistakable High-Visibility Eye Badge (Custom NixTalk, NOT Blue Ticks) */}
          {status === 'read' && (
            <span
              title="Seen by recipient"
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-400 text-emerald-950 font-extrabold text-[10px] shadow-[0_0_12px_rgba(52,211,153,0.55)] tracking-tight"
            >
              <Eye className="w-3 h-3 stroke-[2.6px] shrink-0" />
              <span>Seen</span>
            </span>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
