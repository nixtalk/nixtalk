import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'neutral' | 'primary' | 'blue' | 'success' | 'warning' | 'muted';
  size?: 'xs' | 'sm' | 'md';
  className?: string;
  dot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  size = 'sm',
  className = '',
  dot = false,
}) => {
  const sizeStyles = {
    xs: 'text-[11px] px-2 py-0.5',
    sm: 'text-xs px-2.5 py-0.5',
    md: 'text-xs px-3 py-1',
  };

  const variantStyles = {
    neutral: 'bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700',
    primary: 'bg-[#7655F6]/10 text-[#6240E8] dark:text-[#b8a5ff] border border-[#7655F6]/20',
    blue: 'bg-[#3878F6]/10 text-[#2563EB] dark:text-[#7bb0ff] border border-[#3878F6]/20',
    success: 'bg-[#24C58A]/10 text-[#15803d] dark:text-[#38e0a3] border border-[#24C58A]/20',
    warning: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20',
    muted: 'bg-transparent text-slate-500 dark:text-slate-400 border-none px-0 py-0',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium rounded-md whitespace-nowrap shrink-0 ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {dot && (
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            variant === 'success'
              ? 'bg-[#24C58A]'
              : variant === 'primary'
              ? 'bg-[#7655F6]'
              : variant === 'blue'
              ? 'bg-[#3878F6]'
              : variant === 'warning'
              ? 'bg-amber-500'
              : 'bg-slate-400'
          }`}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
};
