import React from 'react';

interface ParticleEffectsProps {
  children?: React.ReactNode;
  onInteraction?: (effectType: string) => void;
}

export const ParticleEffects: React.FC<ParticleEffectsProps> = ({ children, onInteraction }) => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {/* Simple particle effects - can be enhanced later */}
      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-cyan-400 rounded-full opacity-30 animate-pulse" />
      <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-blue-400 rounded-full opacity-40 animate-pulse" />
      <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-purple-400 rounded-full opacity-25 animate-pulse" />
      {children}
    </div>
  );
}; 