import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '@/contexts/ThemeContext';

interface SmoothBreathingFillProps {
  className?: string;
  inhaleDuration?: number; // in seconds
  holdDuration?: number;   // in seconds
  exhaleDuration?: number; // in seconds
  holdAfterExhale?: number; // in seconds for box breathing
  duration?: number;       // total meditation duration in seconds
  isActive?: boolean;
  onPhaseChange?: (phase: 'inhale' | 'hold' | 'exhale') => void;
  showControls?: boolean;
  onPause?: () => void;
  onReset?: () => void;
  enableAudioGuidance?: boolean; // Enable/disable audio breathing cues
}

const SmoothBreathingFill: React.FC<SmoothBreathingFillProps> = ({
  className = '',
  inhaleDuration = 4,
  holdDuration = 7,
  exhaleDuration = 8,
  holdAfterExhale = 0,
  duration,
  isActive = true,
  onPhaseChange,
  showControls = false,
  onPause,
  onReset,
  enableAudioGuidance = true
}) => {
  const { theme } = useTheme();
  const [currentPhase, setCurrentPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [phaseProgress, setPhaseProgress] = useState(0);
  
  const animationRef = useRef<number>();
  const startTimeRef = useRef<number>();
  const phaseStartTimeRef = useRef<number>();
  const currentPhaseRef = useRef<'inhale' | 'hold' | 'exhale'>('inhale');

  // Audio elements for breathing guidance
  const inhaleAudioRef = useRef<HTMLAudioElement | null>(null);
  const holdAudioRef = useRef<HTMLAudioElement | null>(null);
  const exhaleAudioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize audio elements
  useEffect(() => {
    if (enableAudioGuidance) {
      inhaleAudioRef.current = new Audio('/sounds/Inhale.mp3');
      holdAudioRef.current = new Audio('/sounds/Hold.mp3');
      exhaleAudioRef.current = new Audio('/sounds/Exhale.mp3');
      
      // Set volume for breathing cues
      inhaleAudioRef.current.volume = 0.6;
      holdAudioRef.current.volume = 0.6;
      exhaleAudioRef.current.volume = 0.6;
    }
  }, [enableAudioGuidance]);

  // Function to play breathing phase audio cues
  const playPhaseAudio = (phase: 'inhale' | 'hold' | 'exhale') => {
    if (!enableAudioGuidance) return;
    
    try {
      if (phase === 'inhale' && inhaleAudioRef.current) {
        inhaleAudioRef.current.currentTime = 0;
        inhaleAudioRef.current.play().catch(console.error);
      } else if (phase === 'hold' && holdAudioRef.current) {
        // Only play hold sound if this pattern actually has hold phases
        const hasHoldPhases = holdDuration > 0 || (holdAfterExhale && holdAfterExhale > 0);
        if (hasHoldPhases) {
          holdAudioRef.current.currentTime = 0;
          holdAudioRef.current.play().catch(console.error);
        }
      } else if (phase === 'exhale' && exhaleAudioRef.current) {
        exhaleAudioRef.current.currentTime = 0;
        exhaleAudioRef.current.play().catch(console.error);
      }
    } catch (error) {
      console.error('Error playing breathing audio:', error);
    }
  };

  // Color definitions
  const colors = {
    light: {
      lightMode: '#d6b3ff',
      darkMode: '#d8b9ff'
    },
    dark: {
      lightMode: '#6a0dad',
      darkMode: '#4b0082'
    }
  };

  const getCurrentFillColor = (progress: number, phase: 'inhale' | 'hold' | 'exhale') => {
    const isDark = theme === 'dark';
    const lightColor = colors.light[isDark ? 'darkMode' : 'lightMode'];
    const darkColor = colors.dark[isDark ? 'darkMode' : 'lightMode'];
    
    if (phase === 'inhale') {
      // Smooth transition from light to dark (filling)
      return interpolateColor(lightColor, darkColor, progress);
    } else if (phase === 'exhale') {
      // Smooth transition from dark to light (emptying)
      return interpolateColor(darkColor, lightColor, progress);
    } else {
      // Both hold phases - stay at dark color (fully filled)
      return darkColor;
    }
  };

  const getCurrentOpacity = (progress: number, phase: 'inhale' | 'hold' | 'exhale') => {
    if (phase === 'inhale') {
      // Gradually increase opacity (filling)
      return 0.3 + (0.9 - 0.3) * easeInOut(progress);
    } else if (phase === 'exhale') {
      // Gradually decrease opacity (emptying)
      return 0.9 - (0.9 - 0.3) * easeInOut(progress);
    } else {
      // Both hold phases - stay at full opacity
      return 0.9;
    }
  };

  const getCurrentFillLevel = (progress: number, phase: 'inhale' | 'hold' | 'exhale') => {
    if (phase === 'inhale') {
      // Gradually fill from bottom to top
      return easeInOut(progress);
    } else if (phase === 'exhale') {
      // Gradually empty from top to bottom
      return 1 - easeInOut(progress);
    } else {
      // Both hold phases - stay fully filled
      return 1;
    }
  };

  const getPhaseTimeLeft = () => {
    let phaseDuration: number;
    let remainingTime: number;
    
    // Determine which breathing pattern we're using
    const hasHoldAfterExhale = holdAfterExhale && holdAfterExhale > 0;
    const isBoxBreathing = hasHoldAfterExhale;

    if (currentPhase === 'inhale') {
      phaseDuration = inhaleDuration;
      remainingTime = Math.ceil((1 - phaseProgress) * phaseDuration);
    } else if (currentPhase === 'hold') {
      if (isBoxBreathing) {
        // Box breathing: Check if this is first hold (after inhale) or second hold (after exhale)
        const totalTimeElapsed = phaseStartTimeRef.current && startTimeRef.current ? 
          (phaseStartTimeRef.current - startTimeRef.current) / 1000 : 0;
        const cycleTime = inhaleDuration + holdDuration + exhaleDuration + holdAfterExhale;
        const timeInCurrentCycle = totalTimeElapsed % cycleTime;
        const isFirstHold = timeInCurrentCycle < (inhaleDuration + holdDuration);
        const currentHoldDuration = isFirstHold ? holdDuration : holdAfterExhale;
        
        remainingTime = Math.ceil((1 - phaseProgress) * currentHoldDuration);
      } else {
        // Deep Tide: Single hold phase
        phaseDuration = holdDuration;
        remainingTime = Math.ceil((1 - phaseProgress) * phaseDuration);
      }
    } else {
      phaseDuration = exhaleDuration;
      remainingTime = Math.ceil((1 - phaseProgress) * phaseDuration);
    }
    
    return Math.max(0, remainingTime);
  };

  // Easing function for natural motion
  const easeInOut = (t: number): number => {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
  };

  // Color interpolation function
  const interpolateColor = (color1: string, color2: string, factor: number): string => {
    // Convert hex to RGB
    const hexToRgb = (hex: string) => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      } : { r: 0, g: 0, b: 0 };
    };

    const rgb1 = hexToRgb(color1);
    const rgb2 = hexToRgb(color2);

    const r = Math.round(rgb1.r + (rgb2.r - rgb1.r) * factor);
    const g = Math.round(rgb1.g + (rgb2.g - rgb1.g) * factor);
    const b = Math.round(rgb1.b + (rgb2.b - rgb1.b) * factor);

    return `rgb(${r}, ${g}, ${b})`;
  };

  // SIMPLIFIED AND RELIABLE BREATHING ANIMATION LOOP
  const animate = (currentTime: number) => {
    if (!startTimeRef.current) {
      startTimeRef.current = currentTime;
      phaseStartTimeRef.current = currentTime;
    }

    const totalElapsed = (currentTime - startTimeRef.current) / 1000;
    let phaseElapsed = (currentTime - (phaseStartTimeRef.current || currentTime)) / 1000;
    
    // Check if we need to transition to the next phase
    let shouldTransition = false;
    let nextPhase: 'inhale' | 'hold' | 'exhale' = currentPhaseRef.current;
    let newPhaseProgress = 0;
    
    // Determine which breathing pattern we're using
    const hasHoldAfterExhale = holdAfterExhale && holdAfterExhale > 0;
    const isBoxBreathing = hasHoldAfterExhale;
    const hasHoldPhase = holdDuration > 0;
    
    if (currentPhaseRef.current === 'inhale') {
      if (phaseElapsed >= inhaleDuration) {
        shouldTransition = true;
        // Skip hold phase if it's 0 duration
        if (hasHoldPhase) {
          nextPhase = 'hold';
        } else {
          nextPhase = 'exhale';
        }
        newPhaseProgress = 0;
      } else {
        newPhaseProgress = phaseElapsed / inhaleDuration;
      }
    } else if (currentPhaseRef.current === 'hold') {
      if (isBoxBreathing) {
        // Box breathing: Check if this is first hold (after inhale) or second hold (after exhale)
        const totalTimeElapsed = phaseStartTimeRef.current && startTimeRef.current ? 
          (phaseStartTimeRef.current - startTimeRef.current) / 1000 : 0;
        const cycleTime = inhaleDuration + holdDuration + exhaleDuration + holdAfterExhale;
        const timeInCurrentCycle = totalTimeElapsed % cycleTime;
        const isFirstHold = timeInCurrentCycle < (inhaleDuration + holdDuration);
        const currentHoldDuration = isFirstHold ? holdDuration : holdAfterExhale;
        
        if (phaseElapsed >= currentHoldDuration) {
          shouldTransition = true;
          nextPhase = isFirstHold ? 'exhale' : 'inhale';
          newPhaseProgress = 0;
        } else {
          newPhaseProgress = phaseElapsed / currentHoldDuration;
        }
      } else if (hasHoldPhase) {
        // Deep Tide: Single hold phase
        if (phaseElapsed >= holdDuration) {
          shouldTransition = true;
          nextPhase = 'exhale';
          newPhaseProgress = 0;
        } else {
          newPhaseProgress = phaseElapsed / holdDuration;
        }
      } else {
        // No hold phase, skip to exhale
        shouldTransition = true;
        nextPhase = 'exhale';
        newPhaseProgress = 0;
      }
    } else if (currentPhaseRef.current === 'exhale') {
      if (phaseElapsed >= exhaleDuration) {
        shouldTransition = true;
        if (isBoxBreathing) {
          nextPhase = 'hold'; // Second hold phase for box breathing
        } else {
          nextPhase = 'inhale'; // Back to inhale for Deep Tide and Flowing Wave
        }
        newPhaseProgress = 0;
      } else {
        newPhaseProgress = phaseElapsed / exhaleDuration;
      }
    }

    // Handle phase transition
    if (shouldTransition) {
      console.log(`Phase transition: ${currentPhaseRef.current} → ${nextPhase} at ${totalElapsed.toFixed(1)}s`);
      
      // Play audio cue for the new phase
      playPhaseAudio(nextPhase);
      
      currentPhaseRef.current = nextPhase;
      setCurrentPhase(nextPhase);
      onPhaseChange?.(nextPhase);
      
      // Reset phase timer
      phaseStartTimeRef.current = currentTime;
      phaseElapsed = 0;
      newPhaseProgress = 0;
    }

    // Update progress
    setPhaseProgress(newPhaseProgress);

    // Continue animation if active and within duration
    if (isActive && (!duration || totalElapsed < duration)) {
      animationRef.current = requestAnimationFrame(animate);
    } else if (duration && totalElapsed >= duration) {
      console.log(`Breathing animation completed after ${totalElapsed.toFixed(1)}s`);
      return;
    }
  };

  // Start/stop animation based on isActive prop
  useEffect(() => {
    if (isActive) {
      // Reset animation state when starting
      startTimeRef.current = undefined;
      phaseStartTimeRef.current = undefined;
      currentPhaseRef.current = 'inhale';
      setCurrentPhase('inhale');
      setPhaseProgress(0);
      
      console.log('Starting breathing animation');
      
      // Play initial inhale audio cue
      if (enableAudioGuidance) {
        setTimeout(() => playPhaseAudio('inhale'), 100);
      }
      
      // Start animation
      animationRef.current = requestAnimationFrame(animate);
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        console.log('Stopping breathing animation');
      }
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isActive, inhaleDuration, holdDuration, exhaleDuration]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  const currentFillColor = getCurrentFillColor(phaseProgress, currentPhase);
  const currentOpacity = getCurrentOpacity(phaseProgress, currentPhase);
  const currentFillLevel = getCurrentFillLevel(phaseProgress, currentPhase);

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className="relative w-64 h-64">
        {/* Background Circle (always visible) */}
        <div
          className="absolute inset-0 rounded-full border-2 border-white/20"
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
          }}
        />
        
        {/* Filling Effect - Main Circle */}
        <div
          className="absolute inset-0 rounded-full transition-all duration-75 ease-out overflow-hidden"
          style={{
            background: `radial-gradient(circle at center, ${currentFillColor} 0%, ${currentFillColor}80 70%)`,
            opacity: currentOpacity,
          }}
        >
          {/* Fill Level Mask - Creates the pouring effect */}
          <div
            className="absolute inset-0 transition-all duration-75 ease-out"
            style={{
              background: `linear-gradient(to top, ${currentFillColor} 0%, ${currentFillColor} ${currentFillLevel * 100}%, transparent ${currentFillLevel * 100}%)`,
              mask: 'radial-gradient(circle at center, black 0%, black 70%, transparent 70%)',
              WebkitMask: 'radial-gradient(circle at center, black 0%, black 70%, transparent 70%)',
            }}
          />
        </div>
        
        {/* Inner Glow Effect */}
        <div
          className="absolute inset-4 rounded-full transition-all duration-75 ease-out"
          style={{
            background: `radial-gradient(circle, ${currentFillColor}40 0%, transparent 80%)`,
            opacity: currentOpacity * 0.8,
          }}
        />
        
        {/* Outer Ring Glow */}
        <div
          className="absolute inset-0 rounded-full transition-all duration-75 ease-out"
          style={{
            border: `3px solid ${currentFillColor}30`,
            boxShadow: `0 0 30px ${currentFillColor}20`,
          }}
        />
        
        {/* Phase Indicator with Countdown */}
        <div className="absolute -bottom-14 left-1/2 transform -translate-x-1/2 text-center">
          <div 
            className={`text-2xl font-bold transition-colors duration-300 ${
              theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'
            }`}
          >
            {currentPhase.charAt(0).toUpperCase() + currentPhase.slice(1)}
          </div>
          <div 
            className={`text-xl font-semibold transition-colors duration-300 ${
              theme === 'dark' ? 'text-black/70' : 'text-white/70'
            }`}
          >
            {getPhaseTimeLeft()}s
          </div>
        </div>

        {/* Controls */}
        {showControls && onPause && onReset && (
          <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 flex space-x-2">
            <button
              onClick={onPause}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all duration-300 ${
                theme === 'dark' 
                  ? 'bg-cyan-400/20 text-cyan-400 hover:bg-cyan-400/30 border border-cyan-400/30' 
                  : 'bg-mindTurquoise/20 text-mindTurquoise hover:bg-mindTurquoise/30 border border-mindTurquoise/30'
              }`}
            >
              Pause
            </button>
            <button
              onClick={onReset}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all duration-300 ${
                theme === 'dark' 
                  ? 'bg-cyan-400/20 text-cyan-400 hover:bg-cyan-400/30 border border-cyan-400/30' 
                  : 'bg-mindTurquoise/20 text-mindTurquoise hover:bg-mindTurquoise/30 border border-mindTurquoise/30'
              }`}
            >
              Reset
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SmoothBreathingFill;
