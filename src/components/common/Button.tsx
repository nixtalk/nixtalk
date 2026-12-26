import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({
  children,
  variant = 'primary',
  size = 'md',
  leftIcon,
  rightIcon,
  isLoading = false,
  className = '',
  disabled,
  ...props
}, ref) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-150 select-none whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  const sizeStyles = {
    sm: 'text-xs px-3 py-1.5 min-h-[40px] sm:min-h-[36px] min-w-[36px] gap-1.5',
    md: 'text-sm px-4 py-2 min-h-[42px] min-w-[40px] gap-2',
    lg: 'text-sm sm:text-base px-5 py-2.5 min-h-[46px] min-w-[46px] gap-2',
  };

  const variantStyles = {
    primary:
      'bg-[#7655F6] text-white hover:bg-[#6240E8] focus-visible:ring-[#7655F6] shadow-xs border border-transparent',
    secondary:
      'bg-[#3878F6] text-white hover:bg-[#2668e8] focus-visible:ring-[#3878F6] shadow-xs border border-transparent',
    accent:
      'bg-[#24C58A] text-white hover:bg-[#1eb37c] focus-visible:ring-[#24C58A] shadow-xs border border-transparent',
    outline:
      'border border-slate-200 dark:border-[#2A225E] bg-white dark:bg-[#161238] text-[#1F1B35] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#1D1847] hover:border-slate-300 dark:hover:border-[#3A307A] focus-visible:ring-[#7655F6]',
    ghost:
      'bg-transparent text-slate-600 dark:text-slate-300 hover:bg-slate-100 hover:text-[#1F1B35] dark:hover:bg-[#1D1847] dark:hover:text-white focus-visible:ring-[#7655F6]',
    danger:
      'bg-rose-600 text-white hover:bg-rose-700 focus-visible:ring-rose-500 shadow-xs border border-transparent',
  };

  return (
    <button
      ref={ref}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v8H4z"
          />
        </svg>
      ) : (
        leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>
      )}
      <span>{children}</span>
      {!isLoading && rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
    </button>
  );
});

Button.displayName = 'Button';
