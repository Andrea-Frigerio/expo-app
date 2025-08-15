import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '@/contexts/ThemeContext';

interface SmoothBreathingCircleProps {
  className?: string;
  inhaleDuration?: number; // in seconds
  holdDuration?: number;   // in seconds
  exhaleDuration?: number; // in seconds
  isActive?: boolean;
  onPhaseChange?: (phase: 'inhale' | 'hold' | 'exhale') => void;
}

const SmoothBreathingCircle: React.FC<SmoothBreathingCircleProps> = ({
  className = '',
  inhaleDuration = 4,
  holdDuration = 7,
  exhaleDuration = 8,
  isActive = true,
  onPhaseChange
}) => {
  const { theme } = useTheme();
  const [currentPhase, setCurrentPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [phaseProgress, setPhaseProgress] = useState(0);
  const [totalProgress, setTotalProgress] = useState(0);
  
  const animationRef = useRef<number>();
  const startTimeRef = useRef<number>();
  const phaseStartTimeRef = useRef<number>();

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

  const getCurrentColor = (progress: number, phase: 'inhale' | 'hold' | 'exhale') => {
    const isDark = theme === 'dark';
    const lightColor = colors.light[isDark ? 'darkMode' : 'lightMode'];
    const darkColor = colors.dark[isDark ? 'darkMode' : 'lightMode'];
    
    if (phase === 'inhale') {
      // Smooth transition from light to dark
      return interpolateColor(lightColor, darkColor, progress);
    } else if (phase === 'exhale') {
      // Smooth transition from dark to light
      return interpolateColor(darkColor, lightColor, progress);
    } else {
      // Hold phase - stay at dark color
      return darkColor;
    }
  };

  const getCurrentScale = (progress: number, phase: 'inhale' | 'hold' | 'exhale') => {
    const minScale = 0.6;
    const maxScale = 1.0;
    
    if (phase === 'inhale') {
      // Smooth expansion from min to max
      return minScale + (maxScale - minScale) * easeInOut(progress);
    } else if (phase === 'exhale') {
      // Smooth contraction from max to min
      return maxScale - (maxScale - minScale) * easeInOut(progress);
    } else {
      // Hold phase - stay at max scale
      return maxScale;
    }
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

  // Animation loop
  const animate = (currentTime: number) => {
    if (!startTimeRef.current) {
      startTimeRef.current = currentTime;
      phaseStartTimeRef.current = currentTime;
    }

    const totalElapsed = (currentTime - startTimeRef.current) / 1000;
    const phaseElapsed = (currentTime - (phaseStartTimeRef.current || currentTime)) / 1000;
    
    const totalCycleDuration = inhaleDuration + holdDuration + exhaleDuration;
    const totalProgress = (totalElapsed % totalCycleDuration) / totalCycleDuration;
    
    setTotalProgress(totalProgress);

    // Determine current phase and progress
    let phase: 'inhale' | 'hold' | 'exhale';
    let phaseProgress: number;

    if (totalElapsed % totalCycleDuration < inhaleDuration) {
      // Inhale phase
      phase = 'inhale';
      phaseProgress = (totalElapsed % totalCycleDuration) / inhaleDuration;
    } else if (totalElapsed % totalCycleDuration < inhaleDuration + holdDuration) {
      // Hold phase
      phase = 'hold';
      phaseProgress = (totalElapsed % totalCycleDuration - inhaleDuration) / holdDuration;
    } else {
      // Exhale phase
      phase = 'exhale';
      phaseProgress = (totalElapsed % totalCycleDuration - inhaleDuration - holdDuration) / exhaleDuration;
    }

    // Update phase if changed
    if (phase !== currentPhase) {
      setCurrentPhase(phase);
      phaseStartTimeRef.current = currentTime;
      onPhaseChange?.(phase);
    }

    setPhaseProgress(phaseProgress);

    // Continue animation if active
    if (isActive) {
      animationRef.current = requestAnimationFrame(animate);
    }
  };

  // Start/stop animation based on isActive prop
  useEffect(() => {
    if (isActive) {
      animationRef.current = requestAnimationFrame(animate);
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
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

  const currentColor = getCurrentColor(phaseProgress, currentPhase);
  const currentScale = getCurrentScale(phaseProgress, currentPhase);

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className="relative w-64 h-64">
        {/* Main Breathing Circle */}
        <div
          className="absolute inset-0 rounded-full transition-all duration-75 ease-out"
          style={{
            transform: `scale(${currentScale})`,
            background: `radial-gradient(circle, ${currentColor} 0%, ${currentColor}80 70%)`,
            boxShadow: `0 0 40px ${currentColor}40`,
          }}
        />
        
        {/* Inner Glow Effect */}
        <div
          className="absolute inset-4 rounded-full transition-all duration-75 ease-out"
          style={{
            transform: `scale(${currentScale * 0.8})`,
            background: `radial-gradient(circle, ${currentColor}60 0%, transparent 80%)`,
          }}
        />
        
        {/* Outer Ring */}
        <div
          className="absolute inset-0 rounded-full transition-all duration-75 ease-out"
          style={{
            transform: `scale(${currentScale * 1.1})`,
            border: `3px solid ${currentColor}40`,
          }}
        />
        
        {/* Phase Indicator */}
        <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 text-center">
          <div 
            className={`text-lg font-semibold transition-colors duration-300 ${
              theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'
            }`}
          >
            {currentPhase.charAt(0).toUpperCase() + currentPhase.slice(1)}
          </div>
          <div 
            className={`text-sm transition-colors duration-300 ${
              theme === 'dark' ? 'text-black/60' : 'text-white/60'
            }`}
          >
            {Math.round(phaseProgress * 100)}%
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmoothBreathingCircle;
