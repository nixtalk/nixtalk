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
    sm: 'text-xs px-3 py-2 sm:py-1.5 min-h-[44px] sm:min-h-[36px] min-w-[44px] sm:min-w-[36px] gap-1.5',
    md: 'text-sm px-4 py-2 min-h-[44px] min-w-[44px] gap-2',
    lg: 'text-base px-5 py-2.5 min-h-[48px] min-w-[48px] gap-2.5',
  };

  const variantStyles = {
    primary:
      'bg-[#7655F6] text-white hover:bg-[#6240E8] focus-visible:ring-[#7655F6] shadow-sm shadow-[#7655F6]/20 border border-transparent',
    secondary:
      'bg-[#3878F6] text-white hover:bg-[#2668e8] focus-visible:ring-[#3878F6] shadow-sm shadow-[#3878F6]/20 border border-transparent',
    accent:
      'bg-[#24C58A] text-white hover:bg-[#1eb37c] focus-visible:ring-[#24C58A] shadow-sm shadow-[#24C58A]/20 border border-transparent',
    outline:
      'border border-slate-300 dark:border-[#2B2363] bg-white dark:bg-[#18143F] text-[#25213D] dark:text-slate-200 hover:bg-[#F5F3FF] dark:hover:bg-[#221B54] focus-visible:ring-[#7655F6]',
    ghost:
      'bg-transparent text-slate-600 dark:text-slate-300 hover:bg-[#F5F3FF] hover:text-[#25213D] dark:hover:bg-[#221B54] dark:hover:text-white focus-visible:ring-[#7655F6]',
    danger:
      'bg-rose-600 text-white hover:bg-rose-700 focus-visible:ring-rose-500 shadow-sm shadow-rose-600/20 border border-transparent',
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
