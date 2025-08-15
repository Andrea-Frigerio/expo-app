import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface BreathingVisualizerProps {
  className?: string;
  onComplete?: () => void;
  autoStart?: boolean;
  duration?: number; // in seconds, 0 for infinite
}

type BreathingMode = '4-7-8' | 'box' | 'calm';

interface BreathingPhase {
  name: string;
  duration: number;
  instruction: string;
}

const BreathingVisualizer: React.FC<BreathingVisualizerProps> = ({
  className = '',
  onComplete,
  autoStart = false,
  duration = 0
}) => {
  const { theme } = useTheme();
  const [isActive, setIsActive] = useState(false);
  const [currentMode, setCurrentMode] = useState<BreathingMode>('4-7-8');
  const [currentPhase, setCurrentPhase] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [totalTime, setTotalTime] = useState(0);
  const [sessionTime, setSessionTime] = useState(0);
  
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const sessionIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const currentPhaseRef = useRef(0);

  const breathingModes: Record<BreathingMode, BreathingPhase[]> = {
    '4-7-8': [
      { name: 'Inhale', duration: 4, instruction: 'Breathe in slowly' },
      { name: 'Hold', duration: 7, instruction: 'Hold your breath' },
      { name: 'Exhale', duration: 8, instruction: 'Release slowly' }
    ],
    'box': [
      { name: 'Inhale', duration: 4, instruction: 'Breathe in' },
      { name: 'Hold', duration: 4, instruction: 'Hold' },
      { name: 'Exhale', duration: 4, instruction: 'Breathe out' },
      { name: 'Hold', duration: 4, instruction: 'Hold' }
    ],
    'calm': [
      { name: 'Inhale', duration: 5, instruction: 'Breathe in' },
      { name: 'Exhale', duration: 5, instruction: 'Breathe out' }
    ]
  };

  const currentBreathingPattern = breathingModes[currentMode];

  useEffect(() => {
    if (autoStart) {
      handleStart();
    }
    
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (sessionIntervalRef.current) clearInterval(sessionIntervalRef.current);
    };
  }, [autoStart]);

  useEffect(() => {
    if (isActive) {
      const phases = breathingModes[currentMode];
      setCurrentPhase(0);
      setTimeLeft(phases[0].duration);
      setTotalTime(phases[0].duration);
    }
  }, [currentMode, isActive]);

  const handleStart = () => {
    setIsActive(true);
    setSessionTime(0);
    
    // Start session timer
    sessionIntervalRef.current = setInterval(() => {
      setSessionTime(prev => {
        const newTime = prev + 1;
        if (duration > 0 && newTime >= duration) {
          handleStop();
          onComplete?.();
          return prev;
        }
        return newTime;
      });
    }, 1000);
    
    startBreathingCycle();
  };

  const handleStop = () => {
    setIsActive(false);
    currentPhaseRef.current = 0;
    setCurrentPhase(0);
    setTimeLeft(0);
    setTotalTime(0);
    setSessionTime(0);
    
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (sessionIntervalRef.current) clearInterval(sessionIntervalRef.current);
  };

  const handleReset = () => {
    handleStop();
    handleStart();
  };

  const startBreathingCycle = () => {
    const phases = breathingModes[currentMode];
    currentPhaseRef.current = 0;
    setCurrentPhase(0);
    setTimeLeft(phases[0].duration);
    setTotalTime(phases[0].duration);

    intervalRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          // Move to next phase
          const nextPhase = (currentPhaseRef.current + 1) % phases.length;
          currentPhaseRef.current = nextPhase;
          setCurrentPhase(nextPhase);
          setTimeLeft(phases[nextPhase].duration);
          setTotalTime(phases[nextPhase].duration);
          return phases[nextPhase].duration;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const getVisualScale = () => {
    const phase = currentBreathingPattern[currentPhase];
    const progress = 1 - (timeLeft / totalTime);
    
    if (phase.name === 'Inhale') {
      return 0.6 + (progress * 0.4); // 0.6 to 1.0 (smooth expansion)
    } else if (phase.name === 'Exhale') {
      return 1.0 - (progress * 0.4); // 1.0 to 0.6 (smooth contraction)
    } else {
      return 1.0; // Hold at full size
    }
  };

  const getCircleColor = () => {
    const phase = currentBreathingPattern[currentPhase];
    const progress = 1 - (timeLeft / totalTime);
    
    if (theme === 'dark') {
      // Dark mode: deeper purple range
      if (phase.name === 'Inhale') {
        // Transition from light to dark purple
        const r = Math.round(216 + (progress * (75 - 216))); // 216 to 75
        const g = Math.round(185 + (progress * (0 - 185)));  // 185 to 0
        const b = Math.round(255 + (progress * (130 - 255))); // 255 to 130
        return `rgb(${r}, ${g}, ${b})`;
      } else if (phase.name === 'Exhale') {
        // Transition from dark to light purple
        const r = Math.round(75 + (progress * (216 - 75)));  // 75 to 216
        const g = Math.round(0 + (progress * (185 - 0)));    // 0 to 185
        const b = Math.round(130 + (progress * (255 - 130))); // 130 to 255
        return `rgb(${r}, ${g}, ${b})`;
      } else {
        // Hold: full dark purple
        return 'rgb(75, 0, 130)'; // #4b0082
      }
    } else {
      // Light mode: purple range
      if (phase.name === 'Inhale') {
        // Transition from light to dark purple
        const r = Math.round(214 + (progress * (106 - 214))); // 214 to 106
        const g = Math.round(179 + (progress * (13 - 179)));  // 179 to 13
        const b = Math.round(255 + (progress * (173 - 255))); // 255 to 173
        return `rgb(${r}, ${g}, ${b})`;
      } else if (phase.name === 'Exhale') {
        // Transition from dark to light purple
        const r = Math.round(106 + (progress * (214 - 106))); // 106 to 214
        const g = Math.round(13 + (progress * (179 - 13)));  // 13 to 179
        const b = Math.round(173 + (progress * (255 - 173))); // 173 to 255
        return `rgb(${r}, ${g}, ${b})`;
      } else {
        // Hold: full dark purple
        return 'rgb(106, 13, 173)'; // #6a0dad
      }
    }
  };

  const getCircleColorSecondary = () => {
    const phase = currentBreathingPattern[currentPhase];
    const progress = 1 - (timeLeft / totalTime);
    
    if (theme === 'dark') {
      // Dark mode: secondary color
      if (phase.name === 'Inhale') {
        const r = Math.round(216 + (progress * (75 - 216)));
        const g = Math.round(185 + (progress * (0 - 185)));
        const b = Math.round(255 + (progress * (130 - 255)));
        return `rgba(${r}, ${g}, ${b}, 0.7)`;
      } else if (phase.name === 'Exhale') {
        const r = Math.round(75 + (progress * (216 - 75)));
        const g = Math.round(0 + (progress * (185 - 0)));
        const b = Math.round(130 + (progress * (255 - 130)));
        return `rgba(${r}, ${g}, ${b}, 0.7)`;
      } else {
        return 'rgba(75, 0, 130, 0.7)';
      }
    } else {
      // Light mode: secondary color
      if (phase.name === 'Inhale') {
        const r = Math.round(214 + (progress * (106 - 214)));
        const g = Math.round(179 + (progress * (13 - 179)));
        const b = Math.round(255 + (progress * (173 - 255)));
        return `rgba(${r}, ${g}, ${b}, 0.7)`;
      } else if (phase.name === 'Exhale') {
        const r = Math.round(106 + (progress * (214 - 106)));
        const g = Math.round(13 + (progress * (179 - 13)));
        const b = Math.round(173 + (progress * (255 - 173)));
        return `rgba(${r}, ${g}, ${b}, 0.7)`;
      } else {
        return 'rgba(106, 13, 173, 0.7)';
      }
    }
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Mode Selection */}
      <div className="flex justify-center space-x-2">
        {Object.keys(breathingModes).map((mode) => (
          <Button
            key={mode}
            onClick={() => setCurrentMode(mode as BreathingMode)}
            disabled={isActive}
            className={`px-3 py-1 text-sm transition-all duration-300 ${
              currentMode === mode
                ? 'btn-journal'
                : `border ${theme === 'dark' ? 'border-cyan-400/50 text-cyan-400' : 'border-mindTurquoise/50 text-mindTurquoise'} hover:border-current`
            }`}
          >
            {mode === '4-7-8' ? '4-7-8' : mode === 'box' ? 'Box' : 'Calm'}
          </Button>
        ))}
      </div>

      {/* Breathing Circle Animation */}
      <div className="flex justify-center">
        <div className="relative w-64 h-64">
          {/* Main Breathing Circle */}
          <div
            className="absolute inset-0 rounded-full transition-all duration-1000 ease-in-out"
            style={{
              transform: `scale(${getVisualScale()})`,
              background: `radial-gradient(circle, ${getCircleColor()} 0%, ${getCircleColorSecondary()} 70%)`,
              boxShadow: `0 0 40px ${getCircleColor()}40`,
            }}
          />
          
          {/* Inner Glow Effect */}
          <div
            className="absolute inset-4 rounded-full transition-all duration-1000 ease-in-out"
            style={{
              transform: `scale(${getVisualScale() * 0.8})`,
              background: `radial-gradient(circle, ${getCircleColor()}60 0%, transparent 80%)`,
            }}
          />
          
          {/* Outer Ring */}
          <div
            className="absolute inset-0 rounded-full transition-all duration-1000 ease-in-out"
            style={{
              transform: `scale(${getVisualScale() * 1.1})`,
              border: `3px solid ${getCircleColor()}40`,
            }}
          />
        </div>
      </div>

      {/* Current Phase Info */}
      <div className="text-center space-y-2">
        <div className={`text-2xl font-bold ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`}>
          {currentBreathingPattern[currentPhase]?.name}
        </div>
        <div className={`text-lg ${theme === 'dark' ? 'text-black/70' : 'text-white/70'}`}>
          {currentBreathingPattern[currentPhase]?.instruction}
        </div>
        <div className={`text-3xl font-mono font-bold ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`}>
          {timeLeft}s
        </div>
      </div>

      {/* Session Timer */}
      {duration > 0 && (
        <div className="text-center">
          <div className={`text-sm ${theme === 'dark' ? 'text-black/60' : 'text-white/60'}`}>
            Session: {Math.floor(sessionTime / 60)}:{(sessionTime % 60).toString().padStart(2, '0')} / {Math.floor(duration / 60)}:{(duration % 60).toString().padStart(2, '0')}
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="flex justify-center space-x-3">
        {!isActive ? (
          <Button
            onClick={handleStart}
            className="btn-journal group relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center space-x-2">
              <Play className={`w-4 h-4 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
              <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Start</span>
            </div>
          </Button>
        ) : (
          <>
            <Button
              onClick={handleStop}
              className="btn-journal group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex items-center space-x-2">
                <Pause className={`w-4 h-4 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Pause</span>
              </div>
            </Button>
            <Button
              onClick={handleReset}
              className="btn-journal group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex items-center space-x-2">
                <RotateCcw className={`w-4 h-4 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Reset</span>
              </div>
            </Button>
          </>
        )}
      </div>
    </div>
  );
};

export default BreathingVisualizer;
