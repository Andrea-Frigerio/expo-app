import React, { useEffect, useRef } from 'react';
import { useTheme } from '@/contexts/ThemeContext';

const AnimatedBackground: React.FC = () => {
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle system
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
      color: string;
    }> = [];

    // Color palette based on theme
    const getColors = () => {
          if (theme === 'dark') {
      return [
        'rgba(0, 206, 209, 0.6)', // Cyan for dark mode (matches the gradient)
        'rgba(139, 92, 246, 0.4)', // Purple for dark mode
        'rgba(59, 130, 246, 0.3)', // Blue for dark mode
      ];
    } else {
      return [
        'rgba(6, 182, 212, 0.6)', // Cyan-400 for light mode (matches OceanBackground)
        'rgba(139, 92, 246, 0.4)', // Purple-400 for light mode (matches OceanBackground)
        'rgba(5, 150, 105, 0.3)', // Emerald-500 for light mode (matches OceanBackground)
      ];
    }
    };

    // Initialize particles
    const initParticles = () => {
      particles.length = 0;
      const colors = getColors();
      
      for (let i = 0; i < (theme === 'dark' ? 50 : 25); i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * (theme === 'dark' ? 0.5 : 0.2),
          vy: (Math.random() - 0.5) * (theme === 'dark' ? 0.5 : 0.2),
          size: Math.random() * (theme === 'dark' ? 3 : 1.5) + (theme === 'dark' ? 1 : 1),
          opacity: Math.random() * (theme === 'dark' ? 0.5 : 0.3) + (theme === 'dark' ? 0.1 : 0.15),
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }
    };

    // Update and draw particles
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update particles
      particles.forEach((particle, index) => {
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        // Draw particle
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.globalAlpha = particle.opacity;
        ctx.fill();

        // Draw connections between nearby particles
        particles.forEach((otherParticle, otherIndex) => {
          if (index === otherIndex) return;
          
          const dx = particle.x - otherParticle.x;
          const dy = particle.y - otherParticle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < (theme === 'dark' ? 100 : 80)) {
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(otherParticle.x, otherParticle.y);
            ctx.strokeStyle = particle.color;
            ctx.globalAlpha = (100 - distance) / 100 * (theme === 'dark' ? 0.1 : 0.08);
            ctx.lineWidth = theme === 'dark' ? 1 : 0.8;
            ctx.stroke();
          }
        });
      });

      // Reset global alpha
      ctx.globalAlpha = 1;

      animationRef.current = requestAnimationFrame(animate);
    };

    initParticles();
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: theme === 'dark' ? 0.3 : 0.15 }}
    />
  );
};

export default AnimatedBackground;
