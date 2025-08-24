import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Play, Timer, ArrowLeft, CheckCircle, Wind } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useTheme } from '@/contexts/ThemeContext';
import EdgeCompatibleSoundManager from '@/components/EdgeCompatibleSoundManager';
import SmoothBreathingFill from '@/components/SmoothBreathingFill';
import ThemeToggle from '@/components/ThemeToggle';

type BreathingPattern = '4-7-8' | 'box' | 'calm';

interface BreathingPatternConfig {
  name: string;
  description: string;
  inhale: number;
  hold: number;
  exhale: number;
  holdAfterExhale?: number;
}

const MeditationTool: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { theme } = useTheme();
  const [selectedTime, setSelectedTime] = useState<number | null>(null);
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [isComplete, setIsComplete] = useState(false);
  const [selectedBreathingPattern, setSelectedBreathingPattern] = useState<BreathingPattern>('4-7-8');
  const [sessionMode, setSessionMode] = useState<'quick-breathing' | 'regular-timer' | null>(null);
  const [isAudioMuted, setIsAudioMuted] = useState(false);
  const [isBeginAudioPlaying, setIsBeginAudioPlaying] = useState(false);
  
  const endAudioRef = useRef<HTMLAudioElement | null>(null);
  const aggressiveMonitoringRef = useRef<NodeJS.Timeout | null>(null);
  const completionSequenceRef = useRef<{ isPlaying: boolean; cleanup?: () => void }>({ isPlaying: false });

  // Breathing pattern configurations
  const breathingPatterns: Record<BreathingPattern, BreathingPatternConfig> = {
    '4-7-8': {
      name: 'Deep Tide',
      description: 'Inhale 4s, Hold 7s, Exhale 8s',
      inhale: 4,
      hold: 7,
      exhale: 8,
      holdAfterExhale: 0
    },
    'box': {
      name: 'Still Current',
      description: 'Inhale 4s, Hold 4s, Exhale 4s, Hold 4s',
      inhale: 4,
      hold: 4,
      exhale: 4,
      holdAfterExhale: 4
    },
    'calm': {
      name: 'Flowing Wave',
      description: 'Inhale 5s, Exhale 5s',
      inhale: 5,
      hold: 0,
      exhale: 5,
      holdAfterExhale: 0
    }
  };

  const currentBreathingConfig = breathingPatterns[selectedBreathingPattern];

  // Initialize audio elements
  useEffect(() => {
    const riseAudio = new Audio('/sounds/Risechosenone.mp3');
    riseAudio.volume = 0.7;
    riseAudio.preload = 'auto';
    
    // Test if audio can be loaded
    riseAudio.addEventListener('canplaythrough', () => {
      console.log('🎵 Risechosenone.mp3 loaded successfully for ALL breathing patterns');
    });
    
    riseAudio.addEventListener('error', (e) => {
      console.error('❌ Error loading Risechosenone.mp3:', e);
    });
    
    endAudioRef.current = riseAudio;
    console.log('🔊 Risechosenone.mp3 audio ref set for ALL breathing patterns');
  }, []);

  // Audio element for ending sound
  const endingAudioRef = useRef<HTMLAudioElement | null>(null);
  const prepareAudioRef = useRef<HTMLAudioElement | null>(null);
  const beginAudioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize ending audio
  useEffect(() => {
    const endingAudio = new Audio('/sounds/Ending.mp3');
    endingAudio.volume = 0.7;
    endingAudio.preload = 'auto';
    
    const prepareAudio = new Audio('/sounds/gongstart.mp3');
    prepareAudio.volume = 0.7;
    prepareAudio.preload = 'auto';
    
    const beginAudio = new Audio('/sounds/Beginchosenone.mp3');
    beginAudio.volume = 0.7;
    beginAudio.preload = 'auto';
    
    // Test if audio can be loaded
    endingAudio.addEventListener('canplaythrough', () => {
      console.log('🎵 Ending.mp3 loaded successfully for ALL breathing patterns');
    });
    
    endingAudio.addEventListener('error', (e) => {
      console.error('❌ Error loading Ending.mp3:', e);
    });

    beginAudio.addEventListener('canplaythrough', () => {
      console.log('🎵 Beginchosenone.mp3 loaded successfully for ALL breathing patterns');
    });
    
    beginAudio.addEventListener('error', (e) => {
      console.error('❌ Error loading Beginchosenone.mp3:', e);
    });
    
    endingAudioRef.current = endingAudio;
    prepareAudioRef.current = prepareAudio;
    beginAudioRef.current = beginAudio;
    
    console.log('🔊 All completion audio refs set for ALL breathing patterns and time selections');
    console.log('🔊 endingAudioRef.current:', endingAudioRef.current);
    console.log('🔊 prepareAudioRef.current:', prepareAudioRef.current);
    console.log('🔊 beginAudioRef.current:', beginAudioRef.current);
  }, []);

  // Monitor for new audio elements and mute them if needed
  useEffect(() => {
    if (isAudioMuted) {
      // Create a mutation observer to watch for new audio elements
      const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          mutation.addedNodes.forEach((node) => {
            if (node.nodeType === Node.ELEMENT_NODE) {
              const element = node as Element;
              // Check if the added node is an audio element
              if (element.tagName === 'AUDIO') {
                const audio = element as HTMLAudioElement;
                // Skip completion audio elements when they should be playing
                if (completionSequenceRef.current.isPlaying && 
                    (audio === endAudioRef.current || audio === endingAudioRef.current)) {
                  console.log('🔒 Protecting completion audio from mute:', audio.src);
                  return; // Don't mute completion audio during sequence
                }
                
                // Skip Ocean sound and other UI sound controls
                if (audio.src && (
                  audio.src.includes('Oceansounds.mp3') || 
                  audio.src.includes('gong') ||
                  audio.src.includes('Beginchosenone.mp3') ||
                  audio.src.includes('Risechosenone.mp3') ||
                  audio.src.includes('Ending.mp3')
                )) {
                  return; // Don't mute UI sounds and meditation audio
                }
                
                // Only mute breathing guidance audio
                if (audio.src && (
                  audio.src.includes('Inhale') || 
                  audio.src.includes('Hold') || 
                  audio.src.includes('Exhale')
                )) {
                  audio.pause();
                  audio.currentTime = 0;
                  audio.muted = true;
                  audio.volume = 0;
                  console.log('New audio element detected and muted (breathing guidance):', audio.src);
                }
              }
              // Check if the added node contains audio elements
              const audioElements = element.querySelectorAll('audio');
              audioElements.forEach((audio) => {
                // Skip completion audio elements when they should be playing
                if (completionSequenceRef.current.isPlaying && 
                    (audio === endAudioRef.current || audio === endingAudioRef.current)) {
                  return; // Don't mute completion audio during sequence
                }
                
                // Skip Ocean sound and other UI sound controls
                if (audio.src && (
                  audio.src.includes('Oceansounds.mp3') || 
                  audio.src.includes('gong') ||
                  audio.src.includes('Beginchosenone.mp3') ||
                  audio.src.includes('Risechosenone.mp3') ||
                  audio.src.includes('Ending.mp3')
                )) {
                  return; // Don't mute UI sounds and meditation audio
                }
                
                // Only mute breathing guidance audio
                if (audio.src && (
                  audio.src.includes('Inhale') || 
                  audio.src.includes('Hold') || 
                  audio.src.includes('Exhale')
                )) {
                  audio.pause();
                  audio.currentTime = 0;
                  audio.muted = true;
                  audio.volume = 0;
                  console.log('Audio element in new content muted (breathing guidance):', audio.src);
                }
              });
            }
          });
        });
      });

      // Start observing
      observer.observe(document.body, {
        childList: true,
        subtree: true
      });

      // Also set up a periodic check to ensure all audio remains muted
      const interval = setInterval(() => {
        const allAudios = document.querySelectorAll('audio');
        allAudios.forEach((audio: HTMLAudioElement) => {
          // Skip Ocean sound and other UI sound controls
          if (audio.src && (
            audio.src.includes('Oceansounds.mp3') || 
            audio.src.includes('gong') ||
            audio.src.includes('Beginchosenone.mp3') ||
            audio.src.includes('Risechosenone.mp3') ||
            audio.src.includes('Ending.mp3')
          )) {
            return; // Don't mute UI sounds and meditation audio
          }
          
          // Only mute breathing guidance audio
          if (audio.src && (
            audio.src.includes('Inhale') || 
            audio.src.includes('Hold') || 
            audio.src.includes('Exhale')
          )) {
            if (!audio.muted || audio.volume > 0) {
              audio.pause();
              audio.currentTime = 0;
              audio.muted = true;
              audio.volume = 0;
              console.log('Periodic check: Breathing guidance audio muted:', audio.src);
            }
          }
        });
      }, 500); // Check every 500ms to be less intrusive

      // Note: Global play method override removed to prevent animation issues

      return () => {
        observer.disconnect();
        clearInterval(interval);
        // Note: Global play method restoration removed
      };
    }
  }, [isAudioMuted]);

  // Cleanup audio when component unmounts or user navigates away
  useEffect(() => {
    return () => {
      // Stop audio monitoring
      stopAudioMonitoring();
      
      // IMMEDIATELY STOP ALL COMPLETION AUDIO when user leaves
      if (endAudioRef.current) {
        endAudioRef.current.pause();
        endAudioRef.current.currentTime = 0;
        endAudioRef.current.muted = true;
        endAudioRef.current.volume = 0;
      }
      if (endingAudioRef.current) {
        endingAudioRef.current.pause();
        endingAudioRef.current.currentTime = 0;
        endingAudioRef.current.muted = true;
        endingAudioRef.current.volume = 0;
      }
      if (prepareAudioRef.current) {
        prepareAudioRef.current.pause();
        prepareAudioRef.current.currentTime = 0;
      }
      if (beginAudioRef.current) {
        beginAudioRef.current.pause();
        beginAudioRef.current.currentTime = 0;
      }
      
      // Also stop any breathing audio that might be playing
      const breathingAudios = document.querySelectorAll('audio[src*="Inhale"], audio[src*="Hold"], audio[src*="Exhale"]');
      breathingAudios.forEach((audio: HTMLAudioElement) => {
        audio.pause();
        audio.currentTime = 0;
        audio.muted = true;
        audio.volume = 0;
      });
      
      // Clear global mute flag
      (window as any).__mindtide_audio_muted = false;
      
      console.log('🔇 All audio stopped - user left session');
    };
  }, []);

  // Additional cleanup for quick breathing navigation
  useEffect(() => {
    // Listen for beforeunload event (user leaving page)
    const handleBeforeUnload = () => {
      // Stop all audio when user leaves the page
      stopAllAudio();
      
      // Stop any breathing audio specifically
      const breathingAudios = document.querySelectorAll('audio[src*="Inhale"], audio[src*="Hold"], audio[src*="Exhale"]');
      breathingAudios.forEach((audio: HTMLAudioElement) => {
        audio.pause();
        audio.currentTime = 0;
      });
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  // Handle quick breathing session from URL parameter
  useEffect(() => {
    const session = searchParams.get('session');
    if (session === 'quick-breathing') {
      console.log('🎯 Quick breathing session requested from URL');
      setSessionMode('quick-breathing');
      setSelectedTime(1); // Quick breathing is always 1 minute
      setTimeLeft(60); // Set to 60 seconds for quick breathing
    }
  }, [searchParams]);

  // Function to stop ALL audio - SELECTIVE based on context
  const stopAllAudio = (preserveOceansounds = false) => {
    if (preserveOceansounds) {
      console.log('🔇 STOPPING ALL AUDIO except Oceansounds.mp3 (Early Exit)');
    } else {
      console.log('🔇 STOPPING ALL AUDIO - Complete silence enforced');
    }
    
    // Stop completion sequence audio
    if (endAudioRef.current) {
      endAudioRef.current.pause();
      endAudioRef.current.currentTime = 0;
      endAudioRef.current.muted = true;
      endAudioRef.current.volume = 0;
    }
    if (endingAudioRef.current) {
      endingAudioRef.current.pause();
      endingAudioRef.current.currentTime = 0;
      endingAudioRef.current.muted = true;
      endingAudioRef.current.volume = 0;
    }
    
    // Stop prepare gong audio
    if (prepareAudioRef.current) {
      prepareAudioRef.current.pause();
      prepareAudioRef.current.currentTime = 0;
      prepareAudioRef.current.muted = true;
      prepareAudioRef.current.volume = 0;
    }
    
    // Stop begin audio
    if (beginAudioRef.current) {
      beginAudioRef.current.pause();
      beginAudioRef.current.currentTime = 0;
      beginAudioRef.current.muted = true;
      beginAudioRef.current.volume = 0;
    }
    
    // Stop all breathing input audio
    const breathingAudios = document.querySelectorAll('audio[src*="Inhale"], audio[src*="Hold"], audio[src*="Exhale"]');
    breathingAudios.forEach((audio: HTMLAudioElement) => {
      audio.pause();
      audio.currentTime = 0;
      audio.muted = true;
      audio.volume = 0;
    });
    
    // Force stop all HTML5 audio elements on the page
    const allAudios = document.querySelectorAll('audio');
    allAudios.forEach((audio: HTMLAudioElement) => {
      if (preserveOceansounds && audio.src && audio.src.includes('Oceansounds.mp3')) {
        console.log('🔒 Preserving Oceansounds.mp3 during early exit');
        return; // Don't stop Oceansounds.mp3 during early exit
      }
      
      // When preserveOceansounds = false, stop EVERYTHING including Oceansounds.mp3
      if (!preserveOceansounds && audio.src && audio.src.includes('Oceansounds.mp3')) {
        console.log('🔇 Stopping Oceansounds.mp3 during complete exit');
        audio.pause();
        audio.currentTime = 0;
        audio.muted = true;
        audio.volume = 0;
        return;
      }
      
      // Skip other protected audio files only during partial stop (gong, Beginchosenone.mp3, Risechosenone.mp3, Ending.mp3)
      if (preserveOceansounds && audio.src && (
        audio.src.includes('gong') ||
        audio.src.includes('Beginchosenone.mp3') ||
        audio.src.includes('Risechosenone.mp3') ||
        audio.src.includes('Ending.mp3')
      )) {
        return; // Don't stop protected audio during partial stop
      }
      
      // Stop all other audio
      audio.pause();
      audio.currentTime = 0;
      audio.muted = true;
      audio.volume = 0;
    });
    
    // Also try to stop any Web Audio API contexts that might be playing
    try {
      const audioContexts = (window as any).__mindtide_audio_contexts || [];
      audioContexts.forEach((ctx: any) => {
        if (ctx && typeof ctx.suspend === 'function') {
          ctx.suspend();
        }
      });
    } catch (error) {
      console.log('No Web Audio API contexts to stop');
    }
    
    // Force stop any audio that might be playing through the breathing visualizer
    // This is a more aggressive approach to ensure complete silence
    try {
      // Stop any audio elements that might have been created by the breathing component
      const breathingComponentAudios = document.querySelectorAll('audio');
      breathingComponentAudios.forEach((audio: HTMLAudioElement) => {
        if (preserveOceansounds) {
          // Skip Ocean sound and other UI sound controls during partial stop
          if (audio.src && (
            audio.src.includes('Oceansounds.mp3') || 
            audio.src.includes('gong') ||
            audio.src.includes('Beginchosenone.mp3') ||
            audio.src.includes('Risechosenone.mp3') ||
            audio.src.includes('Ending.mp3')
          )) {
            return; // Don't stop UI sounds and meditation audio during partial stop
          }
        }
        
        // Stop all audio during complete stop, or only breathing guidance during partial stop
        audio.pause();
        audio.currentTime = 0;
        audio.muted = true;
        audio.volume = 0;
        // Also try to stop any ongoing audio streams
        if (audio.src) {
          audio.src = '';
        }
      });
    } catch (error) {
      console.log('Error stopping breathing component audio:', error);
    }
    
    // 5. Nuclear option: Remove audio sources to prevent any playback
    try {
      const breathingComponentAudios = document.querySelectorAll('audio');
      breathingComponentAudios.forEach((audio: HTMLAudioElement) => {
        if (preserveOceansounds && audio.src && audio.src.includes('Oceansounds.mp3')) {
          return; // Don't remove Oceansounds.mp3 source during partial stop
        }
        
        audio.pause();
        audio.currentTime = 0;
        audio.muted = true;
        audio.volume = 0;
        // Remove source to prevent any playback
        if (audio.src) {
          audio.removeAttribute('src');
          console.log('🔇 Audio source removed to prevent playback');
        }
      });
    } catch (error) {
      console.log('Error in nuclear audio stopping:', error);
    }
    
    console.log('🔇 ALL AUDIO STOPPED - Complete silence achieved');
  };

  // Start SELECTIVE audio monitoring to ensure only breathing input is muted
  const startAudioMonitoring = () => {
    // Clear any existing monitoring
    if (aggressiveMonitoringRef.current) {
      clearInterval(aggressiveMonitoringRef.current);
    }
    
    // Check every 100ms to ensure only breathing input audio is muted
    aggressiveMonitoringRef.current = setInterval(() => {
      const allAudios = document.querySelectorAll('audio');
      allAudios.forEach((audio: HTMLAudioElement) => {
        // Skip protected audio files (Beginchosenone.mp3, Risechosenone.mp3, Ending.mp3, Oceansounds.mp3)
        if (audio.src && (
          audio.src.includes('Oceansounds.mp3') || 
          audio.src.includes('gong') ||
          audio.src.includes('Beginchosenone.mp3') ||
          audio.src.includes('Risechosenone.mp3') ||
          audio.src.includes('Ending.mp3')
        )) {
          return; // Don't mute protected audio
        }
        
        // Only mute breathing input audio (Inhale, Hold, Exhale)
        if (audio.src && (
          audio.src.includes('Inhale') || 
          audio.src.includes('Hold') || 
          audio.src.includes('Exhale')
        )) {
          if (!audio.muted || audio.volume > 0 || !audio.paused) {
            audio.pause();
            audio.currentTime = 0;
            audio.muted = true;
            audio.volume = 0;
            console.log('🔇 Breathing input muted:', audio.src);
          }
        }
      });
    }, 100); // Check every 100ms for breathing input only
  };

  // Stop audio monitoring
  const stopAudioMonitoring = () => {
    if (aggressiveMonitoringRef.current) {
      clearInterval(aggressiveMonitoringRef.current);
      aggressiveMonitoringRef.current = null;
    }
  };

  // Play the completion sequence (Risechosenone.mp3 then Ending.mp3) - UNIVERSAL FOR ALL BREATHING PATTERNS AND TIMES
  const playCompletionSequence = async () => {
    console.log('🚨🚨🚨 PLAYCOMPLETIONSEQUENCE FUNCTION CALLED FOR ALL PATTERNS! 🚨🚨🚨');
    console.log('🎵 Starting completion sequence for breathing pattern:', selectedBreathingPattern);
    console.log('🎵 Starting completion sequence for time:', selectedTime);
    console.log('🎵 Starting completion sequence...');
    console.log('endAudioRef.current:', endAudioRef.current);
    console.log('endingAudioRef.current:', endingAudioRef.current);
    console.log('🔍 Function called at:', new Date().toISOString());
    console.log('🔍 Call stack:', new Error().stack);
    
    if (!endAudioRef.current || !endingAudioRef.current) {
      console.warn('❌ Completion audio elements not available');
      return;
    }

    try {
      // CRITICAL: Ensure completion sequence is completely protected from mute system
      console.log('🔒 Setting up completion sequence protection...');
      
      // Mark completion sequence as playing to protect from mute system
      completionSequenceRef.current.isPlaying = true;
      console.log('🔒 Completion sequence marked as playing - audio protected from mute');
      
      // CRITICAL: Force unmute completion audio elements regardless of global mute state
      console.log('🔓 Force unmuting completion audio elements...');
      endAudioRef.current.muted = false;
      endingAudioRef.current.muted = false;
      endAudioRef.current.volume = 0.7;
      endingAudioRef.current.volume = 0.7;
      
      // CRITICAL: Temporarily disable global mute system for completion sequence
      const wasGloballyMuted = (window as any).__mindtide_audio_muted;
      if (wasGloballyMuted) {
        console.log('🔓 Temporarily disabling global mute system for completion sequence');
        (window as any).__mindtide_audio_muted = false;
      }
      
      // Step 1: Play Risechosenone.mp3 first
      console.log('🎵 Playing Risechosenone.mp3...');
      console.log('Risechosenone.mp3 audio state before play:');
      console.log('- src:', endAudioRef.current.src);
      console.log('- muted:', endAudioRef.current.muted);
      console.log('- volume:', endAudioRef.current.volume);
      console.log('- paused:', endAudioRef.current.paused);
      console.log('- readyState:', endAudioRef.current.readyState);
      console.log('- error:', endAudioRef.current.error);
      
      // Reset and prepare audio
      endAudioRef.current.currentTime = 0;
      endingAudioRef.current.currentTime = 0;
      
      // CRITICAL: Double-check audio is unmuted before playing
      endAudioRef.current.muted = false;
      endingAudioRef.current.muted = false;
      endAudioRef.current.volume = 0.7;
      endingAudioRef.current.volume = 0.7;
      
      console.log('Risechosenone.mp3 audio state after reset:');
      console.log('- muted:', endAudioRef.current.muted);
      console.log('- volume:', endAudioRef.current.volume);
      console.log('- currentTime:', endAudioRef.current.currentTime);
      
      // Play first audio with mute protection
      console.log('Attempting to play Risechosenone.mp3...');
      
      // CRITICAL: Use bypass method if global mute is active
      let playPromise;
      if ((window as any).__mindtide_audio_play_overridden && (window as any).__mindtide_original_play) {
        console.log('🔓 Bypassing global mute system for Risechosenone.mp3');
        playPromise = (window as any).__mindtide_original_play.call(endAudioRef.current);
      } else {
        console.log('🎵 Using standard play method for Risechosenone.mp3');
        playPromise = endAudioRef.current.play();
      }
      
      await playPromise;
      console.log('✅ Risechosenone.mp3 started successfully');
      
      // Step 2: Wait for Risechosenone.mp3 to finish, then play Ending.mp3
      // Use both event listener and duration-based fallback for reliability
      let endingStarted = false;
      
      const startEndingAudio = async () => {
        if (endingStarted) return; // Prevent multiple starts
        endingStarted = true;
        
        console.log('🎵 Risechosenone.mp3 finished, now playing Ending.mp3...');
        
        try {
          // CRITICAL: Ensure Ending.mp3 is unmuted and ready
          console.log('🔓 Ensuring Ending.mp3 is unmuted and ready...');
          endingAudioRef.current.muted = false;
          endingAudioRef.current.volume = 0.7;
          
          if (endingAudioRef.current.readyState < 2) {
            console.log('⏳ Waiting for Ending.mp3 to be ready...');
            await new Promise<void>((resolve, reject) => {
              const timeout = setTimeout(() => {
                reject(new Error('Ending.mp3 ready timeout'));
              }, 5000);
              
              endingAudioRef.current.addEventListener('canplay', () => {
                clearTimeout(timeout);
                resolve();
              }, { once: true });
              
              endingAudioRef.current.addEventListener('error', (e) => {
                clearTimeout(timeout);
                reject(new Error('Ending.mp3 error while waiting'));
              }, { once: true });
            });
          }
          
          // CRITICAL: Double-check Ending.mp3 is unmuted before playing
          endingAudioRef.current.muted = false;
          endingAudioRef.current.volume = 0.7;
          
          // Play Ending.mp3 with mute protection
          let endingPlayPromise;
          if ((window as any).__mindtide_audio_play_overridden && (window as any).__mindtide_original_play) {
            console.log('🔓 Bypassing global mute system for Ending.mp3');
            endingPlayPromise = (window as any).__mindtide_original_play.call(endingAudioRef.current);
          } else {
            console.log('🎵 Using standard play method for Ending.mp3');
            endingPlayPromise = endingAudioRef.current.play();
          }
          
          await endingPlayPromise;
          console.log('✅ Ending.mp3 started successfully');
          
          // Mark completion sequence as finished when Ending.mp3 ends
          endingAudioRef.current.addEventListener('ended', () => {
            completionSequenceRef.current.isPlaying = false;
            console.log('✅ Completion sequence finished - audio protection removed');
            
            // CRITICAL: Restore global mute state if it was muted before
            if (wasGloballyMuted) {
              console.log('🔇 Restoring global mute state after completion sequence');
              (window as any).__mindtide_audio_muted = true;
            }
          }, { once: true });
          
        } catch (error) {
          console.error('❌ Error playing Ending.mp3:', error);
          completionSequenceRef.current.isPlaying = false;
          
          // CRITICAL: Restore global mute state on error
          if (wasGloballyMuted) {
            console.log('🔇 Restoring global mute state after error');
            (window as any).__mindtide_audio_muted = true;
          }
        }
      };
      
      // Method 1: Event listener for 'ended' event
      endAudioRef.current.addEventListener('ended', startEndingAudio, { once: true });
      
      // Method 2: Duration-based fallback (in case 'ended' event doesn't fire)
      const riseDuration = endAudioRef.current.duration || 0;
      if (riseDuration > 0) {
        const fallbackTimeout = setTimeout(() => {
          console.log('⏰ Fallback: Risechosenone.mp3 duration reached, starting Ending.mp3...');
          startEndingAudio();
        }, (riseDuration * 1000) + 500); // Add 500ms buffer
        
        // Clear fallback if event listener works
        endAudioRef.current.addEventListener('ended', () => {
          clearTimeout(fallbackTimeout);
        }, { once: true });
      } else {
        console.warn('⚠️ Risechosenone.mp3 duration unknown, relying only on event listener');
      }
      
      // Method 3: Additional event listeners for debugging
      endAudioRef.current.addEventListener('pause', () => {
        console.log('⏸️ Risechosenone.mp3 paused');
      });
      
      endAudioRef.current.addEventListener('error', (e) => {
        console.error('❌ Risechosenone.mp3 error event:', e);
      });
      
      endingAudioRef.current.addEventListener('loadstart', () => {
        console.log('🔄 Ending.mp3: loadstart event');
      });
      
      endingAudioRef.current.addEventListener('canplay', () => {
        console.log('🎯 Ending.mp3: canplay event');
      });
      
      endingAudioRef.current.addEventListener('playing', () => {
        console.log('🎵 Ending.mp3: playing event');
      });
      
      endingAudioRef.current.addEventListener('error', (e) => {
        console.error('❌ Ending.mp3 error event:', e);
      });
      
    } catch (error) {
      console.error('❌ Error playing Risechosenone.mp3:', error);
      completionSequenceRef.current.isPlaying = false;
      
      // CRITICAL: Restore global mute state on error
      if ((window as any).__mindtide_audio_muted !== undefined) {
        console.log('🔇 Restoring global mute state after error');
        (window as any).__mindtide_audio_muted = true;
      }
    }
  };

  // Handle mute button toggle - SIMPLE AND EFFECTIVE
  const handleMuteToggle = () => {
    const newMuteState = !isAudioMuted;
    setIsAudioMuted(newMuteState);
    
    if (newMuteState) {
      // MUTING: Stop everything and prevent any new audio
      console.log('🔇 MUTING AUDIO - Complete silence enforced');
      
      // 1. Stop all currently playing audio
      stopAllAudio();
      
      // 2. Set global mute flag
      (window as any).__mindtide_audio_muted = true;
      
      // 3. Override ALL audio elements to be muted
      const allAudios = document.querySelectorAll('audio');
      allAudios.forEach((audio: HTMLAudioElement) => {
        audio.muted = true;
        audio.volume = 0;
        audio.pause();
        audio.currentTime = 0;
      });
      
      // 4. Start aggressive monitoring
      startAudioMonitoring();
      
      // 5. Override audio play method globally to prevent ANY playback
      if (!(window as any).__mindtide_audio_play_overridden) {
        (window as any).__mindtide_audio_play_overridden = true;
        (window as any).__mindtide_original_play = HTMLAudioElement.prototype.play;
        
        HTMLAudioElement.prototype.play = function() {
          if ((window as any).__mindtide_audio_muted) {
            console.log('🔇 AUDIO PLAY BLOCKED - System is muted');
            return Promise.reject(new Error('Audio playback blocked - system is muted'));
          }
          return (window as any).__mindtide_original_play.call(this);
        };
        
        console.log('🔇 Global audio play method overridden');
      }
      
    } else {
      // UNMUTING: Restore normal functionality
      console.log('🔊 UNMUTING AUDIO - Normal functionality restored');
      
      // 1. Clear global mute flag
      (window as any).__mindtide_audio_muted = false;
      
      // 2. Stop monitoring
      stopAudioMonitoring();
      
      // 3. Restore all audio elements
      const allAudios = document.querySelectorAll('audio');
      allAudios.forEach((audio: HTMLAudioElement) => {
        audio.muted = false;
        audio.volume = 0.7;
      });
      
      // 4. Restore original audio play method
      if ((window as any).__mindtide_audio_play_overridden) {
        HTMLAudioElement.prototype.play = (window as any).__mindtide_original_play;
        (window as any).__mindtide_audio_play_overridden = false;
        console.log('🔊 Global audio play method restored');
      }
    }
  };

  // Timer countdown effect
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isActive && !isPaused && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prevTime) => {
          if (prevTime <= 1) {
            console.log('🎯 Timer reached 00:00 - Session Complete!');
            
            // 1. IMMEDIATELY STOP ALL BREATHING INPUT AUDIO (CRITICAL - NO OVERLAP)
            console.log('🔇 CRITICAL: Stopping ALL breathing input audio immediately to prevent overlap...');
            
            // Method 1: Stop all breathing audio elements by source
            const breathingAudios = document.querySelectorAll('audio[src*="Inhale"], audio[src*="Hold"], audio[src*="Exhale"]');
            breathingAudios.forEach((audio: HTMLAudioElement) => {
              console.log('🔇 Stopping breathing audio:', audio.src);
              audio.pause();
              audio.currentTime = 0;
              audio.muted = true;
              audio.volume = 0;
              audio.removeAttribute('src'); // Remove source to prevent any playback
            });
            
            // Method 2: Stop any currently playing breathing audio by force
            const allAudios = document.querySelectorAll('audio');
            allAudios.forEach((audio: HTMLAudioElement) => {
              if (audio.src && (
                audio.src.includes('Inhale') || 
                audio.src.includes('Hold') || 
                audio.src.includes('Exhale')
              )) {
                console.log('🔇 Force stopping breathing audio:', audio.src);
                audio.pause();
                audio.currentTime = 0;
                audio.muted = true;
                audio.volume = 0;
                audio.removeAttribute('src');
              }
            });
            
            // Method 3: Clear any breathing audio intervals or timers
            if ((window as any).__mindtide_breathing_audio_interval) {
              clearInterval((window as any).__mindtide_breathing_audio_interval);
              (window as any).__mindtide_breathing_audio_interval = null;
              console.log('🔇 Cleared breathing audio interval');
            }
            
            // Method 4: Force stop any breathing audio that might be in the middle of playing
            setTimeout(() => {
              const remainingBreathingAudios = document.querySelectorAll('audio[src*="Inhale"], audio[src*="Hold"], audio[src*="Exhale"]');
              if (remainingBreathingAudios.length > 0) {
                console.log('🔇 Double-check: Force stopping remaining breathing audio');
                remainingBreathingAudios.forEach((audio: HTMLAudioElement) => {
                  audio.pause();
                  audio.currentTime = 0;
                  audio.muted = true;
                  audio.volume = 0;
                  audio.removeAttribute('src');
                });
              }
            }, 100); // Small delay to catch any late audio
            
            console.log('✅ All breathing audio completely stopped - no overlap possible');
            
            // 2. Transition to Session Complete page
            setIsActive(false);
            setIsComplete(true);
            
            // 3. Small delay to ensure breathing audio is completely stopped before completion sequence
            setTimeout(() => {
              console.log('🎵 Starting completion sequence after breathing audio cleanup...');
              
              // 4. Handle session completion audio (Rule 3) - UNIVERSAL FOR ALL BREATHING PATTERNS AND TIMES
              console.log('🎯 Session completion audio check for breathing pattern:', selectedBreathingPattern);
              console.log('🎯 Session completion audio check for time:', selectedTime);
              console.log('🎯 Audio refs status - endAudioRef:', !!endAudioRef.current, 'endingAudioRef:', !!endingAudioRef.current);
              
              // Ensure audio refs are available for ALL breathing patterns and time selections
              if (!endAudioRef.current || !endingAudioRef.current) {
                console.warn('⚠️ Audio refs not available, attempting to reinitialize for breathing pattern:', selectedBreathingPattern);
                
                // Try to reinitialize audio refs if they're missing
                if (!endAudioRef.current) {
                  const riseAudio = new Audio('/sounds/Risechosenone.mp3');
                  riseAudio.volume = 0.7;
                  riseAudio.preload = 'auto';
                  endAudioRef.current = riseAudio;
                  console.log('🔄 Reinitialized Risechosenone.mp3 for breathing pattern:', selectedBreathingPattern);
                }
                
                if (!endingAudioRef.current) {
                  const endingAudio = new Audio('/sounds/Ending.mp3');
                  endingAudio.volume = 0.7;
                  endingAudio.preload = 'auto';
                  endingAudioRef.current = endingAudio;
                  console.log('🔄 Reinitialized Ending.mp3 for breathing pattern:', selectedBreathingPattern);
                }
              }
              
              if (endAudioRef.current && endingAudioRef.current) {
                console.log('🎵 Playing completion sequence: Risechosenone.mp3 → Ending.mp3 for ALL patterns');
                
                if (isAudioMuted) {
                  // Audio is muted: temporarily unmute for completion sounds, then re-mute
                  console.log('🔇 Audio muted - temporarily unmuting for completion sounds');
                  
                  // Temporarily unmute for completion audio
                  setIsAudioMuted(false);
                  (window as any).__mindtide_audio_muted = false;
                  
                  // Play completion sequence
                  playCompletionSequence().finally(() => {
                    // Re-mute after completion sounds finish
                    console.log('🔇 Completion sounds finished - re-muting audio');
                    setIsAudioMuted(true);
                    (window as any).__mindtide_audio_muted = true;
                    startAudioMonitoring();
                  });
                } else {
                  // Audio is not muted: play normally
                  console.log('🔊 Audio not muted - playing completion sequence normally for ALL patterns');
                  playCompletionSequence();
                }
              } else {
                console.warn('❌ Completion audio elements still not available for breathing pattern:', selectedBreathingPattern);
                console.log('endAudioRef.current:', endAudioRef.current);
                console.log('endingAudioRef.current:', endingAudioRef.current);
              }
            }, 200); // 200ms delay to ensure breathing audio cleanup
            
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, isPaused, timeLeft, isComplete]);

  const handleTimeSelect = (minutes: number) => {
    console.log('🎯 Time selected:', minutes, 'for ALL breathing patterns');
    setSelectedTime(minutes);
  };

  const handleBreathingPatternSelect = (pattern: BreathingPattern) => {
    console.log('🎯 Breathing pattern selected:', pattern, 'for ALL time selections');
    setSelectedBreathingPattern(pattern);
  };

  const handleStartSession = () => {
    console.log('🎯 Starting session for breathing pattern:', selectedBreathingPattern, 'and time:', selectedTime);
    console.log('🎯 Audio refs status at session start - endAudioRef:', !!endAudioRef.current, 'endingAudioRef:', !!endingAudioRef.current);
    
    if (selectedTime) {
      setSessionMode('regular-timer');
      
      // Play begin audio first, then start session (ALWAYS plays regardless of mute state)
      if (beginAudioRef.current) {
        setIsBeginAudioPlaying(true);
        console.log('🎵 Playing Beginchosenone.mp3...');
        
        beginAudioRef.current.play()
          .then(() => {
            console.log('✅ Beginchosenone.mp3 started successfully');
            
            // Wait for begin audio to finish, then start session
            const beginDuration = beginAudioRef.current?.duration || 0;
            const waitTime = beginDuration * 1000;
            
            setTimeout(() => {
              console.log('✅ Beginchosenone.mp3 finished, starting session...');
              setIsBeginAudioPlaying(false);
              
              // Only play prepare gong for longer sessions (20 minutes) and if not muted
              if (selectedTime >= 20 && !isAudioMuted) {
                if (prepareAudioRef.current) {
                  prepareAudioRef.current.play().catch(console.error);
                }
                
                // Wait for prepare gong to finish, then start session
                setTimeout(() => {
                  setIsActive(true);
                  setIsPaused(false);
                  setTimeLeft(Math.round(selectedTime * 60));
                }, 3000); // Wait 3 seconds for prepare gong
              } else {
                // Start immediately for shorter sessions without gong
                setIsActive(true);
                setIsPaused(false);
                setTimeLeft(Math.round(selectedTime * 60));
              }
            }, waitTime);
          })
          .catch((error) => {
            console.error('❌ Error playing Beginchosenone.mp3:', error);
            // If begin audio fails, start session immediately
            setIsBeginAudioPlaying(false);
            startSessionImmediately();
          });
      } else {
        // If no begin audio, start session immediately
        startSessionImmediately();
      }
    }
  };

  // Helper function to start session immediately
  const startSessionImmediately = () => {
    // Only play prepare gong for longer sessions (20 minutes) and if not muted
    if (selectedTime && selectedTime >= 20 && !isAudioMuted) {
      if (prepareAudioRef.current) {
        prepareAudioRef.current.play().catch(console.error);
      }
      
      // Wait for prepare gong to finish, then start session
      setTimeout(() => {
        setIsActive(true);
        setIsPaused(false);
        setTimeLeft(Math.round(selectedTime * 60));
      }, 3000); // Wait 3 seconds for prepare gong
    } else if (selectedTime) {
      // Start immediately for shorter sessions without gong
      setIsActive(true);
      setIsPaused(false);
      setTimeLeft(Math.round(selectedTime * 60));
    }
  };

  // Comprehensive function to stop ALL breathing audio (prevents overlap)
  const stopAllBreathingAudio = () => {
    console.log('🔇 CRITICAL: Stopping ALL breathing audio to prevent overlap...');
    
    // Method 1: Stop all breathing audio elements by source
    const breathingAudios = document.querySelectorAll('audio[src*="Inhale"], audio[src*="Hold"], audio[src*="Exhale"]');
    breathingAudios.forEach((audio: HTMLAudioElement) => {
      console.log('🔇 Stopping breathing audio:', audio.src);
      audio.pause();
      audio.currentTime = 0;
      audio.muted = true;
      audio.volume = 0;
      audio.removeAttribute('src'); // Remove source to prevent any playback
    });
    
    // Method 2: Stop any currently playing breathing audio by force
    const allAudios = document.querySelectorAll('audio');
    allAudios.forEach((audio: HTMLAudioElement) => {
      if (audio.src && (
        audio.src.includes('Inhale') || 
        audio.src.includes('Hold') || 
        audio.src.includes('Exhale')
      )) {
        console.log('🔇 Force stopping breathing audio:', audio.src);
        audio.pause();
        audio.currentTime = 0;
        audio.muted = true;
        audio.volume = 0;
        audio.removeAttribute('src');
      }
    });
    
    // Method 3: Clear any breathing audio intervals or timers
    if ((window as any).__mindtide_breathing_audio_interval) {
      clearInterval((window as any).__mindtide_breathing_audio_interval);
      (window as any).__mindtide_breathing_audio_interval = null;
      console.log('🔇 Cleared breathing audio interval');
    }
    
    console.log('✅ All breathing audio completely stopped - no overlap possible');
  };

  const handleStopSession = () => {
    setIsActive(false);
    setIsPaused(false);
    setTimeLeft(0);
    
    // CRITICAL: Stop all breathing audio first to prevent overlap
    stopAllBreathingAudio();
    
    // IMMEDIATELY STOP ALL AUDIO including completion sequence
    stopAllAudio(false); // preserveOceansounds = false (complete stop)
    
    console.log('🔇 Session stopped - all audio silenced');
    
    if (sessionMode === 'quick-breathing') {
      // Return to MindfulMinutes modal in quick actions mode
      navigate('/dashboard?open=mindful-minutes&tab=actions');
    } else if (sessionMode === 'regular-timer') {
      // Return to timer selection (reset session state)
      setSelectedTime(null);
      setSelectedBreathingPattern('4-7-8'); // Reset to default Deep Tide pattern
      setSessionMode(null);
    }
  };

  const handleReturnToDashboard = () => {
    // IMMEDIATELY STOP ALL AUDIO including Oceansounds.mp3 when leaving (Rule 4 - Updated)
    stopAllAudio(false); // preserveOceansounds = false (stop everything)
    
    console.log('🔇 Returning to dashboard - ALL audio silenced including Oceansounds.mp3');
    
    if (sessionMode === 'quick-breathing') {
      // Return to MindfulMinutes modal in quick actions mode
      navigate('/dashboard?open=mindful-minutes&tab=actions');
    } else {
      // Return to dashboard
      navigate('/dashboard');
    }
  };

  // Debug function to test audio sequence
  const testAudioSequence = () => {
    if (isAudioMuted) {
      console.log('Audio is muted - cannot test audio sequence');
      return;
    }
    
    console.log('Testing audio sequence...');
    playCompletionSequence();
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const timeOptions = [1, 5, 10, 15, 20]; // Removed 10-second option

  if (isComplete) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative">
        {/* Sound Toggle and Theme Toggle - Top Right */}
        <div className="absolute top-4 right-4 z-10 flex flex-col items-end space-y-3">
          <EdgeCompatibleSoundManager />
          <ThemeToggle />
        </div>
        
        {/* Calming Text Above Card */}
        <div className="absolute top-20 left-1/2 transform -translate-x-1/2 text-center px-8 md:px-16 lg:px-24">
          <p className={`text-3xl md:text-4xl lg:text-5xl font-serif italic tracking-wider whitespace-nowrap ${theme === 'dark' ? 'text-cyan-300/90' : 'text-mindTurquoise/90'}`} style={{ fontFamily: 'Georgia, serif' }}>
            Calm mind, gentle tide, endless flow
          </p>
        </div>
        
        <Card className={`w-full max-w-2xl bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_20px_rgba(0,206,209,0.5)]' : 'hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)]'}`}>
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <CheckCircle className="w-16 h-16 text-green-400" />
            </div>
            <CardTitle className={`text-2xl font-bold ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`}>
              Session Complete
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className={`text-lg mb-6 ${theme === 'dark' ? 'text-black/70' : 'text-white'}`}>
              Great job! You've completed your meditation session.
            </p>
            

            
            <Button
              onClick={handleReturnToDashboard}
              className="btn-journal group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex items-center space-x-2">
                <ArrowLeft className={`w-5 h-5 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>
                  {sessionMode === 'quick-breathing' ? 'Back to Quick Actions' : 'Return to Dashboard'}
                </span>
              </div>
              
              {/* Floating particles */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
              </div>
            </Button>


          </CardContent>
        </Card>
      </div>
    );
  }

  if (isActive) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative">
        {/* Sound Toggle and Theme Toggle - Top Right */}
        <div className="absolute top-4 right-4 z-10 flex flex-col items-end space-y-3">
          <EdgeCompatibleSoundManager />
          <ThemeToggle />
        </div>
        
        <Card className={`w-full max-w-4xl bg-white/10 backdrop-blur-sm border-white/20 transition-all duration-300 ${theme === 'dark' ? 'animate-glow-turquoise shadow-[0_0_20px_rgba(0,206,209,0.5)]' : 'animate-glow-purple shadow-[0_0_30px_rgba(139,92,246,0.75)]'}`}>
          <CardHeader className="text-center">
            <CardTitle className={`text-2xl font-bold ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`}>
              {sessionMode === 'quick-breathing' ? 'Quick Breathing Session' : 'Meditation in Progress'}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <div className="mb-6">
              <div className={`text-6xl md:text-8xl font-mono font-bold ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'} animate-pulse`}>
                {formatTime(timeLeft)}
              </div>
            </div>
            <p className={`text-lg mb-6 ${theme === 'dark' ? 'text-black/70' : 'text-white'}`}>
              {sessionMode === 'quick-breathing' 
                ? 'Quick 60-second breathing exercise for instant calm' 
                : 'Focus on your breath and find your center'
              }
            </p>
            
            {/* Breathing Pattern Display */}
            {currentBreathingConfig && (
              <div className="mb-4 p-4 rounded-lg bg-white/10 border border-white/20">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <Wind className={`w-6 h-6 ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`} />
                  <span className={`text-xl font-medium ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`}>
                    {currentBreathingConfig.name}
                  </span>
                </div>
                <p className={`text-lg ${theme === 'dark' ? 'text-black/60' : 'text-white/60'}`}>
                  {currentBreathingConfig.name === 'Flowing Wave' 
                    ? 'Smooth inhale and exhale for natural flow'
                    : currentBreathingConfig.description
                  }
                </p>
              </div>
            )}
            
            {/* Breathing Visualizer */}
            <div className="mb-8 p-6 rounded-lg bg-white/5 border border-white/10 relative">
              {/* Mute Button - Top Right of Breathing Visualizer Card */}
              <div className="absolute top-2 right-2 z-20">
                <Button
                  onClick={handleMuteToggle}
                  variant="ghost"
                  size="sm"
                  className={`px-3 py-2 rounded-lg transition-all duration-300 ${
                    isAudioMuted 
                      ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/30' 
                      : 'bg-green-500/20 text-green-400 hover:bg-green-500/30 border border-green-500/30'
                  }`}
                >
                  {isAudioMuted ? (
                    <>
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                      </svg>
                      Muted
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                      </svg>
                      Audio ON
                    </>
                  )}
                </Button>
              </div>

              <div className="flex items-center justify-center space-x-2 mb-4">
                <Wind className={`w-6 h-6 ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`} />
                <span className={`text-xl font-medium ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`}>
                  Breathing Guide
                </span>
                {isAudioMuted && (
                  <span className="text-sm text-red-400 bg-red-500/20 px-2 py-1 rounded-full">
                    Audio Muted
                  </span>
                )}
              </div>
              <div className="flex justify-center mb-8">
                {currentBreathingConfig ? (
                  <SmoothBreathingFill 
                    inhaleDuration={currentBreathingConfig.inhale}
                    holdDuration={currentBreathingConfig.hold}
                    exhaleDuration={currentBreathingConfig.exhale}
                    holdAfterExhale={currentBreathingConfig.holdAfterExhale || 0}
                    duration={Math.round(selectedTime * 60)}
                    isActive={isActive && !isPaused}
                    onPhaseChange={(phase) => {
                      const phaseNames = {
                        'inhale': 'Inhale',
                        'hold': 'Hold',
                        'exhale': 'Exhale'
                      };
                      console.log('Breathing phase:', phaseNames[phase] || phase);
                    }}
                    showControls={false}
                    enableAudioGuidance={!isAudioMuted && isActive && !isComplete}
                  />
                ) : (
                  <div className="text-center text-white/60">
                    <p>Select a breathing pattern to begin</p>
                  </div>
                )}
              </div>
            </div>
            
            {/* Control Buttons Row */}
            <div className="flex justify-center space-x-4">
              {/* Pause/Resume Button */}
              <Button
                onClick={() => {
                  const newPauseState = !isPaused;
                  setIsPaused(newPauseState);
                  
                  // CRITICAL: Stop breathing audio when pausing to prevent overlap
                  if (newPauseState) {
                    console.log('⏸️ Session paused - stopping breathing audio to prevent overlap');
                    stopAllBreathingAudio();
                  }
                }}
                className="btn-journal group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative flex items-center space-x-2">
                  {isPaused ? (
                    <>
                      <Play className={`w-5 h-5 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                      <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Resume</span>
                    </>
                  ) : (
                    <>
                      <Timer className={`w-5 h-5 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                      <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Pause</span>
                    </>
                  )}
                </div>
                
                {/* Floating particles */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                  <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                </div>
              </Button>

              {/* Reset Button */}
              <Button
                onClick={() => {
                  // CRITICAL: Stop breathing audio when resetting to prevent overlap
                  console.log('🔄 Session reset - stopping breathing audio to prevent overlap');
                  stopAllBreathingAudio();
                  
                  setTimeLeft(Math.round(selectedTime * 60));
                  setIsPaused(false);
                  setIsActive(false);
                  setTimeout(() => setIsActive(true), 100);
                }}
                className="btn-journal group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative flex items-center space-x-2">
                  <Timer className={`w-5 h-5 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                  <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Reset</span>
                </div>
                
                {/* Floating particles */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                  <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                </div>
              </Button>

              {/* Stop Button */}
              <Button
                onClick={handleStopSession}
                className="btn-journal group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative flex items-center space-x-2">
                  <Timer className={`w-5 h-5 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                  <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>
                    {sessionMode === 'quick-breathing' ? 'End Session' : 'Stop Session'}
                  </span>
                </div>
                
                {/* Floating particles */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                  <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Show breathing pattern selection for quick breathing mode
  if (sessionMode === 'quick-breathing' && !isActive) {
    return (
      <div className="min-h-screen flex items-start justify-center p-4 relative pt-40">
        {/* Sound Toggle and Theme Toggle - Top Right */}
        <div className="absolute top-4 right-4 z-10 flex flex-col items-end space-y-3">
          <EdgeCompatibleSoundManager />
          <ThemeToggle />
        </div>
        
        {/* Calming Text Above Card - Fixed position */}
        <div className="absolute top-20 left-1/2 transform -translate-x-1/2 text-center px-8 md:px-16 lg:px-24 z-20">
          <p className={`text-3xl md:text-4xl lg:text-5xl font-serif italic tracking-wider whitespace-nowrap ${theme === 'dark' ? 'text-cyan-300/90' : 'text-mindTurquoise/90'}`} style={{ fontFamily: 'Georgia, serif' }}>
            Choose your breathing rhythm
          </p>
        </div>
        
        <Card className={`w-full max-w-2xl bg-white/10 backdrop-blur-sm border-white/20 transition-all duration-300 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_20px_rgba(0,206,209,0.5)]' : 'hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)]'}`}>
          <CardHeader className="text-center">
            <CardTitle className={`text-2xl font-bold ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`}>
              Quick Breathing Session
            </CardTitle>
            <p className={`text-lg ${theme === 'dark' ? 'text-black/70' : 'text-white'}`}>
              60-second guided breathing exercise
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Breathing Pattern Selection */}
            <div className="space-y-3">
              <h3 className={`text-lg font-semibold text-center ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`}>
                Choose Your Breathing Pattern
              </h3>
              <div className="grid grid-cols-3 gap-4">
                {Object.entries(breathingPatterns).map(([key, pattern]) => (
                  <div key={key} className="relative group">
                    <Button
                      onClick={() => handleBreathingPatternSelect(key as BreathingPattern)}
                      className={`h-16 text-lg font-semibold transition-all duration-300 btn-journal group relative overflow-hidden w-full ${
                        selectedBreathingPattern === key ? 'ring-2 ring-white/50' : ''
                      }`}
                    >
                      <div className={`absolute inset-0 bg-gradient-to-r ${theme === 'dark' ? 'from-blue-600 to-cyan-600' : 'from-blue-600 to-purple-600'} transition-opacity duration-300 ${
                        selectedBreathingPattern === key ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}></div>
                      <div className="relative flex items-center justify-center">
                        <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>{pattern.name}</span>
                      </div>
                      
                      {/* Floating particles */}
                      <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                        <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                      </div>
                    </Button>
                    
                    {/* Hover Tooltip */}
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-black/90 backdrop-blur-sm text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-20 whitespace-nowrap">
                      <div className="text-center">
                        <div className="font-semibold mb-1">{pattern.name}</div>
                        <div className="text-xs opacity-90">{pattern.description}</div>
                      </div>
                      {/* Tooltip Arrow */}
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black/90"></div>
                    </div>
                  </div>
                ))}
              </div>
              <p className={`text-base font-medium text-center ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`}>
                {currentBreathingConfig.description}
              </p>
            </div>



            {/* Start Session Button */}
            <Button
              onClick={() => {
                console.log('🎯 Starting quick breathing session for pattern:', selectedBreathingPattern);
                console.log('🎯 Audio refs status at quick session start - endAudioRef:', !!endAudioRef.current, 'endingAudioRef:', !!endingAudioRef.current);
                // Play begin audio first, then start session (ALWAYS plays regardless of mute state)
                if (beginAudioRef.current) {
                  setIsBeginAudioPlaying(true);
                  console.log('🎵 Playing Beginchosenone.mp3 for quick breathing...');
                  
                  beginAudioRef.current.play()
                    .then(() => {
                      console.log('✅ Beginchosenone.mp3 started successfully');
                      
                      // Wait for begin audio to finish, then start session
                      const beginDuration = beginAudioRef.current?.duration || 0;
                      const waitTime = beginDuration * 1000;
                      
                      setTimeout(() => {
                        console.log('✅ Beginchosenone.mp3 finished, starting quick breathing session...');
                        setIsBeginAudioPlaying(false);
                        setIsActive(true);
                        // Use selected time for consistency across all modes
                        setTimeLeft(Math.round(selectedTime * 60));
                      }, waitTime);
                    })
                    .catch((error) => {
                      console.error('❌ Error playing Beginchosenone.mp3:', error);
                      // If begin audio fails, start session immediately
                      setIsBeginAudioPlaying(false);
                      setIsActive(true);
                      // Use selected time for consistency across all modes
                      setTimeLeft(Math.round(selectedTime * 60));
                    });
                } else {
                  // If no begin audio, start session immediately
                  setIsActive(true);
                  // Use selected time for consistency across all modes
                  setTimeLeft(Math.round(selectedTime * 60));
                }
              }}
              disabled={isBeginAudioPlaying}
              className={`w-full h-14 text-lg font-semibold transition-all duration-300 ${
                !isBeginAudioPlaying
                  ? 'btn-journal group relative overflow-hidden'
                  : 'opacity-50 cursor-not-allowed bg-gray-400'
              }`}
            >
              {!isBeginAudioPlaying && (
                <>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative flex items-center space-x-2">
                    <Play className={`w-5 h-5 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                    <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Start Quick Session</span>
                  </div>
                  
                  {/* Floating particles */}
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                  </div>
                </>
              )}

              {isBeginAudioPlaying && (
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  <span>Preparing session...</span>
                </div>
              )}
            </Button>

            {/* Back to Quick Actions Button */}
            <Button
              onClick={() => {
                // Stop all audio before navigating back
                stopAllAudio();
                
                // Also stop any breathing audio specifically
                const breathingAudios = document.querySelectorAll('audio[src*="Inhale"], audio[src*="Hold"], audio[src*="Exhale"]');
                breathingAudios.forEach((audio: HTMLAudioElement) => {
                  audio.pause();
                  audio.currentTime = 0;
                });
                
                // Navigate back to quick actions
                navigate('/dashboard?open=mindful-minutes&tab=actions');
              }}
              variant="ghost"
              className={`w-full ${theme === 'dark' ? 'text-cyan-400 hover:text-cyan-300' : 'text-mindTurquoise hover:text-mindTurquoise/80'}`}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Quick Actions
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Only show timer selection if not in quick breathing mode
  if (sessionMode === 'quick-breathing') {
    return null; // This should never happen, but just in case
  }

  return (
    <div className="min-h-screen flex items-start justify-center p-4 relative pt-40">
      {/* Sound Toggle and Theme Toggle - Top Right */}
      <div className="absolute top-4 right-4 z-10 flex flex-col items-end space-y-3">
        <EdgeCompatibleSoundManager />
        <ThemeToggle />
      </div>
      
      {/* Calming Text Above Card - Fixed position */}
      <div className="absolute top-20 left-1/2 transform -translate-x-1/2 text-center px-8 md:px-16 lg:px-24 z-20">
        <p className={`text-3xl md:text-4xl lg:text-5xl font-serif italic tracking-wider whitespace-nowrap ${theme === 'dark' ? 'text-cyan-300/90' : 'text-mindTurquoise/90'}`} style={{ fontFamily: 'Georgia, serif' }}>
          Calm mind, gentle tide, endless flow
        </p>
      </div>
      
      <Card className={`w-full max-w-2xl bg-white/10 backdrop-blur-sm border-white/20 transition-all duration-300 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_20px_rgba(0,206,209,0.5)]' : 'hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)]'}`}>
        <CardHeader className="text-center">
          <CardTitle className={`text-2xl font-bold ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`}>
            Meditation Timer
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Breathing Pattern Selection */}
          <div className="space-y-3">
            <h3 className={`text-lg font-semibold text-center ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`}>
              Choose Your Breathing Pattern
            </h3>
            <div className="grid grid-cols-3 gap-4">
              {Object.entries(breathingPatterns).map(([key, pattern]) => (
                <div key={key} className="relative group">
                  <Button
                    onClick={() => handleBreathingPatternSelect(key as BreathingPattern)}
                    disabled={isActive}
                    className={`h-16 text-lg font-semibold transition-all duration-300 btn-journal group relative overflow-hidden w-full ${
                      selectedBreathingPattern === key ? 'ring-2 ring-white/50' : ''
                    }`}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-r ${theme === 'dark' ? 'from-blue-600 to-cyan-600' : 'from-blue-600 to-purple-600'} transition-opacity duration-300 ${
                      selectedBreathingPattern === key ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}></div>
                    <div className="relative flex items-center justify-center">
                      <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>{pattern.name}</span>
                    </div>
                    
                    {/* Floating particles */}
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                      <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                    </div>
                  </Button>
                  
                  {/* Hover Tooltip */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-black/90 backdrop-blur-sm text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-20 whitespace-nowrap">
                    <div className="text-center">
                      <div className="font-semibold mb-1">{pattern.name}</div>
                      <div className="text-xs opacity-90">{pattern.description}</div>
                    </div>
                    {/* Tooltip Arrow */}
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black/90"></div>
                  </div>
                </div>
              ))}
            </div>
            <p className={`text-base font-medium text-center ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`}>
              {currentBreathingConfig.description}
            </p>
          </div>

          {/* Time Selection Buttons */}
          <div className="space-y-3">
            <h3 className={`text-lg font-semibold text-center ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`}>
              Choose Session Duration
            </h3>
            <div className="flex justify-center">
              <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
                {timeOptions.map((minutes) => (
                <Button
                  key={minutes}
                  onClick={() => handleTimeSelect(minutes)}
                  className={`h-16 text-lg font-semibold transition-all duration-300 btn-journal group relative overflow-hidden ${
                    selectedTime === minutes ? 'ring-2 ring-white/50' : ''
                  }`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${theme === 'dark' ? 'from-blue-600 to-cyan-600' : 'from-blue-600 to-purple-600'} transition-opacity duration-300 ${
                    selectedTime === minutes ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}></div>
                  <div className="relative flex items-center justify-center">
                    <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>
                      {minutes === 0.167 ? '10s' : minutes === 1 ? '1 min' : `${minutes} min`}
                    </span>
                  </div>
                  
                  {/* Floating particles */}
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                  </div>
                </Button>
              ))}
                </div>
              </div>
            {selectedTime && (
              <p className={`text-base font-medium text-center ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`}>
                              {selectedTime === 1 ? 'Quick 60-second reset for instant calm' :
               `${selectedTime} minute meditation session`}
              </p>
            )}
          </div>

          {/* Start Session Button */}
          <Button
            onClick={handleStartSession}
            disabled={!selectedTime || isBeginAudioPlaying}
            className={`w-full h-14 text-lg font-semibold transition-all duration-300 ${
              selectedTime && !isBeginAudioPlaying
                ? 'btn-journal group relative overflow-hidden'
                : 'opacity-50 cursor-not-allowed bg-gray-400'
            }`}
          >
            {selectedTime && !isBeginAudioPlaying && (
              <>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative flex items-center space-x-2">
                  <Play className={`w-5 h-5 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                  <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Start Session</span>
                </div>
                
                {/* Floating particles */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                  <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                </div>
              </>
            )}
            {!selectedTime && (
              <div className="flex items-center space-x-2">
                <Timer className="w-5 h-5" />
                <span>Select a time duration</span>
              </div>
            )}
            {isBeginAudioPlaying && (
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span>Preparing session...</span>
              </div>
            )}
          </Button>

          {/* Back to Dashboard Button */}
          <Button
            onClick={handleReturnToDashboard}
            variant="ghost"
            className={`w-full ${theme === 'dark' ? 'text-cyan-400 hover:text-cyan-300' : 'text-mindTurquoise hover:text-mindTurquoise/80'}`}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default MeditationTool;