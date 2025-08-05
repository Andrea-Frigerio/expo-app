import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SoundManagerProps {
  className?: string;
}

const SoundManager: React.FC<SoundManagerProps> = ({ className }) => {
  const [isSoundEnabled, setIsSoundEnabled] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasUserInteracted, setHasUserInteracted] = useState(false);
  
  // Audio refs for real audio files
  const wavesAudioRef = useRef<HTMLAudioElement | null>(null);
  const seagull1AudioRef = useRef<HTMLAudioElement | null>(null);
  const seagull2AudioRef = useRef<HTMLAudioElement | null>(null);
  const seagullIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize audio elements with better browser compatibility
  const initializeAudio = () => {
    console.log('Initializing audio elements...');
    
    try {
      if (!wavesAudioRef.current) {
        console.log('Creating waves audio element...');
        wavesAudioRef.current = new Audio('/sounds/waves.mp3');
        wavesAudioRef.current.loop = true;
        wavesAudioRef.current.volume = 0.5;
        wavesAudioRef.current.preload = 'auto';
        
        // Set audio context to avoid browser restrictions
        wavesAudioRef.current.muted = false;
        wavesAudioRef.current.autoplay = false;
        
        // Add event listeners for debugging
        wavesAudioRef.current.addEventListener('loadstart', () => console.log('Waves: loadstart'));
        wavesAudioRef.current.addEventListener('canplay', () => console.log('Waves: canplay'));
        wavesAudioRef.current.addEventListener('error', (e) => console.error('Waves error:', e));
        wavesAudioRef.current.addEventListener('playing', () => console.log('Waves: playing'));
        wavesAudioRef.current.addEventListener('pause', () => console.log('Waves: paused'));
      }
      
      if (!seagull1AudioRef.current) {
        console.log('Creating seagull1 audio element...');
        seagull1AudioRef.current = new Audio('/sounds/seagull1.mp3');
        seagull1AudioRef.current.volume = 0.6;
        seagull1AudioRef.current.preload = 'auto';
        seagull1AudioRef.current.muted = false;
        seagull1AudioRef.current.autoplay = false;
        
        seagull1AudioRef.current.addEventListener('loadstart', () => console.log('Seagull1: loadstart'));
        seagull1AudioRef.current.addEventListener('canplay', () => console.log('Seagull1: canplay'));
        seagull1AudioRef.current.addEventListener('error', (e) => console.error('Seagull1 error:', e));
        seagull1AudioRef.current.addEventListener('playing', () => console.log('Seagull1: playing'));
      }
      
      if (!seagull2AudioRef.current) {
        console.log('Creating seagull2 audio element...');
        seagull2AudioRef.current = new Audio('/sounds/seagull2.mp3');
        seagull2AudioRef.current.volume = 0.6;
        seagull2AudioRef.current.preload = 'auto';
        seagull2AudioRef.current.muted = false;
        seagull2AudioRef.current.autoplay = false;
        
        seagull2AudioRef.current.addEventListener('loadstart', () => console.log('Seagull2: loadstart'));
        seagull2AudioRef.current.addEventListener('canplay', () => console.log('Seagull2: canplay'));
        seagull2AudioRef.current.addEventListener('error', (e) => console.error('Seagull2 error:', e));
        seagull2AudioRef.current.addEventListener('playing', () => console.log('Seagull2: playing'));
      }
    } catch (error) {
      console.error('Error initializing audio:', error);
    }
  };

  // Play random seagull call with better error handling
  const playRandomSeagull = async () => {
    if (!seagull1AudioRef.current || !seagull2AudioRef.current) return;
    
    // Randomly choose between seagull1 and seagull2
    const seagullAudio = Math.random() < 0.5 ? seagull1AudioRef.current : seagull2AudioRef.current;
    
    try {
      // Reset to beginning and play
      seagullAudio.currentTime = 0;
      
      // Ensure audio is not muted and ready to play
      seagullAudio.muted = false;
      
      const playPromise = seagullAudio.play();
      if (playPromise !== undefined) {
        await playPromise;
        console.log('Seagull audio played successfully');
      }
    } catch (error) {
      console.log('Seagull audio play error:', error);
      // If autoplay is blocked, try to resume on next user interaction
      if (error.name === 'NotAllowedError') {
        console.log('Autoplay blocked by browser - will retry on next interaction');
      }
    }
  };

  // Stop all sounds
  const stopAllSounds = () => {
    console.log('Stopping all sounds...');
    
    if (wavesAudioRef.current) {
      wavesAudioRef.current.pause();
      wavesAudioRef.current.currentTime = 0;
      console.log('Waves stopped');
    }
    
    if (seagull1AudioRef.current) {
      seagull1AudioRef.current.pause();
      seagull1AudioRef.current.currentTime = 0;
      console.log('Seagull1 stopped');
    }
    
    if (seagull2AudioRef.current) {
      seagull2AudioRef.current.pause();
      seagull2AudioRef.current.currentTime = 0;
      console.log('Seagull2 stopped');
    }
    
    // Clear seagull interval
    if (seagullIntervalRef.current) {
      clearInterval(seagullIntervalRef.current);
      seagullIntervalRef.current = null;
      console.log('Seagull interval cleared');
    }
  };

  // Toggle sound on/off with better browser compatibility
  const toggleSound = async () => {
    console.log('Sound button clicked!');
    
    // Mark that user has interacted
    setHasUserInteracted(true);
    
    if (isSoundEnabled) {
      console.log('Stopping sounds...');
      stopAllSounds();
      setIsSoundEnabled(false);
    } else {
      console.log('Starting sounds...');
      setIsLoading(true);
      
      try {
        // Initialize audio elements
        initializeAudio();
        
        // Wait a bit for audio to load
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Start ocean waves (looping) with better error handling
        console.log('Starting ocean waves...');
        if (wavesAudioRef.current) {
          try {
            // Ensure audio is ready and not muted
            wavesAudioRef.current.muted = false;
            wavesAudioRef.current.currentTime = 0;
            
            const playPromise = wavesAudioRef.current.play();
            if (playPromise !== undefined) {
              await playPromise;
              console.log('Ocean waves started successfully!');
            }
          } catch (playError) {
            console.error('Failed to play waves:', playError);
            
            // If autoplay is blocked, show user-friendly message
            if (playError.name === 'NotAllowedError') {
              console.log('Browser blocked autoplay - user may need to interact more');
            }
          }
        }
        
        // Play initial seagull call
        console.log('Playing initial seagull call...');
        await playRandomSeagull();
        
        // Schedule periodic seagull calls (every 10-20 seconds)
        seagullIntervalRef.current = setInterval(async () => {
          if (isSoundEnabled) {
            console.log('Playing periodic seagull call...');
            await playRandomSeagull();
          }
        }, Math.random() * 10000 + 10000); // Random interval between 10-20 seconds
        
        setIsSoundEnabled(true);
        console.log('All sounds started successfully!');
        
      } catch (error) {
        console.error('Audio error:', error);
        console.log('Audio error details:', error);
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
  );
};

export default SoundManager; 