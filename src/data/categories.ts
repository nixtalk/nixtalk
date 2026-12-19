export type CategoryIconKey =
  | 'Languages'
  | 'Users'
  | 'Utensils'
  | 'Music'
  | 'Gamepad2'
  | 'Film'
  | 'Trophy'
  | 'Plane'
  | 'Palette'
  | 'BookOpen'
  | 'Cpu'
  | 'Briefcase'
  | 'GraduationCap'
  | 'FlaskConical'
  | 'Leaf'
  | 'PawPrint'
  | 'Shirt'
  | 'HeartPulse'
  | 'Sun'
  | 'Globe2'
  | 'Sparkles'
  | 'Scale';

export interface CanonicalCategory {
  id: string;
  name: string;
  shortName: string;
  icon: CategoryIconKey;
  emoji: string;
  description: string;
  suggestedTitles: string[];
  suggestedTopics: string[];
  defaultInterestTags: string[];
  aliases: string[];
}

export const EXCLUDED_LEGACY_CATEGORY_TOKENS = new Set<string>([
  'dating_romance',
  'online dating & serious relationships (18+)',
  'online dating & serious relationships',
  'dating',
  'romance',
  '18+',
  'serious relationships',
]);

export const CANONICAL_CATEGORIES: CanonicalCategory[] = [
  {
    id: 'language_practice',
    name: 'Language Practice',
    shortName: 'Languages',
    icon: 'Languages',
    emoji: '🗣️',
    description: 'Practice speaking fluently with native speakers and language learners.',
    suggestedTitles: [
      "Let's Speak {language}!",
      'Casual {language} Conversation Hour',
      '{language} Pronunciation & Speaking Circle',
      'Vocabulary & Everyday Phrase Exchange',
    ],
    suggestedTopics: [
      'Share your daily routine and favorite local idioms.',
      'Practice greetings, introductions, and ordering food in {language}.',
      'Discuss common grammar points and helpful learning habits.',
    ],
    defaultInterestTags: ['Vocabulary', 'Pronunciation', 'CEFR Practice', 'Idioms', 'Grammar'],
    aliases: ['language', 'languages', 'language exchange', 'speaking', 'grammar', 'vocabulary'],
  },
  {
    id: 'friendship_social',
    name: 'Friendship & Social Chat',
    shortName: 'Social Chat',
    icon: 'Users',
    emoji: '🤝',
    description: 'Make new international friends and enjoy casual conversations.',
    suggestedTitles: [
      'I Want to Make {language}-Speaking Friends',
      'Global Friends & Casual Hangout',
      'International Penpals Voice Circle',
      'Friendly Weekend Chit-Chat',
    ],
    suggestedTopics: [
      'Where are you calling from and what is your favorite holiday tradition?',
      'Talk about your favorite hobbies and daily routine.',
      'Introduce yourself and meet people from around the world.',
    ],
    defaultInterestTags: ['New Friends', 'Social', 'Penpals', 'Casual Chat', 'Global Community'],
    aliases: ['friendship', 'social', 'friends', 'penpals', 'casual chat'],
  },
  {
    id: 'cooking_baking',
    name: 'Cooking, Recipes & Baking',
    shortName: 'Food & Cooking',
    icon: 'Utensils',
    emoji: '🍳',
    description: 'Share recipes, baking tips, regional dishes, and culinary adventures.',
    suggestedTitles: [
      "Let's Share Our Favorite Recipes",
      'Home Cooking & Secret Family Dishes',
      'Baking Masterclass & Dessert Secrets',
      'Street Food & Global Cuisine Chat',
    ],
    suggestedTopics: [
      'What is your ultimate comfort food and how do you cook it?',
      'Share your favorite easy 30-minute weekday meal.',
      'Discuss baking tips, dough techniques, and favorite spices.',
    ],
    defaultInterestTags: ['Recipes', 'Home Cooking', 'Baking', 'Global Cuisine', 'Foodies'],
    aliases: ['cooking', 'culinary traditions', 'food', 'baking', 'recipes', 'cuisine'],
  },
  {
    id: 'music_singing',
    name: 'Music, Singing & Artists',
    shortName: 'Music & Audio',
    icon: 'Music',
    emoji: '🎵',
    description: 'Discuss music genres, favorite artists, instrument playing, and singing.',
    suggestedTitles: [
      'Share Your Favorite Songs',
      'Acoustic Jam & Live Singing Lounge',
      'Indie, Pop & Classic Rock Lovers',
      'Music Production & Songwriting Exchange',
    ],
    suggestedTopics: [
      'Which album or song changed your life and why?',
      'Discuss your favorite live concert memories and dream artist collaborations.',
      'Share vocal tips or instruments you are currently learning.',
    ],
    defaultInterestTags: ['Singing', 'Guitar & Piano', 'Song Recommendations', 'Pop & Rock', 'Production'],
    aliases: ['music', 'singing', 'music & cinema', 'songs', 'instruments'],
  },
  {
    id: 'gaming_esports',
    name: 'Gaming & Esports',
    shortName: 'Gaming',
    icon: 'Gamepad2',
    emoji: '🎮',
    description: 'Find gaming squadmates, discuss PC/Console titles, and share esports highlights.',
    suggestedTitles: [
      'Find Gaming Buddies',
      'Co-Op & Casual Multiplayer Lounge',
      'Esports, Competitive Strategy & Highlights',
      'Retro Gaming & Nostalgic Classics',
    ],
    suggestedTopics: [
      'What game are you currently playing and loving?',
      'Looking for team members for evening gaming sessions.',
      'Debate the best storylines and open-world mechanics in gaming.',
    ],
    defaultInterestTags: ['Co-Op', 'PC Gaming', 'Console', 'Esports', 'Mobile Games'],
    aliases: ['gaming', 'esports', 'games', 'video games'],
  },
  {
    id: 'movies_tv_anime',
    name: 'Movies, TV & Anime',
    shortName: 'Film & Anime',
    icon: 'Film',
    emoji: '🍿',
    description: 'Talk about cinema, binge-worthy series, anime adaptations, and film reviews.',
    suggestedTitles: [
      'Recommend a Great Movie',
      'Latest TV Shows & Plot Twist Theories',
      'Anime Discussion & Manga Recommendations',
      'Classic Cinema & Film Analysis',
    ],
    suggestedTopics: [
      'What is the best movie or TV series you watched recently?',
      'Share your favorite anime recommendations and top character arcs.',
      'Discuss director styles, soundtracks, and upcoming movie trailers.',
    ],
    defaultInterestTags: ['Film Reviews', 'Anime', 'Manga', 'TV Series', 'Cinema Lovers'],
    aliases: ['anime', 'anime & manga', 'movies', 'cinema', 'tv', 'tv shows', 'manga'],
  },
  {
    id: 'sports_fitness',
    name: 'Sports, Cricket, Football & Fitness',
    shortName: 'Sports & Fitness',
    icon: 'Trophy',
    emoji: '⚽',
    description: 'Discuss live matches, football, cricket, workouts, and athletics.',
    suggestedTitles: [
      'Cricket Discussion Room',
      'Football & Champions League Chat',
      'Gym Motivation & Fitness Routines',
      'Running, Cycling & Endurance Sports',
    ],
    suggestedTopics: [
      'Discuss match highlights, referee decisions, and team strategies.',
      'Share your weekly workout split and nutrition tips.',
      'What sports milestones are you following this season?',
    ],
    defaultInterestTags: ['Cricket', 'Football', 'Gym & Lifting', 'Running', 'Match Analysis'],
    aliases: ['sports', 'outdoor sports', 'fitness', 'cricket', 'football', 'gym'],
  },
  {
    id: 'travel_adventure',
    name: 'Travel & Adventure',
    shortName: 'Travel',
    icon: 'Plane',
    emoji: '✈️',
    description: 'Share backpacker stories, hidden travel gems, flight hacks, and culture.',
    suggestedTitles: [
      'Tell Me About Your Country',
      'Backpacking & Solo Travel Adventures',
      'Best Travel Hacks & Bucket List Destinations',
      'Living Abroad & Expat Experiences',
    ],
    suggestedTopics: [
      'Where is the most breathtaking place you have ever visited?',
      'Share budget travel tips and secret spots in your home country.',
      'What destination is next on your travel wishlist?',
    ],
    defaultInterestTags: ['Backpacking', 'Solo Travel', 'Travel Hacks', 'Expat Life', 'Bucket List'],
    aliases: ['travel', 'adventure', 'backpacking', 'living abroad', 'expat'],
  },
  {
    id: 'art_crafts',
    name: 'Art, Drawing, Photography & Crafts',
    shortName: 'Art & Design',
    icon: 'Palette',
    emoji: '🎨',
    description: 'Connect with artists, digital illustrators, photographers, and crafters.',
    suggestedTitles: [
      'Art Showcase & Creative Critique',
      'Photography Tips & Camera Gear Chat',
      'Digital Art, Sketching & Illustration',
      'DIY Crafts, Pottery & Handmade Goods',
    ],
    suggestedTopics: [
      'Share your creative process and favorite art mediums.',
      'Discuss camera settings, lighting tips, and photo editing software.',
      'How do you overcome creative block and stay inspired?',
    ],
    defaultInterestTags: ['Digital Art', 'Photography', 'Sketching', 'DIY Crafts', 'Creative Showcase'],
    aliases: ['art', 'architecture', 'photography', 'design', 'drawing', 'crafts'],
  },
  {
    id: 'books_reading',
    name: 'Books, Reading & Storytelling',
    shortName: 'Books & Ideas',
    icon: 'BookOpen',
    emoji: '📚',
    description: 'Join book clubs, review novels, discuss genres, and share writing.',
    suggestedTitles: [
      'Book Lovers Club',
      'Fiction, Sci-Fi & Fantasy Discussion',
      'Aspiring Writers & Storytelling Circle',
      'Non-Fiction, History & Biography Reviews',
    ],
    suggestedTopics: [
      'Which book left the strongest impression on you this year?',
      'Share recommendations for page-turners you could not put down.',
      'Discuss character development and writing prompts.',
    ],
    defaultInterestTags: ['Fiction', 'Sci-Fi & Fantasy', 'Book Club', 'Creative Writing', 'Non-Fiction'],
    aliases: ['books', 'literature', 'reading', 'books & philosophy', 'writing', 'storytelling'],
  },
  {
    id: 'tech_programming',
    name: 'Technology, AI & Programming',
    shortName: 'Tech & AI',
    icon: 'Cpu',
    emoji: '💻',
    description: 'Explore software engineering, artificial intelligence, web dev, and gadgets.',
    suggestedTitles: [
      'Coding, Web Dev & Tech Stack Chat',
      'Artificial Intelligence & Future Tech Trends',
      'Build in Public & Developer Showcases',
      'Cybersecurity, Cloud & DevOps Exchange',
    ],
    suggestedTopics: [
      'What programming languages or frameworks are you learning?',
      'Discuss recent breakthroughs in AI models and practical tools.',
      'Share side project demos and software architecture ideas.',
    ],
    defaultInterestTags: ['Full-Stack', 'AI & ML', 'Web Dev', 'Side Projects', 'Tech Careers'],
    aliases: ['tech', 'tech & ai', 'technology', 'programming', 'coding', 'software', 'ai'],
  },
  {
    id: 'business_networking',
    name: 'Business, Entrepreneurship & Networking',
    shortName: 'Business',
    icon: 'Briefcase',
    emoji: '💼',
    description: 'Network with founders, marketers, product managers, and freelancers.',
    suggestedTitles: [
      'Startup Founders & Pitch Feedback',
      'Marketing, Growth & Social Media Strategy',
      'Freelance & Remote Work Tips',
      'E-Commerce & Digital Business Exchange',
    ],
    suggestedTopics: [
      'Share your business idea or recent entrepreneurial milestone.',
      'Discuss effective marketing channels and customer acquisition.',
      'Networking for remote professionals and career growth.',
    ],
    defaultInterestTags: ['Startups', 'Marketing', 'Freelancing', 'Networking', 'E-Commerce'],
    aliases: ['business', 'startups', 'entrepreneurship', 'networking', 'freelance'],
  },
  {
    id: 'education_study',
    name: 'Education, Study & Career Development',
    shortName: 'Study & Career',
    icon: 'GraduationCap',
    emoji: '🎓',
    description: 'Study accountability groups, university advice, and exam prep.',
    suggestedTitles: [
      'Study Accountability & Pomodoro Group',
      'University & Graduate School Advice',
      'Career Transition & Interview Prep',
      'Language Exam Study (IELTS / TOEFL / JLPT / DELE)',
    ],
    suggestedTopics: [
      'What are your main study goals for this week?',
      'Share effective study techniques, note-taking, and time management.',
      'Practice job interview questions and elevator pitches.',
    ],
    defaultInterestTags: ['Study Group', 'Exam Prep', 'Career Growth', 'Interview Prep', 'Pomodoro'],
    aliases: ['education', 'study', 'career', 'exams', 'ielts', 'jlpt'],
  },
  {
    id: 'science_knowledge',
    name: 'Science & General Knowledge',
    shortName: 'Science',
    icon: 'FlaskConical',
    emoji: '🔬',
    description: 'Explore astronomy, biology, physics, trivia, and curious scientific facts.',
    suggestedTitles: [
      'Space, Astronomy & Universe Wonders',
      'Curious Minds & Science Trivia',
      'Biology, Brain & Psychology Discussion',
      'Physics & Engineering Deep Dive',
    ],
    suggestedTopics: [
      'Share a fascinating scientific fact that blew your mind recently.',
      'Discuss space exploration missions and astronomy news.',
      'Talk about cognitive science, psychology, and human behavior.',
    ],
    defaultInterestTags: ['Astronomy', 'Psychology', 'Physics', 'Biology', 'Trivia'],
    aliases: ['science', 'science & innovation', 'innovation', 'astronomy', 'psychology'],
  },
  {
    id: 'nature_environment',
    name: 'Nature, Gardening & Environment',
    shortName: 'Nature',
    icon: 'Leaf',
    emoji: '🌿',
    description: 'Discuss plant care, outdoor hiking, sustainability, and green living.',
    suggestedTitles: [
      'Houseplant Parent & Gardening Club',
      'Eco-Friendly Living & Climate Action',
      'Outdoor Hiking & Wildlife Conservation',
      'Permaculture & Sustainable Living',
    ],
    suggestedTopics: [
      'Show or describe your favorite houseplants and gardening tips.',
      'Discuss small changes to lead a more sustainable lifestyle.',
      'Share scenic outdoor trails and nature photo stories.',
    ],
    defaultInterestTags: ['Houseplants', 'Gardening', 'Sustainability', 'Hiking', 'Eco Living'],
    aliases: ['nature', 'gardening', 'environment', 'sustainability', 'outdoors'],
  },
  {
    id: 'pets_animals',
    name: 'Pets & Animals',
    shortName: 'Pets',
    icon: 'PawPrint',
    emoji: '🐾',
    description: 'Connect with dog, cat, and pet lovers to share stories and care advice.',
    suggestedTitles: [
      'Dog & Cat Owners Lounge',
      'Pet Training & Health Care Tips',
      'Rescues, Adoption & Fostering Stories',
      'Exotic Pets & Animal Lovers',
    ],
    suggestedTopics: [
      "Tell us about your pet's funny quirks and personality.",
      'Share training tips, food advice, and vet visit experiences.',
      'Discuss animal rescue stories and adoption experiences.',
    ],
    defaultInterestTags: ['Dogs', 'Cats', 'Pet Care', 'Animal Rescue', 'Funny Pet Stories'],
    aliases: ['pets', 'animals', 'dogs', 'cats'],
  },
  {
    id: 'fashion_style',
    name: 'Fashion, Beauty & Style',
    shortName: 'Style',
    icon: 'Shirt',
    emoji: '👗',
    description: 'Discuss outfit ideas, skincare routines, streetwear, and personal style.',
    suggestedTitles: [
      'Fashion Trends & Wardrobe Styling',
      'Skincare Routines & Beauty Product Reviews',
      'Streetwear, Vintage & Thrift Finds',
      'Minimalist Capsule Wardrobe Chat',
    ],
    suggestedTopics: [
      'What is your go-to daily outfit or favorite fashion piece?',
      'Share your holy grail skincare products and daily routine.',
      'Discuss sustainable fashion, thrifting, and personal styling.',
    ],
    defaultInterestTags: ['Skincare', 'Streetwear', 'Styling', 'Thrifting', 'Beauty Tips'],
    aliases: ['fashion', 'fashion & style', 'style', 'beauty', 'skincare'],
  },
  {
    id: 'health_wellness',
    name: 'Health, Wellness & Healthy Habits',
    shortName: 'Wellness',
    icon: 'HeartPulse',
    emoji: '🧘',
    description: 'Focus on mental health, mindfulness, meditation, sleep, and wellness.',
    suggestedTitles: [
      'Mindfulness, Meditation & Daily Calm',
      'Healthy Habits & Sleep Hygiene',
      'Mental Health Support & Positive Vibes',
      'Nutrition, Meal Prep & Wellness Chat',
    ],
    suggestedTopics: [
      'What simple daily habit has improved your well-being the most?',
      'Practice a 5-minute collective breathing or relaxation exercise.',
      'Discuss stress management and maintaining work-life balance.',
    ],
    defaultInterestTags: ['Mindfulness', 'Mental Health', 'Healthy Habits', 'Nutrition', 'Meditation'],
    aliases: ['health', 'wellness', 'mindfulness', 'meditation', 'healthy habits'],
  },
  {
    id: 'daily_life',
    name: 'Daily Life & Life Experiences',
    shortName: 'Daily Life',
    icon: 'Sun',
    emoji: '☀️',
    description: 'Open conversational space for sharing daily stories, reflection, and wisdom.',
    suggestedTitles: [
      'Daily Coffee & Morning Reflections',
      'Life Lessons & Personal Growth Stories',
      'Work-Life Balance & Daily Gratitude',
      'Open Mic & Unfiltered Life Chat',
    ],
    suggestedTopics: [
      'What made you smile or feel grateful today?',
      'Share a meaningful lesson life has taught you recently.',
      'Talk about your evening routine and winding down after a busy day.',
    ],
    defaultInterestTags: ['Daily Stories', 'Gratitude', 'Life Lessons', 'Personal Growth', 'Coffee Chat'],
    aliases: ['daily life', 'life', 'coffee chat', 'personal growth'],
  },
  {
    id: 'culture_traditions',
    name: 'Culture, Traditions & Food',
    shortName: 'Culture',
    icon: 'Globe2',
    emoji: '🌍',
    description: 'Celebrate cultural heritage, festivals, languages, and traditional customs.',
    suggestedTitles: [
      'Festivals, Customs & Cultural Heritage',
      'Traditional Music, Dance & Folklore',
      'Global Etiquette & Cultural Differences',
      'Heritage Storytelling & Family History',
    ],
    suggestedTopics: [
      'What is the biggest festival in your culture and how is it celebrated?',
      'Discuss unique cultural etiquette rules around the world.',
      'Share traditional folklore, proverbs, and family stories.',
    ],
    defaultInterestTags: ['Cultural Festivals', 'Traditions', 'Folklore', 'Heritage', 'Global Cultures'],
    aliases: ['culture', 'traditions', 'heritage', 'festivals'],
  },
  {
    id: 'faith_values',
    name: 'Faith, Values & Respectful Discussion',
    shortName: 'Values & Ethics',
    icon: 'Sparkles',
    emoji: '🕊️',
    description: 'Engage in respectful dialogue about spiritual journeys, faith, and ethics.',
    suggestedTitles: [
      'Faith, Values & Deep Reflections',
      'Spiritual Growth & Community Dialogue',
      'Moral Philosophy & Ethical Life',
      'Interfaith Harmony & Mutual Respect',
    ],
    suggestedTopics: [
      'How do your personal values guide your daily decision making?',
      'Discuss spiritual reflection and finding peace in modern life.',
      'Share inspiring wisdom quotes and ethical reflections.',
    ],
    defaultInterestTags: ['Faith', 'Reflections', 'Values', 'Ethics', 'Interfaith'],
    aliases: ['faith', 'values', 'spirituality', 'ethics'],
  },
  {
    id: 'debate_opinions',
    name: 'Debate, Opinions & Current Affairs',
    shortName: 'Debate & News',
    icon: 'Scale',
    emoji: '⚖️',
    description: 'Civil debates and respectful discussions on current events and philosophy.',
    suggestedTitles: [
      'Current Events & Big Ideas Debate',
      'Thought-Provoking Topics & Civil Discussion',
      'Philosophy, Ethics & Future Dilemmas',
      'Friendly Debate: Perspectives Exchange',
    ],
    suggestedTopics: [
      'Debate the pros and cons of remote work vs office culture.',
      'Discuss current world news with mutual respect and diverse perspectives.',
      'Explore thought experiments and ethical dilemmas.',
    ],
    defaultInterestTags: ['Civil Debate', 'Current Events', 'Philosophy', 'History & Politics', 'Big Ideas'],
    aliases: ['debate', 'opinions', 'current affairs', 'history & politics', 'politics', 'history', 'philosophy'],
  },
];

export function isExcludedLegacyCategory(raw?: string | null): boolean {
  if (!raw) return false;
  const cleaned = String(raw).trim().toLowerCase();
  if (!cleaned) return false;
  if (EXCLUDED_LEGACY_CATEGORY_TOKENS.has(cleaned)) return true;
  return (
    cleaned.includes('dating') ||
    cleaned.includes('18+') ||
    cleaned.includes('serious relationship')
  );
}

export function resolveCanonicalCategory(raw?: string | null): CanonicalCategory | null {
  if (!raw) return null;
  const cleaned = String(raw).trim().toLowerCase();
  if (!cleaned || isExcludedLegacyCategory(cleaned)) return null;

  for (const cat of CANONICAL_CATEGORIES) {
    if (
      cat.id.toLowerCase() === cleaned ||
      cat.name.toLowerCase() === cleaned ||
      cat.shortName.toLowerCase() === cleaned
    ) {
      return cat;
    }
    if (cat.aliases.some(alias => alias.toLowerCase() === cleaned)) {
      return cat;
    }
    if (cat.defaultInterestTags.some(tag => tag.toLowerCase() === cleaned)) {
      return cat;
    }
  }

  for (const cat of CANONICAL_CATEGORIES) {
    if (
      cat.name.toLowerCase().includes(cleaned) ||
      cat.aliases.some(alias => cleaned.includes(alias.toLowerCase()))
    ) {
      return cat;
    }
  }

  return null;
}

export function getVisibleCategories(): CanonicalCategory[] {
  return CANONICAL_CATEGORIES;
}

export function normalizeInterestsToCategories(interests: string[]): CanonicalCategory[] {
  const seen = new Set<string>();
  const resolved: CanonicalCategory[] = [];
  for (const item of interests || []) {
    const match = resolveCanonicalCategory(item);
    if (match && !seen.has(match.id)) {
      seen.add(match.id);
      resolved.push(match);
    }
  }
  return resolved;
}

export function matchesCategoryFilter(
  candidateCategoryOrTags: { category?: string | null; purpose?: string | null; tags?: string[]; interests?: string[] },
  selectedCategoryIdOrName: string
): boolean {
  if (!selectedCategoryIdOrName || selectedCategoryIdOrName === 'All') return true;
  const target = resolveCanonicalCategory(selectedCategoryIdOrName);
  const directLower = selectedCategoryIdOrName.trim().toLowerCase();

  const candidateValues: string[] = [
    candidateCategoryOrTags.category || '',
    candidateCategoryOrTags.purpose || '',
    ...(candidateCategoryOrTags.tags || []),
    ...(candidateCategoryOrTags.interests || []),
  ].filter(Boolean);

  for (const val of candidateValues) {
    if (val.toLowerCase() === directLower) return true;
    const resolved = resolveCanonicalCategory(val);
    if (target && resolved && resolved.id === target.id) {
      return true;
    }
  }
  return false;
}
