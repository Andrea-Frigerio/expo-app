import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ButtonHTMLAttributes, forwardRef, useState } from 'react';

interface AnimatedButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'tide' | 'wave' | 'ocean' | 'default';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
}

const AnimatedButton = forwardRef<HTMLButtonElement, AnimatedButtonProps>(
  ({ variant = 'default', size = 'md', children, className, ...props }, ref) => {
    const [isPressed, setIsPressed] = useState(false);

    const variants = {
      tide: {
        initial: { scale: 1 },
        hover: { 
          scale: 1.05,
          boxShadow: "0 0 20px rgba(0, 206, 209, 0.4)"
        },
        tap: { scale: 0.95 }
      },
      wave: {
        initial: { scale: 1 },
        hover: { 
          scale: 1.03,
          boxShadow: "0 0 25px rgba(138, 43, 226, 0.5)"
        },
        tap: { scale: 0.97 }
      },
      ocean: {
        initial: { scale: 1 },
        hover: { 
          scale: 1.02,
          boxShadow: "0 0 30px rgba(255, 0, 255, 0.4)"
        },
        tap: { scale: 0.98 }
      },
      default: {
        initial: { scale: 1 },
        hover: { scale: 1.02 },
        tap: { scale: 0.98 }
      }
    };

    const buttonStyles = {
      tide: "bg-gradient-to-r from-mindTurquoise to-mindViolet text-white hover:from-mindViolet hover:to-mindTurquoise",
      wave: "bg-gradient-to-r from-mindViolet to-mindFuchsia text-white hover:from-mindFuchsia hover:to-mindViolet",
      ocean: "bg-gradient-to-r from-mindNavy to-mindTurquoise text-white hover:from-mindTurquoise hover:to-mindNavy",
      default: "bg-primary text-primary-foreground hover:bg-primary/90"
    };

    return (
      <motion.div
        variants={variants[variant]}
        initial="initial"
        whileHover="hover"
        whileTap="tap"
        className="relative overflow-hidden rounded-lg"
      >
        <Button
          ref={ref}
          variant="ghost"
          size={size}
          className={cn(
            "relative transition-all duration-300",
            buttonStyles[variant],
            className
          )}
          onMouseDown={() => setIsPressed(true)}
          onMouseUp={() => setIsPressed(false)}
          onMouseLeave={() => setIsPressed(false)}
          {...props}
        >
          {/* Ripple effect */}
          {isPressed && (
            <motion.div
              className="absolute inset-0 bg-white/20 rounded-lg"
              initial={{ scale: 0, opacity: 1 }}
              animate={{ scale: 2, opacity: 0 }}
              transition={{ duration: 0.6 }}
            />
          )}
          
          {/* Content */}
          <span className="relative z-10">{children}</span>
        </Button>
      </motion.div>
    );
  }
);

AnimatedButton.displayName = 'AnimatedButton';

export default AnimatedButton; 