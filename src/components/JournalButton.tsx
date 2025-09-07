import React from 'react';
import { Button } from '@/components/ui/button';
import { BookOpen, PenTool } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface JournalButtonProps {
  onClick: () => void;
}

const JournalButton: React.FC<JournalButtonProps> = ({ onClick }) => {
  const { theme } = useTheme();
  
  return (
    <Button
      onClick={onClick}
      className="btn-journal group relative overflow-hidden"
      size="mobile"
    >
                          <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                      theme === 'dark' 
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-600' 
                        : 'bg-gradient-to-r from-[#8A2BE2] to-[#FF00FF]'
                    }`}></div>
      <div className="relative flex items-center space-x-2">
        <BookOpen className={`w-5 h-5 group-hover:animate-pulse ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
        <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Open Journal</span>
        <PenTool className={`w-4 h-4 opacity-70 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
      </div>
      
      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
        <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
      </div>
    </Button>
  );
};

export default JournalButton; 