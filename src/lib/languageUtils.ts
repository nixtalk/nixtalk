import { LANGUAGES, Language } from '../data/languages';

export interface CanonicalLanguageInfo {
  id: string;
  name: string;
  nativeName: string;
  flag: string;
  code: string;
  dir: 'ltr' | 'rtl';
  aliases: string[];
}

const CANONICAL_CODE_BY_ID: Record<string, string> = {
  english: 'en',
  spanish: 'es',
  japanese: 'ja',
  french: 'fr',
  german: 'de',
  mandarin: 'zh',
  korean: 'ko',
  arabic: 'ar',
  italian: 'it',
  urdu: 'ur',
  portuguese: 'pt',
  russian: 'ru',
  hindi: 'hi',
  turkish: 'tr',
  persian: 'fa',
  pashto: 'ps',
  punjabi: 'pa',
  bengali: 'bn',
  indonesian: 'id',
  malay: 'ms',
  thai: 'th',
  vietnamese: 'vi',
  swahili: 'sw',
  dutch: 'nl',
  greek: 'el',
  polish: 'pl',
  ukrainian: 'uk',
  tagalog: 'tl',
};

const EXTRA_ALIASES_BY_ID: Record<string, string[]> = {
  english: ['en', 'en-us', 'en-gb', 'eng', 'english'],
  spanish: ['es', 'es-es', 'es-mx', 'es-419', 'espanol', 'español', 'spanish'],
  japanese: ['ja', 'jp', 'jpn', 'nihongo', '日本語', 'japanese'],
  french: ['fr', 'fr-fr', 'fr-ca', 'francais', 'français', 'french'],
  german: ['de', 'de-de', 'deutsch', 'german'],
  mandarin: [
    'zh',
    'zh-cn',
    'zh-hans',
    'zh-hant',
    'zh-tw',
    'chinese',
    'mandarin',
    'mandarin chinese',
    '中文',
  ],
  korean: ['ko', 'kr', 'kor', 'hangul', '한국어', 'korean'],
  arabic: ['ar', 'ar-sa', 'ar-eg', 'ara', 'العربية', 'arabic'],
  italian: ['it', 'ita', 'italiano', 'italian'],
  urdu: ['ur', 'ur-pk', 'urd', 'اردو', 'urdu'],
  portuguese: ['pt', 'pt-br', 'pt-pt', 'portugues', 'português', 'portuguese'],
  russian: ['ru', 'rus', 'русский', 'russian'],
  hindi: ['hi', 'hin', 'हिन्दी', 'hindi'],
  turkish: ['tr', 'tur', 'türkçe', 'turkce', 'turkish'],
  persian: ['fa', 'per', 'fas', 'farsi', 'persian', 'persian (farsi)', 'فارسی'],
  pashto: ['ps', 'pus', 'pashto', 'pakhto', 'پښتو'],
  punjabi: ['pa', 'pan', 'punjabi', 'ਪੰਜਾਬੀ', 'پنجابی'],
  bengali: ['bn', 'ben', 'bangla', 'bengali', 'বাংলা'],
  indonesian: ['id', 'ind', 'bahasa indonesia', 'indonesian'],
  malay: ['ms', 'msa', 'bahasa melayu', 'malay'],
  thai: ['th', 'tha', 'ไทย', 'thai'],
  vietnamese: ['vi', 'vie', 'tieng viet', 'tiếng việt', 'vietnamese'],
  swahili: ['sw', 'swa', 'kiswahili', 'swahili'],
  dutch: ['nl', 'nld', 'dut', 'nederlands', 'dutch'],
  greek: ['el', 'ell', 'gre', 'ελληνικά', 'greek'],
  polish: ['pl', 'pol', 'polski', 'polish'],
  ukrainian: ['uk', 'ukr', 'українська', 'ukrainian'],
  tagalog: ['tl', 'fil', 'filipino', 'tagalog', 'tagalog (filipino)', 'wikang tagalog'],
};

export const RTL_LANGUAGE_CODES = new Set<string>(['ur', 'ar', 'fa', 'ps']);

function buildCanonicalCatalog(): CanonicalLanguageInfo[] {
  return LANGUAGES.map((lang: Language) => {
    const code = CANONICAL_CODE_BY_ID[lang.id] || lang.id.slice(0, 2).toLowerCase();
    const extra = EXTRA_ALIASES_BY_ID[lang.id] || [];
    const aliasSet = new Set<string>([
      lang.id.toLowerCase(),
      lang.name.toLowerCase(),
      lang.nativeName.toLowerCase(),
      code.toLowerCase(),
      ...extra.map(a => a.toLowerCase()),
    ]);
    return {
      id: lang.id,
      name: lang.name,
      nativeName: lang.nativeName,
      flag: lang.flag,
      code,
      dir: RTL_LANGUAGE_CODES.has(code) ? 'rtl' : 'ltr',
      aliases: Array.from(aliasSet),
    };
  });
}

export const SUPPORTED_LANGUAGE_CATALOG: CanonicalLanguageInfo[] = buildCanonicalCatalog();

const LOOKUP_INDEX = new Map<string, CanonicalLanguageInfo>();
for (const entry of SUPPORTED_LANGUAGE_CATALOG) {
  for (const alias of entry.aliases) {
    if (!LOOKUP_INDEX.has(alias)) {
      LOOKUP_INDEX.set(alias, entry);
    }
  }
}

export function resolveSupportedLanguage(input?: string | null): CanonicalLanguageInfo | null {
  if (!input || typeof input !== 'string') return null;
  const trimmed = input.trim().toLowerCase();
  if (!trimmed) return null;

  const exact = LOOKUP_INDEX.get(trimmed);
  if (exact) return exact;

  // Handle BCP-47 region subtags such as en-AU, ur-IN, pt-PT, es-AR
  const primarySubtag = trimmed.split(/[-_]/)[0];
  if (primarySubtag && primarySubtag !== trimmed) {
    const subtagMatch = LOOKUP_INDEX.get(primarySubtag);
    if (subtagMatch) return subtagMatch;
  }

  // Handle parenthetical qualifiers like "Chinese (Simplified)" or "Urdu (Pakistan)"
  const baseName = trimmed.replace(/\s*\([^)]*\)\s*/g, '').trim();
  if (baseName && baseName !== trimmed) {
    const baseMatch = LOOKUP_INDEX.get(baseName);
    if (baseMatch) return baseMatch;
  }

  return null;
}

export const getLanguageCode = (language: string): string => {
  const resolved = resolveSupportedLanguage(language);
  if (resolved) return resolved.code;
  const clean = (language || '').trim().toLowerCase();
  return clean.length >= 2 ? clean.slice(0, 2) : clean;
};

export function normalizeLanguageDisplayName(languageOrCode?: string | null, fallback = 'English'): string {
  const resolved = resolveSupportedLanguage(languageOrCode);
  return resolved ? resolved.name : fallback;
}

export function isRtlLanguage(languageOrCode?: string | null): boolean {
  if (!languageOrCode || typeof languageOrCode !== 'string') return false;
  const resolved = resolveSupportedLanguage(languageOrCode);
  if (resolved) return resolved.dir === 'rtl';
  const clean = languageOrCode.trim().toLowerCase().split(/[-_]/)[0];
  return RTL_LANGUAGE_CODES.has(clean);
}

export function getLanguageDirection(languageOrCode?: string | null): 'ltr' | 'rtl' {
  return isRtlLanguage(languageOrCode) ? 'rtl' : 'ltr';
}

const RTL_STRONG_CHAR_RE = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFC]/;
const LTR_STRONG_CHAR_RE = /[A-Za-z\u00C0-\u024F\u0400-\u04FF\u0900-\u097F\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF]/;

/**
 * Determines paragraph text direction using first-strong script detection (Unicode bidi style).
 * Returns 'rtl' for Urdu/Arabic/Persian/Hebrew-leading text and 'ltr' otherwise.
 */
export function detectTextDirection(text?: string | null): 'ltr' | 'rtl' {
  if (!text || typeof text !== 'string') return 'ltr';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (RTL_STRONG_CHAR_RE.test(ch)) return 'rtl';
    if (LTR_STRONG_CHAR_RE.test(ch)) return 'ltr';
  }
  return 'ltr';
}

export function getSupportedLanguageOptions(): CanonicalLanguageInfo[] {
  return SUPPORTED_LANGUAGE_CATALOG;
}
