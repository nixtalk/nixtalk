export interface Language {
  id: string;
  name: string;
  nativeName: string;
  flag: string;
  category: 'Popular' | 'European' | 'Asian' | 'Middle Eastern & African' | 'Americas & Others';
  description: string;
  tags: string[];
  popular?: boolean;
}

export const LANGUAGES: Language[] = [
  {
    id: 'english',
    name: 'English',
    nativeName: 'English',
    flag: '🇬🇧',
    category: 'Popular',
    description: 'Global lingua franca for international business, tech, and travel.',
    tags: ['english', 'britain', 'usa', 'global', 'lingua franca'],
    popular: true,
  },
  {
    id: 'spanish',
    name: 'Spanish',
    nativeName: 'Español',
    flag: '🇪🇸',
    category: 'Popular',
    description: 'World’s 2nd most spoken language, vibrant culture across Spain & Latin America.',
    tags: ['spanish', 'espanol', 'spain', 'mexico', 'latin america'],
    popular: true,
  },
  {
    id: 'japanese',
    name: 'Japanese',
    nativeName: '日本語',
    flag: '🇯🇵',
    category: 'Popular',
    description: 'Hiragana, Katakana, Kanji, Keigo, anime, tech, and rich traditions.',
    tags: ['japanese', 'nihongo', 'japan', 'anime', 'manga'],
    popular: true,
  },
  {
    id: 'french',
    name: 'French',
    nativeName: 'Français',
    flag: '🇫🇷',
    category: 'Popular',
    description: 'Language of diplomacy, cuisine, literature, and art spoken globally.',
    tags: ['french', 'francais', 'france', 'paris', 'diplomacy'],
    popular: true,
  },
  {
    id: 'german',
    name: 'German',
    nativeName: 'Deutsch',
    flag: '🇩🇪',
    category: 'Popular',
    description: 'Key language for business, engineering, and philosophy in Europe.',
    tags: ['german', 'deutsch', 'germany', 'berlin', 'tech'],
    popular: true,
  },
  {
    id: 'mandarin',
    name: 'Mandarin Chinese',
    nativeName: '中文 (普通话)',
    flag: '🇨🇳',
    category: 'Popular',
    description: 'Most spoken native language worldwide with rich tones and character history.',
    tags: ['mandarin', 'chinese', 'zhongwen', 'china', 'hanzi'],
    popular: true,
  },
  {
    id: 'korean',
    name: 'Korean',
    nativeName: '한국어',
    flag: '🇰🇷',
    category: 'Popular',
    description: 'Scientific Hangul alphabet, K-pop, cinema, and modern digital culture.',
    tags: ['korean', 'hangeul', 'korea', 'seoul', 'kpop'],
    popular: true,
  },
  {
    id: 'arabic',
    name: 'Arabic',
    nativeName: 'العربية',
    flag: '🇸🇦',
    category: 'Popular',
    description: 'Semetic language of poetry, history, and commerce across 25+ nations.',
    tags: ['arabic', 'arabia', 'saudi', 'egypt', 'middle east'],
    popular: true,
  },
  {
    id: 'italian',
    name: 'Italian',
    nativeName: 'Italiano',
    flag: '🇮🇹',
    category: 'Popular',
    description: 'Melodic language of art, opera, architecture, and Mediterranean life.',
    tags: ['italian', 'italiano', 'italy', 'rome'],
    popular: true,
  },
  {
    id: 'urdu',
    name: 'Urdu',
    nativeName: 'اردو',
    flag: '🇵🇰',
    category: 'Middle Eastern & African',
    description: 'Poetic Nastaliq script, rich literature, Ghazals, and South Asian heritage.',
    tags: ['urdu', 'pakistan', 'nastaliq', 'south asia'],
    popular: true,
  },
  {
    id: 'portuguese',
    name: 'Portuguese',
    nativeName: 'Português',
    flag: '🇧🇷',
    category: 'Americas & Others',
    description: 'Expressive language spoken across Brazil, Portugal, and parts of Africa.',
    tags: ['portuguese', 'portugues', 'brazil', 'portugal'],
    popular: true,
  },
  {
    id: 'russian',
    name: 'Russian',
    nativeName: 'Русский',
    flag: '🇷🇺',
    category: 'European',
    description: 'Cyrillic script, classic literature, space science, and Eurasian trade.',
    tags: ['russian', 'russkiy', 'russia', 'cyrillic'],
  },
  {
    id: 'hindi',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    flag: '🇮🇳',
    category: 'Asian',
    description: 'Devanagari script, Bollywood cinema, and widely spoken across India.',
    tags: ['hindi', 'india', 'devanagari', 'bollywood'],
  },
  {
    id: 'turkish',
    name: 'Turkish',
    nativeName: 'Türkçe',
    flag: '🇹🇷',
    category: 'Middle Eastern & African',
    description: 'Agglutinative bridge between Europe and Asia with rich Ottoman history.',
    tags: ['turkish', 'turkce', 'turkey', 'istanbul'],
  },
  {
    id: 'persian',
    name: 'Persian (Farsi)',
    nativeName: 'فارسی',
    flag: '🇮🇷',
    category: 'Middle Eastern & African',
    description: 'Historical language of Rumi, Hafiz, ancient Persian civilization and arts.',
    tags: ['persian', 'farsi', 'iran'],
  },
  {
    id: 'pashto',
    name: 'Pashto',
    nativeName: 'پښتو',
    flag: '🇦🇫',
    category: 'Middle Eastern & African',
    description: 'Eastern Iranian language with deep poetic traditions and hospitality culture.',
    tags: ['pashto', 'afghanistan', 'pakistan'],
  },
  {
    id: 'punjabi',
    name: 'Punjabi',
    nativeName: 'ਪੰਜਾਬੀ / پنجابی',
    flag: '🇵🇰',
    category: 'Asian',
    description: 'Vibrant language of music, folklore, Bhangra, and rich agricultural heritage.',
    tags: ['punjabi', 'punjab', 'pakistan', 'india'],
  },
  {
    id: 'bengali',
    name: 'Bengali',
    nativeName: 'বাংলা',
    flag: '🇧🇩',
    category: 'Asian',
    description: 'Language of Tagore, rich literary history, and Nobel-winning poetry.',
    tags: ['bengali', 'bangla', 'bangladesh', 'india'],
  },
  {
    id: 'indonesian',
    name: 'Indonesian',
    nativeName: 'Bahasa Indonesia',
    flag: '🇮🇩',
    category: 'Asian',
    description: 'Accessible grammar using Latin script, spoken across 17,000 islands.',
    tags: ['indonesian', 'bahasa', 'indonesia', 'bali'],
  },
  {
    id: 'malay',
    name: 'Malay',
    nativeName: 'Bahasa Melayu',
    flag: '🇲🇾',
    category: 'Asian',
    description: 'National language of Malaysia, Singapore, and Brunei.',
    tags: ['malay', 'melayu', 'malaysia', 'singapore'],
  },
  {
    id: 'thai',
    name: 'Thai',
    nativeName: 'ไทย',
    flag: '🇹🇭',
    category: 'Asian',
    description: 'Tonal language with a unique beautiful abugida script and warm culture.',
    tags: ['thai', 'thailand', 'bangkok'],
  },
  {
    id: 'vietnamese',
    name: 'Vietnamese',
    nativeName: 'Tiếng Việt',
    flag: '🇻🇳',
    category: 'Asian',
    description: 'Tonal language with Latin-based Quốc Ngữ script and distinct regional dialects.',
    tags: ['vietnamese', 'vietnam', 'hanoi'],
  },
  {
    id: 'swahili',
    name: 'Swahili',
    nativeName: 'Kiswahili',
    flag: '🇰🇪',
    category: 'Middle Eastern & African',
    description: 'Bantu lingua franca of East Africa, African Union official language.',
    tags: ['swahili', 'kiswahili', 'kenya', 'tanzania', 'africa'],
  },
  {
    id: 'dutch',
    name: 'Dutch',
    nativeName: 'Nederlands',
    flag: '🇳🇱',
    category: 'European',
    description: 'Germanic language closely related to English and German.',
    tags: ['dutch', 'nederlands', 'netherlands', 'amsterdam'],
  },
  {
    id: 'greek',
    name: 'Greek',
    nativeName: 'Ελληνικά',
    flag: '🇬🇷',
    category: 'European',
    description: 'Ancient foundation of Western philosophy, medicine, and mathematics.',
    tags: ['greek', 'greece', 'athens', 'philosophy'],
  },
  {
    id: 'polish',
    name: 'Polish',
    nativeName: 'Polski',
    flag: '🇵🇱',
    category: 'European',
    description: 'Western Slavic language with rich history, culture, and vibrant tech scene.',
    tags: ['polish', 'polski', 'poland'],
  },
  {
    id: 'ukrainian',
    name: 'Ukrainian',
    nativeName: 'Українська',
    flag: '🇺🇦',
    category: 'European',
    description: 'East Slavic language known for melodic phonetics and folk traditions.',
    tags: ['ukrainian', 'ukraine', 'kyiv'],
  },
  {
    id: 'tagalog',
    name: 'Tagalog (Filipino)',
    nativeName: 'Wikang Tagalog',
    flag: '🇵🇭',
    category: 'Asian',
    description: 'Austronesian basis of Filipino, spoken by millions globally.',
    tags: ['tagalog', 'filipino', 'philippines', 'manila'],
  },
];

export function getAllLanguages(): Language[] {
  return LANGUAGES;
}

export function getPopularLanguages(): Language[] {
  return LANGUAGES.filter(l => l.popular);
}

export function searchLanguages(query: string, category: string = 'All'): Language[] {
  const q = query.toLowerCase().trim();
  return LANGUAGES.filter(lang => {
    const matchesCategory = category === 'All' || lang.category === category;
    if (!q) return matchesCategory;

    const matchesQuery =
      lang.name.toLowerCase().includes(q) ||
      lang.nativeName.toLowerCase().includes(q) ||
      lang.tags.some(t => t.toLowerCase().includes(q));

    return matchesCategory && matchesQuery;
  });
}

export function getLanguageByName(name: string): Language | undefined {
  return LANGUAGES.find(l => l.name.toLowerCase() === name.toLowerCase());
}
