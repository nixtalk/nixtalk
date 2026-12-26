import React, { useState, useEffect, useId, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

export type RobotState =
  | 'idle'
  | 'welcome'
  | 'listening'
  | 'thinking'
  | 'speaking'
  | 'encouraging'
  | 'success'
  | 'confused'
  | 'error';

export type RobotPersonality = 'enthusiastic' | 'calm' | 'playful';

export interface AnimatedNixRobotProps {
  state: RobotState;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  personality?: RobotPersonality;
  bubbleMessage?: string | null;
  interactive?: boolean;
  onTap?: () => void;
  ariaLabel?: string;
  showStateBadge?: boolean;
  className?: string;
}

export const AnimatedNixRobot: React.FC<AnimatedNixRobotProps> = ({
  state = 'idle',
  size = 'md',
  personality = 'enthusiastic',
  bubbleMessage,
  interactive = true,
  onTap,
  ariaLabel,
  showStateBadge = false,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const rawUid = useId();
  const uid = rawUid.replace(/[^a-zA-Z0-9_-]/g, '');

  const [isBlinking, setIsBlinking] = useState(false);
  const [tapReacting, setTapReacting] = useState(false);
  const blinkTimerRef = useRef<number | null>(null);
  const blinkResetRef = useRef<number | null>(null);
  const tapTimerRef = useRef<number | null>(null);

  const isCompactAvatar = size === 'xs';
  const isClickable = Boolean(interactive && onTap);

  // Subtle natural blinking cycle (skipped on reduced-motion, tiny static avatars, and active speaking/thinking)
  useEffect(() => {
    if (
      prefersReducedMotion ||
      isCompactAvatar ||
      state === 'thinking' ||
      state === 'speaking' ||
      state === 'success' ||
      state === 'error'
    ) {
      setIsBlinking(false);
      return;
    }

    const scheduleNextBlink = () => {
      const delay = 2800 + Math.random() * 2600;
      blinkTimerRef.current = window.setTimeout(() => {
        setIsBlinking(true);
        blinkResetRef.current = window.setTimeout(() => {
          setIsBlinking(false);
          scheduleNextBlink();
        }, 160);
      }, delay);
    };

    scheduleNextBlink();

    return () => {
      if (blinkTimerRef.current !== null) window.clearTimeout(blinkTimerRef.current);
      if (blinkResetRef.current !== null) window.clearTimeout(blinkResetRef.current);
    };
  }, [prefersReducedMotion, isCompactAvatar, state]);

  useEffect(() => {
    return () => {
      if (tapTimerRef.current !== null) window.clearTimeout(tapTimerRef.current);
    };
  }, []);

  const triggerTap = () => {
    if (!interactive) return;
    if (!prefersReducedMotion) {
      setTapReacting(true);
      if (tapTimerRef.current !== null) window.clearTimeout(tapTimerRef.current);
      tapTimerRef.current = window.setTimeout(() => {
        setTapReacting(false);
      }, 650);
    }
    onTap?.();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (!isClickable) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerTap();
    }
  };

  const dimensions: Record<NonNullable<AnimatedNixRobotProps['size']>, string> = {
    xs: 'w-8 h-8',
    sm: 'w-14 h-14',
    md: 'w-24 h-24 sm:w-28 sm:h-28',
    lg: 'w-28 h-28 sm:w-36 sm:h-36',
    xl: 'w-44 h-44 sm:w-52 sm:h-52',
  };

  const visualState: RobotState = tapReacting ? 'encouraging' : state;

  const statusLabels: Record<RobotState, string> = {
    idle: 'Ready',
    welcome: 'Welcome',
    listening: 'Listening',
    thinking: 'Thinking',
    speaking: 'Speaking',
    encouraging: 'Ready to help',
    success: 'Great work',
    confused: 'Need a hint?',
    error: 'Ready to retry',
  };

  const motionClass =
    prefersReducedMotion || isCompactAvatar
      ? ''
      : visualState === 'welcome'
      ? 'nix-robot-welcome'
      : visualState === 'thinking'
      ? 'nix-robot-thinking'
      : visualState === 'error'
      ? ''
      : 'nix-robot-idle';

  const headGradId = `nix-head-${uid}`;
  const headRimId = `nix-head-rim-${uid}`;
  const podGradId = `nix-pod-${uid}`;
  const visorGradId = `nix-visor-${uid}`;
  const visorGlintId = `nix-glint-${uid}`;
  const purpleGradId = `nix-purple-${uid}`;
  const earGradId = `nix-ear-${uid}`;
  const softGlowId = `nix-aura-${uid}`;
  const badgeGradId = `nix-badge-${uid}`;

  const antennaOrbColor =
    visualState === 'thinking'
      ? '#A78BFA'
      : visualState === 'listening'
      ? '#8B6FF8'
      : visualState === 'success'
      ? '#34D399'
      : visualState === 'error'
      ? '#94A3B8'
      : '#7551E8';

  const eyeFill =
    visualState === 'success'
      ? '#6EE7B7'
      : visualState === 'error'
      ? '#CBD5E1'
      : '#FFFFFF';

  const eyeGlowColor =
    visualState === 'success'
      ? '#34D399'
      : visualState === 'thinking'
      ? '#C4B5FD'
      : '#A78BFA';

  const robotSvg = (
    <svg
      viewBox="0 0 200 200"
      className="w-full h-full overflow-visible"
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Sculpted porcelain-white head with soft lavender bounce lighting */}
        <radialGradient id={headGradId} cx="36%" cy="22%" r="78%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="52%" stopColor="#F5F2FF" />
          <stop offset="84%" stopColor="#E1D8FE" />
          <stop offset="100%" stopColor="#C4B5FD" />
        </radialGradient>

        <linearGradient id={headRimId} x1="40" y1="36" x2="160" y2="138" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#B8A3F8" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#7551E8" stopOpacity="0.6" />
        </linearGradient>

        {/* Sculpted lower pod chassis */}
        <radialGradient id={podGradId} cx="38%" cy="24%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="58%" stopColor="#ECE6FF" />
          <stop offset="100%" stopColor="#C7B7FB" />
        </radialGradient>

        {/* Deep obsidian-indigo curved glass visor */}
        <linearGradient id={visorGradId} x1="56" y1="54" x2="144" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E1747" />
          <stop offset="55%" stopColor="#161038" />
          <stop offset="100%" stopColor="#0E0926" />
        </linearGradient>

        {/* Subtle curved glass sheen */}
        <linearGradient id={visorGlintId} x1="60" y1="54" x2="112" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
          <stop offset="65%" stopColor="#DDD4FF" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        {/* Signature NixTalk #7551E8 anodized gradient */}
        <linearGradient id={purpleGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9474F7" />
          <stop offset="55%" stopColor="#7551E8" />
          <stop offset="100%" stopColor="#5634C7" />
        </linearGradient>

        {/* Side ear sensor gradient */}
        <linearGradient id={earGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#9E82FA" />
          <stop offset="55%" stopColor="#7551E8" />
          <stop offset="100%" stopColor="#4F2EB8" />
        </linearGradient>

        {/* Soft ambient radial aura behind head (hero sizes only) */}
        <radialGradient id={softGlowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#7551E8" stopOpacity="0.2" />
          <stop offset="55%" stopColor="#A78BFA" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#7551E8" stopOpacity="0" />
        </radialGradient>

        {/* Chest core emblem */}
        <radialGradient id={badgeGradId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#B8A3FF" />
          <stop offset="55%" stopColor="#7551E8" />
          <stop offset="100%" stopColor="#4F2EB8" />
        </radialGradient>
      </defs>

      {/* Soft lavender aura (only on non-tiny sizes for crisp icon clarity) */}
      {!isCompactAvatar && (
        <circle cx="100" cy="96" r="82" fill={`url(#${softGlowId})`} />
      )}

      {/* Grounded contact shadow below floating body */}
      {!isCompactAvatar && (
        <ellipse
          cx="100"
          cy="182"
          rx="36"
          ry="7"
          fill="#5B36D6"
          opacity="0.18"
          className={!prefersReducedMotion ? 'nix-robot-shadow' : undefined}
        />
      )}

      {/* Top Antenna */}
      <g>
        <path
          d="M 100 40 L 100 22"
          stroke={`url(#${purpleGradId})`}
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <ellipse cx="100" cy="40" rx="11" ry="4.5" fill={`url(#${purpleGradId})`} />
        <circle cx="100" cy="18" r="8.5" fill={antennaOrbColor} />
        <circle cx="97.2" cy="15.2" r="2.8" fill="#FFFFFF" opacity="0.72" />
      </g>

      {/* Listening acoustic arcs */}
      {visualState === 'listening' && (
        <g opacity="0.7">
          <path d="M 28 76 A 14 14 0 0 0 28 100" stroke="#7551E8" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 21 69 A 22 22 0 0 0 21 107" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
          <path d="M 172 76 A 14 14 0 0 1 172 100" stroke="#7551E8" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 179 69 A 22 22 0 0 1 179 107" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
        </g>
      )}

      {/* Sculpted Side Ear Sensors */}
      <g>
        <rect x="33" y="70" width="13" height="36" rx="6.5" fill={`url(#${earGradId})`} />
        <rect x="36" y="75" width="3" height="12" rx="1.5" fill="#FFFFFF" opacity="0.3" />
        <rect x="154" y="70" width="13" height="36" rx="6.5" fill={`url(#${earGradId})`} />
        <rect x="161" y="75" width="3" height="12" rx="1.5" fill="#FFFFFF" opacity="0.3" />
      </g>

      {/* Floating Lower Body Pod */}
      <g>
        <path
          d="M 66 138 C 66 132 134 132 134 138 C 138 156 126 170 100 170 C 74 170 62 156 66 138 Z"
          fill={`url(#${podGradId})`}
          stroke={`url(#${headRimId})`}
          strokeWidth="2"
        />
        {/* Neck shadow recess */}
        <ellipse cx="100" cy="137" rx="22" ry="4.5" fill="#5B36D6" opacity="0.18" />
        {/* Chest Emblem */}
        <circle cx="100" cy="153" r="9.5" fill="#FFFFFF" opacity="0.88" />
        <circle cx="100" cy="153" r="7" fill={`url(#${badgeGradId})`} />
        <circle cx="98" cy="151" r="2.2" fill="#FFFFFF" opacity="0.72" />
      </g>

      {/* Sculpted Floating Hands */}
      <g>
        {visualState === 'welcome' ? (
          <>
            {/* Left hand gently resting */}
            <g>
              <ellipse
                cx="34"
                cy="146"
                rx="9.5"
                ry="12.5"
                fill={`url(#${podGradId})`}
                stroke={`url(#${headRimId})`}
                strokeWidth="2"
                transform="rotate(14 34 146)"
              />
            </g>
            {/* Right hand raised waving */}
            <g className={!prefersReducedMotion && !isCompactAvatar ? 'nix-robot-wave-hand' : undefined}>
              <ellipse
                cx="170"
                cy="118"
                rx="10"
                ry="13.5"
                fill={`url(#${podGradId})`}
                stroke={`url(#${headRimId})`}
                strokeWidth="2"
                transform="rotate(-24 170 118)"
              />
              <circle cx="170" cy="116" r="3" fill="#7551E8" opacity="0.22" />
            </g>
          </>
        ) : visualState === 'success' ? (
          <>
            <ellipse cx="32" cy="122" rx="9.5" ry="12.5" fill={`url(#${podGradId})`} stroke={`url(#${headRimId})`} strokeWidth="2" transform="rotate(-22 32 122)" />
            <ellipse cx="168" cy="122" rx="9.5" ry="12.5" fill={`url(#${podGradId})`} stroke={`url(#${headRimId})`} strokeWidth="2" transform="rotate(22 168 122)" />
          </>
        ) : visualState === 'thinking' ? (
          <>
            <ellipse cx="36" cy="146" rx="9" ry="11.5" fill={`url(#${podGradId})`} stroke={`url(#${headRimId})`} strokeWidth="2" transform="rotate(12 36 146)" />
            <ellipse cx="114" cy="136" rx="10" ry="8" fill={`url(#${podGradId})`} stroke={`url(#${headRimId})`} strokeWidth="2" transform="rotate(-8 114 136)" />
          </>
        ) : visualState === 'speaking' || visualState === 'encouraging' ? (
          <>
            <ellipse cx="33" cy="140" rx="9.5" ry="12" fill={`url(#${podGradId})`} stroke={`url(#${headRimId})`} strokeWidth="2" transform="rotate(18 33 140)" />
            <ellipse cx="167" cy="136" rx="9.5" ry="12" fill={`url(#${podGradId})`} stroke={`url(#${headRimId})`} strokeWidth="2" transform="rotate(-18 167 136)" />
          </>
        ) : (
          <>
            <ellipse cx="36" cy="147" rx="9" ry="11.5" fill={`url(#${podGradId})`} stroke={`url(#${headRimId})`} strokeWidth="2" transform="rotate(12 36 147)" />
            <ellipse cx="164" cy="147" rx="9" ry="11.5" fill={`url(#${podGradId})`} stroke={`url(#${headRimId})`} strokeWidth="2" transform="rotate(-12 164 147)" />
          </>
        )}
      </g>

      {/* Main 3D-Inspired Rounded Head Shell */}
      <g>
        <rect
          x="42"
          y="38"
          width="116"
          height="96"
          rx="36"
          fill={`url(#${headGradId})`}
          stroke={`url(#${headRimId})`}
          strokeWidth="2.5"
        />
        {/* Soft glossy top specular highlight */}
        <path
          d="M 68 46 Q 100 39 132 46"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.92"
        />
        {/* Subtle bottom lavender rim reflection */}
        <path
          d="M 72 126 Q 100 132 128 126"
          stroke="#A78BFA"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.4"
        />
      </g>

      {/* Curved Dark Indigo Visor Display */}
      <g>
        <rect
          x="53"
          y="53"
          width="94"
          height="66"
          rx="24"
          fill={`url(#${visorGradId})`}
          stroke="#3E2E85"
          strokeWidth="2"
        />
        {/* Diagonal curved glass reflection */}
        <path
          d="M 70 55 H 130 C 138 55 144 61 144 69 V 72 C 118 68 82 74 56 88 V 71 C 56 62 62 55 70 55 Z"
          fill={`url(#${visorGlintId})`}
        />
      </g>

      {/* Subtle warm lavender cheek glow on friendly states */}
      {!isCompactAvatar && (visualState === 'welcome' || visualState === 'encouraging' || visualState === 'success' || visualState === 'idle') && (
        <g opacity={visualState === 'idle' ? 0.25 : 0.45}>
          <ellipse cx="69" cy="96" rx="6.5" ry="3.5" fill="#C084FC" />
          <ellipse cx="131" cy="96" rx="6.5" ry="3.5" fill="#C084FC" />
        </g>
      )}

      {/* Expressive Luminous Eyes */}
      <g>
        {isBlinking ? (
          <>
            <line x1="72" y1="84" x2="88" y2="84" stroke="#EDE9FE" strokeWidth="4" strokeLinecap="round" />
            <line x1="112" y1="84" x2="128" y2="84" stroke="#EDE9FE" strokeWidth="4" strokeLinecap="round" />
          </>
        ) : visualState === 'welcome' || visualState === 'encouraging' || visualState === 'success' ? (
          <>
            <path d="M 70 86 Q 80 73 90 86" stroke={eyeFill} strokeWidth="5.2" strokeLinecap="round" />
            <path d="M 110 86 Q 120 73 130 86" stroke={eyeFill} strokeWidth="5.2" strokeLinecap="round" />
          </>
        ) : visualState === 'thinking' ? (
          <>
            <rect x="75" y="72" width="13" height="17" rx="6.5" fill={eyeGlowColor} opacity="0.28" />
            <rect x="76.5" y="73.5" width="10" height="14" rx="5" fill={eyeFill} />
            <circle cx="83" cy="76.5" r="2.2" fill="#7551E8" opacity="0.28" />

            <rect x="115" y="72" width="13" height="17" rx="6.5" fill={eyeGlowColor} opacity="0.28" />
            <rect x="116.5" y="73.5" width="10" height="14" rx="5" fill={eyeFill} />
            <circle cx="123" cy="76.5" r="2.2" fill="#7551E8" opacity="0.28" />
          </>
        ) : visualState === 'confused' ? (
          <>
            <rect x="73" y="74" width="14" height="19" rx="7" fill={eyeFill} />
            <circle cx="78" cy="79" r="2.6" fill="#7551E8" opacity="0.25" />
            <path d="M 111 85 Q 120 77 129 85" stroke="#DDD4FF" strokeWidth="4.5" strokeLinecap="round" />
          </>
        ) : visualState === 'error' ? (
          <>
            <rect x="73" y="79" width="13" height="12" rx="6" fill={eyeFill} opacity="0.9" />
            <rect x="114" y="79" width="13" height="12" rx="6" fill={eyeFill} opacity="0.9" />
          </>
        ) : (
          /* Idle, Listening, Speaking: Friendly luminous rounded-pill eyes */
          <>
            <rect x="71" y="72" width="18" height="22" rx="9" fill={eyeGlowColor} opacity="0.22" />
            <rect x="73" y="74" width="14" height="18" rx="7" fill={eyeFill} />
            <circle cx="82" cy="79.5" r="2.4" fill="#9E82FA" opacity="0.45" />

            <rect x="111" y="72" width="18" height="22" rx="9" fill={eyeGlowColor} opacity="0.22" />
            <rect x="113" y="74" width="14" height="18" rx="7" fill={eyeFill} />
            <circle cx="122" cy="79.5" r="2.4" fill="#9E82FA" opacity="0.45" />
          </>
        )}
      </g>

      {/* Expressive Articulated Mouth / Audio Equalizer */}
      <g>
        {visualState === 'speaking' ? (
          <g>
            {[
              { x: 87, delay: '0s', h: 10 },
              { x: 93.5, delay: '0.12s', h: 14 },
              { x: 100, delay: '0.24s', h: 17 },
              { x: 106.5, delay: '0.08s', h: 14 },
              { x: 113, delay: '0.2s', h: 10 },
            ].map((bar, idx) => (
              <rect
                key={idx}
                x={bar.x - 1.9}
                y={102 - bar.h / 2}
                width="3.8"
                height={bar.h}
                rx="1.9"
                fill={idx === 2 ? '#FFFFFF' : '#C4B5FD'}
                className={!prefersReducedMotion ? 'nix-robot-speak-bar' : undefined}
                style={!prefersReducedMotion ? { animationDelay: bar.delay } : undefined}
              />
            ))}
          </g>
        ) : visualState === 'thinking' ? (
          <g>
            <circle cx="91" cy="102" r="2.4" fill="#C4B5FD" className={!prefersReducedMotion ? 'nix-thinking-dot' : undefined} />
            <circle
              cx="100"
              cy="102"
              r="2.4"
              fill="#DDD4FF"
              className={!prefersReducedMotion ? 'nix-thinking-dot' : undefined}
              style={!prefersReducedMotion ? { animationDelay: '0.2s' } : undefined}
            />
            <circle
              cx="109"
              cy="102"
              r="2.4"
              fill="#C4B5FD"
              className={!prefersReducedMotion ? 'nix-thinking-dot' : undefined}
              style={!prefersReducedMotion ? { animationDelay: '0.4s' } : undefined}
            />
          </g>
        ) : visualState === 'welcome' || visualState === 'encouraging' || visualState === 'success' ? (
          <path d="M 88 97 Q 100 109 112 97" stroke={visualState === 'success' ? '#6EE7B7' : '#DDD4FF'} strokeWidth="3.5" strokeLinecap="round" />
        ) : visualState === 'confused' ? (
          <ellipse cx="100" cy="101" rx="4.2" ry="4.6" fill="#C4B5FD" opacity="0.88" />
        ) : visualState === 'error' ? (
          <path d="M 92 102 Q 100 99 108 102" stroke="#CBD5E1" strokeWidth="2.8" strokeLinecap="round" />
        ) : (
          <path d="M 91 99 Q 100 106 109 99" stroke="#C4B5FD" strokeWidth="3" strokeLinecap="round" />
        )}
      </g>
    </svg>
  );

  const innerRobot = (
    <div
      className={`${dimensions[size]} relative z-10 flex items-center justify-center ${
        tapReacting && !prefersReducedMotion ? 'nix-robot-tap-pop' : motionClass
      }`}
    >
      {robotSvg}
    </div>
  );

  return (
    <div
      className={`relative inline-flex flex-col items-center justify-center select-none ${
        personality === 'calm' ? 'transition-transform duration-300' : ''
      } ${className}`}
    >
      <AnimatePresence>
        {bubbleMessage && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.94 }}
            transition={{ duration: 0.18 }}
            className="absolute -top-11 z-30 px-3 py-1.5 rounded-xl bg-white dark:bg-[#1C1748] border border-[#7551E8]/25 shadow-md text-[11.5px] font-medium text-[#1B1636] dark:text-slate-100 whitespace-nowrap max-w-[220px] truncate pointer-events-none"
          >
            {bubbleMessage}
            <div className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 bg-white dark:bg-[#1C1748] border-r border-b border-[#7551E8]/25 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      {isClickable ? (
        <button
          type="button"
          onClick={triggerTap}
          onKeyDown={handleKeyDown}
          aria-label={ariaLabel || 'Open NixCoach guide'}
          title={ariaLabel || 'Meet NixCoach'}
          className="rounded-full flex items-center justify-center cursor-pointer transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8FF] dark:focus-visible:ring-offset-[#0F0C2B]"
        >
          {innerRobot}
        </button>
      ) : (
        <div
          onClick={interactive ? triggerTap : undefined}
          className={interactive ? 'cursor-pointer' : undefined}
        >
          {innerRobot}
        </div>
      )}

      {showStateBadge && (size === 'md' || size === 'lg') && (
        <span className="mt-1.5 text-[11.5px] font-medium text-slate-500 dark:text-slate-400">
          {statusLabels[visualState]}
        </span>
      )}
    </div>
  );
};
