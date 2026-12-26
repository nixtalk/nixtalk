export interface VoiceErrorFeedback {
  message: string;
  severity: 'info' | 'error';
  shouldNotify: boolean;
}

/**
 * Maps Web Speech API SpeechRecognitionErrorEvent codes to clear, user-friendly feedback.
 */
export function getVoiceRecognitionErrorFeedback(errorCode?: string | null): VoiceErrorFeedback {
  const code = typeof errorCode === 'string' ? errorCode.trim().toLowerCase() : '';

  if (code === 'aborted') {
    return { message: '', severity: 'info', shouldNotify: false };
  }
  if (code === 'not-allowed' || code === 'service-not-allowed') {
    return {
      message: 'Microphone permission was denied. Allow microphone access in your browser settings, or type your message instead.',
      severity: 'error',
      shouldNotify: true,
    };
  }
  if (code === 'audio-capture') {
    return {
      message: 'No microphone was found or it is unavailable. Check your microphone and try again.',
      severity: 'error',
      shouldNotify: true,
    };
  }
  if (code === 'no-speech') {
    return {
      message: 'No speech detected. Tap the mic and speak clearly, or type your message.',
      severity: 'info',
      shouldNotify: true,
    };
  }
  if (code === 'network') {
    return {
      message: 'Voice recognition requires an active internet connection. Please try again or type your message.',
      severity: 'error',
      shouldNotify: true,
    };
  }
  if (code === 'language-not-supported') {
    return {
      message: 'Voice input is not supported for this language in your browser. Type your message instead.',
      severity: 'info',
      shouldNotify: true,
    };
  }
  return {
    message: 'Voice input ran into an error. Please try again or type your message.',
    severity: 'error',
    shouldNotify: true,
  };
}
