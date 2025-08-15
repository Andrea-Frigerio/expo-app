import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Play, Timer, ArrowLeft, CheckCircle, Wind } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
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
}

const MeditationTool: React.FC = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [selectedTime, setSelectedTime] = useState<number | null>(null);
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [isComplete, setIsComplete] = useState(false);
  const [selectedBreathingPattern, setSelectedBreathingPattern] = useState<BreathingPattern>('4-7-8');
  
  const startAudioRef = useRef<HTMLAudioElement | null>(null);
  const endAudioRef = useRef<HTMLAudioElement | null>(null);

  // Breathing pattern configurations
  const breathingPatterns: Record<BreathingPattern, BreathingPatternConfig> = {
    '4-7-8': {
      name: '4-7-8 Breathing',
      description: 'Inhale 4s, Hold 7s, Exhale 8s',
      inhale: 4,
      hold: 7,
      exhale: 8
    },
    'box': {
      name: 'Box Breathing',
      description: 'Inhale 4s, Hold 4s, Exhale 4s, Hold 4s',
      inhale: 4,
      hold: 4,
      exhale: 4
    },
    'calm': {
      name: 'Calm Focus',
      description: 'Inhale 5s, Exhale 5s',
      inhale: 5,
      hold: 0,
      exhale: 5
    }
  };

  const currentBreathingConfig = breathingPatterns[selectedBreathingPattern];

  // Initialize audio elements
  useEffect(() => {
    startAudioRef.current = new Audio('/sounds/gongstart.mp3');
    endAudioRef.current = new Audio('/sounds/gongstop.mp3');
    
    startAudioRef.current.volume = 0.7;
    endAudioRef.current.volume = 0.7;
  }, []);

  // Timer countdown effect
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isActive && !isPaused && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prevTime) => {
          if (prevTime <= 1) {
            setIsActive(false);
            setIsComplete(true);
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
      if (interval) clearInterval(interval);
    };
  }, [isActive, isPaused, timeLeft]);

  const handleTimeSelect = (minutes: number) => {
    setSelectedTime(minutes);
  };

  const handleBreathingPatternSelect = (pattern: BreathingPattern) => {
    setSelectedBreathingPattern(pattern);
  };

  const handleStartSession = () => {
    if (selectedTime) {
      setIsActive(true);
      setIsPaused(false);
      setTimeLeft(selectedTime * 60);
      // Play start sound
      if (startAudioRef.current) {
        startAudioRef.current.play().catch(console.error);
      }
    }
  };

  const handleStopSession = () => {
    setIsActive(false);
    setIsPaused(false);
    setTimeLeft(0);
    setSelectedTime(null);
    
    // Stop the gong start sound immediately
    if (startAudioRef.current) {
      startAudioRef.current.pause();
      startAudioRef.current.currentTime = 0;
    }
  };

  const handleReturnToDashboard = () => {
    navigate('/dashboard');
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const timeOptions = [5, 10, 15, 20];

  if (isComplete) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative">
        {/* Sound Toggle and Theme Toggle - Top Right */}
        <div className="absolute top-4 right-4 z-10 flex items-center space-x-3">
          <ThemeToggle />
          <EdgeCompatibleSoundManager />
        </div>
        
        {/* Calming Text Above Card */}
        <div className="absolute top-20 left-1/2 transform -translate-x-1/2 text-center px-8 md:px-16 lg:px-24">
          <p className={`text-3xl md:text-4xl lg:text-5xl font-serif italic tracking-wider whitespace-nowrap ${theme === 'dark' ? 'text-cyan-300/90' : 'text-mindTurquoise/90'}`} style={{ fontFamily: 'Georgia, serif' }}>
            Calm mind, gentle tide, endless flow
          </p>
        </div>
        
        <Card className={`w-full max-w-2xl bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_20px_rgba(0,206,209,0.5)]' : 'hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)]'} hover:scale-[1.02] transform`}>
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
                <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Return to Dashboard</span>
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
        <div className="absolute top-4 right-4 z-10 flex items-center space-x-3">
          <ThemeToggle />
          <EdgeCompatibleSoundManager />
        </div>
        
        <Card className={`w-full max-w-4xl bg-white/10 backdrop-blur-sm border-white/20 transition-all duration-300 ${theme === 'dark' ? 'animate-glow-turquoise shadow-[0_0_20px_rgba(0,206,209,0.5)]' : 'animate-glow-purple shadow-[0_0_30px_rgba(139,92,246,0.75)]'}`}>
          <CardHeader className="text-center">
            <CardTitle className={`text-2xl font-bold ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`}>
              Meditation in Progress
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <div className="mb-6">
              <div className={`text-6xl md:text-8xl font-mono font-bold ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'} animate-pulse`}>
                {formatTime(timeLeft)}
              </div>
            </div>
            <p className={`text-lg mb-6 ${theme === 'dark' ? 'text-black/70' : 'text-white'}`}>
              Focus on your breath and find your center
            </p>
            
            {/* Breathing Pattern Display */}
            <div className="mb-4 p-4 rounded-lg bg-white/10 border border-white/20">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <Wind className={`w-4 h-4 ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`} />
                <span className={`text-sm font-medium ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`}>
                  {currentBreathingConfig.name}
                </span>
              </div>
              <p className={`text-xs ${theme === 'dark' ? 'text-black/60' : 'text-white/60'}`}>
                {currentBreathingConfig.description}
              </p>
            </div>
            
            {/* Breathing Visualizer */}
            <div className="mb-6 p-6 rounded-lg bg-white/5 border border-white/10">
              <div className="flex items-center justify-center space-x-2 mb-4">
                <Wind className={`w-5 h-5 ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`} />
                <span className={`text-sm font-medium ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`}>
                  Breathing Guide
                </span>
              </div>
              <div className="flex justify-center mb-4">
                <SmoothBreathingFill 
                  inhaleDuration={currentBreathingConfig.inhale}
                  holdDuration={currentBreathingConfig.hold}
                  exhaleDuration={currentBreathingConfig.exhale}
                  duration={selectedTime * 60}
                  isActive={isActive && !isPaused}
                  onPhaseChange={(phase) => console.log('Breathing phase:', phase)}
                  showControls={false}
                />
              </div>
            </div>
            
            {/* Control Buttons Row */}
            <div className="flex justify-center space-x-4">
              {/* Pause/Resume Button */}
              <Button
                onClick={() => setIsPaused(!isPaused)}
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
                  setTimeLeft(selectedTime * 60);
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
                  <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Stop Session</span>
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

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative">
      {/* Sound Toggle and Theme Toggle - Top Right */}
      <div className="absolute top-4 right-4 z-10 flex items-center space-x-3">
        <EdgeCompatibleSoundManager />
        <ThemeToggle />
      </div>
      
      {/* Calming Text Above Card */}
      <div className="absolute top-20 left-1/2 transform -translate-x-1/2 text-center px-8 md:px-16 lg:px-24">
        <p className={`text-3xl md:text-4xl lg:text-5xl font-serif italic tracking-wider whitespace-nowrap ${theme === 'dark' ? 'text-cyan-300/90' : 'text-mindTurquoise/90'}`} style={{ fontFamily: 'Georgia, serif' }}>
          Calm mind, gentle tide, endless flow
        </p>
      </div>
      
      <Card className={`w-full max-w-2xl bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_20px_rgba(0,206,209,0.5)]' : 'hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)]'} hover:scale-[1.02] transform`}>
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
            <div className="flex justify-center space-x-2">
              {Object.entries(breathingPatterns).map(([key, pattern]) => (
                <Button
                  key={key}
                  onClick={() => handleBreathingPatternSelect(key as BreathingPattern)}
                  disabled={isActive}
                  className={`px-3 py-2 text-sm transition-all duration-300 ${
                    selectedBreathingPattern === key
                      ? 'btn-journal'
                      : `border ${theme === 'dark' ? 'border-cyan-400/50 text-cyan-400' : 'border-mindTurquoise/50 text-mindTurquoise'} hover:border-current`
                  }`}
                >
                  {pattern.name === '4-7-8' ? '4-7-8' : pattern.name === 'Box Breathing' ? 'Box' : 'Calm'}
                </Button>
              ))}
            </div>
            <p className={`text-xs text-center ${theme === 'dark' ? 'text-black/60' : 'text-white/60'}`}>
              {currentBreathingConfig.description}
            </p>
          </div>

          {/* Time Selection Buttons */}
          <div className="space-y-3">
            <h3 className={`text-lg font-semibold text-center ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`}>
              Choose Session Duration
            </h3>
            <div className="grid grid-cols-4 gap-4">
              {timeOptions.map((minutes) => (
                <Button
                  key={minutes}
                  onClick={() => handleTimeSelect(minutes)}
                  className={`h-16 text-lg font-semibold transition-all duration-300 btn-journal group relative overflow-hidden ${
                    selectedTime === minutes ? 'ring-2 ring-white/50' : ''
                  }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative flex items-center justify-center">
                    <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>{minutes} min</span>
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

          {/* Start Session Button */}
          <Button
            onClick={handleStartSession}
            disabled={!selectedTime}
            className={`w-full h-14 text-lg font-semibold transition-all duration-300 ${
              selectedTime
                ? 'btn-journal group relative overflow-hidden'
                : 'opacity-50 cursor-not-allowed bg-gray-400'
            }`}
          >
            {selectedTime && (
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
                <span>Select a time first</span>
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
