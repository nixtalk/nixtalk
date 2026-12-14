import React from 'react';

interface VisualProps {
  className?: string;
}

/**
 * Hero Learning Journey illustration:
 * Clean geometric ascending pathway & open lesson folio in NixTalk's original palette.
 */
export const LearningHeroIllustration: React.FC<VisualProps> = ({ className = 'w-full h-auto' }) => (
  <svg
    viewBox="0 0 248 164"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Illustration of a structured English learning pathway"
  >
    {/* Soft Lavender Backdrop Card Shape */}
    <rect
      x="10"
      y="8"
      width="228"
      height="148"
      rx="20"
      className="fill-[#F5F3FF] dark:fill-[#130F35]"
    />
    {/* Subtle Coordinate Guide Lines */}
    <path
      d="M28 128H218M28 96H218M28 64H218"
      className="stroke-[#7655F6]/15 dark:stroke-[#7655F6]/25"
      strokeWidth="1"
      strokeDasharray="4 4"
    />

    {/* Atmospheric Speech Bubble Motif */}
    <path
      d="M144 20H202C206.418 20 210 23.5817 210 28V44C210 48.4183 206.418 52 202 52H164L154 59V52H144C139.582 52 136 48.4183 136 44V28C136 23.5817 139.582 20 144 20Z"
      className="fill-white dark:fill-[#1D184D] stroke-[#7655F6]/30"
      strokeWidth="1.3"
    />
    <rect x="148" y="31" width="34" height="4" rx="2" fill="#7655F6" />
    <rect
      x="148"
      y="39"
      width="46"
      height="3.5"
      rx="1.75"
      className="fill-[#25213D]/25 dark:fill-white/30"
    />
    <circle cx="195" cy="33" r="3" fill="#059669" />

    {/* Open Structured Lesson & Vocabulary Folio */}
    <rect
      x="30"
      y="36"
      width="92"
      height="100"
      rx="12"
      className="fill-white dark:fill-[#1D184D] stroke-[#25213D]/15 dark:stroke-[#7655F6]/35"
      strokeWidth="1.5"
    />
    <rect x="42" y="50" width="40" height="6" rx="3" fill="#7655F6" />
    <rect
      x="42"
      y="64"
      width="66"
      height="5"
      rx="2.5"
      className="fill-[#25213D]/20 dark:fill-white/25"
    />
    <rect
      x="42"
      y="75"
      width="52"
      height="5"
      rx="2.5"
      className="fill-[#25213D]/15 dark:fill-white/20"
    />
    <rect
      x="42"
      y="92"
      width="68"
      height="28"
      rx="7"
      className="fill-[#F5F3FF] dark:fill-[#130F35] stroke-[#7655F6]/30"
      strokeWidth="1.2"
    />
    <path
      d="M53 106L60 112L74 100"
      stroke="#059669"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <rect
      x="82"
      y="103"
      width="18"
      height="4.5"
      rx="2.25"
      className="fill-[#25213D]/25 dark:fill-white/30"
    />

    {/* Guided Ascending Learning Path */}
    <path
      d="M132 122C152 122 152 96 172 96C192 96 192 66 212 66"
      stroke="#7655F6"
      strokeWidth="3"
      strokeLinecap="round"
    />
    {/* Milestone Nodes */}
    <circle
      cx="132"
      cy="122"
      r="6"
      className="fill-white dark:fill-[#18143F]"
      stroke="#7655F6"
      strokeWidth="2.5"
    />
    <circle
      cx="172"
      cy="96"
      r="6"
      className="fill-white dark:fill-[#18143F]"
      stroke="#7655F6"
      strokeWidth="2.5"
    />
    <circle cx="212" cy="66" r="8" fill="#7655F6" />
    <path
      d="M208.5 66L211 68.5L216 63.5"
      stroke="#FFFFFF"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Programme 1: General English Academy
 * Open curriculum book + structured syntax & skill blocks.
 */
export const GeneralEnglishIllustration: React.FC<VisualProps> = ({ className = 'w-14 h-14' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="64" height="64" rx="14" className="fill-[#F5F3FF] dark:fill-[#221B54]" />
    {/* Book Pages */}
    <path
      d="M15 20C15 18.3431 16.3431 17 18 17H30C31.1046 17 32 17.8954 32 19V45C32 43.8954 31.1046 43 30 43H18C16.3431 43 15 41.6569 15 40V20Z"
      className="fill-white dark:fill-[#18143F] stroke-[#25213D] dark:stroke-[#C4B5FD]"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M49 20C49 18.3431 47.6569 17 46 17H34C32.8954 17 32 17.8954 32 19V45C32 43.8954 32.8954 43 34 43H46C47.6569 43 49 41.6569 49 40V20Z"
      className="fill-white dark:fill-[#18143F] stroke-[#25213D] dark:stroke-[#C4B5FD]"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    {/* Structured Grammar Lines */}
    <rect x="20" y="23" width="8" height="3" rx="1.5" fill="#7655F6" />
    <rect x="20" y="29" width="8" height="2.5" rx="1.25" className="fill-[#25213D]/30 dark:fill-white/35" />
    <rect x="20" y="34" width="6" height="2.5" rx="1.25" className="fill-[#25213D]/25 dark:fill-white/25" />
    <rect x="36" y="23" width="8" height="3" rx="1.5" fill="#7655F6" />
    <rect x="36" y="29" width="8" height="2.5" rx="1.25" className="fill-[#25213D]/30 dark:fill-white/35" />
    <rect x="36" y="34" width="8" height="2.5" rx="1.25" className="fill-[#25213D]/25 dark:fill-white/25" />
    {/* Bottom ribbon marker */}
    <path d="M29 45L32 49L35 45" stroke="#7655F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Programme 2: 30-Day English Programme
 * Structured 30-day calendar matrix with steady daily checkpoints.
 */
export const ThirtyDayIllustration: React.FC<VisualProps> = ({ className = 'w-14 h-14' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="64" height="64" rx="14" className="fill-[#F5F3FF] dark:fill-[#221B54]" />
    <rect
      x="14"
      y="17"
      width="36"
      height="32"
      rx="6"
      className="fill-white dark:fill-[#18143F] stroke-[#25213D] dark:stroke-[#C4B5FD]"
      strokeWidth="1.8"
    />
    {/* Calendar Header */}
    <path
      d="M14 24C14 19.5817 17.5817 16 22 16H42C46.4183 16 50 19.5817 50 24V26H14V24Z"
      fill="#7655F6"
    />
    <path d="M23 13V19M41 13V19" stroke="#25213D" className="dark:stroke-[#E5E1FA]" strokeWidth="2" strokeLinecap="round" />
    {/* Daily Rhythm Grid Dots */}
    <rect x="20" y="31" width="5" height="4" rx="1.2" fill="#7655F6" />
    <rect x="29.5" y="31" width="5" height="4" rx="1.2" fill="#7655F6" />
    <rect x="39" y="31" width="5" height="4" rx="1.2" fill="#059669" />
    <rect x="20" y="39" width="5" height="4" rx="1.2" className="fill-[#25213D]/20 dark:fill-white/25" />
    <rect x="29.5" y="39" width="5" height="4" rx="1.2" className="fill-[#25213D]/20 dark:fill-white/25" />
    <rect x="39" y="39" width="5" height="4" rx="1.2" className="fill-[#25213D]/20 dark:fill-white/25" />
  </svg>
);

/**
 * Programme 3: IELTS Preparation
 * Dual-pathway academic examination booklet & rubric indicator.
 */
export const IeltsIllustration: React.FC<VisualProps> = ({ className = 'w-14 h-14' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="64" height="64" rx="14" className="fill-[#FEF7EE] dark:fill-[#241E4E]" />
    {/* Back Sheet (General Training) */}
    <rect
      x="20"
      y="14"
      width="28"
      height="34"
      rx="5"
      className="fill-white/80 dark:fill-[#18143F] stroke-[#25213D]/40 dark:stroke-[#C4B5FD]/50"
      strokeWidth="1.6"
    />
    {/* Front Examination Sheet (Academic) */}
    <rect
      x="15"
      y="18"
      width="28"
      height="33"
      rx="5"
      className="fill-white dark:fill-[#1D184D] stroke-[#25213D] dark:stroke-[#C4B5FD]"
      strokeWidth="1.8"
    />
    {/* Mini Academic Bar Chart Motif */}
    <rect x="21" y="34" width="4" height="9" rx="1.2" fill="#7655F6" />
    <rect x="27" y="29" width="4" height="14" rx="1.2" fill="#D97706" />
    <rect x="33" y="25" width="4" height="18" rx="1.2" fill="#059669" />
    {/* Top lines */}
    <rect x="21" y="23" width="10" height="2.5" rx="1.25" className="fill-[#25213D] dark:fill-white" />
  </svg>
);

/**
 * Programme 4: PTE Academic
 * Computer-based language assessment monitor & acoustic waveform.
 */
export const PteIllustration: React.FC<VisualProps> = ({ className = 'w-14 h-14' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="64" height="64" rx="14" className="fill-[#EEF4FF] dark:fill-[#1E204E]" />
    {/* Assessment Monitor */}
    <rect
      x="13"
      y="16"
      width="38"
      height="26"
      rx="5"
      className="fill-white dark:fill-[#18143F] stroke-[#25213D] dark:stroke-[#C4B5FD]"
      strokeWidth="1.8"
    />
    {/* Integrated Acoustic Waveform Bars */}
    <rect x="20" y="27" width="3" height="6" rx="1.5" fill="#7655F6" />
    <rect x="25.5" y="23" width="3" height="14" rx="1.5" fill="#2563EB" />
    <rect x="31" y="21" width="3" height="18" rx="1.5" fill="#7655F6" />
    <rect x="36.5" y="25" width="3" height="10" rx="1.5" fill="#2563EB" />
    <rect x="42" y="27" width="3" height="6" rx="1.5" fill="#7655F6" />
    {/* Stand Base */}
    <path
      d="M32 42V47M24 47H40"
      className="stroke-[#25213D] dark:stroke-[#C4B5FD]"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);
