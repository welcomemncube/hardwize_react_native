/**
 * Voice-to-Text Service
 * Uses @react-native-voice/voice for speech recognition
 * Gracefully degrades if native module is not available (Expo Go)
 */

let Voice = null;
let voiceInitialized = false;
let isAvailable = false;

// Try to load the Voice module - it may not be available in Expo Go
try {
  Voice = require('@react-native-voice/voice').default;
  isAvailable = true;
} catch (e) {
  console.log('Voice module not available - running in Expo Go or without native build');
  isAvailable = false;
}

export function initVoice(onResult, onError, onEnd) {
  if (voiceInitialized || !Voice) return;

  try {
    Voice.onSpeechResults = (event) => {
      const transcript = event.value?.[0] || '';
      if (onResult) onResult(transcript);
    };

    Voice.onSpeechError = (event) => {
      const error = event.error?.message || event.error?.code || 'Unknown error';
      if (onError) onError(error);
    };

    Voice.onSpeechEnd = () => {
      if (onEnd) onEnd();
    };

    voiceInitialized = true;
  } catch (e) {
    console.log('Voice init error:', e);
    isAvailable = false;
  }
}

export async function startListening(locale = 'en-ZA') {
  if (!Voice || !isAvailable) {
    throw new Error('Speech recognition is not available in Expo Go. Use a development build or type your search.');
  }
  try {
    await Voice.start(locale);
    return true;
  } catch (error) {
    console.error('Voice start error:', error);
    throw error;
  }
}

export async function stopListening() {
  if (!Voice || !isAvailable) return;
  try {
    await Voice.stop();
  } catch (error) {
    console.error('Voice stop error:', error);
  }
}

export async function destroyVoice() {
  if (!Voice || !isAvailable) return;
  try {
    await Voice.destroy();
    voiceInitialized = false;
  } catch (error) {
    console.error('Voice destroy error:', error);
  }
}

export function removeVoiceListeners() {
  if (!Voice || !isAvailable) return;
  try {
    Voice.onSpeechResults = null;
    Voice.onSpeechError = null;
    Voice.onSpeechEnd = null;
    voiceInitialized = false;
  } catch (e) {
    // ignore
  }
}

export function isVoiceAvailable() {
  return isAvailable && Voice !== null;
}