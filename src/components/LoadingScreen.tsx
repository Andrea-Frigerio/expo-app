import { motion } from 'framer-motion';
import OceanLoader from '@/components/ui/OceanLoader';

interface LoadingScreenProps {
  message?: string;
  variant?: 'wave' | 'jellyfish' | 'tide';
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ 
  message = "Loading...",
  variant = 'wave'
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50"
    >
      <div className="text-center space-y-6">
        <OceanLoader variant={variant} size="lg" />
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground text-lg"
        >
          {message}
        </motion.p>
      </div>
    </motion.div>
  );
};

export default LoadingScreen; 