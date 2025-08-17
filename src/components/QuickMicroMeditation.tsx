import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { X, Play, Timer, Heart } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import SmoothBreathingFill from './SmoothBreathingFill';
import ThemeToggle from '@/components/ThemeToggle';
import EdgeCompatibleSoundManager from './EdgeCompatibleSoundManager';

interface QuickMicroMeditationProps {
  isOpen: boolean;
  onClose: () => void;
}

const QuickMicroMeditation: React.FC<QuickMicroMeditationProps> = ({
  isOpen,
  onClose
}) => {
  const { theme } = useTheme();
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [currentAffirmation, setCurrentAffirmation] = useState('');
  
  const startAudioRef = useRef<HTMLAudioElement | null>(null);
  const endAudioRef = useRef<HTMLAudioElement | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const affirmations = [
    "You are safe and supported",
    "Each breath brings you closer to peace",
    "You have everything you need within you",
    "This moment is perfect as it is",
    "You are stronger than you know",
    "Peace begins with a single breath",
    "You are worthy of calm and rest",
    "Every inhale brings new possibilities",
    "You are grounded and centered",
    "This too shall pass"
  ];

  // Initialize audio elements
  useEffect(() => {
    startAudioRef.current = new Audio('/sounds/microStart.mp3');
    endAudioRef.current = new Audio('/sounds/microEnd.mp3');
    
    startAudioRef.current.volume = 0.7;
    endAudioRef.current.volume = 0.7;
  }, []);

  // Timer effect
  useEffect(() => {
    if (isActive && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prevTime) => {
          if (prevTime <= 1) {
            setIsActive(false);
            // Play end sound
            if (endAudioRef.current) {
              endAudioRef.current.play().catch(console.error);
            }
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isActive, timeLeft]);

  const handleStart = () => {
    setIsActive(true);
    setTimeLeft(60);
    setCurrentAffirmation(affirmations[Math.floor(Math.random() * affirmations.length)]);
    
    // Play start sound
    if (startAudioRef.current) {
      startAudioRef.current.play().catch(console.error);
    }
  };

  const handleClose = () => {
    if (isActive) {
      setIsActive(false);
      setTimeLeft(60);
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      <div className={`relative w-full max-w-md bg-white/10 backdrop-blur-sm border-white/20 rounded-2xl p-6 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_20px_rgba(0,206,209,0.5)]' : 'hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)]'} transition-all duration-300`}>
        {/* Sound Toggle, Theme Toggle, and Close Button */}
        <div className="absolute top-4 right-4 flex items-center space-x-2">
          <EdgeCompatibleSoundManager />
          <ThemeToggle />
          <Button
            onClick={handleClose}
            variant="ghost"
            size="sm"
            className={`p-2 h-auto w-auto ${theme === 'dark' ? 'text-cyan-400 hover:text-cyan-300' : 'text-mindTurquoise hover:text-mindTurquoise/80'}`}
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="mb-3 px-4 md:px-8 lg:px-12">
            <p className={`text-xl md:text-2xl lg:text-3xl font-serif italic tracking-wider whitespace-nowrap ${theme === 'dark' ? 'text-cyan-300/90' : 'text-mindTurquoise/90'}`} style={{ fontFamily: 'Georgia, serif' }}>
              Calm mind, gentle tide, endless flow
            </p>
          </div>
          <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'} mb-2`}>
            Quick Micro-Meditation
          </h2>
          <p className={`text-sm ${theme === 'dark' ? 'text-black/70' : 'text-white/70'}`}>
            Take a moment to reset and find your center
          </p>
        </div>

        {!isActive ? (
          /* Start Screen */
          <div className="text-center space-y-6">
            <div className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center ${theme === 'dark' ? 'bg-cyan-400/20' : 'bg-mindTurquoise/20'}`}>
              <Timer className={`w-12 h-12 ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`} />
            </div>
            
            <div>
              <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'} mb-2`}>
                60-Second Reset
              </h3>
              <p className={`text-sm ${theme === 'dark' ? 'text-black/70' : 'text-white/70'}`}>
                A quick breathing session to help you find calm and focus
              </p>
            </div>

            <Button
              onClick={handleStart}
              className="btn-journal group relative overflow-hidden w-full"
            >
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                theme === 'dark' 
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600' 
                  : 'bg-gradient-to-r from-blue-600 to-purple-600'
              }`}></div>
              <div className="relative flex items-center justify-center space-x-2">
                <Play className={`w-5 h-5 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Start 60-Second Reset</span>
              </div>
              
              {/* Floating particles */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
              </div>
            </Button>
          </div>
        ) : (
          /* Active Session Screen */
          <div className="space-y-6">
            {/* Timer Display */}
            <div className="text-center">
              <div className={`text-4xl font-mono font-bold ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'} mb-2`}>
                {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
              </div>
              <p className={`text-sm ${theme === 'dark' ? 'text-black/70' : 'text-white/70'}`}>
                Time remaining
              </p>
            </div>

            {/* Breathing Visualizer */}
            <div className="border-t border-white/20 pt-4">
                              <SmoothBreathingFill
                  inhaleDuration={4}
                  holdDuration={7}
                  exhaleDuration={8}
                  duration={60}
                  isActive={isActive}
                  onPhaseChange={(phase) => console.log('Breathing phase:', phase)}
                  showControls={true}
                  onPause={() => setIsActive(false)}
                  onReset={() => {
                    setIsActive(false);
                    setTimeout(() => setIsActive(true), 100);
                  }}
                />
            </div>

            {/* Affirmation */}
            <div className="text-center p-4 rounded-lg bg-white/5 border border-white/10">
              <Heart className={`w-6 h-6 mx-auto mb-2 ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`} />
              <p className={`text-sm italic ${theme === 'dark' ? 'text-black/80' : 'text-white/80'}`}>
                "{currentAffirmation}"
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuickMicroMeditation;
