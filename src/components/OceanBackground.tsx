import React, { useEffect, useState } from 'react';
import { useTheme } from '@/contexts/ThemeContext';

const OceanBackground: React.FC = () => {
  const { theme } = useTheme();
  const [isVisible, setIsVisible] = useState(false);

  // Dark blue sea colors for dark theme
  const darkColors = {
    primary: 'linear-gradient(45deg, #1e3a8a, #1e40af, #1d4ed8, #2563eb, #1d4ed8, #1e40af, #1e3a8a)',
    secondary: 'linear-gradient(135deg, #1e40af, #3730a3, #5b21b6, #7c3aed, #5b21b6, #3730a3, #1e40af)',
    tertiary: 'linear-gradient(90deg, #0f172a, #1e293b, #334155, #475569, #334155, #1e293b, #0f172a)',
    quaternary: 'linear-gradient(180deg, #1e3a8a, #1e40af, #1d4ed8, #2563eb, #1d4ed8, #1e40af, #1e3a8a)',
    waveHighlight: 'from-blue-400/30 via-transparent to-transparent',
    particles: 'bg-blue-300',
    bubbles: 'bg-blue-200'
  };

  const lightColors = {
    primary: 'linear-gradient(45deg, #06b6d4, #0891b2, #0e7490, #155e75, #0e7490, #0891b2, #06b6d4)',
    secondary: 'linear-gradient(135deg, #8b5cf6, #a855f7, #c084fc, #d8b4fe, #c084fc, #a855f7, #8b5cf6)',
    tertiary: 'linear-gradient(90deg, #059669, #047857, #065f46, #064e3b, #065f46, #047857, #059669)',
    quaternary: 'linear-gradient(180deg, #06b6d4, #0891b2, #0e7490, #155e75, #0e7490, #0891b2, #06b6d4)',
    waveHighlight: 'from-cyan-300/20 via-transparent to-transparent',
    particles: 'bg-cyan-200',
    bubbles: 'bg-cyan-100'
  };

  const colors = theme === 'dark' ? darkColors : lightColors;

  // Lazy load animations to prevent performance issues
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  // Increased particle and bubble count for more dynamic effect
  const particleCount = 8;
  const bubbleCount = 12;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Primary tidal layer - main ocean currents with turquoise */}
      <div 
        className="absolute inset-0"
        style={{
          background: colors.primary,
          backgroundSize: '300% 300%',
          animation: isVisible ? 'tidalFlow 20s ease-in-out infinite' : 'none',
        }}
      />
      
      {/* Secondary depth layer - purple currents */}
      <div 
        className="absolute inset-0 opacity-50"
        style={{
          background: colors.secondary,
          backgroundSize: '400% 400%',
          animation: isVisible ? 'deepCurrent 25s ease-in-out infinite' : 'none',
        }}
      />
      
      {/* Tertiary layer - green surface ripples */}
      <div 
        className="absolute inset-0 opacity-40"
        style={{
          background: colors.tertiary,
          backgroundSize: '200% 200%',
          animation: isVisible ? 'surfaceRipples 15s ease-in-out infinite' : 'none',
        }}
      />
      
      {/* Quaternary layer - blue vertical currents */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: colors.quaternary,
          backgroundSize: '250% 250%',
          animation: isVisible ? 'verticalCurrents 18s ease-in-out infinite' : 'none',
        }}
      />
      
      {/* Enhanced floating bioluminescent particles */}
      <div className="absolute inset-0">
        {[...Array(particleCount)].map((_, i) => (
          <div
            key={`particle-${i}`}
            className={`absolute w-1 h-1 ${colors.particles} rounded-full opacity-20`}
            style={{
              left: `${10 + i * 12}%`,
              top: `${20 + i * 8}%`,
              animation: isVisible ? `bioluminescent ${3 + i * 0.3}s ease-in-out infinite` : 'none',
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
      </div>
      
      {/* Floating bubbles with different sizes */}
      <div className="absolute inset-0">
        {[...Array(bubbleCount)].map((_, i) => (
          <div
            key={`bubble-${i}`}
            className={`absolute ${colors.bubbles} rounded-full opacity-30`}
            style={{
              width: `${4 + (i % 3) * 2}px`,
              height: `${4 + (i % 3) * 2}px`,
              left: `${5 + i * 8}%`,
              top: `${80 + (i % 4) * 5}%`,
              animation: isVisible ? `bubbleFloat ${6 + i * 0.4}s ease-in-out infinite` : 'none',
              animationDelay: `${i * 0.8}s`,
            }}
          />
        ))}
      </div>
      
      {/* Wave highlights with enhanced gradient */}
      <div 
        className={`absolute bottom-0 left-0 w-full h-60 bg-gradient-to-t ${colors.waveHighlight}`}
        style={{
          animation: isVisible ? 'waveHighlights 12s ease-in-out infinite' : 'none',
        }}
      />
      
      {/* Additional wave layer for more depth */}
      <div 
        className={`absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-purple-400/20 via-transparent to-transparent`}
        style={{
          animation: isVisible ? 'purpleWave 15s ease-in-out infinite' : 'none',
        }}
      />
      
      {/* Enhanced CSS animations */}
      <style>{`
        /* Tidal Flow - Main ocean currents */
        @keyframes tidalFlow {
          0% { background-position: 0% 0%; }
          25% { background-position: 100% 0%; }
          50% { background-position: 100% 100%; }
          75% { background-position: 0% 100%; }
          100% { background-position: 0% 0%; }
        }
        
        /* Deep Current - Purple currents */
        @keyframes deepCurrent {
          0% { background-position: 100% 0%; }
          25% { background-position: 0% 0%; }
          50% { background-position: 0% 100%; }
          75% { background-position: 100% 100%; }
          100% { background-position: 100% 0%; }
        }
        
        /* Surface Ripples - Green surface layer */
        @keyframes surfaceRipples {
          0% { background-position: 0% 50%; }
          25% { background-position: 100% 50%; }
          50% { background-position: 100% 0%; }
          75% { background-position: 0% 0%; }
          100% { background-position: 0% 50%; }
        }
        
        /* Vertical Currents - Blue vertical movement */
        @keyframes verticalCurrents {
          0% { background-position: 50% 0%; }
          25% { background-position: 50% 100%; }
          50% { background-position: 0% 50%; }
          75% { background-position: 100% 50%; }
          100% { background-position: 50% 0%; }
        }
        
        /* Enhanced bioluminescent particles */
        @keyframes bioluminescent {
          0%, 100% { opacity: 0.2; transform: scale(1) translateY(0px); }
          25% { opacity: 0.5; transform: scale(1.3) translateY(-2px); }
          50% { opacity: 0.3; transform: scale(1.1) translateY(-1px); }
          75% { opacity: 0.6; transform: scale(1.4) translateY(-3px); }
        }
        
        /* Floating bubbles */
        @keyframes bubbleFloat {
          0%, 100% { 
            opacity: 0.3; 
            transform: translateY(0px) scale(1); 
          }
          25% { 
            opacity: 0.6; 
            transform: translateY(-10px) scale(1.1); 
          }
          50% { 
            opacity: 0.4; 
            transform: translateY(-20px) scale(1.2); 
          }
          75% { 
            opacity: 0.7; 
            transform: translateY(-15px) scale(1.05); 
          }
        }
        
        /* Enhanced wave highlights */
        @keyframes waveHighlights {
          0%, 100% { opacity: 0.3; transform: translateY(0px); }
          25% { opacity: 0.6; transform: translateY(-5px); }
          50% { opacity: 0.4; transform: translateY(-10px); }
          75% { opacity: 0.7; transform: translateY(-3px); }
        }
        
        /* Purple wave layer */
        @keyframes purpleWave {
          0%, 100% { opacity: 0.2; }
          25% { opacity: 0.4; }
          50% { opacity: 0.3; }
          75% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
};

export default OceanBackground; 