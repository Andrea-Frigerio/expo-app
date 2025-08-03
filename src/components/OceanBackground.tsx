import React, { useEffect, useState } from 'react';
import { useTheme } from '@/contexts/ThemeContext';

const OceanBackground: React.FC = () => {
  const { theme } = useTheme();
  const [isVisible, setIsVisible] = useState(false);

  // Beautiful theme colors with fallbacks
  const darkColors = {
    primary: 'linear-gradient(45deg, #0a0a1a, #0f1a2e, #1a2e3a, #0d2b36, #1a1a2e, #0a0a1a)',
    secondary: 'linear-gradient(135deg, #0a0a1a, #0f1a2e, #1a2e3a, #0d2b36, #0a0a1a)',
    tertiary: 'linear-gradient(90deg, #0d2b36, #1a2e3a, #0f1a2e, #1a2e3a, #0d2b36)',
    waveHighlight: 'from-cyan-800/20 via-transparent to-transparent',
    particles: 'bg-cyan-400'
  };

  const lightColors = {
    primary: 'linear-gradient(45deg, #1a1a2e, #16213e, #0f3460, #533483, #2d1b69, #1a1a2e)',
    secondary: 'linear-gradient(135deg, #0f0f23, #1a1a2e, #16213e, #0f3460, #533483, #0f0f23)',
    tertiary: 'linear-gradient(90deg, #0e7490, #0891b2, #06b6d4, #0891b2, #0e7490)',
    waveHighlight: 'from-cyan-600/10 via-transparent to-transparent',
    particles: 'bg-cyan-300'
  };

  const colors = theme === 'dark' ? darkColors : lightColors;

  // Lazy load animations to prevent performance issues
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  // Optimized particle count for better performance
  const particleCount = 4;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Primary tidal layer - main ocean currents */}
      <div 
        className="absolute inset-0"
        style={{
          background: colors.primary,
          backgroundSize: '300% 300%',
          animation: isVisible ? 'tidalFlow 20s ease-in-out infinite' : 'none',
        }}
      />
      
      {/* Secondary depth layer - deeper ocean currents */}
      <div 
        className="absolute inset-0 opacity-60"
        style={{
          background: colors.secondary,
          backgroundSize: '400% 400%',
          animation: isVisible ? 'deepCurrent 25s ease-in-out infinite' : 'none',
        }}
      />
      
      {/* Tertiary layer - surface ripples */}
      <div 
        className="absolute inset-0 opacity-40"
        style={{
          background: colors.tertiary,
          backgroundSize: '200% 200%',
          animation: isVisible ? 'surfaceRipples 15s ease-in-out infinite' : 'none',
        }}
      />
      
      {/* Optimized floating bioluminescent particles */}
      <div className="absolute inset-0">
        {[...Array(particleCount)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-1 h-1 ${colors.particles} rounded-full opacity-15`}
            style={{
              left: `${15 + i * 20}%`,
              top: `${25 + i * 10}%`,
              animation: isVisible ? `bioluminescent ${4 + i * 0.5}s ease-in-out infinite` : 'none',
              animationDelay: `${i * 1}s`,
            }}
          />
        ))}
      </div>
      
      {/* Subtle wave highlights */}
      <div 
        className={`absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t ${colors.waveHighlight}`}
        style={{
          animation: isVisible ? 'waveHighlights 12s ease-in-out infinite' : 'none',
        }}
      />
      
      {/* Optimized CSS animations with reduced complexity */}
      <style>{`
        /* Tidal Flow - Main ocean currents */
        @keyframes tidalFlow {
          0% { background-position: 0% 0%; }
          50% { background-position: 100% 100%; }
          100% { background-position: 0% 0%; }
        }
        
        /* Deep Current - Deeper ocean currents */
        @keyframes deepCurrent {
          0% { background-position: 100% 0%; }
          50% { background-position: 0% 100%; }
          100% { background-position: 100% 0%; }
        }
        
        /* Surface Ripples - Surface layer */
        @keyframes surfaceRipples {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        /* Bioluminescent particles */
        @keyframes bioluminescent {
          0%, 100% { opacity: 0.15; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.2); }
        }
        
        /* Wave highlights */
        @keyframes waveHighlights {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }
      `}</style>
    </div>
  );
};

export default OceanBackground; 