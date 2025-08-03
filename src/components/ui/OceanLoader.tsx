import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface OceanLoaderProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'wave' | 'jellyfish' | 'tide';
  className?: string;
}

export const OceanLoader: React.FC<OceanLoaderProps> = ({ 
  size = 'md', 
  variant = 'wave',
  className 
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  };

  const WaveLoader = () => (
    <div className={cn('relative', sizeClasses[size], className)}>
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-mindTurquoise"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.8, 0.3],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-mindViolet"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.8, 0.3, 0.8],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5
        }}
      />
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-mindFuchsia"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.5, 0.9, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />
    </div>
  );

  const JellyfishLoader = () => (
    <div className={cn('relative', sizeClasses[size], className)}>
      <motion.div
        className="absolute inset-0 flex flex-col items-center"
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        {/* Jellyfish body */}
        <motion.div
          className="w-3/4 h-3/4 rounded-full bg-gradient-to-b from-mindTurquoise/60 to-mindViolet/60"
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        {/* Tentacles */}
        <div className="flex space-x-1 mt-1">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="w-0.5 h-3 bg-mindFuchsia/40 rounded-full"
              animate={{
                height: [12, 16, 12],
                opacity: [0.4, 0.8, 0.4],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.1
              }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );

  const TideLoader = () => (
    <div className={cn('relative', sizeClasses[size], className)}>
      <div className="absolute inset-0 flex items-center justify-center">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-full h-full rounded-full border-2 border-mindTurquoise"
            animate={{
              scale: [0.5, 1, 0.5],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3
            }}
          />
        ))}
      </div>
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        <div className="w-1/2 h-1/2 rounded-full bg-gradient-to-r from-mindTurquoise to-mindViolet" />
      </motion.div>
    </div>
  );

  const loaders = {
    wave: WaveLoader,
    jellyfish: JellyfishLoader,
    tide: TideLoader
  };

  const LoaderComponent = loaders[variant];

  return <LoaderComponent />;
};

export default OceanLoader; 