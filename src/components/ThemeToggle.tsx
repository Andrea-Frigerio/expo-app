import { motion } from 'framer-motion';
import { Moon, Sun, Waves } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ThemeToggleProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ 
  className,
  size = 'md'
}) => {
  const { theme, toggleTheme } = useTheme();

  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  };

  const iconSize = {
    sm: 16,
    md: 20,
    lg: 24
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn("relative", className)}
    >
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleTheme}
        className={cn(
          "relative overflow-hidden transition-all duration-300",
          sizeClasses[size],
          theme === 'dark' ? "bg-card/50 backdrop-blur-sm border border-border/30" : "bg-mindViolet backdrop-blur-sm border border-mindViolet",
          theme === 'dark' ? "hover:bg-card/70 hover:border-mindTurquoise/50" : "hover:bg-mindViolet/90 hover:border-mindViolet",
          "focus:ring-2 focus:ring-mindTurquoise/50 focus:ring-offset-2 focus:ring-offset-background",
          "shadow-[0_0_15px_rgba(0,206,209,0.4)] hover:shadow-[0_0_20px_rgba(0,206,209,0.6)]"
        )}
      >
        <motion.div
          key={theme}
          initial={{ rotate: -90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: 90, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="absolute inset-0 flex items-center justify-center"
        >
          {theme === 'dark' ? (
            <Sun size={iconSize[size]} className="text-mindTurquoise" />
          ) : (
            <Moon size={iconSize[size]} className="text-mindTurquoise" />
          )}
        </motion.div>
        
        {/* Ocean wave effect */}
        <motion.div
          className="absolute inset-0 opacity-20"
          animate={{
            background: theme === 'dark' 
              ? "linear-gradient(45deg, transparent 30%, rgba(0, 206, 209, 0.3) 50%, transparent 70%)"
              : "linear-gradient(45deg, transparent 30%, rgba(138, 43, 226, 0.3) 50%, transparent 70%)"
          }}
          transition={{ duration: 0.3 }}
        />
      </Button>
    </motion.div>
  );
};

export default ThemeToggle; 