import React, { useId } from 'react';
import {
  ChatWallpaperPreset,
  clampWallpaperDim,
  resolveWallpaperPreset,
  CHAT_WALLPAPERS,
} from '../../data/chatWallpapers';

interface ChatWallpaperLayerProps {
  presetId?: string | null;
  preset?: ChatWallpaperPreset | null;
  dimPercent?: number | null;
  isDark?: boolean;
  className?: string;
}

export const ChatWallpaperLayer: React.FC<ChatWallpaperLayerProps> = ({
  presetId,
  preset: explicitPreset,
  dimPercent = 0,
  isDark = false,
  className = '',
}) => {
  const reactId = useId().replace(/:/g, '');
  const resolved =
    explicitPreset || resolveWallpaperPreset(presetId) || CHAT_WALLPAPERS[0];

  const bgValue = isDark ? resolved.darkBackground : resolved.lightBackground;
  const inkColor = isDark ? resolved.darkInk : resolved.lightInk;
  const accentColor = isDark
    ? resolved.darkAccent || resolved.darkInk
    : resolved.lightAccent || resolved.lightInk;
  const clampedDim = resolved.kind === 'default' ? 0 : clampWallpaperDim(dimPercent);

  const hasSvgPattern =
    (resolved.kind === 'doodle' || resolved.kind === 'pattern') &&
    Boolean(resolved.patternId);
  const patternDomId = `nixtalk-wp-${resolved.patternId || 'none'}-${reactId}`;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
      style={
        bgValue.includes('gradient')
          ? { backgroundImage: bgValue }
          : { backgroundColor: bgValue }
      }
    >
      {hasSvgPattern && resolved.patternId && (
        <svg className="w-full h-full block" xmlns="http://www.w3.org/2000/svg">
          <defs>
            {/* ---------------------------------------------------------- */}
            {/* 9 SPACE-AWARE MONOCHROME OUTLINE DOODLE PACKS (224x196)     */}
            {/* Staggered non-grid scatter mixing medium + small linework  */}
            {/* ---------------------------------------------------------- */}
            {resolved.patternId === 'doodle_language' && (
              <pattern id={patternDomId} width="224" height="196" patternUnits="userSpaceOnUse">
                {/* Medium speech bubble (top-left staggered) */}
                <g transform="translate(22 22) rotate(-6 18 14)">
                  <path
                    d="M6 2 H28 A5 5 0 0 1 33 7 V19 A5 5 0 0 1 28 24 H16 L10 30 V24 H6 A5 5 0 0 1 1 19 V7 A5 5 0 0 1 6 2 Z"
                    fill="none"
                    stroke={inkColor}
                    strokeWidth="1.15"
                    strokeLinejoin="round"
                  />
                  <line x1="8" y1="10" x2="25" y2="10" stroke={inkColor} strokeWidth="1.05" strokeLinecap="round" />
                  <line x1="8" y1="15.5" x2="20" y2="15.5" stroke={inkColor} strokeWidth="1.05" strokeLinecap="round" />
                </g>
                {/* Small translation quotation mark */}
                <g transform="translate(104 20) rotate(4 8 8)">
                  <path
                    d="M2 8 Q8 1 14 8 M5 14 H12"
                    fill="none"
                    stroke={inkColor}
                    strokeWidth="1.1"
                    strokeLinecap="round"
                  />
                  <circle cx="8" cy="2.5" r="1.1" fill={inkColor} />
                </g>
                {/* Medium open book (upper-right staggered) */}
                <g transform="translate(158 38) rotate(5 16 12)">
                  <path
                    d="M2 5 Q10 1 16 6 Q22 1 30 5 V22 Q22 18 16 23 Q10 18 2 22 Z M16 6 V23"
                    fill="none"
                    stroke={inkColor}
                    strokeWidth="1.15"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
                {/* Small compact speech tag (mid-right) */}
                <rect
                  x="130"
                  y="98"
                  width="15"
                  height="11"
                  rx="3.5"
                  transform="rotate(-8 137 103)"
                  fill="none"
                  stroke={inkColor}
                  strokeWidth="1.05"
                />
                {/* Medium globe meridian (offset center-left row 2) */}
                <g transform="translate(64 114) rotate(-4 12 12)">
                  <circle cx="12" cy="12" r="11" fill="none" stroke={inkColor} strokeWidth="1.15" />
                  <ellipse cx="12" cy="12" rx="4.8" ry="11" fill="none" stroke={inkColor} strokeWidth="1.0" />
                  <line x1="1" y1="12" x2="23" y2="12" stroke={inkColor} strokeWidth="1.0" />
                </g>
                {/* Small diacritic / glyph curve (lower-right) */}
                <path
                  d="M178 144 Q186 135 194 144 M182 150 H190"
                  fill="none"
                  stroke={inkColor}
                  strokeWidth="1.1"
                  strokeLinecap="round"
                />
                {/* Micro accent dots */}
                <circle cx="26" cy="156" r="1.5" fill={inkColor} />
                <circle cx="204" cy="96" r="1.4" fill={inkColor} />
              </pattern>
            )}

            {resolved.patternId === 'doodle_voice' && (
              <pattern id={patternDomId} width="224" height="196" patternUnits="userSpaceOnUse">
                {/* Medium condenser mic (upper-left) */}
                <g transform="translate(26 18) rotate(-5 14 18)">
                  <rect x="8" y="2" width="12" height="20" rx="6" fill="none" stroke={inkColor} strokeWidth="1.15" />
                  <path d="M3 16 A11 11 0 0 0 25 16 M14 27 V33 M9 33 H19" fill="none" stroke={inkColor} strokeWidth="1.15" strokeLinecap="round" />
                </g>
                {/* Small acoustic ripple */}
                <path
                  d="M104 28 Q112 20 120 28 T136 28"
                  fill="none"
                  stroke={inkColor}
                  strokeWidth="1.1"
                  strokeLinecap="round"
                />
                {/* Medium headphones (upper-right staggered) */}
                <g transform="translate(160 40) rotate(6 14 14)">
                  <path d="M4 16 V11 A10 10 0 0 1 24 11 V16" fill="none" stroke={inkColor} strokeWidth="1.15" strokeLinecap="round" />
                  <rect x="1.5" y="14" width="5" height="9.5" rx="2.2" fill="none" stroke={inkColor} strokeWidth="1.1" />
                  <rect x="21.5" y="14" width="5" height="9.5" rx="2.2" fill="none" stroke={inkColor} strokeWidth="1.1" />
                </g>
                {/* Small 3-bar equalizer (mid-field) */}
                <g transform="translate(134 102)">
                  <line x1="2" y1="6" x2="2" y2="14" stroke={inkColor} strokeWidth="1.2" strokeLinecap="round" />
                  <line x1="7" y1="1" x2="7" y2="17" stroke={inkColor} strokeWidth="1.2" strokeLinecap="round" />
                  <line x1="12" y1="5" x2="12" y2="13" stroke={inkColor} strokeWidth="1.2" strokeLinecap="round" />
                </g>
                {/* Medium soundwave badge (center-left lower) */}
                <g transform="translate(64 118) rotate(-4 14 10)">
                  <line x1="2" y1="8" x2="2" y2="14" stroke={inkColor} strokeWidth="1.2" strokeLinecap="round" />
                  <line x1="8" y1="3" x2="8" y2="19" stroke={inkColor} strokeWidth="1.2" strokeLinecap="round" />
                  <line x1="14" y1="6" x2="14" y2="16" stroke={inkColor} strokeWidth="1.2" strokeLinecap="round" />
                  <line x1="20" y1="2" x2="20" y2="20" stroke={inkColor} strokeWidth="1.2" strokeLinecap="round" />
                  <line x1="26" y1="7" x2="26" y2="15" stroke={inkColor} strokeWidth="1.2" strokeLinecap="round" />
                </g>
                {/* Small speaker arc (lower-right) */}
                <path
                  d="M180 140 A6 6 0 0 1 180 152 M185 137 A10 10 0 0 1 185 155"
                  fill="none"
                  stroke={inkColor}
                  strokeWidth="1.05"
                  strokeLinecap="round"
                />
                <circle cx="28" cy="154" r="1.5" fill={inkColor} />
                <circle cx="204" cy="96" r="1.4" fill={inkColor} />
              </pattern>
            )}

            {resolved.patternId === 'doodle_travel' && (
              <pattern id={patternDomId} width="224" height="196" patternUnits="userSpaceOnUse">
                {/* Medium compass (upper-left) */}
                <g transform="translate(24 22)">
                  <circle cx="12" cy="12" r="11" fill="none" stroke={inkColor} strokeWidth="1.15" />
                  <polygon points="12,4 15,12 12,20 9,12" fill="none" stroke={inkColor} strokeWidth="1.05" strokeLinejoin="round" />
                </g>
                {/* Small dashed flight arc */}
                <path
                  d="M96 34 Q112 18 128 28"
                  fill="none"
                  stroke={inkColor}
                  strokeWidth="1.05"
                  strokeDasharray="2.5 3.5"
                  strokeLinecap="round"
                />
                {/* Medium paper plane (upper-right staggered) */}
                <g transform="translate(160 40) rotate(-6 14 12)">
                  <path d="M2 12 L26 2 L16 22 L11 14 L2 12 Z M11 14 L26 2" fill="none" stroke={inkColor} strokeWidth="1.15" strokeLinejoin="round" />
                </g>
                {/* Small horizon curve (mid-field) */}
                <g transform="translate(132 102)">
                  <circle cx="6" cy="6" r="4.5" fill="none" stroke={inkColor} strokeWidth="1.05" />
                  <line x1="0" y1="12" x2="14" y2="12" stroke={inkColor} strokeWidth="1.05" strokeLinecap="round" />
                </g>
                {/* Medium location pin (lower-left offset) */}
                <g transform="translate(66 116) rotate(4 10 12)">
                  <path d="M4 9 C4 2, 16 2, 16 9 C16 16, 10 23, 10 23 C10 23, 4 16, 4 9 Z" fill="none" stroke={inkColor} strokeWidth="1.15" />
                  <circle cx="10" cy="9" r="2.3" fill="none" stroke={inkColor} strokeWidth="1.05" />
                </g>
                {/* Small passport stamp ring (lower-right) */}
                <circle
                  cx="184"
                  cy="146"
                  r="6.5"
                  fill="none"
                  stroke={inkColor}
                  strokeWidth="1.05"
                  strokeDasharray="2.5 2.5"
                />
                <circle cx="28" cy="154" r="1.5" fill={inkColor} />
                <circle cx="204" cy="94" r="1.5" fill={inkColor} />
              </pattern>
            )}

            {resolved.patternId === 'doodle_education' && (
              <pattern id={patternDomId} width="224" height="196" patternUnits="userSpaceOnUse">
                {/* Medium graduation cap (upper-left) */}
                <g transform="translate(22 22) rotate(-5 16 12)">
                  <polygon points="16,2 30,9 16,16 2,9" fill="none" stroke={inkColor} strokeWidth="1.15" strokeLinejoin="round" />
                  <path d="M7 12 V19 C7 22.5, 25 22.5, 25 19 V12 M29 10 V20" fill="none" stroke={inkColor} strokeWidth="1.1" strokeLinecap="round" />
                </g>
                {/* Small formula / bookmark flag */}
                <path
                  d="M104 20 H116 V34 L110 29.5 L104 34 Z"
                  fill="none"
                  stroke={inkColor}
                  strokeWidth="1.05"
                  strokeLinejoin="round"
                />
                {/* Medium study page (upper-right staggered) */}
                <g transform="translate(162 36) rotate(6 11 13)">
                  <rect x="1" y="1" width="20" height="24" rx="3" fill="none" stroke={inkColor} strokeWidth="1.15" />
                  <line x1="5" y1="8" x2="17" y2="8" stroke={inkColor} strokeWidth="1.0" strokeLinecap="round" />
                  <line x1="5" y1="13" x2="17" y2="13" stroke={inkColor} strokeWidth="1.0" strokeLinecap="round" />
                  <line x1="5" y1="18" x2="13" y2="18" stroke={inkColor} strokeWidth="1.0" strokeLinecap="round" />
                </g>
                {/* Small pencil outline (mid-field) */}
                <g transform="translate(132 100)">
                  <path d="M2 14 L12 4 L16 8 L6 18 L1 19 Z" fill="none" stroke={inkColor} strokeWidth="1.05" strokeLinejoin="round" />
                </g>
                {/* Medium lightbulb (lower-left offset) */}
                <g transform="translate(66 114) rotate(-5 11 13)">
                  <path d="M11 2 A8.5 8.5 0 1 0 11 19 C9.5 19 8.8 21.5 8.8 24 H14.2 C14.2 21.5 13.5 19 12 19 A8.5 8.5 0 0 0 11 2 Z" fill="none" stroke={inkColor} strokeWidth="1.15" strokeLinejoin="round" />
                </g>
                {/* Small spark star (lower-right) */}
                <path
                  d="M184 139 L186 144 L191 146 L186 148 L184 153 L182 148 L177 146 L182 144 Z"
                  fill="none"
                  stroke={inkColor}
                  strokeWidth="1.05"
                  strokeLinejoin="round"
                />
                <circle cx="26" cy="156" r="1.5" fill={inkColor} />
                <circle cx="204" cy="96" r="1.4" fill={inkColor} />
              </pattern>
            )}

            {resolved.patternId === 'doodle_tech' && (
              <pattern id={patternDomId} width="224" height="196" patternUnits="userSpaceOnUse">
                {/* Medium code brackets </> (upper-left) */}
                <g transform="translate(22 24) rotate(-4 15 10)">
                  <path d="M9 3 L1 10 L9 17 M21 3 L29 10 L21 17 M17 1 L13 19" fill="none" stroke={inkColor} strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" />
                </g>
                {/* Small node triad */}
                <g transform="translate(102 22)">
                  <circle cx="2.5" cy="2.5" r="2" fill="none" stroke={inkColor} strokeWidth="1.05" />
                  <circle cx="16.5" cy="2.5" r="2" fill="none" stroke={inkColor} strokeWidth="1.05" />
                  <circle cx="9.5" cy="13.5" r="2" fill="none" stroke={inkColor} strokeWidth="1.05" />
                  <path d="M4.5 2.5 H14.5 M3.8 4.2 L8.3 11.8 M15.2 4.2 L10.7 11.8" fill="none" stroke={inkColor} strokeWidth="1.0" />
                </g>
                {/* Medium terminal frame (upper-right staggered) */}
                <g transform="translate(158 40) rotate(5 14 11)">
                  <rect x="1" y="1" width="26" height="20" rx="3.5" fill="none" stroke={inkColor} strokeWidth="1.15" />
                  <path d="M6 8 L10.5 11 L6 14 M13 14 H20" fill="none" stroke={inkColor} strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
                </g>
                {/* Small diamond lattice (mid-field) */}
                <polygon
                  points="138,100 144,106 138,112 132,106"
                  fill="none"
                  stroke={inkColor}
                  strokeWidth="1.05"
                  strokeLinejoin="round"
                />
                {/* Medium minimal controller / chip (lower-left offset) */}
                <g transform="translate(64 118) rotate(-5 12 10)">
                  <rect x="2" y="2" width="18" height="18" rx="3.5" fill="none" stroke={inkColor} strokeWidth="1.15" />
                  <line x1="11" y1="2" x2="11" y2="20" stroke={inkColor} strokeWidth="0.95" />
                  <line x1="2" y1="11" x2="20" y2="11" stroke={inkColor} strokeWidth="0.95" />
                </g>
                {/* Small prompt chevron (lower-right) */}
                <path
                  d="M178 142 L184 146.5 L178 151 M186 151 H192"
                  fill="none"
                  stroke={inkColor}
                  strokeWidth="1.05"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="26" cy="156" r="1.4" fill={inkColor} />
                <circle cx="204" cy="96" r="1.4" fill={inkColor} />
              </pattern>
            )}

            {resolved.patternId === 'doodle_social' && (
              <pattern id={patternDomId} width="224" height="196" patternUnits="userSpaceOnUse">
                {/* Medium coffee mug (upper-left) */}
                <g transform="translate(24 22) rotate(-5 13 13)">
                  <path d="M3 10 H20 V20 A7 7 0 0 1 13 27 H10 A7 7 0 0 1 3 20 Z" fill="none" stroke={inkColor} strokeWidth="1.15" />
                  <path d="M20 13 H23.5 A2.8 2.8 0 0 1 23.5 19 H20" fill="none" stroke={inkColor} strokeWidth="1.1" />
                  <path d="M9 6 Q10.5 2 9 0 M14.5 6 Q16 2 14.5 0" fill="none" stroke={inkColor} strokeWidth="1.0" strokeLinecap="round" />
                </g>
                {/* Small sparkle */}
                <path
                  d="M110 20 L112 25.5 L117.5 27.5 L112 29.5 L110 35 L108 29.5 L102.5 27.5 L108 25.5 Z"
                  fill="none"
                  stroke={inkColor}
                  strokeWidth="1.05"
                  strokeLinejoin="round"
                />
                {/* Medium twin social circles (upper-right staggered) */}
                <g transform="translate(158 40) rotate(5 14 12)">
                  <circle cx="10" cy="10" r="8.5" fill="none" stroke={inkColor} strokeWidth="1.15" />
                  <circle cx="20" cy="14" r="7" fill="none" stroke={inkColor} strokeWidth="1.1" />
                </g>
                {/* Small open wave (mid-field) */}
                <path
                  d="M130 105 Q138 99 146 105"
                  fill="none"
                  stroke={inkColor}
                  strokeWidth="1.05"
                  strokeLinecap="round"
                />
                {/* Medium smile arc (lower-left offset) */}
                <g transform="translate(66 118) rotate(-4 12 10)">
                  <circle cx="12" cy="12" r="10.5" fill="none" stroke={inkColor} strokeWidth="1.15" />
                  <path d="M7.5 13.5 Q12 18 16.5 13.5" fill="none" stroke={inkColor} strokeWidth="1.1" strokeLinecap="round" />
                  <circle cx="8.5" cy="9.5" r="1.2" fill={inkColor} />
                  <circle cx="15.5" cy="9.5" r="1.2" fill={inkColor} />
                </g>
                {/* Small twin quotes (lower-right) */}
                <path
                  d="M180 144 C180 141, 182 140, 183 142 C183 144.5, 181 146, 179.5 147 M186 144 C186 141, 188 140, 189 142 C189 144.5, 187 146, 185.5 147"
                  fill="none"
                  stroke={inkColor}
                  strokeWidth="1.05"
                  strokeLinecap="round"
                />
                <circle cx="26" cy="156" r="1.4" fill={inkColor} />
                <circle cx="204" cy="96" r="1.4" fill={inkColor} />
              </pattern>
            )}

            {resolved.patternId === 'doodle_music' && (
              <pattern id={patternDomId} width="224" height="196" patternUnits="userSpaceOnUse">
                {/* Medium beamed eighth notes (upper-left) */}
                <g transform="translate(24 22) rotate(-6 13 13)">
                  <path d="M7 21 V5 L22 2 V18" fill="none" stroke={inkColor} strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="4.5" cy="21" r="2.8" fill="none" stroke={inkColor} strokeWidth="1.1" />
                  <circle cx="19.5" cy="18" r="2.8" fill="none" stroke={inkColor} strokeWidth="1.1" />
                </g>
                {/* Small single clef / note */}
                <g transform="translate(106 20)">
                  <path d="M6 12 V2 L11 4" fill="none" stroke={inkColor} strokeWidth="1.05" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="4" cy="12" r="2.2" fill="none" stroke={inkColor} strokeWidth="1.05" />
                </g>
                {/* Medium vinyl disc (upper-right staggered) */}
                <g transform="translate(160 40)">
                  <circle cx="12" cy="12" r="11" fill="none" stroke={inkColor} strokeWidth="1.15" />
                  <circle cx="12" cy="12" r="3.4" fill="none" stroke={inkColor} strokeWidth="1.05" />
                </g>
                {/* Small brushstroke (mid-field) */}
                <path
                  d="M130 108 C135 99 142 99 146 95"
                  fill="none"
                  stroke={inkColor}
                  strokeWidth="1.1"
                  strokeLinecap="round"
                />
                {/* Medium film frame (lower-left offset) */}
                <g transform="translate(64 118) rotate(-4 13 10)">
                  <rect x="1" y="1" width="24" height="18" rx="3" fill="none" stroke={inkColor} strokeWidth="1.15" />
                  <line x1="6" y1="1" x2="6" y2="19" stroke={inkColor} strokeWidth="1.0" />
                  <line x1="20" y1="1" x2="20" y2="19" stroke={inkColor} strokeWidth="1.0" />
                </g>
                {/* Small palette ring (lower-right) */}
                <circle cx="184" cy="146" r="5" fill="none" stroke={inkColor} strokeWidth="1.05" />
                <circle cx="26" cy="156" r="1.4" fill={inkColor} />
                <circle cx="204" cy="96" r="1.4" fill={inkColor} />
              </pattern>
            )}

            {resolved.patternId === 'doodle_food' && (
              <pattern id={patternDomId} width="224" height="196" patternUnits="userSpaceOnUse">
                {/* Medium warm bowl (upper-left) */}
                <g transform="translate(22 24) rotate(-5 14 12)">
                  <path d="M2 12 H26 A12 12 0 0 1 2 12 Z" fill="none" stroke={inkColor} strokeWidth="1.15" strokeLinejoin="round" />
                  <line x1="9" y1="24" x2="19" y2="24" stroke={inkColor} strokeWidth="1.1" strokeLinecap="round" />
                  <line x1="12" y1="2" x2="17" y2="11" stroke={inkColor} strokeWidth="1.0" strokeLinecap="round" />
                </g>
                {/* Small leaf sprout */}
                <path
                  d="M110 34 V20 M110 28 Q103 25 103 20 Q108 21 110 26"
                  fill="none"
                  stroke={inkColor}
                  strokeWidth="1.05"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Medium botanical sprig (upper-right staggered) */}
                <g transform="translate(160 38) rotate(5 12 13)">
                  <path d="M12 24 V2 M12 17 Q3 14 3 7 Q9 8 12 14 M12 11 Q21 8 21 1 Q15 2 12 8" fill="none" stroke={inkColor} strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" />
                </g>
                {/* Small wellness pulse (mid-field) */}
                <path
                  d="M128 106 H134 L137 100 L141 112 L144 106 H149"
                  fill="none"
                  stroke={inkColor}
                  strokeWidth="1.05"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Medium teacup (lower-left offset) */}
                <g transform="translate(64 118) rotate(-4 12 10)">
                  <path d="M2 5 H20 V13 A8 8 0 0 1 2 13 Z" fill="none" stroke={inkColor} strokeWidth="1.15" />
                  <path d="M20 7.5 H23.5 A2.5 2.5 0 0 1 23.5 12.5 H20" fill="none" stroke={inkColor} strokeWidth="1.1" />
                </g>
                {/* Small citrus / saucer dot (lower-right) */}
                <circle cx="184" cy="146" r="5.5" fill="none" stroke={inkColor} strokeWidth="1.05" />
                <circle cx="26" cy="156" r="1.4" fill={inkColor} />
                <circle cx="204" cy="96" r="1.4" fill={inkColor} />
              </pattern>
            )}

            {resolved.patternId === 'doodle_general' && (
              <pattern id={patternDomId} width="224" height="196" patternUnits="userSpaceOnUse">
                {/* Medium quiet speech outline (upper-left) */}
                <g transform="translate(22 24) rotate(-5 14 11)">
                  <rect x="1" y="1" width="24" height="17" rx="6" fill="none" stroke={inkColor} strokeWidth="1.15" />
                  <path d="M7 18 L4 23 L12 18" fill="none" stroke={inkColor} strokeWidth="1.1" strokeLinejoin="round" />
                </g>
                {/* Small four-point star */}
                <path
                  d="M110 20 L112 25 L117 27 L112 29 L110 34 L108 29 L103 27 L108 25 Z"
                  fill="none"
                  stroke={inkColor}
                  strokeWidth="1.05"
                  strokeLinejoin="round"
                />
                {/* Medium dashed focus ring (upper-right staggered) */}
                <g transform="translate(162 40)">
                  <circle cx="11" cy="11" r="9.5" fill="none" stroke={inkColor} strokeWidth="1.1" strokeDasharray="3.5 3.5" />
                  <circle cx="11" cy="11" r="1.8" fill={inkColor} />
                </g>
                {/* Small soft wave (mid-field) */}
                <path
                  d="M128 106 Q135 100 142 106 T152 106"
                  fill="none"
                  stroke={inkColor}
                  strokeWidth="1.05"
                  strokeLinecap="round"
                />
                {/* Medium delicate ribbon loop (lower-left offset) */}
                <path
                  d="M62 126 Q73 114 82 126 T100 126"
                  fill="none"
                  stroke={inkColor}
                  strokeWidth="1.15"
                  strokeLinecap="round"
                />
                {/* Small rounded diamond (lower-right) */}
                <polygon
                  points="184,140 189,146 184,152 179,146"
                  fill="none"
                  stroke={inkColor}
                  strokeWidth="1.05"
                  strokeLinejoin="round"
                />
                <circle cx="26" cy="156" r="1.4" fill={inkColor} />
                <circle cx="204" cy="96" r="1.4" fill={inkColor} />
              </pattern>
            )}

            {/* ---------------------------------------------------------- */}
            {/* LEGACY CURATED SVG PATTERNS                                */}
            {/* ---------------------------------------------------------- */}
            {resolved.patternId === 'calligraphy' && (
              <pattern
                id={patternDomId}
                width="120"
                height="120"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M18 32 C28 14, 46 14, 52 30 C58 46, 36 56, 26 42 C22 36, 28 24, 42 26"
                  fill="none"
                  stroke={inkColor}
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M74 22 L92 40 M92 22 L84 44"
                  fill="none"
                  stroke={accentColor}
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                <path
                  d="M68 84 C78 66, 98 70, 102 88 C105 100, 88 106, 78 96"
                  fill="none"
                  stroke={inkColor}
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <circle cx="28" cy="88" r="7" fill="none" stroke={accentColor} strokeWidth="1.4" />
                <circle cx="28" cy="88" r="1.8" fill={inkColor} />
                <path
                  d="M52 60 Q62 52 68 62"
                  fill="none"
                  stroke={accentColor}
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </pattern>
            )}

            {resolved.patternId === 'waveforms' && (
              <pattern
                id={patternDomId}
                width="128"
                height="96"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M8 32 Q24 14 40 32 T72 32 T104 32 T128 32"
                  fill="none"
                  stroke={inkColor}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M0 64 Q16 78 32 64 T64 64 T96 64 T128 64"
                  fill="none"
                  stroke={accentColor}
                  strokeWidth="1.35"
                  strokeLinecap="round"
                />
                <line x1="20" y1="42" x2="20" y2="54" stroke={inkColor} strokeWidth="2" strokeLinecap="round" />
                <line x1="27" y1="38" x2="27" y2="58" stroke={accentColor} strokeWidth="2" strokeLinecap="round" />
                <line x1="34" y1="44" x2="34" y2="52" stroke={inkColor} strokeWidth="2" strokeLinecap="round" />
                <line x1="88" y1="40" x2="88" y2="56" stroke={inkColor} strokeWidth="2" strokeLinecap="round" />
                <line x1="95" y1="35" x2="95" y2="61" stroke={accentColor} strokeWidth="2" strokeLinecap="round" />
                <line x1="102" y1="43" x2="102" y2="53" stroke={inkColor} strokeWidth="2" strokeLinecap="round" />
              </pattern>
            )}

            {resolved.patternId === 'atlas' && (
              <pattern
                id={patternDomId}
                width="140"
                height="140"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="38" cy="38" r="18" fill="none" stroke={inkColor} strokeWidth="1.4" />
                <ellipse cx="38" cy="38" rx="8" ry="18" fill="none" stroke={inkColor} strokeWidth="1.1" />
                <line x1="20" y1="38" x2="56" y2="38" stroke={inkColor} strokeWidth="1.1" />
                <path
                  d="M94 28 C94 21, 106 21, 106 28 C106 36, 100 44, 100 44 C100 44, 94 36, 94 28 Z"
                  fill="none"
                  stroke={accentColor}
                  strokeWidth="1.5"
                />
                <circle cx="100" cy="28" r="2" fill={inkColor} />
                <path
                  d="M24 102 L48 92 L42 114 L34 105 Z"
                  fill="none"
                  stroke={accentColor}
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
                <circle cx="104" cy="102" r="14" fill="none" stroke={inkColor} strokeWidth="1.3" strokeDasharray="3 3" />
                <line x1="94" y1="102" x2="114" y2="102" stroke={accentColor} strokeWidth="1.1" />
              </pattern>
            )}

            {resolved.patternId === 'study_grid' && (
              <pattern
                id={patternDomId}
                width="64"
                height="64"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 64 0 L 0 0 0 64"
                  fill="none"
                  stroke={inkColor}
                  strokeWidth="1"
                />
                <path
                  d="M 32 0 L 32 64 M 0 32 L 64 32"
                  fill="none"
                  stroke={accentColor}
                  strokeWidth="0.6"
                  strokeDasharray="2 3"
                />
                <circle cx="32" cy="32" r="1.4" fill={inkColor} />
              </pattern>
            )}

            {resolved.patternId === 'constellations' && (
              <pattern
                id={patternDomId}
                width="136"
                height="136"
                patternUnits="userSpaceOnUse"
              >
                <polyline
                  points="22,30 48,18 70,42 44,58 22,30"
                  fill="none"
                  stroke={inkColor}
                  strokeWidth="1.1"
                />
                <circle cx="22" cy="30" r="2.2" fill={accentColor} />
                <circle cx="48" cy="18" r="2" fill={inkColor} />
                <circle cx="70" cy="42" r="2.4" fill={accentColor} />
                <circle cx="44" cy="58" r="1.8" fill={inkColor} />
                <polyline
                  points="86,88 108,74 122,98 98,116"
                  fill="none"
                  stroke={inkColor}
                  strokeWidth="1.1"
                />
                <circle cx="86" cy="88" r="2" fill={accentColor} />
                <circle cx="108" cy="74" r="2.2" fill={inkColor} />
                <circle cx="122" cy="98" r="1.8" fill={inkColor} />
                <circle cx="98" cy="116" r="2.2" fill={accentColor} />
                <path
                  d="M108 26 L110 31 L115 33 L110 35 L108 40 L106 35 L101 33 L106 31 Z"
                  fill={accentColor}
                />
              </pattern>
            )}

            {resolved.patternId === 'botanical' && (
              <pattern
                id={patternDomId}
                width="132"
                height="132"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M28 52 C28 30, 48 22, 54 22 C54 38, 44 52, 28 52 Z"
                  fill="none"
                  stroke={inkColor}
                  strokeWidth="1.5"
                />
                <path
                  d="M28 52 L50 26"
                  fill="none"
                  stroke={accentColor}
                  strokeWidth="1.1"
                />
                <path
                  d="M84 96 C84 76, 102 68, 110 68 C110 86, 98 96, 84 96 Z"
                  fill="none"
                  stroke={inkColor}
                  strokeWidth="1.5"
                />
                <path
                  d="M84 96 L106 72"
                  fill="none"
                  stroke={accentColor}
                  strokeWidth="1.1"
                />
                <path
                  d="M92 24 C104 28, 108 40, 102 48"
                  fill="none"
                  stroke={accentColor}
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                <circle cx="38" cy="96" r="5" fill="none" stroke={accentColor} strokeWidth="1.3" />
              </pattern>
            )}
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternDomId})`} />
        </svg>
      )}

      {clampedDim > 0 && (
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: isDark
              ? `rgba(10, 8, 28, ${clampedDim / 100})`
              : `rgba(255, 255, 255, ${clampedDim / 100})`,
          }}
        />
      )}
    </div>
  );
};
