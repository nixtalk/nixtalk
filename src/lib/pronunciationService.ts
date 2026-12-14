/**
 * NixTalk Pronunciation Service
 * Uses browser-based Speech Synthesis (Web Speech API).
 */

export interface PronunciationOptions {
  rate?: number;
  pitch?: number;
  volume?: number;
}

const DEFAULT_OPTIONS: PronunciationOptions = {
  rate: 0.9, // Slightly slower for better clarity
  pitch: 1.0,
  volume: 1.0,
};

/**
 * Maps NixTalk language names or codes to BCP-47 locales
 */
export const LANGUAGE_MAP: Record<string, string> = {
  'Spanish': 'es-ES',
  'English': 'en-US',
  'Japanese': 'ja-JP',
  'French': 'fr-FR',
  'German': 'de-DE',
  'Italian': 'it-IT',
  'Chinese': 'zh-CN',
  'Korean': 'ko-KR',
  'Portuguese': 'pt-BR',
  'Urdu': 'ur-PK',
  'Arabic': 'ar-SA',
  'Russian': 'ru-RU',
  'Hindi': 'hi-IN',
  'es': 'es-ES',
  'en': 'en-US',
  'ja': 'ja-JP',
  'fr': 'fr-FR',
  'de': 'de-DE',
  'it': 'it-IT',
  'zh': 'zh-CN',
  'ko': 'ko-KR',
  'pt': 'pt-BR',
  'ur': 'ur-PK',
  'ar': 'ar-SA',
  'ru': 'ru-RU',
  'hi': 'hi-IN',
};

export function getLocaleForLanguage(language: string): string {
  if (!language) return 'en-US';
  return LANGUAGE_MAP[language] || LANGUAGE_MAP[language.toLowerCase()] || language;
}

let currentUtterance: SpeechSynthesisUtterance | null = null;

/**
 * Plays the pronunciation of a given text in a target language.
 */
export async function speak(
  text: string,
  language: string,
  options: PronunciationOptions = {}
): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      reject(new Error('Speech synthesis not supported in this browser.'));
      return;
    }

    // Stop any ongoing playback
    stopPlayback();

    const locale = getLocaleForLanguage(language);
    const utterance = new SpeechSynthesisUtterance(text);
    const mergedOptions = { ...DEFAULT_OPTIONS, ...options };

    utterance.lang = locale;
    utterance.rate = mergedOptions.rate!;
    utterance.pitch = mergedOptions.pitch!;
    utterance.volume = mergedOptions.volume!;

    // Attempt to find a suitable voice for the locale
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find(v => v.lang.startsWith(locale.split('-')[0]));
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onend = () => {
      currentUtterance = null;
      resolve();
    };

    utterance.onerror = (event) => {
      currentUtterance = null;
      if (event.error === 'interrupted' || event.error === 'canceled') {
        resolve(); // Considered expected behavior if stopPlayback() was called
      } else {
        reject(new Error(`Speech synthesis error: ${event.error}`));
      }
    };

    currentUtterance = utterance;
    window.speechSynthesis.speak(utterance);
  });
}

/**
 * Stops any current pronunciation playback.
 */
export function stopPlayback(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    currentUtterance = null;
  }
}

/**
 * Pre-warms the voices (required by some browsers)
 */
export function initVoices(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.getVoices();
  }
}
