import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SoundManagerProps {
  className?: string;
}

const SoundManager: React.FC<SoundManagerProps> = ({ className }) => {
  const [isSoundEnabled, setIsSoundEnabled] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Audio refs for real audio files
  const wavesAudioRef = useRef<HTMLAudioElement | null>(null);
  const seagull1AudioRef = useRef<HTMLAudioElement | null>(null);
  const seagull2AudioRef = useRef<HTMLAudioElement | null>(null);
  const seagullIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize audio elements
  const initializeAudio = () => {
    if (!wavesAudioRef.current) {
      wavesAudioRef.current = new Audio('/sounds/waves.mp3.mp3');
      wavesAudioRef.current.loop = true;
      wavesAudioRef.current.volume = 0.3;
      wavesAudioRef.current.preload = 'auto';
    }
    
    if (!seagull1AudioRef.current) {
      seagull1AudioRef.current = new Audio('/sounds/seagull1.mp3.mp3');
      seagull1AudioRef.current.volume = 0.4;
      seagull1AudioRef.current.preload = 'auto';
    }
    
    if (!seagull2AudioRef.current) {
      seagull2AudioRef.current = new Audio('/sounds/seagull2.mp3.mp3');
      seagull2AudioRef.current.volume = 0.4;
      seagull2AudioRef.current.preload = 'auto';
    }
  };

  // Play random seagull call
  const playRandomSeagull = () => {
    if (!seagull1AudioRef.current || !seagull2AudioRef.current) return;
    
    // Randomly choose between seagull1 and seagull2
    const seagullAudio = Math.random() < 0.5 ? seagull1AudioRef.current : seagull2AudioRef.current;
    
    // Reset to beginning and play
    seagullAudio.currentTime = 0;
    seagullAudio.play().catch(error => {
      console.log('Seagull audio play error:', error);
    });
  };

  // Stop all sounds
  const stopAllSounds = () => {
    if (wavesAudioRef.current) {
      wavesAudioRef.current.pause();
      wavesAudioRef.current.currentTime = 0;
    }
    
    if (seagull1AudioRef.current) {
      seagull1AudioRef.current.pause();
      seagull1AudioRef.current.currentTime = 0;
    }
    
    if (seagull2AudioRef.current) {
      seagull2AudioRef.current.pause();
      seagull2AudioRef.current.currentTime = 0;
    }
    
    // Clear seagull interval
    if (seagullIntervalRef.current) {
      clearInterval(seagullIntervalRef.current);
      seagullIntervalRef.current = null;
    }
  };

  // Toggle sound on/off
  const toggleSound = async () => {
    console.log('Sound button clicked!');
    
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
        
        // Start ocean waves (looping)
        console.log('Starting ocean waves...');
        if (wavesAudioRef.current) {
          await wavesAudioRef.current.play();
          console.log('Ocean waves started successfully!');
        }
        
        // Play initial seagull call
        console.log('Playing initial seagull call...');
        playRandomSeagull();
        
        // Schedule periodic seagull calls (every 10-20 seconds)
        seagullIntervalRef.current = setInterval(() => {
          if (isSoundEnabled) {
            console.log('Playing periodic seagull call...');
            playRandomSeagull();
          }
        }, Math.random() * 10000 + 10000); // Random interval between 10-20 seconds
        
        setIsSoundEnabled(true);
        console.log('All sounds started successfully!');
        
      } catch (error) {
        console.error('Audio error:', error);
        alert('Audio error: ' + error.message);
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