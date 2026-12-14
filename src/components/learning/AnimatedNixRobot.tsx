import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

export type RobotState =
  | 'idle'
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
  className?: string;
}

export const AnimatedNixRobot: React.FC<AnimatedNixRobotProps> = ({
  state = 'idle',
  size = 'md',
  personality = 'enthusiastic',
  bubbleMessage,
  interactive = true,
  onTap,
  className = '',
}) => {
  // Natural blinking cycle
  const prefersReducedMotion = useReducedMotion();
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    // Only blink during idle, listening, or encouraging
    if (prefersReducedMotion || state === 'thinking' || state === 'speaking') return;

    const interval = setInterval(() => {
      setIsBlinking(true);
      const blinkTimeout = setTimeout(() => {
        setIsBlinking(false);
      }, 180);
      return () => clearTimeout(blinkTimeout);
    }, Math.random() * 2500 + 2500);

    return () => clearInterval(interval);
  }, [state]);

  // Size definitions
  const dimensions = {
    xs: { box: 'w-10 h-10', svg: 40 },
    sm: { box: 'w-16 h-16', svg: 64 },
    md: { box: 'w-24 h-24 sm:w-28 sm:h-28', svg: 112 },
    lg: { box: 'w-36 h-36 sm:w-40 sm:h-40', svg: 160 },
    xl: { box: 'w-48 h-48 sm:w-56 sm:h-56', svg: 220 },
  };

  // State-specific colors and glow
  const glowColors: Record<RobotState, string> = {
    idle: 'rgba(121, 88, 245, 0.25)',
    listening: 'rgba(56, 120, 246, 0.4)',
    thinking: 'rgba(245, 158, 11, 0.4)',
    speaking: 'rgba(121, 88, 245, 0.45)',
    encouraging: 'rgba(36, 197, 138, 0.4)',
    success: 'rgba(36, 197, 138, 0.55)',
    confused: 'rgba(168, 85, 247, 0.4)',
    error: 'rgba(239, 68, 68, 0.35)',
  };

  const statusLabels: Record<RobotState, { label: string; badgeBg: string }> = {
    idle: { label: 'Ready', badgeBg: 'bg-[#7958F5]/20 text-[#a085ff]' },
    listening: { label: 'Listening...', badgeBg: 'bg-[#3878F6]/20 text-[#60a5fa]' },
    thinking: { label: 'Thinking...', badgeBg: 'bg-amber-500/20 text-amber-400' },
    speaking: { label: 'Explaining', badgeBg: 'bg-[#7958F5]/20 text-[#c4b5fd]' },
    encouraging: { label: 'Great Try!', badgeBg: 'bg-emerald-500/20 text-emerald-400' },
    success: { label: 'Brilliant!', badgeBg: 'bg-emerald-500/20 text-emerald-300' },
    confused: { label: 'Could you rephrase?', badgeBg: 'bg-purple-500/20 text-purple-300' },
    error: { label: 'Offline / Retry', badgeBg: 'bg-rose-500/20 text-rose-400' },
  };

  // Head and body floating motions
  const ease = 'easeInOut' as const;
  const floatVariants: Record<RobotState, any> = {
    idle: {
      y: [0, -6, 0],
      rotate: personality === 'playful' ? [-1, 1, -1] : [-0.5, 0.5, -0.5],
      transition: { duration: 3.2, repeat: Infinity, ease },
    },
    listening: {
      y: [0, -3, 0],
      rotate: [-2, -2, -2],
      scale: [1, 1.02, 1],
      transition: { duration: 1.8, repeat: Infinity, ease },
    },
    thinking: {
      y: [0, -8, 0],
      rotate: [2, 3, 2],
      transition: { duration: 2.2, repeat: Infinity, ease },
    },
    speaking: {
      y: [0, -4, 0],
      rotate: [-1, 1, -1],
      transition: { duration: 0.5, repeat: Infinity, ease },
    },
    encouraging: {
      y: [0, -5, 0],
      rotate: [0, 0, 0],
      transition: { duration: 1.5, repeat: Infinity, ease },
    },
    success: {
      y: [0, -14, 0],
      scale: [1, 1.08, 1],
      rotate: [-3, 3, -3],
      transition: { duration: 0.8, repeat: Infinity, ease },
    },
    confused: {
      y: [0, -4, 0],
      rotate: [4, 5, 4],
      transition: { duration: 2.5, repeat: Infinity, ease },
    },
    error: {
      y: [0, 2, 0],
      rotate: [0, 0, 0],
      transition: { duration: 2, repeat: Infinity, ease },
    },
  };

  return (
    <div
      className={`relative inline-flex flex-col items-center justify-center select-none ${className}`}
      onClick={interactive ? onTap : undefined}
    >
      {/* Optional Speech Bubble above character */}
      <AnimatePresence>
        {bubbleMessage && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="absolute -top-11 z-30 px-3 py-1.5 rounded-2xl bg-white dark:bg-[#1C1748] border border-[#7958F5]/30 shadow-lg text-[11px] font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap max-w-[220px] truncate pointer-events-none"
          >
            {bubbleMessage}
            <div className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 bg-white dark:bg-[#1C1748] border-r border-b border-[#7958F5]/30 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dynamic Ambient Energy Halo */}
      <motion.div
        className="absolute inset-0 rounded-full blur-xl pointer-events-none"
        animate={
          prefersReducedMotion
            ? { backgroundColor: glowColors[state] || glowColors.idle, scale: 1, opacity: 0.7 }
            : {
                backgroundColor: glowColors[state] || glowColors.idle,
                scale: state === 'success' ? [1, 1.25, 1] : state === 'thinking' ? [1, 1.15, 1] : [1, 1.05, 1],
                opacity: [0.6, 0.9, 0.6],
              }
        }
        transition={
          prefersReducedMotion
            ? { duration: 0.2 }
            : { duration: state === 'success' ? 0.9 : 2.5, repeat: Infinity, ease: 'easeInOut' }
        }
      />

      {/* Main Articulated Character SVG */}
      <motion.div
        className={`${dimensions[size].box} relative z-10 flex items-center justify-center ${
          interactive ? 'cursor-pointer' : ''
        }`}
        variants={prefersReducedMotion ? undefined : floatVariants}
        animate={prefersReducedMotion ? undefined : state}
      >
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full drop-shadow-md overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Metallic Head Gradient */}
            <linearGradient id="headGrad" x1="40" y1="30" x2="160" y2="150" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFFFF" />
              <stop offset="0.6" stopColor="#E9E5FC" />
              <stop offset="1" stopColor="#C4B5FD" />
            </linearGradient>

            {/* NixTalk Purple Gloss Gradient */}
            <linearGradient id="nixPurpleGrad" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
              <stop stopColor="#7958F5" />
              <stop offset="1" stopColor="#3878F6" />
            </linearGradient>

            {/* Dark Faceplate Display Screen */}
            <linearGradient id="visorGrad" x1="50" y1="60" x2="150" y2="120" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0B0824" />
              <stop offset="0.7" stopColor="#15103E" />
              <stop offset="1" stopColor="#1E1754" />
            </linearGradient>

            {/* Neon Cyan Eye Glow */}
            <radialGradient id="eyeGlow" cx="50%" cy="50%" r="50%">
              <stop stopColor="#38BDF8" stopOpacity="1" />
              <stop offset="0.6" stopColor="#0284C7" stopOpacity="0.8" />
              <stop offset="1" stopColor="#0369A1" stopOpacity="0" />
            </radialGradient>

            {/* Success Gold Glow */}
            <radialGradient id="goldGlow" cx="50%" cy="50%" r="50%">
              <stop stopColor="#FDE047" />
              <stop offset="1" stopColor="#CA8A04" />
            </radialGradient>
          </defs>

          {/* 1. TOP ANTENNA & SIGNAL EMITTER */}
          <g id="antenna">
            {/* Stem */}
            <line x1="100" y1="42" x2="100" y2="18" stroke="#7958F5" strokeWidth="5" strokeLinecap="round" />
            {/* Base joint */}
            <circle cx="100" cy="42" r="4.5" fill="#5835E5" />

            {/* Antenna Orb with state reactions */}
            <circle
              cx="100"
              cy="16"
              r="7"
              fill={
                state === 'thinking' ? '#F59E0B' :
                state === 'listening' ? '#38BDF8' :
                state === 'success' ? '#24C58A' :
                state === 'error' ? '#EF4444' :
                '#7958F5'
              }
            />

            {/* Pulse Wave Rings during Thinking/Listening */}
            {!prefersReducedMotion && (state === 'thinking' || state === 'listening' || state === 'speaking') && (
              <circle
                cx="100"
                cy="16"
                r="12"
                stroke={state === 'thinking' ? '#F59E0B' : '#38BDF8'}
                strokeWidth="1.5"
                opacity="0.7"
                className="animate-ping"
              />
            )}
          </g>

          {/* 2. ACOUSTIC EAR SENSORS */}
          <g id="ears">
            {/* Left ear cup */}
            <rect x="36" y="70" width="8" height="28" rx="4" fill="#5835E5" />
            <circle cx="40" cy="84" r="3" fill="#38BDF8" opacity={state === 'listening' ? 1 : 0.6} />
            {/* Right ear cup */}
            <rect x="156" y="70" width="8" height="28" rx="4" fill="#5835E5" />
            <circle cx="160" cy="84" r="3" fill="#38BDF8" opacity={state === 'listening' ? 1 : 0.6} />

            {/* Sound Wave Ripple Arcs during Listening */}
            {state === 'listening' && (
              <>
                <path d="M 30 74 A 12 12 0 0 0 30 94" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.8" />
                <path d="M 24 68 A 18 18 0 0 0 24 100" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.5" />
                <path d="M 170 74 A 12 12 0 0 1 170 94" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.8" />
                <path d="M 176 68 A 18 18 0 0 1 176 100" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.5" />
              </>
            )}
          </g>

          {/* 3. HEAD CHASSIS (Curved Sleek Futuristic Silhouette) */}
          <g id="head">
            <rect
              x="42"
              y="38"
              width="116"
              height="96"
              rx="28"
              fill="url(#headGrad)"
              stroke="#7958F5"
              strokeWidth="3.5"
            />
            {/* Top Gloss highlight */}
            <path
              d="M 60 44 Q 100 38 140 44"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.8"
            />
          </g>

          {/* 4. VISOR / DIGITAL FACE SCREEN */}
          <g id="visor">
            <rect
              x="52"
              y="54"
              width="96"
              height="64"
              rx="18"
              fill="url(#visorGrad)"
              stroke="#38297A"
              strokeWidth="2"
            />
            {/* Subtle screen scanline reflection */}
            <path
              d="M 58 60 L 142 60"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="1.5"
            />
          </g>

          {/* 5. ARTICULATED EYES & EXPRESSIVE DIGITAL PUPILS */}
          <g id="eyes">
            {/* When Blinking: Close into thin LED slits */}
            {isBlinking ? (
              <>
                <line x1="72" y1="84" x2="88" y2="84" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
                <line x1="112" y1="84" x2="128" y2="84" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
              </>
            ) : state === 'success' ? (
              /* Success / Celebration: Joyful Happy Arcs ( ^ ^ ) */
              <>
                <path d="M 70 86 Q 80 72 90 86" stroke="#24C58A" strokeWidth="4.5" strokeLinecap="round" fill="none" />
                <path d="M 110 86 Q 120 72 130 86" stroke="#24C58A" strokeWidth="4.5" strokeLinecap="round" fill="none" />
              </>
            ) : state === 'thinking' ? (
              /* Thinking: Looking upwards/sideways thoughtfully */
              <>
                <circle cx="82" cy="78" r="8.5" fill="#F59E0B" />
                <circle cx="84" cy="76" r="3" fill="#FFFFFF" />
                <circle cx="122" cy="78" r="8.5" fill="#F59E0B" />
                <circle cx="124" cy="76" r="3" fill="#FFFFFF" />
              </>
            ) : state === 'confused' ? (
              /* Confused: One eye inquisitive, one curious */
              <>
                <circle cx="80" cy="80" r="9.5" fill="#A855F7" />
                <circle cx="81" cy="78" r="3.5" fill="#FFFFFF" />
                <path d="M 112 86 Q 120 78 128 86" stroke="#A855F7" strokeWidth="3.5" strokeLinecap="round" fill="none" />
              </>
            ) : state === 'error' ? (
              /* Error / Empathetic: Gentle apologetic slant */
              <>
                <circle cx="80" cy="84" r="7.5" fill="#EF4444" opacity="0.85" />
                <circle cx="120" cy="84" r="7.5" fill="#EF4444" opacity="0.85" />
              </>
            ) : state === 'encouraging' ? (
              /* Encouraging: Warm friendly smiling eyes */
              <>
                <path d="M 72 85 Q 80 76 88 85" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" fill="none" />
                <path d="M 112 85 Q 120 76 128 85" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" fill="none" />
              </>
            ) : (
              /* Idle / Listening: Bright Neon Cyan Focus Gaze */
              <>
                <circle cx="80" cy="82" r="8.5" fill="#38BDF8" />
                <circle cx="82" cy="80" r="3" fill="#FFFFFF" />
                <circle cx="120" cy="82" r="8.5" fill="#38BDF8" />
                <circle cx="122" cy="80" r="3" fill="#FFFFFF" />
                {state === 'listening' && (
                  <>
                    <circle cx="80" cy="82" r="12" stroke="#38BDF8" strokeWidth="1" strokeDasharray="2 2" fill="none" opacity="0.5" />
                    <circle cx="120" cy="82" r="12" stroke="#38BDF8" strokeWidth="1" strokeDasharray="2 2" fill="none" opacity="0.5" />
                  </>
                )}
              </>
            )}
          </g>

          {/* 6. DYNAMIC EXPRESSIVE MOUTH / AUDIO WAVEFORM */}
          <g id="mouth">
            {state === 'speaking' ? (
              /* Audio equalizer bar waveform during speech */
              <g className="animate-pulse">
                <line x1="88" y1="104" x2="88" y2="98" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="94" y1="106" x2="94" y2="96" stroke="#7958F5" strokeWidth="3" strokeLinecap="round" />
                <line x1="100" y1="108" x2="100" y2="94" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
                <line x1="106" y1="106" x2="106" y2="96" stroke="#7958F5" strokeWidth="3" strokeLinecap="round" />
                <line x1="112" y1="104" x2="112" y2="98" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
              </g>
            ) : state === 'success' || state === 'encouraging' ? (
              /* Broad Happy Smile */
              <path d="M 90 98 Q 100 108 110 98" stroke="#24C58A" strokeWidth="3" strokeLinecap="round" fill="none" />
            ) : state === 'confused' ? (
              /* Small inquisitive 'o' */
              <ellipse cx="100" cy="101" rx="4" ry="4.5" fill="#A855F7" opacity="0.8" />
            ) : state === 'error' ? (
              /* Gentle flat comforting line */
              <line x1="92" y1="102" x2="108" y2="102" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
            ) : (
              /* Default subtle friendly smile */
              <path d="M 92 100 Q 100 105 108 100" stroke="#7958F5" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            )}
          </g>

          {/* 7. FLOATING DETACHED MAGNETIC HANDS */}
          <g id="hands">
            {state === 'success' ? (
              /* Both hands raised in triumph! */
              <>
                <ellipse cx="28" cy="46" rx="9" ry="11" fill="url(#headGrad)" stroke="#7958F5" strokeWidth="2.5" transform="rotate(-25 28 46)" />
                <ellipse cx="172" cy="46" rx="9" ry="11" fill="url(#headGrad)" stroke="#7958F5" strokeWidth="2.5" transform="rotate(25 172 46)" />
              </>
            ) : state === 'thinking' ? (
              /* Hand placed under chin */
              <>
                <ellipse cx="108" cy="138" rx="10" ry="8" fill="url(#headGrad)" stroke="#7958F5" strokeWidth="2.5" transform="rotate(10 108 138)" />
                <ellipse cx="32" cy="120" rx="8" ry="10" fill="url(#headGrad)" stroke="#7958F5" strokeWidth="2.5" />
              </>
            ) : state === 'speaking' ? (
              /* Expressive hand gesturing */
              <>
                <ellipse cx="30" cy="118" rx="8" ry="10" fill="url(#headGrad)" stroke="#7958F5" strokeWidth="2.5" />
                <ellipse cx="168" cy="108" rx="9" ry="11" fill="url(#headGrad)" stroke="#7958F5" strokeWidth="2.5" transform="rotate(-15 168 108)" />
              </>
            ) : state === 'encouraging' ? (
              /* Friendly open gesture */
              <>
                <ellipse cx="32" cy="112" rx="9" ry="11" fill="url(#headGrad)" stroke="#7958F5" strokeWidth="2.5" transform="rotate(-10 32 112)" />
                <ellipse cx="168" cy="112" rx="9" ry="11" fill="url(#headGrad)" stroke="#7958F5" strokeWidth="2.5" transform="rotate(10 168 112)" />
              </>
            ) : (
              /* Idle: Floating comfortably by sides */
              <>
                <ellipse cx="30" cy="116" rx="8" ry="10" fill="url(#headGrad)" stroke="#7958F5" strokeWidth="2.5" />
                <ellipse cx="170" cy="116" rx="8" ry="10" fill="url(#headGrad)" stroke="#7958F5" strokeWidth="2.5" />
              </>
            )}
          </g>

          {/* 8. FLOATING LOWER POD / CHASSIS BASE */}
          <g id="body">
            <ellipse cx="100" cy="154" rx="36" ry="16" fill="url(#headGrad)" stroke="#7958F5" strokeWidth="3" />
            {/* Glowing Chest Badge Core */}
            <circle
              cx="100"
              cy="154"
              r="7"
              fill={
                state === 'thinking' ? '#F59E0B' :
                state === 'success' ? '#24C58A' :
                state === 'speaking' ? '#38BDF8' :
                '#7958F5'
              }
            />
            <circle cx="100" cy="154" r="3" fill="#FFFFFF" opacity="0.8" />
          </g>
        </svg>
      </motion.div>

      {/* State badge for small or medium displays */}
      {(size === 'md' || size === 'lg') && (
        <div className="mt-2 text-center">
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase shadow-xs ${
              statusLabels[state]?.badgeBg || 'bg-[#7958F5]/20 text-[#a085ff]'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            {statusLabels[state]?.label || 'Active'}
          </span>
        </div>
      )}
    </div>
  );
};
