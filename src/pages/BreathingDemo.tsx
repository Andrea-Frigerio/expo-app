import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Play, Pause, RotateCcw, Wind } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import SmoothBreathingCircle from '@/components/SmoothBreathingCircle';
import { useNavigate } from 'react-router-dom';

const BreathingDemo = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [isActive, setIsActive] = useState(false);
  const [currentPattern, setCurrentPattern] = useState<'4-7-8' | 'box' | 'calm'>('4-7-8');
  const [currentPhase, setCurrentPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');

  const breathingPatterns = {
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

  const currentPatternConfig = breathingPatterns[currentPattern];

  const handleStart = () => {
    setIsActive(true);
  };

  const handleStop = () => {
    setIsActive(false);
  };

  const handleReset = () => {
    setIsActive(false);
    setTimeout(() => setIsActive(true), 100);
  };

  const handlePhaseChange = (phase: 'inhale' | 'hold' | 'exhale') => {
    setCurrentPhase(phase);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative">
      {/* Back to Dashboard Button */}
      <Button
        onClick={() => navigate('/dashboard')}
        variant="ghost"
        className={`absolute top-4 left-4 ${theme === 'dark' ? 'text-cyan-400 hover:text-cyan-300' : 'text-mindTurquoise hover:text-mindTurquoise/80'}`}
      >
        ← Back to Dashboard
      </Button>

      <div className="w-full max-w-4xl space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Wind className={`w-8 h-8 ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`} />
            <h1 className={`text-4xl font-bold ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`}>
              Smooth Breathing Circle
            </h1>
          </div>
          <p className={`text-lg ${theme === 'dark' ? 'text-black/70' : 'text-white/70'}`}>
            Experience fluid, continuous breathing animation with smooth color transitions
          </p>
        </div>

        {/* Pattern Selection */}
        <Card className={`bg-white/10 backdrop-blur-sm border-white/20 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_20px_rgba(0,206,209,0.5)]' : 'hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)]'} transition-all duration-300`}>
          <CardHeader className="text-center">
            <CardTitle className={`text-xl font-bold ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`}>
              Choose Your Breathing Pattern
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-center space-x-3">
              {Object.entries(breathingPatterns).map(([key, pattern]) => (
                <Button
                  key={key}
                  onClick={() => setCurrentPattern(key as '4-7-8' | 'box' | 'calm')}
                  disabled={isActive}
                  className={`px-4 py-2 transition-all duration-300 ${
                    currentPattern === key
                      ? 'btn-journal'
                      : `border ${theme === 'dark' ? 'border-cyan-400/50 text-cyan-400' : 'border-mindTurquoise/50 text-mindTurquoise'} hover:border-current`
                  }`}
                >
                  {pattern.name}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Breathing Circle */}
        <Card className={`bg-white/10 backdrop-blur-sm border-white/20 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_20px_rgba(0,206,209,0.5)]' : 'hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)]'} transition-all duration-300`}>
          <CardContent className="p-8">
            <div className="text-center mb-6">
              <h3 className={`text-2xl font-bold ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'} mb-2`}>
                {currentPatternConfig.name}
              </h3>
              <p className={`text-lg ${theme === 'dark' ? 'text-black/70' : 'text-white/70'}`}>
                {currentPatternConfig.description}
              </p>
            </div>
            
            <SmoothBreathingCircle
              inhaleDuration={currentPatternConfig.inhale}
              holdDuration={currentPatternConfig.hold}
              exhaleDuration={currentPatternConfig.exhale}
              isActive={isActive}
              onPhaseChange={handlePhaseChange}
            />
          </CardContent>
        </Card>

        {/* Controls */}
        <Card className={`bg-white/10 backdrop-blur-sm border-white/20 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_20px_rgba(0,206,209,0.5)]' : 'hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)]'} transition-all duration-300`}>
          <CardContent className="p-6">
            <div className="flex justify-center space-x-4">
              {!isActive ? (
                <Button
                  onClick={handleStart}
                  className="btn-journal group relative overflow-hidden"
                >
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                    theme === 'dark' 
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600' 
                      : 'bg-gradient-to-r from-blue-600 to-purple-600'
                  }`}></div>
                  <div className="relative flex items-center space-x-2">
                    <Play className={`w-5 h-5 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                    <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Start Breathing</span>
                  </div>
                </Button>
              ) : (
                <>
                  <Button
                    onClick={handleStop}
                    className="btn-journal group relative overflow-hidden"
                  >
                    <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                      theme === 'dark' 
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-600' 
                        : 'bg-gradient-to-r from-blue-600 to-purple-600'
                    }`}></div>
                    <div className="relative flex items-center space-x-2">
                      <Pause className={`w-5 h-5 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                      <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Pause</span>
                    </div>
                  </Button>
                  <Button
                    onClick={handleReset}
                    className="btn-journal group relative overflow-hidden"
                  >
                    <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                      theme === 'dark' 
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-600' 
                        : 'bg-gradient-to-r from-blue-600 to-purple-600'
                    }`}></div>
                    <div className="relative flex items-center space-x-2">
                      <RotateCcw className={`w-5 h-5 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                      <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Reset</span>
                    </div>
                  </Button>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className={`bg-white/10 backdrop-blur-sm border-white/20 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_20px_rgba(0,206,209,0.5)]' : 'hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)]'} transition-all duration-300`}>
            <CardContent className="p-4 text-center">
              <div className={`w-12 h-12 mx-auto mb-3 rounded-full ${theme === 'dark' ? 'bg-cyan-400/20' : 'bg-mindTurquoise/20'} flex items-center justify-center`}>
                <Wind className={`w-6 h-6 ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`} />
              </div>
              <h3 className={`font-semibold ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`}>Smooth Animation</h3>
              <p className={`text-sm ${theme === 'dark' ? 'text-black/70' : 'text-white/70'}`}>
                Continuous, fluid motion with easing functions
              </p>
            </CardContent>
          </Card>

          <Card className={`bg-white/10 backdrop-blur-sm border-white/20 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_20px_rgba(0,206,209,0.5)]' : 'hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)]'} transition-all duration-300`}>
            <CardContent className="p-4 text-center">
              <div className={`w-12 h-12 mx-auto mb-3 rounded-full ${theme === 'dark' ? 'bg-cyan-400/20' : 'bg-mindTurquoise/20'} flex items-center justify-center`}>
                <div className={`w-6 h-6 rounded-full ${theme === 'dark' ? 'bg-cyan-400' : 'bg-mindTurquoise'}`} />
              </div>
              <h3 className={`font-semibold ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`}>Color Transitions</h3>
              <p className={`text-sm ${theme === 'dark' ? 'text-black/70' : 'text-white/70'}`}>
                Smooth purple color interpolation
              </p>
            </CardContent>
          </Card>

          <Card className={`bg-white/10 backdrop-blur-sm border-white/20 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_20px_rgba(0,206,209,0.5)]' : 'hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)]'} transition-all duration-300`}>
            <CardContent className="p-4 text-center">
              <div className={`w-12 h-12 mx-auto mb-3 rounded-full ${theme === 'dark' ? 'bg-cyan-400/20' : 'bg-mindTurquoise/20'} flex items-center justify-center`}>
                <div className={`w-6 h-6 rounded-full ${theme === 'dark' ? 'bg-cyan-400' : 'bg-mindTurquoise'}`} />
              </div>
              <h3 className={`font-semibold ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`}>Theme Support</h3>
              <p className={`text-sm ${theme === 'dark' ? 'text-black/70' : 'text-white/70'}`}>
                Adapts to light/dark themes
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default BreathingDemo;
