/**
 * In-Room Language Practice Support Data
 * Guided conversation starters, vocabulary, and cultural idioms per language.
 */

export interface LanguageGuidance {
  language: string;
  flag: string;
  icebreakers: string[];
  suggestedTopics: {
    title: string;
    description: string;
    prompts: string[];
  }[];
  usefulPhrases: {
    phrase: string;
    translation: string;
    usageNote: string;
  }[];
  idioms: {
    expression: string;
    literal: string;
    meaning: string;
    example: string;
  }[];
}

export const LANGUAGE_GUIDANCE_DATA: Record<string, LanguageGuidance> = {
  Spanish: {
    language: 'Spanish',
    flag: '🇪🇸',
    icebreakers: [
      '¿De dónde eres y qué te motivó a aprender español?',
      '¿Qué fue lo más curioso o difícil de tu día hoy?',
      'Si pudieras viajar a cualquier país hispanohablante mañana, ¿cuál elegirías?',
      '¿Cuál es tu comida típica favorita de los países de habla hispana?',
    ],
    suggestedTopics: [
      {
        title: 'Café y Conversación Casual',
        description: 'Hablar de rutinas matutinas, hábitos de café/té y hobbies.',
        prompts: [
          '¿Cómo es tu rutina ideal de fin de semana?',
          '¿Prefieres salir con amigos o quedarte en casa leyendo/viendo películas?',
        ],
      },
      {
        title: 'Cultura, Viajes y Experiencias',
        description: 'Compartir anécdotas en el extranjero y diferencias culturales.',
        prompts: [
          'Cuéntanos sobre una anécdota divertida o un choque cultural que tuviste viajando.',
          '¿Qué festividad tradicional te llama más la atención?',
        ],
      },
      {
        title: 'Debate Amistoso y Opiniones',
        description: 'Expresar acuerdo, desacuerdo y matices con respeto.',
        prompts: [
          '¿Trabajo remoto o trabajo presencial en oficina?',
          '¿Es mejor vivir en una gran metrópolis o en un pueblo tranquilo?',
        ],
      },
    ],
    usefulPhrases: [
      {
        phrase: '¿Podrías repetir eso más despacio, por favor?',
        translation: 'Could you repeat that more slowly, please?',
        usageNote: 'Polite way to ask a fast speaker to clarify.',
      },
      {
        phrase: '¿Cómo se dice ... en español?',
        translation: 'How do you say ... in Spanish?',
        usageNote: 'Great when searching for a missing word.',
      },
      {
        phrase: 'Estoy de acuerdo contigo hasta cierto punto.',
        translation: 'I agree with you up to a certain point.',
        usageNote: 'Nuanced conversation phrasing.',
      },
      {
        phrase: 'Si no me equivoco...',
        translation: 'If I am not mistaken...',
        usageNote: 'Natural conversational transition.',
      },
    ],
    idioms: [
      {
        expression: 'Costar un ojo de la cara',
        literal: 'To cost an eye from the face',
        meaning: 'To be extremely expensive (cost an arm and a leg)',
        example: 'Ese billete de avión a Madrid me costó un ojo de la cara.',
      },
      {
        expression: 'Tomar el pelo',
        literal: 'To pull the hair',
        meaning: 'To tease or pull someone’s leg',
        example: '¡No te enfades, solo te estaba tomando el pelo!',
      },
      {
        expression: 'Estar en las nubes',
        literal: 'To be in the clouds',
        meaning: 'To daydream or be spaced out',
        example: 'Perdona, ¿qué decías? Estaba en las nubes.',
      },
    ],
  },

  Japanese: {
    language: 'Japanese',
    flag: '🇯🇵',
    icebreakers: [
      'こんにちは！お名前と、日本語を勉強しているきっかけを教えてください。',
      '日本に行ったことがありますか？行ってみたい場所はどこですか？',
      '最近見た日本のアニメやドラマ、映画はありますか？',
      'あなたの国で一番人気のある日本食は何ですか？',
    ],
    suggestedTopics: [
      {
        title: '日常会話と趣味 (Daily Life & Hobbies)',
        description: '毎日の習慣や週末の過ごし方について話す練習。',
        prompts: [
          '休日はどんなことをして過ごすのが好きですか？',
          '仕事や学校のあと、何をしてリラックスしますか？',
        ],
      },
      {
        title: '旅行とグルメ (Travel & Food)',
        description: '好きな料理や旅の思い出を日本語で語り合う。',
        prompts: [
          '一番好きな和食は何ですか？寿司、ラーメン、それともお好み焼き？',
          '日本で行ってみたい都道府県はどこですか？その理由は？',
        ],
      },
    ],
    usefulPhrases: [
      {
        phrase: 'もう一度ゆっくり言っていただけますか？',
        translation: 'Could you say that once more slowly?',
        usageNote: 'Standard polite request for clarification.',
      },
      {
        phrase: '〜はどういう意味ですか？',
        translation: 'What does ~ mean?',
        usageNote: 'Essential for vocabulary questions in room chat.',
      },
      {
        phrase: 'なるほど、勉強になります！',
        translation: 'I see, that is very informative / I learned a lot!',
        usageNote: 'Encouraging reaction when another speaker shares.',
      },
    ],
    idioms: [
      {
        expression: '猿も木から落ちる (Saru mo ki kara ochiru)',
        literal: 'Even monkeys fall from trees',
        meaning: 'Even experts make mistakes occasionally',
        example: '間違えても大丈夫！猿も木から落ちるって言うじゃないですか。',
      },
      {
        expression: '十人十色 (Jūnin toiro)',
        literal: 'Ten people, ten colors',
        meaning: 'Everyone has different tastes and opinions (to each their own)',
        example: '趣味は十人十色だから、人それぞれですね。',
      },
    ],
  },

  English: {
    language: 'English',
    flag: '🇬🇧',
    icebreakers: [
      'Welcome! Tell us where you are tuning in from and your main speaking goal.',
      'What was the highlight or most interesting part of your week?',
      'If you could master one new skill overnight, what would it be?',
    ],
    suggestedTopics: [
      {
        title: 'Career & Professional English',
        description: 'Discussing presentations, interviews, remote work, and industry trends.',
        prompts: [
          'How do you stay focused when working remotely or studying?',
          'What is one project you are currently proud of working on?',
        ],
      },
      {
        title: 'Current Tech, AI & Culture',
        description: 'Exploring how technology and creative arts are evolving.',
        prompts: [
          'Do you think AI is making language learning faster or changing how we talk?',
          'What podcast or book would you recommend to the circle?',
        ],
      },
    ],
    usefulPhrases: [
      {
        phrase: 'Could you elaborate a bit more on that point?',
        translation: 'Can you give more detail?',
        usageNote: 'Keeps the discussion flowing naturally.',
      },
      {
        phrase: 'To piggyback on what you just said...',
        translation: 'To add to your point...',
        usageNote: 'Common conversational bridge in group calls.',
      },
      {
        phrase: 'The word is on the tip of my tongue.',
        translation: 'I know the word but cannot recall it right now.',
        usageNote: 'Relatable and expressive.',
      },
    ],
    idioms: [
      {
        expression: 'Break the ice',
        literal: 'To fracture solid ice',
        meaning: 'To make people feel more comfortable in a new setting',
        example: 'Let us do a quick round of introductions to break the ice.',
      },
      {
        expression: 'Hit the nail on the head',
        literal: 'Strike the nail squarely',
        meaning: 'To describe exactly what is causing a situation or be completely right',
        example: 'You hit the nail on the head with that observation.',
      },
    ],
  },

  French: {
    language: 'French',
    flag: '🇫🇷',
    icebreakers: [
      'Bonjour à tous ! D’où venez-vous et qu’aimez-vous dans la langue française ?',
      'Quel est votre mot préféré en français ?',
      'Quel plat français aimeriez-vous cuisiner ou goûter ?',
    ],
    suggestedTopics: [
      {
        title: 'Art de Vivre & Gastronomie',
        description: 'Parler de cuisine, de musique et des plaisirs du quotidien.',
        prompts: [
          'Quel est votre repas idéal entre amis ?',
          'Avez-vous déjà visité une région francophone ?',
        ],
      },
    ],
    usefulPhrases: [
      {
        phrase: 'Pourriez-vous répéter plus lentement, s’il vous plaît ?',
        translation: 'Could you repeat more slowly, please?',
        usageNote: 'Polite clarification phrase.',
      },
      {
        phrase: 'Tout à fait d’accord !',
        translation: 'Completely agree!',
        usageNote: 'Enthusiastic agreement.',
      },
    ],
    idioms: [
      {
        expression: 'Avoir le coup de foudre',
        literal: 'To have the lightning bolt',
        meaning: 'Love at first sight (or sudden intense passion for a language/hobby)',
        example: 'J’ai eu le coup de foudre pour la langue française lors de mon premier voyage.',
      },
    ],
  },

  German: {
    language: 'German',
    flag: '🇩🇪',
    icebreakers: [
      'Hallo zusammen! Woher kommt ihr und welches Sprachniveau habt ihr?',
      'Was ist für euch das Schwierigste an der deutschen Sprache (Grammatik, Aussprache)?',
    ],
    suggestedTopics: [
      {
        title: 'Alltag & Reisen',
        description: 'Über Städte in Deutschland, Österreich oder der Schweiz sprechen.',
        prompts: [
          'Welche deutsche Stadt gefällt euch am besten und warum?',
          'Was macht ihr gerne in eurer Freizeit?',
        ],
      },
    ],
    usefulPhrases: [
      {
        phrase: 'Könnten Sie das bitte noch einmal langsamer sagen?',
        translation: 'Could you please say that once more more slowly?',
        usageNote: 'Polite request.',
      },
      {
        phrase: 'Das sehe ich genauso.',
        translation: 'I see it the exact same way.',
        usageNote: 'Affirming opinion.',
      },
    ],
    idioms: [
      {
        expression: 'Ich drücke dir die Daumen!',
        literal: 'I press my thumbs for you',
        meaning: 'I am crossing my fingers for you / Good luck!',
        example: 'Viel Erfolg bei deiner Prüfung, ich drücke dir die Daumen!',
      },
    ],
  },
};
