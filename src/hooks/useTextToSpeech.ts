import { useState, useEffect, useCallback } from 'react';

export const useTextToSpeech = () => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const isEnabled = true; // Voice is always enabled

  useEffect(() => {
    setIsSupported('speechSynthesis' in window);
    
    // Auto-enable voice when component mounts
    if ('speechSynthesis' in window) {
      console.log('Text-to-speech is supported and always enabled');
    }
  }, []);

  const speak = useCallback((text: string, options?: { rate?: number; pitch?: number; volume?: number }) => {
    if (!isSupported || !text) {
      console.warn('Text-to-speech not supported or no text provided');
      return;
    }

    // Cancel any ongoing speech to prevent overlapping
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = options?.rate || 0.9;
    utterance.pitch = options?.pitch || 1;
    utterance.volume = options?.volume || 1;
    utterance.lang = 'en-US';

    utterance.onstart = () => {
      setIsSpeaking(true);
      console.log('Speech started:', text);
    };
    
    utterance.onend = () => {
      setIsSpeaking(false);
      console.log('Speech ended');
    };
    
    utterance.onerror = (event) => {
      setIsSpeaking(false);
      console.error('Speech error:', event.error);
    };

    try {
      window.speechSynthesis.speak(utterance);
    } catch (error) {
      console.error('Error speaking text:', error);
      setIsSpeaking(false);
    }
  }, [isSupported]);

  const stop = useCallback(() => {
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      console.log('Speech stopped');
    }
  }, []);

  // Toggle function is kept for API compatibility but doesn't change enabled state
  const toggle = useCallback(() => {
    console.log('Voice AI is always enabled. Use stop() to cancel current speech.');
    if (isSpeaking) {
      stop();
    }
    // No state change for isEnabled since it's always true
  }, [isSpeaking, stop]);

  return {
    speak,
    stop,
    toggle,
    isEnabled, // Always true
    isSpeaking,
    isSupported
  };
};