import { useRef, useCallback, useEffect } from 'react';

interface AudioContextManager {
  audioContext: AudioContext | null;
  gainNode: GainNode | null;
  isInitialized: boolean;
  initialize: () => Promise<void>;
  playAudio: (audioBuffer: AudioBuffer, volume?: number) => Promise<void>;
  setVolume: (volume: number) => void;
  resume: () => Promise<void>;
  suspend: () => Promise<void>;
}

export const useAudioContext = (): AudioContextManager => {
  const audioContextRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const isInitializedRef = useRef(false);

  const initialize = useCallback(async () => {
    if (isInitializedRef.current) return;

    try {
      // Create audio context with user interaction
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      gainNodeRef.current = audioContextRef.current.createGain();
      gainNodeRef.current.connect(audioContextRef.current.destination);
      
      isInitializedRef.current = true;
      console.log('Audio context initialized successfully');
    } catch (error) {
      console.error('Failed to initialize audio context:', error);
      throw error;
    }
  }, []);

  const playAudio = useCallback(async (audioBuffer: AudioBuffer, volume: number = 0.5) => {
    if (!audioContextRef.current || !gainNodeRef.current) {
      throw new Error('Audio context not initialized');
    }

    try {
      // Resume context if suspended
      if (audioContextRef.current.state === 'suspended') {
        await audioContextRef.current.resume();
      }

      // Create source and connect to gain node
      const source = audioContextRef.current.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(gainNodeRef.current);
      
      // Set volume
      gainNodeRef.current.gain.setValueAtTime(volume, audioContextRef.current.currentTime);
      
      // Play the audio
      source.start(0);
      
      console.log('Audio played successfully');
    } catch (error) {
      console.error('Failed to play audio:', error);
      throw error;
    }
  }, []);

  const setVolume = useCallback((volume: number) => {
    if (gainNodeRef.current && audioContextRef.current) {
      gainNodeRef.current.gain.setValueAtTime(volume, audioContextRef.current.currentTime);
    }
  }, []);

  const resume = useCallback(async () => {
    if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
      await audioContextRef.current.resume();
    }
  }, []);

  const suspend = useCallback(async () => {
    if (audioContextRef.current && audioContextRef.current.state === 'running') {
      await audioContextRef.current.suspend();
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  return {
    audioContext: audioContextRef.current,
    gainNode: gainNodeRef.current,
    isInitialized: isInitializedRef.current,
    initialize,
    playAudio,
    setVolume,
    resume,
    suspend
  };
}; 