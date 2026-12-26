import React from 'react';
import { Button } from './Button';

export interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  className = '',
}) => {
  return (
    <div
      className={`flex flex-col items-center justify-center text-center px-6 py-10 rounded-2xl border border-dashed border-slate-200 dark:border-[#2A225E] bg-white/60 dark:bg-[#161238]/60 ${className}`}
    >
      <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-[#7655F6]/10 text-[#7655F6] dark:text-[#b8a5ff] mb-3.5">
        {icon}
      </div>
      <h3 className="text-sm sm:text-base font-semibold text-[#1F1B35] dark:text-white">
        {title}
      </h3>
      <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
        {description}
      </p>
      {actionLabel && onAction && (
        <div className="mt-5">
          <Button variant="primary" size="sm" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
};
