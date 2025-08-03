import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface AnimatedCardProps {
  children: ReactNode;
  className?: string;
  header?: ReactNode;
  footer?: ReactNode;
  title?: string;
  description?: string;
  variant?: 'default' | 'ocean' | 'wave' | 'tide';
}

export const AnimatedCard: React.FC<AnimatedCardProps> = ({
  children,
  className,
  header,
  footer,
  title,
  description,
  variant = 'default'
}) => {
  const variants = {
    default: {
      initial: { scale: 1, y: 0 },
      hover: { 
        scale: 1.02, 
        y: -4,
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)"
      }
    },
    ocean: {
      initial: { scale: 1, y: 0 },
      hover: { 
        scale: 1.03, 
        y: -6,
        boxShadow: "0 25px 50px rgba(0, 206, 209, 0.15)"
      }
    },
    wave: {
      initial: { scale: 1, y: 0 },
      hover: { 
        scale: 1.02, 
        y: -4,
        boxShadow: "0 20px 40px rgba(138, 43, 226, 0.15)"
      }
    },
    tide: {
      initial: { scale: 1, y: 0 },
      hover: { 
        scale: 1.04, 
        y: -8,
        boxShadow: "0 30px 60px rgba(255, 0, 255, 0.15)"
      }
    }
  };

  const cardStyles = {
    default: "bg-card/50 backdrop-blur-xl border border-border/30",
    ocean: "bg-gradient-to-br from-mindTurquoise/10 to-mindViolet/10 backdrop-blur-xl border border-mindTurquoise/20",
    wave: "bg-gradient-to-br from-mindViolet/10 to-mindFuchsia/10 backdrop-blur-xl border border-mindViolet/20",
    tide: "bg-gradient-to-br from-mindFuchsia/10 to-mindTurquoise/10 backdrop-blur-xl border border-mindFuchsia/20"
  };

  return (
    <motion.div
      variants={variants[variant]}
      initial="initial"
      whileHover="hover"
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={cn("rounded-2xl overflow-hidden", className)}
    >
      <Card className={cn(
        "h-full transition-all duration-300",
        cardStyles[variant]
      )}>
        {header && (
          <CardHeader className="pb-3">
            {header}
          </CardHeader>
        )}
        
        {title && (
          <CardHeader className="pb-3">
            <CardTitle className="text-xl font-bold text-foreground">
              {title}
            </CardTitle>
            {description && (
              <CardDescription className="text-muted-foreground">
                {description}
              </CardDescription>
            )}
          </CardHeader>
        )}
        
        <CardContent className="flex-1">
          {children}
        </CardContent>
        
        {footer && (
          <CardFooter className="pt-3">
            {footer}
          </CardFooter>
        )}
      </Card>
    </motion.div>
  );
};

export default AnimatedCard; 