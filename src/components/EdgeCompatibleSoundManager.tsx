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
  
  // Audio elements - Oceansounds.mp3 is independent of mute state
  const oceansoundsAudioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize audio elements with enhanced error handling
  const initializeAudio = async () => {
    console.log('🎵 Initializing Oceansounds.mp3 audio...');
    
    try {
      // Check if audio context is available
      try {
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        console.log('✅ Audio context created successfully');
        audioContext.close(); // Close it immediately as we don't need it
      } catch (audioContextError) {
        console.warn('⚠️ Audio context not available:', audioContextError);
      }
      
      // Create Oceansounds audio with enhanced settings
      if (!oceansoundsAudioRef.current) {
        console.log('🔊 Creating new Oceansounds.mp3 audio element...');
        
        // Test file accessibility first
        console.log('🔍 Testing Oceansounds.mp3 file accessibility...');
        try {
          const response = await fetch('/sounds/Oceansounds.mp3');
          if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
          }
          console.log('✅ Oceansounds.mp3 file exists and is accessible');
          console.log('✅ File size:', response.headers.get('content-length'), 'bytes');
        } catch (fetchError) {
          console.error('❌ Oceansounds.mp3 file not accessible:', fetchError);
          throw new Error(`File not accessible: ${fetchError.message}`);
        }
        
        // Create audio element
        oceansoundsAudioRef.current = new Audio('/sounds/Oceansounds.mp3');
        
        // Set properties
        oceansoundsAudioRef.current.loop = true;
        oceansoundsAudioRef.current.volume = 0.7;
        oceansoundsAudioRef.current.preload = 'auto';
        oceansoundsAudioRef.current.muted = false;
        oceansoundsAudioRef.current.autoplay = false;
        
        // CRITICAL: Mark this audio element as protected from mute systems
        (oceansoundsAudioRef.current as any).__mindtide_protected = true;
        (oceansoundsAudioRef.current as any).__mindtide_oceansounds = true;
        
        console.log('🔊 Oceansounds.mp3 audio element created with settings:', {
          src: oceansoundsAudioRef.current.src,
          loop: oceansoundsAudioRef.current.loop,
          volume: oceansoundsAudioRef.current.volume,
          preload: oceansoundsAudioRef.current.preload,
          muted: oceansoundsAudioRef.current.muted,
          autoplay: oceansoundsAudioRef.current.autoplay
        });
        
        // Add comprehensive event listeners
        oceansoundsAudioRef.current.addEventListener('loadstart', () => {
          console.log('🔄 Oceansounds: loadstart event fired');
        });
        
        oceansoundsAudioRef.current.addEventListener('durationchange', () => {
          console.log('⏱️ Oceansounds: durationchange event fired');
          console.log('⏱️ Duration:', oceansoundsAudioRef.current?.duration);
        });
        
        oceansoundsAudioRef.current.addEventListener('loadedmetadata', () => {
          console.log('📊 Oceansounds: loadedmetadata event fired');
          console.log('📊 Metadata loaded:', {
            duration: oceansoundsAudioRef.current?.duration
          });
        });
        
        oceansoundsAudioRef.current.addEventListener('loadeddata', () => {
          console.log('📦 Oceansounds: loadeddata event fired');
        });
        
        oceansoundsAudioRef.current.addEventListener('canplay', () => {
          console.log('🎯 Oceansounds: canplay event fired');
        });
        
        oceansoundsAudioRef.current.addEventListener('canplaythrough', () => {
          console.log('✅ Oceansounds: canplaythrough event fired');
        });
        
        oceansoundsAudioRef.current.addEventListener('error', (e) => {
          console.error('❌ Oceansounds error event fired:', e);
          console.error('❌ Oceansounds error details:', {
            error: oceansoundsAudioRef.current?.error,
            networkState: oceansoundsAudioRef.current?.networkState,
            readyState: oceansoundsAudioRef.current?.readyState,
            src: oceansoundsAudioRef.current?.src
          });
          
          if (oceansoundsAudioRef.current?.error) {
            const error = oceansoundsAudioRef.current.error;
            let errorMessage = 'Unknown audio error';
            
            switch (error.code) {
              case MediaError.MEDIA_ERR_ABORTED:
                errorMessage = 'Audio playback aborted';
                break;
              case MediaError.MEDIA_ERR_NETWORK:
                errorMessage = 'Network error loading audio';
                break;
              case MediaError.MEDIA_ERR_DECODE:
                errorMessage = 'Audio decoding error';
                break;
              case MediaError.MEDIA_ERR_SRC_NOT_SUPPORTED:
                errorMessage = 'Audio format not supported';
                break;
            }
            
            setError(`Audio error: ${errorMessage}`);
          } else {
            setError('Failed to load Oceansounds audio');
          }
        });
        
        oceansoundsAudioRef.current.addEventListener('playing', () => {
          console.log('🎵 Oceansounds: playing event fired');
        });
        
        oceansoundsAudioRef.current.addEventListener('pause', () => {
          console.log('⏸️ Oceansounds: pause event fired');
        });
        
        oceansoundsAudioRef.current.addEventListener('ended', () => {
          console.log('🔚 Oceansounds: ended event fired');
        });
        
        // Wait for audio to be ready
        console.log('⏳ Waiting for audio to be ready...');
        await new Promise<void>((resolve, reject) => {
          const timeout = setTimeout(() => {
            reject(new Error('Audio initialization timeout'));
          }, 10000); // 10 second timeout
          
          const checkReady = () => {
            if (oceansoundsAudioRef.current && oceansoundsAudioRef.current.readyState >= 2) {
              clearTimeout(timeout);
              resolve();
            } else if (oceansoundsAudioRef.current) {
              oceansoundsAudioRef.current.addEventListener('canplay', () => {
                clearTimeout(timeout);
                resolve();
              }, { once: true });
            }
          };
          
          checkReady();
        });
        
        console.log('✅ Oceansounds.mp3 audio initialized successfully');
        
      } else {
        console.log('🔊 Oceansounds.mp3 audio element already exists');
      }
      
    } catch (error) {
      console.error('❌ Error initializing audio:', error);
      setError(`Failed to initialize audio: ${error.message}`);
      throw error;
    }
  };



  // Protection mechanism to ensure Oceansounds.mp3 is never muted
  useEffect(() => {
    if (isSoundEnabled && oceansoundsAudioRef.current) {
      // Set up continuous protection against mute systems
      const protectionInterval = setInterval(() => {
        if (oceansoundsAudioRef.current) {
          // CRITICAL: Ensure Oceansounds.mp3 is NEVER muted or volume reduced
          if (oceansoundsAudioRef.current.muted) {
            console.log('🛡️ Protection: Unmuting Oceansounds.mp3');
            oceansoundsAudioRef.current.muted = false;
          }
          
          if (oceansoundsAudioRef.current.volume < 0.1) {
            console.log('🛡️ Protection: Restoring Oceansounds.mp3 volume');
            oceansoundsAudioRef.current.volume = 0.7;
          }
          
          // Ensure it's playing if it should be
          if (oceansoundsAudioRef.current.paused && isSoundEnabled) {
            console.log('🛡️ Protection: Resuming Oceansounds.mp3 playback');
            oceansoundsAudioRef.current.play().catch(e => {
              console.log('🛡️ Protection: Resume failed, will retry:', e.message);
            });
          }
        }
      }, 200); // Check every 200ms
      
      return () => clearInterval(protectionInterval);
    }
  }, [isSoundEnabled]);

  // Play Oceansounds.mp3 with enhanced error handling
  const playOceansounds = async () => {
    console.log('🎵 Attempting to play Oceansounds.mp3...');
    
    if (!oceansoundsAudioRef.current) {
      console.error('❌ Oceansounds audio ref is null, cannot play');
      setError('Oceansounds audio not initialized');
      return;
    }
    
    console.log('🔊 Oceansounds audio ref status:', {
      src: oceansoundsAudioRef.current.src,
      readyState: oceansoundsAudioRef.current.readyState,
      networkState: oceansoundsAudioRef.current.networkState,
      paused: oceansoundsAudioRef.current.paused,
      muted: oceansoundsAudioRef.current.muted,
      volume: oceansoundsAudioRef.current.volume,
      duration: oceansoundsAudioRef.current.duration,
      currentTime: oceansoundsAudioRef.current.currentTime
    });
    
    try {
      // CRITICAL: Ensure Oceansounds.mp3 is NEVER muted - Rule 3
      oceansoundsAudioRef.current.muted = false;
      
      // Reset to beginning and play
      oceansoundsAudioRef.current.currentTime = 0;
      console.log('🔄 Reset Oceansounds.mp3 to beginning');
      
      // Ensure audio is ready
      if (oceansoundsAudioRef.current.readyState < 2) {
        console.log('⏳ Waiting for Oceansounds.mp3 to be ready...');
        await new Promise<void>((resolve, reject) => {
          const timeout = setTimeout(() => {
            reject(new Error('Audio ready timeout'));
          }, 5000);
          
          oceansoundsAudioRef.current.addEventListener('canplay', () => {
            clearTimeout(timeout);
            resolve();
          }, { once: true });
          
          oceansoundsAudioRef.current.addEventListener('error', (e) => {
            clearTimeout(timeout);
            reject(new Error('Audio error while waiting'));
          }, { once: true });
        });
        console.log('✅ Oceansounds.mp3 is now ready to play');
      }
      
      console.log('🎵 Attempting to play Oceansounds.mp3...');
      
      // CRITICAL: Bypass global mute system by using original play method
      // This ensures Oceansounds.mp3 always plays regardless of mute state
      let playPromise;
      if ((window as any).__mindtide_audio_play_overridden && (window as any).__mindtide_original_play) {
        console.log('🔓 Bypassing global mute system for Oceansounds.mp3');
        playPromise = (window as any).__mindtide_original_play.call(oceansoundsAudioRef.current);
      } else {
        console.log('🎵 Using standard play method for Oceansounds.mp3');
        playPromise = oceansoundsAudioRef.current.play();
      }
      
      if (playPromise !== undefined) {
        await playPromise;
        console.log('✅ Oceansounds.mp3 played successfully');
      }
    } catch (error) {
      console.error('❌ Oceansounds.mp3 play error:', error);
      console.error('❌ Error details:', {
        name: error.name,
        message: error.message,
        stack: error.stack
      });
      
      if (error.name === 'NotAllowedError') {
        setError('Browser blocked audio. Try clicking again or check browser settings.');
        setShowInstructions(true);
      } else {
        setError(`Failed to play Oceansounds.mp3: ${error.message}`);
      }
      throw error;
    }
  };

  // Stop Oceansounds.mp3 with smooth volume fade-out
  const stopAllSounds = () => {
    console.log('🔇 Stopping Oceansounds.mp3...');
    
    if (oceansoundsAudioRef.current) {
      // Smooth volume fade-out before stopping
      const currentVolume = oceansoundsAudioRef.current.volume;
      const fadeOutDuration = 1000; // 1 second fade-out
      const steps = 20;
      const volumeStep = currentVolume / steps;
      const stepDuration = fadeOutDuration / steps;
      
      let currentStep = 0;
      const fadeOutInterval = setInterval(() => {
        if (oceansoundsAudioRef.current && currentStep < steps) {
          currentStep++;
          oceansoundsAudioRef.current.volume = Math.max(currentVolume - (currentStep * volumeStep), 0);
        } else {
          clearInterval(fadeOutInterval);
          // Stop after fade-out
          if (oceansoundsAudioRef.current) {
            oceansoundsAudioRef.current.pause();
            oceansoundsAudioRef.current.currentTime = 0;
            oceansoundsAudioRef.current.volume = 0.7; // Reset to default volume
            console.log('✅ Oceansounds.mp3 stopped with fade-out');
          }
        }
      }, stepDuration);
    }
  };

  // Toggle sound on/off with enhanced error handling
  const toggleSound = async () => {
    console.log('🎵 Ocean Sounds button clicked!');
    
    // Mark that user has interacted for browser autoplay restrictions
    console.log('👆 User interaction detected for Oceansounds.mp3...');
    
    if (isSoundEnabled) {
      console.log('🔇 Stopping Oceansounds.mp3...');
      stopAllSounds();
      setIsSoundEnabled(false);
      setError(null);
      setShowInstructions(false);
      
    } else {
      console.log('🔊 Starting Oceansounds.mp3...');
      setIsLoading(true);
      setError(null);
      setShowInstructions(false);
      
      
      try {
        // Initialize audio elements if not already done
        await initializeAudio();
        
        // Rule 2: Play Oceansounds.mp3 immediately when user clicks
        console.log('🎵 Playing Oceansounds.mp3 immediately on button click...');
        
        // Start Oceansounds.mp3 immediately
        if (oceansoundsAudioRef.current) {
          console.log('🎵 Starting Oceansounds.mp3 immediately...');
          
          // Set initial volume to 0 for smooth fade-in
          oceansoundsAudioRef.current.volume = 0;
          
          // CRITICAL: Ensure Oceansounds.mp3 is NEVER muted - Rule 3
          oceansoundsAudioRef.current.muted = false;
          
          // Start playing immediately - bypass global mute system
          try {
            let playPromise;
            if ((window as any).__mindtide_audio_play_overridden && (window as any).__mindtide_original_play) {
              console.log('🔓 Bypassing global mute system for immediate Oceansounds.mp3 playback');
              playPromise = (window as any).__mindtide_original_play.call(oceansoundsAudioRef.current);
            } else {
              console.log('🎵 Using standard play method for immediate Oceansounds.mp3 playback');
              playPromise = oceansoundsAudioRef.current.play();
            }
            
            await playPromise;
            console.log('✅ Oceansounds.mp3 started immediately!');
            
            // Smooth volume fade-in after 1 second
            setTimeout(() => {
              if (oceansoundsAudioRef.current && isSoundEnabled) {
                const fadeInDuration = 2000; // 2 seconds fade-in
                const targetVolume = 0.7;
                const steps = 20;
                const volumeStep = targetVolume / steps;
                const stepDuration = fadeInDuration / steps;
                
                let currentStep = 0;
                const fadeInInterval = setInterval(() => {
                  if (oceansoundsAudioRef.current && currentStep < steps) {
                    currentStep++;
                    oceansoundsAudioRef.current.volume = Math.min(currentStep * volumeStep, targetVolume);
                  } else {
                    clearInterval(fadeInInterval);
                  }
                }, stepDuration);
              }
            }, 1000);
            
          } catch (playError) {
            console.error('❌ Failed to start Oceansounds.mp3:', playError);
            throw playError;
          }
        }
        
        // Play initial Oceansounds.mp3 immediately
        console.log('🎵 Playing initial Oceansounds.mp3...');
        await playOceansounds();
        
        // Oceansounds.mp3 loops continuously
        setIsSoundEnabled(true);
        console.log('Oceansounds.mp3 started successfully!');
        
        // CRITICAL: Set up immediate protection
        if (oceansoundsAudioRef.current) {
          // Force unmute and set volume
          oceansoundsAudioRef.current.muted = false;
          oceansoundsAudioRef.current.volume = 0.7;
          
          // Mark as protected
          (oceansoundsAudioRef.current as any).__mindtide_protected = true;
          (oceansoundsAudioRef.current as any).__mindtide_oceansounds = true;
          
          console.log('🛡️ Oceansounds.mp3 marked as protected from mute systems');
        }
        
      } catch (error) {
        console.error('❌ Audio error:', error);
        
        if (error.name === 'NotAllowedError') {
          setError('Browser blocked audio. Please check your browser settings or try clicking again.');
          setShowInstructions(true);
        } else {
          setError(`Failed to start Oceansounds.mp3: ${error.message}`);
        }
        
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
        onClick={toggleSound}
        disabled={isLoading}
        className={`btn-journal group relative overflow-hidden ${className} px-4 py-2 h-auto`}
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
        
        {/* Floating particles */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
          <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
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
            <p className="font-medium mb-1">Browser Audio Settings:</p>
            <p className="text-xs">Chrome: chrome://settings/content/sound</p>
            <p className="text-xs">Firefox: about:config → media.autoplay.default</p>
            <p className="text-xs">Safari: Preferences → Websites → Auto-Play</p>
            <p className="text-xs">Edge: edge://settings/content/sound</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default EdgeCompatibleSoundManager; 