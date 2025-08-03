import React from 'react';

interface MindTideLogoProps {
  width?: number;
  height?: number;
  className?: string;
}

const MindTideLogo: React.FC<MindTideLogoProps> = ({ 
  width = 196, 
  height = 196, 
  className = "" 
}) => {
  return (
    <div 
      className={`rounded-2xl overflow-hidden flex items-center justify-center ${className}`}
      style={{ 
        width: width, 
        height: height,
        borderRadius: '16px',
        boxShadow: '0 0 20px rgba(147, 51, 234, 0.6), 0 0 40px rgba(147, 51, 234, 0.3)',
        filter: 'drop-shadow(0 0 10px rgba(147, 51, 234, 0.4))',
        marginLeft: '0.6cm'
      }}
    >
      <img 
        src="/mindtide-logo.png"
        alt="MindTide Logo"
        width={width}
        height={height}
        style={{ 
          width: '100%', 
          height: '100%', 
          objectFit: 'cover',
          display: 'block'
        }}
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          console.error('❌ Logo not found at:', target.src);
          console.log('💡 Make sure mindtide-logo.png is in the public folder');
          // Show a simple text fallback
          target.style.display = 'none';
          const fallback = document.createElement('div');
          fallback.style.textAlign = 'center';
          fallback.style.padding = '20px';
          fallback.innerHTML = '<span style="color: #22D3EE; font-size: 24px; font-weight: bold;">Mind</span><span style="color: #A855F7; font-size: 24px; font-weight: bold;">Tide</span>';
          target.parentNode?.appendChild(fallback);
        }}
      />
    </div>
  );
};

export default MindTideLogo; 