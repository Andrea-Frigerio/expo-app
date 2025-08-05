import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAudioContext } from '@/hooks/useAudioContext';

interface EnhancedSoundManagerProps {
  className?: string;
}

const EnhancedSoundManager: React.FC<EnhancedSoundManagerProps> = ({ className }) => {
  const [isSoundEnabled, setIsSoundEnabled] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [audioBuffers, setAudioBuffers] = useState<{
    waves: AudioBuffer | null;
    seagull1: AudioBuffer | null;
    seagull2: AudioBuffer | null;
  }>({ waves: null, seagull1: null, seagull2: null });
  const [error, setError] = useState<string | null>(null);
  
  const audioContext = useAudioContext();
  const seagullIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const wavesSourceRef = useRef<AudioBufferSourceNode | null>(null);

  // Load audio files as buffers
  const loadAudioBuffer = async (url: string): Promise<AudioBuffer> => {
    if (!audioContext.audioContext) {
      throw new Error('Audio context not initialized');
    }

    const response = await fetch(url);
    const arrayBuffer = await response.arrayBuffer();
    return await audioContext.audioContext.decodeAudioData(arrayBuffer);
  };

  // Initialize audio buffers
  const initializeAudioBuffers = async () => {
    try {
      console.log('Loading audio buffers...');
      
      const [wavesBuffer, seagull1Buffer, seagull2Buffer] = await Promise.all([
        loadAudioBuffer('/sounds/waves.mp3'),
        loadAudioBuffer('/sounds/seagull1.mp3'),
        loadAudioBuffer('/sounds/seagull2.mp3')
      ]);

      setAudioBuffers({
        waves: wavesBuffer,
        seagull1: seagull1Buffer,
        seagull2: seagull2Buffer
      });

      console.log('All audio buffers loaded successfully');
    } catch (error) {
      console.error('Failed to load audio buffers:', error);
      setError('Failed to load audio files');
    }
  };

  // Play waves with looping
  const playWaves = async () => {
    if (!audioContext.audioContext || !audioBuffers.waves) return;

    try {
      // Stop existing waves if playing
      if (wavesSourceRef.current) {
        wavesSourceRef.current.stop();
      }

      // Create new source for waves
      const source = audioContext.audioContext.createBufferSource();
      source.buffer = audioBuffers.waves;
      source.loop = true;
      source.connect(audioContext.gainNode!);
      
      // Set volume for waves
      audioContext.setVolume(0.5);
      
      // Start playing
      source.start(0);
      wavesSourceRef.current = source;
      
      console.log('Waves started successfully');
    } catch (error) {
      console.error('Failed to play waves:', error);
    }
  };

  // Play random seagull call
  const playRandomSeagull = async () => {
    if (!audioContext.audioContext || !audioBuffers.seagull1 || !audioBuffers.seagull2) return;

    try {
      const seagullBuffer = Math.random() < 0.5 ? audioBuffers.seagull1 : audioBuffers.seagull2;
      
      const source = audioContext.audioContext.createBufferSource();
      source.buffer = seagullBuffer;
      source.connect(audioContext.gainNode!);
      
      // Set volume for seagull
      audioContext.setVolume(0.6);
      
      source.start(0);
      
      console.log('Seagull call played successfully');
    } catch (error) {
      console.error('Failed to play seagull:', error);
    }
  };

  // Stop all sounds
  const stopAllSounds = () => {
    if (wavesSourceRef.current) {
      wavesSourceRef.current.stop();
      wavesSourceRef.current = null;
    }
    
    if (seagullIntervalRef.current) {
      clearInterval(seagullIntervalRef.current);
      seagullIntervalRef.current = null;
    }
    
    audioContext.setVolume(0);
  };

  // Toggle sound on/off
  const toggleSound = async () => {
    if (isSoundEnabled) {
      console.log('Stopping sounds...');
      stopAllSounds();
      setIsSoundEnabled(false);
      setError(null);
    } else {
      console.log('Starting sounds...');
      setIsLoading(true);
      setError(null);
      
      try {
        // Initialize audio context if needed
        if (!audioContext.isInitialized) {
          await audioContext.initialize();
        }
        
        // Load audio buffers if not loaded
        if (!audioBuffers.waves) {
          await initializeAudioBuffers();
        }
        
        // Resume audio context
        await audioContext.resume();
        
        // Start waves
        await playWaves();
        
        // Play initial seagull call
        await playRandomSeagull();
        
        // Schedule periodic seagull calls
        seagullIntervalRef.current = setInterval(async () => {
          if (isSoundEnabled) {
            await playRandomSeagull();
          }
        }, Math.random() * 10000 + 10000); // 10-20 seconds
        
        setIsSoundEnabled(true);
        console.log('All sounds started successfully!');
        
      } catch (error) {
        console.error('Audio error:', error);
        setError('Failed to start audio. Please try clicking again.');
        setIsSoundEnabled(false);
      } finally {
        setIsLoading(false);
      }
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopAllSounds();
    };
  }, []);

  return (
    <div className="flex flex-col items-center gap-2">
      <Button
        variant="tide"
        size="sm"
        onClick={toggleSound}
        disabled={isLoading}
        className={`${className} transition-all duration-300 hover:scale-105`}
      >
        {isLoading ? (
          <div className="w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
        ) : isSoundEnabled ? (
          <Volume2 className="w-4 h-4 text-cyan-400" />
        ) : (
          <VolumeX className="w-4 h-4 text-gray-400" />
        )}
      </Button>
      
      {error && (
        <div className="flex items-center gap-1 text-xs text-red-400">
          <AlertCircle className="w-3 h-3" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

export default EnhancedSoundManager; 