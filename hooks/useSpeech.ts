import { useState, useCallback, useRef } from 'react';
import { Platform } from 'react-native';

let Speech: any = null;
try {
  Speech = require('expo-speech');
} catch {
  // expo-speech not installed, will use web fallback
}

export function useSpeech() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentQuoteId, setCurrentQuoteId] = useState<string | null>(null);
  const webUtteranceRef = useRef<any>(null);

  const isAvailable =
    Speech !== null ||
    (Platform.OS === 'web' && typeof window !== 'undefined' && 'speechSynthesis' in window);

  const stop = useCallback(() => {
    if (Speech) {
      Speech.stop();
    } else if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.speechSynthesis?.cancel();
    }
    setIsSpeaking(false);
    setCurrentQuoteId(null);
  }, []);

  const speak = useCallback(
    (text: string, quoteId: string) => {
      // If already speaking this quote, stop it
      if (isSpeaking && currentQuoteId === quoteId) {
        stop();
        return;
      }

      // Stop any current speech
      stop();

      setIsSpeaking(true);
      setCurrentQuoteId(quoteId);

      if (Speech) {
        Speech.speak(text, {
          rate: 0.9,
          pitch: 1.0,
          onDone: () => {
            setIsSpeaking(false);
            setCurrentQuoteId(null);
          },
          onStopped: () => {
            setIsSpeaking(false);
            setCurrentQuoteId(null);
          },
          onError: () => {
            setIsSpeaking(false);
            setCurrentQuoteId(null);
          },
        });
      } else if (Platform.OS === 'web' && typeof window !== 'undefined') {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.9;
        utterance.pitch = 1.0;
        utterance.onend = () => {
          setIsSpeaking(false);
          setCurrentQuoteId(null);
        };
        utterance.onerror = () => {
          setIsSpeaking(false);
          setCurrentQuoteId(null);
        };
        webUtteranceRef.current = utterance;
        window.speechSynthesis.speak(utterance);
      }
    },
    [isSpeaking, currentQuoteId, stop]
  );

  return {
    speak,
    stop,
    isSpeaking,
    currentQuoteId,
    isAvailable,
  };
}
