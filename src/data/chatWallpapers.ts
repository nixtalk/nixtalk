import { resolveCanonicalCategory } from './categories';

export type ChatWallpaperKind =
  | 'default'
  | 'auto_context'
  | 'doodle'
  | 'pattern'
  | 'gradient'
  | 'solid';

export type DoodleThemeId =
  | 'doodle_language'
  | 'doodle_voice'
  | 'doodle_travel'
  | 'doodle_education'
  | 'doodle_tech'
  | 'doodle_social'
  | 'doodle_music'
  | 'doodle_food'
  | 'doodle_general';

export interface ConversationWallpaperMeta {
  category?: string | null;
  topic?: string | null;
  targetLanguage?: string | null;
  isGroup?: boolean | null;
}

export interface ChatWallpaperPreset {
  id: string;
  name: string;
  subtitle: string;
  kind: ChatWallpaperKind;
  lightBackground: string;
  darkBackground: string;
  lightInk: string;
  darkInk: string;
  lightAccent?: string;
  darkAccent?: string;
  patternId?:
    | DoodleThemeId
    | 'calligraphy'
    | 'waveforms'
    | 'atlas'
    | 'study_grid'
    | 'constellations'
    | 'botanical';
}

export const AUTO_CONTEXT_WALLPAPER_ID = 'auto_context';
export const MIN_WALLPAPER_DIM = 0;
export const MAX_WALLPAPER_DIM = 40;

export const CHAT_WALLPAPERS: ChatWallpaperPreset[] = [
  {
    id: 'default',
    name: 'Plain Adaptive Surface',
    subtitle: 'Clean minimal theme background without doodles',
    kind: 'default',
    lightBackground: '#F8FAFC',
    darkBackground: '#100D2B',
    lightInk: '#64748B',
    darkInk: '#94A3B8',
  },

  // 9 Space-Aware Monochrome Outline Doodle Packs
  // Calibrated to ~3-6% ink contrast in Light Mode and ~4-8% in Dark Mode
  {
    id: 'doodle_language',
    name: 'Language Exchange Doodles',
    subtitle: 'Subtle speech bubbles, books & globe linework',
    kind: 'doodle',
    patternId: 'doodle_language',
    lightBackground: '#F8FAFC',
    darkBackground: '#100D2B',
    lightInk: 'rgba(30, 27, 75, 0.048)',
    darkInk: 'rgba(226, 232, 240, 0.062)',
  },
  {
    id: 'doodle_voice',
    name: 'Voice Lounge Doodles',
    subtitle: 'Monochrome microphones & acoustic arc outlines',
    kind: 'doodle',
    patternId: 'doodle_voice',
    lightBackground: '#F8FAFC',
    darkBackground: '#100D2B',
    lightInk: 'rgba(30, 27, 75, 0.048)',
    darkInk: 'rgba(226, 232, 240, 0.062)',
  },
  {
    id: 'doodle_travel',
    name: 'Travel & Culture Doodles',
    subtitle: 'Delicate compass, paper plane & meridian doodles',
    kind: 'doodle',
    patternId: 'doodle_travel',
    lightBackground: '#F8FAFC',
    darkBackground: '#100D2B',
    lightInk: 'rgba(30, 27, 75, 0.048)',
    darkInk: 'rgba(226, 232, 240, 0.062)',
  },
  {
    id: 'doodle_education',
    name: 'Study & Career Doodles',
    subtitle: 'Academic cap, notebook, pencil & lightbulb sketches',
    kind: 'doodle',
    patternId: 'doodle_education',
    lightBackground: '#F8FAFC',
    darkBackground: '#100D2B',
    lightInk: 'rgba(30, 27, 75, 0.048)',
    darkInk: 'rgba(226, 232, 240, 0.062)',
  },
  {
    id: 'doodle_tech',
    name: 'Tech & Gaming Doodles',
    subtitle: 'Clean code brackets, nodes & controller linework',
    kind: 'doodle',
    patternId: 'doodle_tech',
    lightBackground: '#F8FAFC',
    darkBackground: '#100D2B',
    lightInk: 'rgba(30, 27, 75, 0.046)',
    darkInk: 'rgba(226, 232, 240, 0.06)',
  },
  {
    id: 'doodle_social',
    name: 'Coffee & Social Doodles',
    subtitle: 'Friendly coffee mugs, twin quotes & spark outlines',
    kind: 'doodle',
    patternId: 'doodle_social',
    lightBackground: '#F8FAFC',
    darkBackground: '#100D2B',
    lightInk: 'rgba(30, 27, 75, 0.046)',
    darkInk: 'rgba(226, 232, 240, 0.06)',
  },
  {
    id: 'doodle_music',
    name: 'Music, Art & Film Doodles',
    subtitle: 'Soft music notes, film frame & brush outlines',
    kind: 'doodle',
    patternId: 'doodle_music',
    lightBackground: '#F8FAFC',
    darkBackground: '#100D2B',
    lightInk: 'rgba(30, 27, 75, 0.048)',
    darkInk: 'rgba(226, 232, 240, 0.062)',
  },
  {
    id: 'doodle_food',
    name: 'Cooking & Wellness Doodles',
    subtitle: 'Gentle teacup, whisk, botanical sprig & bowl outlines',
    kind: 'doodle',
    patternId: 'doodle_food',
    lightBackground: '#F8FAFC',
    darkBackground: '#100D2B',
    lightInk: 'rgba(30, 27, 75, 0.046)',
    darkInk: 'rgba(226, 232, 240, 0.06)',
  },
  {
    id: 'doodle_general',
    name: 'NixTalk Quiet Doodles',
    subtitle: 'Minimalist speech bubbles, stars & quiet loop marks',
    kind: 'doodle',
    patternId: 'doodle_general',
    lightBackground: '#F8FAFC',
    darkBackground: '#100D2B',
    lightInk: 'rgba(30, 27, 75, 0.042)',
    darkInk: 'rgba(226, 232, 240, 0.056)',
  },

  // Curated NixTalk Seamless SVG Patterns (6)
  {
    id: 'pattern_calligraphy',
    name: 'Calligraphy & Script',
    subtitle: 'Delicate script loops & nib marks',
    kind: 'pattern',
    patternId: 'calligraphy',
    lightBackground: '#F6F4FF',
    darkBackground: '#130F33',
    lightInk: 'rgba(118, 85, 246, 0.14)',
    darkInk: 'rgba(167, 139, 250, 0.16)',
    lightAccent: 'rgba(56, 120, 246, 0.10)',
    darkAccent: 'rgba(96, 165, 250, 0.12)',
  },
  {
    id: 'pattern_waveforms',
    name: 'Audio Waveforms',
    subtitle: 'Subtle voice studio acoustic waves',
    kind: 'pattern',
    patternId: 'waveforms',
    lightBackground: '#F3F7FF',
    darkBackground: '#0E1436',
    lightInk: 'rgba(56, 120, 246, 0.14)',
    darkInk: 'rgba(96, 165, 250, 0.16)',
    lightAccent: 'rgba(121, 88, 245, 0.11)',
    darkAccent: 'rgba(139, 92, 246, 0.14)',
  },
  {
    id: 'pattern_atlas',
    name: 'World Atlas',
    subtitle: 'Passport stamps, pins & meridian arcs',
    kind: 'pattern',
    patternId: 'atlas',
    lightBackground: '#F2FAF7',
    darkBackground: '#0D2129',
    lightInk: 'rgba(16, 185, 129, 0.14)',
    darkInk: 'rgba(52, 211, 153, 0.15)',
    lightAccent: 'rgba(59, 130, 246, 0.10)',
    darkAccent: 'rgba(96, 165, 250, 0.12)',
  },
  {
    id: 'pattern_study_grid',
    name: 'Study Grid Notes',
    subtitle: 'Crisp graph rule & margin ticks',
    kind: 'pattern',
    patternId: 'study_grid',
    lightBackground: '#FAF9F5',
    darkBackground: '#151238',
    lightInk: 'rgba(100, 116, 139, 0.13)',
    darkInk: 'rgba(148, 163, 184, 0.14)',
    lightAccent: 'rgba(118, 85, 246, 0.11)',
    darkAccent: 'rgba(167, 139, 250, 0.12)',
  },
  {
    id: 'pattern_constellations',
    name: 'Night Constellations',
    subtitle: 'Celestial geometry & star paths',
    kind: 'pattern',
    patternId: 'constellations',
    lightBackground: '#F4F3FC',
    darkBackground: '#0C0A24',
    lightInk: 'rgba(99, 102, 241, 0.14)',
    darkInk: 'rgba(196, 181, 253, 0.18)',
    lightAccent: 'rgba(245, 158, 11, 0.12)',
    darkAccent: 'rgba(251, 191, 36, 0.14)',
  },
  {
    id: 'pattern_botanical',
    name: 'Botanical Quiet',
    subtitle: 'Calm organic leaf outlines',
    kind: 'pattern',
    patternId: 'botanical',
    lightBackground: '#F3FAF6',
    darkBackground: '#0E1F24',
    lightInk: 'rgba(36, 197, 138, 0.14)',
    darkInk: 'rgba(52, 211, 153, 0.14)',
    lightAccent: 'rgba(20, 184, 166, 0.10)',
    darkAccent: 'rgba(45, 212, 191, 0.12)',
  },
  // Curated Gradients
  {
    id: 'gradient_aurora_violet',
    name: 'Aurora Violet',
    subtitle: 'Soft NixTalk violet-blue wash',
    kind: 'gradient',
    lightBackground: 'linear-gradient(145deg, #F4F1FF 0%, #EDF4FF 55%, #F7F5FF 100%)',
    darkBackground: 'linear-gradient(145deg, #17113E 0%, #111842 55%, #1D1447 100%)',
    lightInk: '#7655F6',
    darkInk: '#A78BFA',
  },
  {
    id: 'gradient_midnight_indigo',
    name: 'Midnight Indigo',
    subtitle: 'Deep evening study gradient',
    kind: 'gradient',
    lightBackground: 'linear-gradient(145deg, #EDEFFE 0%, #E2E8F8 100%)',
    darkBackground: 'linear-gradient(145deg, #0D102C 0%, #1B184E 60%, #111B3F 100%)',
    lightInk: '#4338CA',
    darkInk: '#818CF8',
  },
  {
    id: 'gradient_emerald_dusk',
    name: 'Emerald Dusk',
    subtitle: 'Calm mint & slate horizon',
    kind: 'gradient',
    lightBackground: 'linear-gradient(145deg, #ECFDF5 0%, #EFF6FF 100%)',
    darkBackground: 'linear-gradient(145deg, #0B2425 0%, #131B3C 100%)',
    lightInk: '#059669',
    darkInk: '#34D399',
  },
  // Curated Solids
  {
    id: 'solid_linen',
    name: 'Warm Linen',
    subtitle: 'Paper-soft reading tone',
    kind: 'solid',
    lightBackground: '#F7F3EA',
    darkBackground: '#19162E',
    lightInk: '#92400E',
    darkInk: '#FCD34D',
  },
  {
    id: 'solid_slate_mist',
    name: 'Mist Slate',
    subtitle: 'Low-glare cool neutral',
    kind: 'solid',
    lightBackground: '#EFF3F8',
    darkBackground: '#11162E',
    lightInk: '#475569',
    darkInk: '#94A3B8',
  },
  {
    id: 'solid_deep_iris',
    name: 'Deep Iris',
    subtitle: 'Studio night focus',
    kind: 'solid',
    lightBackground: '#EEEBFF',
    darkBackground: '#120D38',
    lightInk: '#5B21B6',
    darkInk: '#C4B5FD',
  },
];

const PRESET_BY_ID = new Map<string, ChatWallpaperPreset>(
  CHAT_WALLPAPERS.map(item => [item.id, item])
);

const LEGACY_GRADIENT_TO_PRESET: Record<string, string> = {
  'linear-gradient(135deg, rgba(121, 88, 245, 0.22) 0%, rgba(56, 120, 246, 0.16) 100%)':
    'gradient_aurora_violet',
  'linear-gradient(135deg, rgba(15, 23, 42, 0.92) 0%, rgba(49, 46, 129, 0.85) 100%)':
    'gradient_midnight_indigo',
  'linear-gradient(135deg, rgba(6, 95, 70, 0.28) 0%, rgba(30, 27, 75, 0.35) 100%)':
    'gradient_emerald_dusk',
};

const CATEGORY_TO_DOODLE: Record<string, DoodleThemeId> = {
  language_practice: 'doodle_language',
  culture_traditions: 'doodle_language',
  faith_values: 'doodle_language',
  debate_opinions: 'doodle_language',
  travel_adventure: 'doodle_travel',
  nature_environment: 'doodle_travel',
  pets_animals: 'doodle_travel',
  education_study: 'doodle_education',
  books_reading: 'doodle_education',
  science_knowledge: 'doodle_education',
  business_networking: 'doodle_education',
  tech_programming: 'doodle_tech',
  gaming_esports: 'doodle_tech',
  friendship_social: 'doodle_social',
  daily_life: 'doodle_social',
  fashion_style: 'doodle_social',
  music_singing: 'doodle_music',
  movies_tv_anime: 'doodle_music',
  art_crafts: 'doodle_music',
  cooking_baking: 'doodle_food',
  health_wellness: 'doodle_food',
  sports_fitness: 'doodle_food',
};

/**
 * Validates that a chat wallpaper token is strictly from the curated built-in catalog,
 * `'auto_context'`, or a known safe legacy built-in gradient string. Never permits external URLs,
 * arbitrary `url(...)`, `data:`, `javascript:`, or HTML injection.
 */
export function isSafeWallpaperValue(value?: string | null): boolean {
  if (value === undefined || value === null || value === '') return true;
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (trimmed === AUTO_CONTEXT_WALLPAPER_ID) return true;
  if (trimmed.length > 160) return false;

  const lower = trimmed.toLowerCase();
  if (
    lower.includes('http://') ||
    lower.includes('https://') ||
    lower.includes('data:') ||
    lower.includes('javascript:') ||
    lower.includes('url(') ||
    lower.includes('<') ||
    lower.includes('>')
  ) {
    return false;
  }

  if (PRESET_BY_ID.has(trimmed)) return true;
  if (Object.prototype.hasOwnProperty.call(LEGACY_GRADIENT_TO_PRESET, trimmed)) return true;
  return false;
}

export function resolveWallpaperPreset(rawValue?: string | null): ChatWallpaperPreset | null {
  if (!rawValue || typeof rawValue !== 'string') return null;
  const trimmed = rawValue.trim();
  if (!trimmed || trimmed === AUTO_CONTEXT_WALLPAPER_ID || !isSafeWallpaperValue(trimmed)) {
    return null;
  }

  const direct = PRESET_BY_ID.get(trimmed);
  if (direct) return direct;

  const mappedId = LEGACY_GRADIENT_TO_PRESET[trimmed];
  if (mappedId) {
    return PRESET_BY_ID.get(mappedId) || null;
  }

  return null;
}

export function clampWallpaperDim(dim?: number | null): number {
  if (typeof dim !== 'number' || !Number.isFinite(dim)) return 0;
  return Math.min(MAX_WALLPAPER_DIM, Math.max(MIN_WALLPAPER_DIM, Math.round(dim)));
}

/**
 * Selects a space-aware subtle monochrome doodle pack using ONLY explicit
 * conversation/group metadata (category, topic, targetLanguage, isGroup).
 * Privacy invariant: NEVER reads, scans, or classifies private message text.
 */
export function resolveConversationContextWallpaper(
  meta?: ConversationWallpaperMeta | null
): ChatWallpaperPreset {
  const fallback = PRESET_BY_ID.get('doodle_general')!;
  if (!meta) return fallback;

  // 1) Canonical Category match
  const cat = resolveCanonicalCategory(meta.category);
  if (cat && CATEGORY_TO_DOODLE[cat.id]) {
    return PRESET_BY_ID.get(CATEGORY_TO_DOODLE[cat.id]) || fallback;
  }

  // 2) Topic metadata match (never message body)
  const topicClean = String(meta.topic || '').trim().toLowerCase();
  if (topicClean) {
    if (/(voice|audio|speaking room|podcast|radio|mic)/.test(topicClean)) {
      return PRESET_BY_ID.get('doodle_voice')!;
    }
    const topicCat = resolveCanonicalCategory(topicClean);
    if (topicCat && CATEGORY_TO_DOODLE[topicCat.id]) {
      return PRESET_BY_ID.get(CATEGORY_TO_DOODLE[topicCat.id]) || fallback;
    }
    if (/(language|grammar|vocab|pronunciation|idiom|fluency|translate|spanish|japanese|english|french|german|korean|arabic|urdu)/.test(topicClean)) {
      return PRESET_BY_ID.get('doodle_language')!;
    }
    if (/(travel|trip|passport|abroad|flight|country|city|nature|hike)/.test(topicClean)) {
      return PRESET_BY_ID.get('doodle_travel')!;
    }
    if (/(study|exam|ielts|jlpt|toefl|book|reading|career|interview|school|science)/.test(topicClean)) {
      return PRESET_BY_ID.get('doodle_education')!;
    }
    if (/(tech|code|coding|program|ai|software|web|game|gaming|esports)/.test(topicClean)) {
      return PRESET_BY_ID.get('doodle_tech')!;
    }
    if (/(music|song|sing|guitar|piano|movie|film|anime|art|photo|draw)/.test(topicClean)) {
      return PRESET_BY_ID.get('doodle_music')!;
    }
    if (/(cook|recipe|bak|food|kitchen|dish|wellness|health|yoga|fitness|sport)/.test(topicClean)) {
      return PRESET_BY_ID.get('doodle_food')!;
    }
    if (/(friend|social|coffee|daily|casual|penpal|hangout)/.test(topicClean)) {
      return PRESET_BY_ID.get('doodle_social')!;
    }
  }

  // 3) Target language on language practice conversations
  const langClean = String(meta.targetLanguage || '').trim();
  if (langClean && langClean.toLowerCase() !== 'multi-language' && langClean.toLowerCase() !== 'global') {
    return PRESET_BY_ID.get('doodle_language')!;
  }

  if (meta.isGroup) {
    return PRESET_BY_ID.get('doodle_social')!;
  }

  return fallback;
}

/**
 * Enforces NixTalk's 4-tier wallpaper precedence:
 * 1) Explicit per-conversation override (`conversation.wallpaperBy[uid]` — including `'auto_context'` or `'default'`)
 * 2) Global account default (`user.chatWallpaperDefault`)
 * 3) Context-aware space doodle default (`resolveConversationContextWallpaper(conversationMeta)`)
 * 4) Default adaptive plain surface (`default`)
 */
export function resolveEffectiveChatWallpaper(params: {
  conversationWallpaper?: string | null;
  userDefaultWallpaper?: string | null;
  userWallpaperDim?: number | null;
  conversationMeta?: ConversationWallpaperMeta | null;
}): {
  preset: ChatWallpaperPreset;
  source: 'conversation' | 'global_default' | 'context_default' | 'system_default';
  dimPercent: number;
} {
  const dimPercent = clampWallpaperDim(params.userWallpaperDim);
  const rawConv = typeof params.conversationWallpaper === 'string'
    ? params.conversationWallpaper.trim()
    : '';
  const rawGlobal = typeof params.userDefaultWallpaper === 'string'
    ? params.userDefaultWallpaper.trim()
    : '';

  // Tier 1: Per-conversation override
  if (rawConv) {
    if (rawConv === AUTO_CONTEXT_WALLPAPER_ID) {
      return {
        preset: resolveConversationContextWallpaper(params.conversationMeta),
        source: 'context_default',
        dimPercent,
      };
    }
    const convPreset = resolveWallpaperPreset(rawConv);
    if (convPreset) {
      return {
        preset: convPreset,
        source: 'conversation',
        dimPercent: convPreset.id === 'default' ? 0 : dimPercent,
      };
    }
  }

  // Tier 2: Global account default
  if (rawGlobal) {
    if (rawGlobal === AUTO_CONTEXT_WALLPAPER_ID) {
      return {
        preset: resolveConversationContextWallpaper(params.conversationMeta),
        source: 'context_default',
        dimPercent,
      };
    }
    const globalPreset = resolveWallpaperPreset(rawGlobal);
    if (globalPreset) {
      if (globalPreset.id === 'default') {
        return {
          preset: PRESET_BY_ID.get('default')!,
          source: 'system_default',
          dimPercent: 0,
        };
      }
      return {
        preset: globalPreset,
        source: 'global_default',
        dimPercent,
      };
    }
  }

  // Tier 3: Automatic space-aware subtle monochrome doodle default when space metadata is present
  if (params.conversationMeta) {
    return {
      preset: resolveConversationContextWallpaper(params.conversationMeta),
      source: 'context_default',
      dimPercent,
    };
  }

  // Tier 4: Fallback plain adaptive surface
  return {
    preset: PRESET_BY_ID.get('default')!,
    source: 'system_default',
    dimPercent: 0,
  };
}
