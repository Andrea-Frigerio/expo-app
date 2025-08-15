import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, AlertCircle, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/contexts/ThemeContext';

interface EdgeCompatibleSoundManagerProps {
  className?: string;
}

const EdgeCompatibleSoundManager: React.FC<EdgeCompatibleSoundManagerProps> = ({ className }) => {
  const { theme } = useTheme();
  const [isSoundEnabled, setIsSoundEnabled] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showInstructions, setShowInstructions] = useState(false);
  
  // Audio elements
  const wavesAudioRef = useRef<HTMLAudioElement | null>(null);
  const seagull1AudioRef = useRef<HTMLAudioElement | null>(null);
  const seagull2AudioRef = useRef<HTMLAudioElement | null>(null);
  const seagullIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize audio elements with Edge-specific optimizations
  const initializeAudio = () => {
    console.log('Initializing audio elements for Edge...');
    
    try {
      // Create waves audio with Edge-specific settings
      if (!wavesAudioRef.current) {
        wavesAudioRef.current = new Audio('/sounds/waves.mp3');
        wavesAudioRef.current.loop = true;
        wavesAudioRef.current.volume = 0.5;
        wavesAudioRef.current.preload = 'auto';
        
        // Edge-specific optimizations
        wavesAudioRef.current.muted = false;
        wavesAudioRef.current.autoplay = false;
        
        // Add event listeners for debugging
        wavesAudioRef.current.addEventListener('loadstart', () => console.log('Waves: loadstart'));
        wavesAudioRef.current.addEventListener('canplay', () => console.log('Waves: canplay'));
        wavesAudioRef.current.addEventListener('error', (e) => {
          console.error('Waves error:', e);
          setError('Failed to load waves audio');
        });
        wavesAudioRef.current.addEventListener('playing', () => console.log('Waves: playing'));
        wavesAudioRef.current.addEventListener('pause', () => console.log('Waves: paused'));
      }
      
      // Create seagull1 audio
      if (!seagull1AudioRef.current) {
        seagull1AudioRef.current = new Audio('/sounds/seagull1.mp3');
        seagull1AudioRef.current.volume = 0.6;
        seagull1AudioRef.current.preload = 'auto';
        seagull1AudioRef.current.muted = false;
        seagull1AudioRef.current.autoplay = false;
        
        seagull1AudioRef.current.addEventListener('loadstart', () => console.log('Seagull1: loadstart'));
        seagull1AudioRef.current.addEventListener('canplay', () => console.log('Seagull1: canplay'));
        seagull1AudioRef.current.addEventListener('error', (e) => {
          console.error('Seagull1 error:', e);
          setError('Failed to load seagull audio');
        });
        seagull1AudioRef.current.addEventListener('playing', () => console.log('Seagull1: playing'));
      }
      
      // Create seagull2 audio
      if (!seagull2AudioRef.current) {
        seagull2AudioRef.current = new Audio('/sounds/seagull2.mp3');
        seagull2AudioRef.current.volume = 0.6;
        seagull2AudioRef.current.preload = 'auto';
        seagull2AudioRef.current.muted = false;
        seagull2AudioRef.current.autoplay = false;
        
        seagull2AudioRef.current.addEventListener('loadstart', () => console.log('Seagull2: loadstart'));
        seagull2AudioRef.current.addEventListener('canplay', () => console.log('Seagull2: canplay'));
        seagull2AudioRef.current.addEventListener('error', (e) => {
          console.error('Seagull2 error:', e);
          setError('Failed to load seagull audio');
        });
        seagull2AudioRef.current.addEventListener('playing', () => console.log('Seagull2: playing'));
      }
    } catch (error) {
      console.error('Error initializing audio:', error);
      setError('Failed to initialize audio');
    }
  };

  // Play random seagull call with Edge-specific handling
  const playRandomSeagull = async () => {
    if (!seagull1AudioRef.current || !seagull2AudioRef.current) return;
    
    try {
      // Randomly choose between seagull1 and seagull2
      const seagullAudio = Math.random() < 0.5 ? seagull1AudioRef.current : seagull2AudioRef.current;
      
      // Reset to beginning and play
      seagullAudio.currentTime = 0;
      
      // Edge-specific: Ensure audio is ready
      if (seagullAudio.readyState < 2) {
        await new Promise(resolve => {
          seagullAudio.addEventListener('canplay', resolve, { once: true });
        });
      }
      
      const playPromise = seagullAudio.play();
      if (playPromise !== undefined) {
        await playPromise;
        console.log('Seagull audio played successfully');
      }
    } catch (error) {
      console.log('Seagull audio play error:', error);
      if (error.name === 'NotAllowedError') {
        setError('Edge blocked audio. Try clicking again or check Edge settings.');
        setShowInstructions(true);
      }
    }
  };

  // Stop all sounds with smooth volume fade-out
  const stopAllSounds = () => {
    console.log('Stopping all sounds...');
    
    if (wavesAudioRef.current) {
      // Smooth volume fade-out before stopping
      const currentVolume = wavesAudioRef.current.volume;
      const fadeOutDuration = 1000; // 1 second fade-out
      const steps = 20;
      const volumeStep = currentVolume / steps;
      const stepDuration = fadeOutDuration / steps;
      
      let currentStep = 0;
      const fadeOutInterval = setInterval(() => {
        if (wavesAudioRef.current && currentStep < steps) {
          currentStep++;
          wavesAudioRef.current.volume = Math.max(currentVolume - (currentStep * volumeStep), 0);
        } else {
          clearInterval(fadeOutInterval);
          // Stop after fade-out
          if (wavesAudioRef.current) {
            wavesAudioRef.current.pause();
            wavesAudioRef.current.currentTime = 0;
            wavesAudioRef.current.volume = 0.5; // Reset to default volume
            console.log('Waves stopped with fade-out');
          }
        }
      }, stepDuration);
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

  // Toggle sound on/off with immediate start and smooth volume fade-in
  const toggleSound = async () => {
    console.log('Sound button clicked!');
    
    if (isSoundEnabled) {
      console.log('Stopping sounds...');
      stopAllSounds();
      setIsSoundEnabled(false);
      setError(null);
      setShowInstructions(false);
    } else {
      console.log('Starting sounds...');
      setIsLoading(false); // No loading state needed
      setError(null);
      setShowInstructions(false);
      
      try {
        // Initialize audio elements if not already done
        initializeAudio();
        
        // Start waves immediately with volume fade-in
        if (wavesAudioRef.current) {
          console.log('Starting ocean waves immediately...');
          
          // Set initial volume to 0 for smooth fade-in
          wavesAudioRef.current.volume = 0;
          
          // Start playing immediately
          try {
            await wavesAudioRef.current.play();
            console.log('Ocean waves started immediately!');
            
            // Smooth volume fade-in after 1 second
            setTimeout(() => {
              if (wavesAudioRef.current && isSoundEnabled) {
                const fadeInDuration = 2000; // 2 seconds fade-in
                const targetVolume = 0.5;
                const steps = 20;
                const volumeStep = targetVolume / steps;
                const stepDuration = fadeInDuration / steps;
                
                let currentStep = 0;
                const fadeInInterval = setInterval(() => {
                  if (wavesAudioRef.current && currentStep < steps) {
                    currentStep++;
                    wavesAudioRef.current.volume = Math.min(currentStep * volumeStep, targetVolume);
                  } else {
                    clearInterval(fadeInInterval);
                  }
                }, stepDuration);
              }
            }, 1000);
            
          } catch (playError) {
            console.error('Failed to start waves:', playError);
            throw playError;
          }
        }
        
        // Play initial seagull call immediately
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
        
        if (error.name === 'NotAllowedError') {
          setError('Edge blocked audio. Please check Edge settings or try clicking again.');
          setShowInstructions(true);
        } else {
          setError('Failed to start audio. Please try again.');
        }
        
        setIsSoundEnabled(false);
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
        size="default"
        onClick={toggleSound}
        disabled={isLoading}
        className={`${className} transition-all duration-300 hover:scale-105 px-4 py-2 h-auto`}
      >
        <div className="flex items-center space-x-2">
          {isLoading ? (
            <div className="w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
          ) : isSoundEnabled ? (
            <Volume2 className="w-4 h-4 text-cyan-400" />
          ) : (
            <VolumeX className="w-4 h-4 text-gray-400" />
          )}
          <span className={`text-sm font-medium ${isSoundEnabled ? (theme === 'dark' ? 'text-black' : 'text-white') : (theme === 'dark' ? 'text-black/70' : 'text-white/70')}`}>
            Ocean Sounds
          </span>
        </div>
      </Button>
      
      {error && (
        <div className="flex items-center gap-1 text-xs text-red-400 max-w-xs text-center">
          <AlertCircle className="w-3 h-3 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}
      
      {showInstructions && (
        <div className="flex items-start gap-1 text-xs text-blue-400 max-w-xs text-center">
          <Info className="w-3 h-3 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium mb-1">Microsoft Edge Audio Settings:</p>
            <p className="text-xs">Settings → Cookies and site permissions → Sound</p>
            <p className="text-xs">Or: edge://settings/content/sound</p>
            <p className="text-xs">Set "Sites can play sound" to "Allow"</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default EdgeCompatibleSoundManager; 