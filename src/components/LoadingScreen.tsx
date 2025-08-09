import { motion } from 'framer-motion';
import { useMemo } from 'react';
import OceanLoader from '@/components/ui/OceanLoader';

interface LoadingScreenProps {
  message?: string;
  variant?: 'wave' | 'jellyfish' | 'tide';
  randomVariant?: boolean;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ 
  message = "Loading...",
  variant = 'wave',
  randomVariant = true
}) => {
  // Randomly select a variant when randomVariant is true
  const selectedVariant = useMemo(() => {
    if (!randomVariant) return variant;
    
    const variants: ('wave' | 'jellyfish' | 'tide')[] = ['wave', 'jellyfish', 'tide'];
    const randomIndex = Math.floor(Math.random() * variants.length);
    return variants[randomIndex];
  }, [variant, randomVariant]);

  // Dynamic messages based on the selected variant
  const variantMessages = {
    wave: "Riding the waves...",
    jellyfish: "Drifting through the depths...",
    tide: "Following the tide..."
  };

  const displayMessage = message === "Loading..." && randomVariant 
    ? variantMessages[selectedVariant] 
    : message;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50"
    >
      <div className="text-center space-y-6">
        <OceanLoader variant={selectedVariant} size="lg" />
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground text-lg"
        >
          {displayMessage}
        </motion.p>
      </div>
    </motion.div>
  );
};

export default LoadingScreen; 