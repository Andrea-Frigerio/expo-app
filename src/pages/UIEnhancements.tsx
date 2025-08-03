import { motion } from 'framer-motion';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import OceanLoader from '@/components/ui/OceanLoader';
import AnimatedButton from '@/components/ui/AnimatedButton';
import AnimatedCard from '@/components/ui/AnimatedCard';
import { useTheme } from '@/contexts/ThemeContext';
import { 
  Waves, 
  Zap, 
  Sparkles, 
  Palette, 
  Moon, 
  Sun,
  ArrowLeft,
  Play,
  Pause,
  RotateCcw
} from 'lucide-react';

const UIEnhancements = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [loaderVariant, setLoaderVariant] = useState<'wave' | 'jellyfish' | 'tide'>('wave');

  const handleLoadingDemo = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 3000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container mx-auto px-6 py-8"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">
            <span className="text-mindTurquoise">Ocean</span>
            <span className="text-mindViolet"> UI/UX</span>
            <span className="text-mindFuchsia"> Enhancements</span>
          </h1>
          <p className="text-white text-lg max-w-2xl mx-auto">
            Experience the smooth animations, micro-interactions, and ocean-themed design elements
          </p>
        </motion.div>

        {/* Back Button */}
        <motion.div variants={itemVariants} className="mb-8">
          <AnimatedButton 
            variant="ocean" 
            className="flex items-center space-x-2 px-4 py-2 min-w-fit"
            onClick={() => navigate('/')}
            disabled={isLoading}
          >
            <ArrowLeft size={16} />
            <span className="whitespace-nowrap">Back to Home</span>
          </AnimatedButton>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Theme Toggle Demo */}
          <motion.div variants={itemVariants}>
            <AnimatedCard
              variant="ocean"
              title="Theme Toggle"
              description="Switch between dark and light ocean themes"
            >
              <div className="flex flex-col items-center space-y-4">
                <div className="flex items-center space-x-2">
                  <Moon className="text-mindViolet" />
                  <span className="text-sm text-muted-foreground">Current: {theme}</span>
                  <Sun className="text-mindTurquoise" />
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-2">
                    The theme toggle is available in the navbar
                  </p>
                  <div className="w-8 h-8 bg-gradient-to-r from-mindTurquoise to-mindViolet rounded-full animate-pulse-slow" />
                </div>
              </div>
            </AnimatedCard>
          </motion.div>

          {/* Loading Animations */}
          <motion.div variants={itemVariants}>
            <AnimatedCard
              variant="wave"
              title="Ocean Loaders"
              description="Beautiful ocean-themed loading animations"
            >
              <div className="flex flex-col items-center space-y-4">
                <div className="flex space-x-4">
                  <div className="text-center">
                    <OceanLoader variant="wave" size="sm" />
                    <p className="text-xs text-muted-foreground mt-2">Wave</p>
                  </div>
                  <div className="text-center">
                    <OceanLoader variant="jellyfish" size="sm" />
                    <p className="text-xs text-muted-foreground mt-2">Jellyfish</p>
                  </div>
                  <div className="text-center">
                    <OceanLoader variant="tide" size="sm" />
                    <p className="text-xs text-muted-foreground mt-2">Tide</p>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <button
                    onClick={() => setLoaderVariant('wave')}
                    className={`px-2 py-1 text-xs rounded ${
                      loaderVariant === 'wave' 
                        ? 'bg-mindTurquoise text-white' 
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    Wave
                  </button>
                  <button
                    onClick={() => setLoaderVariant('jellyfish')}
                    className={`px-2 py-1 text-xs rounded ${
                      loaderVariant === 'jellyfish' 
                        ? 'bg-mindViolet text-white' 
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    Jellyfish
                  </button>
                  <button
                    onClick={() => setLoaderVariant('tide')}
                    className={`px-2 py-1 text-xs rounded ${
                      loaderVariant === 'tide' 
                        ? 'bg-mindFuchsia text-white' 
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    Tide
                  </button>
                </div>

                <AnimatedButton
                  variant="tide"
                  onClick={handleLoadingDemo}
                  disabled={isLoading}
                  className="w-full"
                >
                  {isLoading ? (
                    <div className="flex items-center space-x-2">
                      <OceanLoader variant={loaderVariant} size="sm" />
                      <span>Loading...</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <Play size={16} />
                      <span>Demo Loading</span>
                    </div>
                  )}
                </AnimatedButton>
              </div>
            </AnimatedCard>
          </motion.div>

          {/* Animated Buttons */}
          <motion.div variants={itemVariants}>
            <AnimatedCard
              variant="tide"
              title="Animated Buttons"
              description="Interactive buttons with ocean-themed effects"
            >
              <div className="flex flex-col space-y-3">
                <AnimatedButton variant="tide" className="w-full">
                  <div className="flex items-center space-x-2">
                    <Waves size={16} />
                    <span>Tide Button</span>
                  </div>
                </AnimatedButton>
                
                <AnimatedButton variant="wave" className="w-full">
                  <div className="flex items-center space-x-2">
                    <Sparkles size={16} />
                    <span>Wave Button</span>
                  </div>
                </AnimatedButton>
                
                <AnimatedButton variant="ocean" className="w-full">
                  <div className="flex items-center space-x-2">
                    <Zap size={16} />
                    <span>Ocean Button</span>
                  </div>
                </AnimatedButton>
              </div>
            </AnimatedCard>
          </motion.div>

          {/* Micro-interactions */}
          <motion.div variants={itemVariants}>
            <AnimatedCard
              variant="ocean"
              title="Micro-interactions"
              description="Subtle animations and hover effects"
            >
              <div className="space-y-4">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-4 bg-gradient-to-r from-mindTurquoise/20 to-mindViolet/20 rounded-lg border border-mindTurquoise/30 cursor-pointer"
                >
                  <p className="text-center text-sm">Hover me for scale effect</p>
                </motion.div>
                
                <motion.div
                  whileHover={{ 
                    boxShadow: "0 0 20px rgba(255, 0, 255, 0.3)",
                    borderColor: "hsl(300 100% 50% / 0.5)"
                  }}
                  className="p-4 bg-gradient-to-r from-mindViolet/20 to-mindFuchsia/20 rounded-lg border border-mindViolet/30 cursor-pointer transition-all duration-300"
                >
                  <p className="text-center text-sm">Hover for glow effect</p>
                </motion.div>
              </div>
            </AnimatedCard>
          </motion.div>

          {/* Page Transitions */}
          <motion.div variants={itemVariants}>
            <AnimatedCard
              variant="wave"
              title="Page Transitions"
              description="Smooth fade and slide transitions"
            >
              <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-gradient-to-r from-mindTurquoise to-mindViolet rounded-full animate-pulse-slow" />
                <p className="text-sm text-muted-foreground">
                  Navigate between pages to see smooth transitions
                </p>
                <div className="flex justify-center space-x-2">
                  <Link to="/">
                    <AnimatedButton variant="ocean" size="sm">
                      Home
                    </AnimatedButton>
                  </Link>
                  <Link to="/auth">
                    <AnimatedButton variant="wave" size="sm">
                      Auth
                    </AnimatedButton>
                  </Link>
                </div>
              </div>
            </AnimatedCard>
          </motion.div>

          {/* Color Palette */}
          <motion.div variants={itemVariants}>
            <AnimatedCard
              variant="tide"
              title="Ocean Color Palette"
              description="Consistent ocean-themed colors"
            >
              <div className="space-y-3">
                <div className="flex space-x-2">
                  <div className="w-8 h-8 bg-mindNavy rounded-full" />
                  <div className="w-8 h-8 bg-mindTurquoise rounded-full" />
                  <div className="w-8 h-8 bg-mindViolet rounded-full" />
                  <div className="w-8 h-8 bg-mindFuchsia rounded-full" />
                </div>
                <div className="text-xs space-y-1">
                  <p><span className="text-mindNavy">Navy</span> - Deep ocean depths</p>
                  <p><span className="text-mindTurquoise">Turquoise</span> - Crystal clear waters</p>
                  <p><span className="text-mindViolet">Violet</span> - Mysterious depths</p>
                  <p><span className="text-mindFuchsia">Fuchsia</span> - Coral accents</p>
                </div>
              </div>
            </AnimatedCard>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div variants={itemVariants} className="mt-12 text-center">
          <p className="text-muted-foreground">
            All animations are optimized for performance and accessibility
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default UIEnhancements; 