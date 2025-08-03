import React from 'react';

interface TideAnimationProps {
  tideStatus?: string;
  className?: string;
}

export const TideAnimation: React.FC<TideAnimationProps> = ({ tideStatus, className }) => {
  return (
    <div className={`w-full h-full ${className || ''}`}>
      <div className="w-full h-full bg-gradient-to-t from-cyan-500/20 to-transparent animate-pulse" />
    </div>
  );
}; 