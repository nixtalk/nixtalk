import React, { useState, useEffect } from 'react';
import { RobotAvatar } from './RobotAvatar';

export interface AvatarProps {
  src?: string;
  name: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  flag?: string;
  isOnline?: boolean;
  isSpeaking?: boolean;
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  name,
  size = 'md',
  flag,
  isOnline,
  isSpeaking,
  className = '',
}) => {
  const [imageError, setImageError] = useState(false);

  const normalizedSrc = typeof src === 'string' ? src.trim() : '';

  useEffect(() => {
    setImageError(false);
  }, [normalizedSrc]);

  const sizeClasses = {
    xs: 'w-7 h-7 text-[10px]',
    sm: 'w-9 h-9 text-xs',
    md: 'w-11 h-11 text-sm',
    lg: 'w-14 h-14 text-base font-semibold',
    xl: 'w-20 h-20 text-xl font-bold',
  };

  const flagSizeClasses = {
    xs: 'text-[9px] -bottom-1 -right-1',
    sm: 'text-xs -bottom-1 -right-1',
    md: 'text-sm -bottom-1 -right-1',
    lg: 'text-base -bottom-1.5 -right-1.5',
    xl: 'text-lg -bottom-2 -right-2',
  };

  const getInitials = (text: string) => {
    if (!text) return '?';
    const parts = text.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return text.slice(0, 2).toUpperCase();
  };

  const speakingRing = isSpeaking
    ? 'ring-2 ring-[#7958F5] ring-offset-2 ring-offset-white dark:ring-offset-[#100D2B]'
    : '';

  if (name === 'AI Coach') {
      return (
        <div className={`relative inline-flex shrink-0 ${speakingRing} rounded-full ${className}`}>
            <RobotAvatar size={size} isSpeaking={isSpeaking} />
            {/* Online indicator */}
            {isOnline && (
                <span
                  className="absolute top-0 right-0 w-2.5 h-2.5 rounded-full bg-[#24C58A] ring-2 ring-white dark:ring-[#18143F] pointer-events-none"
                  aria-hidden="true"
                />
            )}
        </div>
      );
  }

  return (
    <div className={`relative inline-flex shrink-0 ${speakingRing} rounded-full ${className}`}>
      {normalizedSrc && !imageError ? (
        <img
          src={normalizedSrc}
          alt={name}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className={`${sizeClasses[size]} rounded-full object-cover bg-slate-200 dark:bg-slate-800`}
        />
      ) : (
        <div
          className={`${sizeClasses[size]} rounded-full flex items-center justify-center bg-gradient-to-tr from-[#7958F5]/20 to-[#3878F6]/20 text-[#7958F5] dark:text-[#a085ff] font-semibold select-none border border-[#7958F5]/30`}
        >
          {getInitials(name)}
        </div>
      )}

      {/* Online indicator */}
      {isOnline && (
        <span
          className="absolute top-0 right-0 w-2.5 h-2.5 rounded-full bg-[#24C58A] ring-2 ring-white dark:ring-[#18143F] pointer-events-none"
          aria-hidden="true"
        />
      )}

      {/* Country / Language flag badge */}
      {flag && (
        <span
          className={`absolute ${flagSizeClasses[size]} filter drop-shadow select-none pointer-events-none`}
          aria-hidden="true"
        >
          {flag}
        </span>
      )}
    </div>
  );
};
