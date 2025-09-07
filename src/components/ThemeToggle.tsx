import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';

interface ThemeToggleProps {
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ 
  className,
  size = 'md'
}) => {
  const { theme, toggleTheme } = useTheme();

  const sizeClasses = {
    xs: 'w-2 h-2',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  };

  const iconSize = {
    xs: 8,
    sm: 16,
    md: 20,
    lg: 24
  };

  return (
    <Button
      onClick={toggleTheme}
      variant="ghost"
      className={`theme-toggle transition-colors ${sizeClasses[size]} ${
        theme === 'dark' 
          ? 'bg-cyan-400 hover:bg-cyan-500' 
          : 'bg-purple-500 hover:bg-purple-600'
      } ${className || ''}`}
    >
      {theme === 'dark' ? (
        <Sun size={iconSize[size]} className="text-purple-600" />
      ) : (
        <Moon size={iconSize[size]} className="text-cyan-400" />
      )}
    </Button>
  );
};

export default ThemeToggle; 