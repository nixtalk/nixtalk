export interface RoomCategoryDef {
  id: string;
  name: string;
  emoji: string;
  isAdultOnly?: boolean;
  description: string;
  suggestedTitles: string[];
  suggestedTopics: string[];
  defaultInterestTags: string[];
}

export const ROOM_CATEGORIES: RoomCategoryDef[] = [
  {
    id: 'language_practice',
    name: 'Language Practice',
    emoji: '🗣️',
    description: 'Practice speaking fluently with native speakers and language learners.',
    suggestedTitles: [
      "Let's Speak {language}!",
      "Casual {language} Conversation Hour",
      "{language} Pronunciation & Speaking Club",
      "Vocabulary & Everyday Phrase Exchange",
    ],
    suggestedTopics: [
      "Share your daily routine and favorite local idioms.",
      "Practice greetings, introductions, and ordering food in {language}.",
      "Discuss common grammar points and helpful learning habits.",
    ],
    defaultInterestTags: ['Vocabulary', 'Pronunciation', 'CEFR Practice', 'Idioms', 'Grammar'],
  },
  {
    id: 'friendship_social',
    name: 'Friendship & Social Chat',
    emoji: '🤝',
    description: 'Make new international friends and enjoy casual conversations.',
    suggestedTitles: [
      "I Want to Make {language}-Speaking Friends",
      "Global Friends & Casual Hangout",
      "International Penpals Voice Circle",
      "Friendly Weekend Chit-Chat",
    ],
    suggestedTopics: [
      "Where are you calling from and what is your favorite holiday tradition?",
      "Talk about your favorite hobbies and daily routine.",
      "Introduce yourself and meet people from around the world.",
    ],
    defaultInterestTags: ['New Friends', 'Social', 'Penpals', 'Casual Chat', 'Global Community'],
  },
  {
    id: 'dating_romance',
    name: 'Online Dating & Serious Relationships (18+)',
    emoji: '💖',
    isAdultOnly: true,
    description: 'Connect with singles seeking meaningful relationships in a respectful space.',
    suggestedTitles: [
      "Let's Meet Someone Special",
      "Meaningful Conversations & New Connections",
      "Looking for a Serious Relationship",
      "Singles Voice Lounge & Authentic Connections",
    ],
    suggestedTopics: [
      "What are your core values in a serious long-term partner?",
      "Share your idea of a perfect first date and life goals.",
      "Discuss relationship green flags, communication, and mutual respect.",
    ],
    defaultInterestTags: ['Serious Relationships', '18+ Adults', 'Meaningful Connections', 'Authentic Dating'],
  },
  {
    id: 'cooking_baking',
    name: 'Cooking, Recipes & Baking',
    emoji: '🍳',
    description: 'Share recipes, baking tips, regional dishes, and culinary adventures.',
    suggestedTitles: [
      "Let's Share Our Favorite Recipes",
      "Home Cooking & Secret Family Dishes",
      "Baking Masterclass & Dessert Secrets",
      "Street Food & Global Cuisine Chat",
    ],
    suggestedTopics: [
      "What is your ultimate comfort food and how do you cook it?",
      "Share your favorite easy 30-minute weekday meal.",
      "Discuss baking tips, dough techniques, and favorite spices.",
    ],
    defaultInterestTags: ['Recipes', 'Home Cooking', 'Baking', 'Global Cuisine', 'Foodies'],
  },
  {
    id: 'music_singing',
    name: 'Music, Singing & Artists',
    emoji: '🎵',
    description: 'Discuss music genres, favorite artists, instrument playing, and singing.',
    suggestedTitles: [
      "Share Your Favorite Songs",
      "Acoustic Jam & Live Singing Lounge",
      "Indie, Pop & Classic Rock Lovers",
      "Music Production & Songwriting Exchange",
    ],
    suggestedTopics: [
      "Which album or song changed your life and why?",
      "Discuss your favorite live concert memories and dream artist collaborations.",
      "Share vocal tips or instruments you are currently learning.",
    ],
    defaultInterestTags: ['Singing', 'Guitar & Piano', 'Song Recommendations', 'Pop & Rock', 'Production'],
  },
  {
    id: 'gaming_esports',
    name: 'Gaming & Esports',
    emoji: '🎮',
    description: 'Find gaming squadmates, discuss PC/Console titles, and share esports highlights.',
    suggestedTitles: [
      "Find Gaming Buddies",
      "Co-Op & Casual Multiplayer Lounge",
      "Esports, Competitive Strategy & Highlights",
      "Retro Gaming & Nostalgic Classics",
    ],
    suggestedTopics: [
      "What game are you currently playing and loving?",
      "Looking for team members for evening gaming sessions.",
      "Debate the best storylines and open-world mechanics in gaming.",
    ],
    defaultInterestTags: ['Co-Op', 'PC Gaming', 'Console', 'Esports', 'Mobile Games'],
  },
  {
    id: 'movies_tv_anime',
    name: 'Movies, TV & Anime',
    emoji: '🍿',
    description: 'Talk about cinema, binge-worthy series, anime adaptations, and film reviews.',
    suggestedTitles: [
      "Recommend a Great Movie",
      "Latest TV Shows & Plot Twist Theories",
      "Anime Discussion & Manga Recommendations",
      "Classic Cinema & Film Analysis",
    ],
    suggestedTopics: [
      "What is the best movie or TV series you watched recently?",
      "Share your favorite anime recommendations and top character arcs.",
      "Discuss director styles, soundtracks, and upcoming movie trailers.",
    ],
    defaultInterestTags: ['Film Reviews', 'Anime', 'Manga', 'TV Series', 'Cinema Lovers'],
  },
  {
    id: 'sports_fitness',
    name: 'Sports, Cricket, Football & Fitness',
    emoji: '⚽',
    description: 'Discuss live matches, football, cricket, workouts, and athletics.',
    suggestedTitles: [
      "Cricket Discussion Room",
      "Football & Champions League Chat",
      "Gym Motivation & Fitness Routines",
      "Running, Cycling & Endurance Sports",
    ],
    suggestedTopics: [
      "Discuss match highlights, referee decisions, and team strategies.",
      "Share your weekly workout split and nutrition tips.",
      "What sports milestones are you following this season?",
    ],
    defaultInterestTags: ['Cricket', 'Football', 'Gym & Lifting', 'Running', 'Match Analysis'],
  },
  {
    id: 'travel_adventure',
    name: 'Travel & Adventure',
    emoji: '✈️',
    description: 'Share backpacker stories, hidden travel gems, flight hacks, and culture.',
    suggestedTitles: [
      "Tell Me About Your Country",
      "Backpacking & Solo Travel Adventures",
      "Best Travel Hacks & Bucket List Destinations",
      "Living Abroad & Expat Experiences",
    ],
    suggestedTopics: [
      "Where is the most breathtaking place you have ever visited?",
      "Share budget travel tips and secret spots in your home country.",
      "What destination is next on your travel wishlist?",
    ],
    defaultInterestTags: ['Backpacking', 'Solo Travel', 'Travel Hacks', 'Expat Life', 'Bucket List'],
  },
  {
    id: 'art_crafts',
    name: 'Art, Drawing, Photography & Crafts',
    emoji: '🎨',
    description: 'Connect with artists, digital illustrators, photographers, and crafters.',
    suggestedTitles: [
      "Art Showcase & Creative Critique",
      "Photography Tips & Camera Gear Chat",
      "Digital Art, Sketching & Illustration",
      "DIY Crafts, Pottery & Handmade Goods",
    ],
    suggestedTopics: [
      "Share your creative process and favorite art mediums.",
      "Discuss camera settings, lighting tips, and photo editing software.",
      "How do you overcome creative block and stay inspired?",
    ],
    defaultInterestTags: ['Digital Art', 'Photography', 'Sketching', 'DIY Crafts', 'Creative Showcase'],
  },
  {
    id: 'books_reading',
    name: 'Books, Reading & Storytelling',
    emoji: '📚',
    description: 'Join book clubs, review novels, discuss genres, and share writing.',
    suggestedTitles: [
      "Book Lovers Club",
      "Fiction, Sci-Fi & Fantasy Discussion",
      "Aspiring Writers & Storytelling Circle",
      "Non-Fiction, History & Biography Reviews",
    ],
    suggestedTopics: [
      "Which book left the strongest impression on you this year?",
      "Share recommendations for page-turners you could not put down.",
      "Discuss character development and writing prompts.",
    ],
    defaultInterestTags: ['Fiction', 'Sci-Fi & Fantasy', 'Book Club', 'Creative Writing', 'Non-Fiction'],
  },
  {
    id: 'tech_programming',
    name: 'Technology, AI & Programming',
    emoji: '💻',
    description: 'Explore software engineering, artificial intelligence, web dev, and gadgets.',
    suggestedTitles: [
      "Coding, Web Dev & Tech Stack Chat",
      "Artificial Intelligence & Future Tech Trends",
      "Build in Public & Developer Showcases",
      "Cybersecurity, Cloud & DevOps Exchange",
    ],
    suggestedTopics: [
      "What programming languages or frameworks are you learning?",
      "Discuss recent breakthroughs in AI models and practical tools.",
      "Share side project demos and software architecture ideas.",
    ],
    defaultInterestTags: ['Full-Stack', 'AI & ML', 'Web Dev', 'Side Projects', 'Tech Careers'],
  },
  {
    id: 'business_networking',
    name: 'Business, Entrepreneurship & Networking',
    emoji: '💼',
    description: 'Network with founders, marketers, product managers, and freelancers.',
    suggestedTitles: [
      "Startup Founders & Pitch Feedback",
      "Marketing, Growth & Social Media Strategy",
      "Freelance & Remote Work Tips",
      "E-Commerce & Digital Business Exchange",
    ],
    suggestedTopics: [
      "Share your business idea or recent entrepreneurial milestone.",
      "Discuss effective marketing channels and customer acquisition.",
      "Networking for remote professionals and career growth.",
    ],
    defaultInterestTags: ['Startups', 'Marketing', 'Freelancing', 'Networking', 'E-Commerce'],
  },
  {
    id: 'education_study',
    name: 'Education, Study & Career Development',
    emoji: '🎓',
    description: 'Study accountability groups, university advice, and exam prep.',
    suggestedTitles: [
      "Study Accountability & Pomodoro Group",
      "University & Graduate School Advice",
      "Career Transition & Interview Prep",
      "Language Exam Study (IELTS / TOEFL / JLPT / DELE)",
    ],
    suggestedTopics: [
      "What are your main study goals for this week?",
      "Share effective study techniques, note-taking, and time management.",
      "Practice job interview questions and elevator pitches.",
    ],
    defaultInterestTags: ['Study Group', 'Exam Prep', 'Career Growth', 'Interview Prep', 'Pomodoro'],
  },
  {
    id: 'science_knowledge',
    name: 'Science & General Knowledge',
    emoji: '🔬',
    description: 'Explore astronomy, biology, physics, trivia, and curious scientific facts.',
    suggestedTitles: [
      "Space, Astronomy & Universe Wonders",
      "Curious Minds & Science Trivia",
      "Biology, Brain & Psychology Discussion",
      "Physics & Engineering Deep Dive",
    ],
    suggestedTopics: [
      "Share a fascinating scientific fact that blew your mind recently.",
      "Discuss space exploration missions and astronomy news.",
      "Talk about cognitive science, psychology, and human behavior.",
    ],
    defaultInterestTags: ['Astronomy', 'Psychology', 'Physics', 'Biology', 'Trivia'],
  },
  {
    id: 'nature_environment',
    name: 'Nature, Gardening & Environment',
    emoji: '🌿',
    description: 'Discuss plant care, outdoor hiking, sustainability, and green living.',
    suggestedTitles: [
      "Houseplant Parent & Gardening Club",
      "Eco-Friendly Living & Climate Action",
      "Outdoor Hiking & Wildlife Conservation",
      "Permaculture & Sustainable Living",
    ],
    suggestedTopics: [
      "Show or describe your favorite houseplants and gardening tips.",
      "Discuss small changes to lead a more sustainable lifestyle.",
      "Share scenic outdoor trails and nature photo stories.",
    ],
    defaultInterestTags: ['Houseplants', 'Gardening', 'Sustainability', 'Hiking', 'Eco Living'],
  },
  {
    id: 'pets_animals',
    name: 'Pets & Animals',
    emoji: '🐾',
    description: 'Connect with dog, cat, and pet lovers to share stories and care advice.',
    suggestedTitles: [
      "Dog & Cat Owners Lounge",
      "Pet Training & Health Care Tips",
      "Rescues, Adoption & Fostering Stories",
      "Exotic Pets & Animal Lovers",
    ],
    suggestedTopics: [
      "Tell us about your pet's funny quirks and personality.",
      "Share training tips, food advice, and vet visit experiences.",
      "Discuss animal rescue stories and adoption experiences.",
    ],
    defaultInterestTags: ['Dogs', 'Cats', 'Pet Care', 'Animal Rescue', 'Funny Pet Stories'],
  },
  {
    id: 'fashion_style',
    name: 'Fashion, Beauty & Style',
    emoji: '👗',
    description: 'Discuss outfit ideas, skincare routines, streetwear, and personal style.',
    suggestedTitles: [
      "Fashion Trends & Wardrobe Styling",
      "Skincare Routines & Beauty Product Reviews",
      "Streetwear, Vintage & Thrift Finds",
      "Minimalist Capsule Wardrobe Chat",
    ],
    suggestedTopics: [
      "What is your go-to daily outfit or favorite fashion piece?",
      "Share your holy grail skincare products and daily routine.",
      "Discuss sustainable fashion, thrifting, and personal styling.",
    ],
    defaultInterestTags: ['Skincare', 'Streetwear', 'Styling', 'Thrifting', 'Beauty Tips'],
  },
  {
    id: 'health_wellness',
    name: 'Health, Wellness & Healthy Habits',
    emoji: '🧘',
    description: 'Focus on mental health, mindfulness, meditation, sleep, and wellness.',
    suggestedTitles: [
      "Mindfulness, Meditation & Daily Calm",
      "Healthy Habits & Sleep Hygiene",
      "Mental Health Support & Positive Vibes",
      "Nutrition, Meal Prep & Wellness Chat",
    ],
    suggestedTopics: [
      "What simple daily habit has improved your well-being the most?",
      "Practice a 5-minute collective breathing or relaxation exercise.",
      "Discuss stress management and maintaining work-life balance.",
    ],
    defaultInterestTags: ['Mindfulness', 'Mental Health', 'Healthy Habits', 'Nutrition', 'Meditation'],
  },
  {
    id: 'daily_life',
    name: 'Daily Life & Life Experiences',
    emoji: '☀️',
    description: 'Open conversational space for sharing daily stories, reflection, and wisdom.',
    suggestedTitles: [
      "Daily Coffee & Morning Reflections",
      "Life Lessons & Personal Growth Stories",
      "Work-Life Balance & Daily Gratitude",
      "Open Mic & Unfiltered Life Chat",
    ],
    suggestedTopics: [
      "What made you smile or feel grateful today?",
      "Share a meaningful lesson life has taught you recently.",
      "Talk about your evening routine and winding down after a busy day.",
    ],
    defaultInterestTags: ['Daily Stories', 'Gratitude', 'Life Lessons', 'Personal Growth', 'Coffee Chat'],
  },
  {
    id: 'culture_traditions',
    name: 'Culture, Traditions & Food',
    emoji: '🌍',
    description: 'Celebrate cultural heritage, festivals, languages, and traditional customs.',
    suggestedTitles: [
      "Festivals, Customs & Cultural Heritage",
      "Traditional Music, Dance & Folklore",
      "Global Etiquette & Cultural Differences",
      "Heritage Storytelling & Family History",
    ],
    suggestedTopics: [
      "What is the biggest festival in your culture and how is it celebrated?",
      "Discuss unique cultural etiquette rules around the world.",
      "Share traditional folklore, proverbs, and family stories.",
    ],
    defaultInterestTags: ['Cultural Festivals', 'Traditions', 'Folklore', 'Heritage', 'Global Cultures'],
  },
  {
    id: 'faith_values',
    name: 'Faith, Values & Respectful Discussion',
    emoji: '🕊️',
    description: 'Engage in respectful dialogue about spiritual journeys, faith, and ethics.',
    suggestedTitles: [
      "Faith, Values & Deep Reflections",
      "Spiritual Growth & Community Dialogue",
      "Moral Philosophy & Ethical Life",
      "Interfaith Harmony & Mutual Respect",
    ],
    suggestedTopics: [
      "How do your personal values guide your daily decision making?",
      "Discuss spiritual reflection and finding peace in modern life.",
      "Share inspiring wisdom quotes and ethical reflections.",
    ],
    defaultInterestTags: ['Faith', 'Reflections', 'Values', 'Ethics', 'Interfaith'],
  },
  {
    id: 'debate_opinions',
    name: 'Debate, Opinions & Current Affairs',
    emoji: '⚖️',
    description: 'Civil debates and respectful discussions on current events and philosophy.',
    suggestedTitles: [
      "Current Events & Big Ideas Debate",
      "Thought-Provoking Topics & Civil Discussion",
      "Philosophy, Ethics & Future Dilemmas",
      "Friendly Debate: Perspectives Exchange",
    ],
    suggestedTopics: [
      "Debate the pros and cons of remote work vs office culture.",
      "Discuss current world news with mutual respect and diverse perspectives.",
      "Explore thought experiments and ethical dilemmas.",
    ],
    defaultInterestTags: ['Civil Debate', 'Current Events', 'Philosophy', 'Diverse Views', 'Big Ideas'],
  },
];

export function getCategoryByName(categoryName: string): RoomCategoryDef {
  const found = ROOM_CATEGORIES.find(
    c => c.name.toLowerCase() === categoryName.toLowerCase()
  );
  return (
    found ||
    ROOM_CATEGORIES[0] // fallback to Language Practice
  );
}
