import React, { useState, useEffect, useRef } from 'react';
import { X, Play, Pause, RotateCcw, CheckCircle, Moon, Brain, Heart, Waves, CloudFog } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useTheme } from '@/contexts/ThemeContext';
import { useToast } from '@/hooks/use-toast';
import { motion, AnimatePresence } from 'framer-motion';

interface TakeABreakModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSessionComplete?: (background: 'Ocean' | 'Waterfall' | 'Rain' | 'Mist', duration: number) => void;
}

type BreakScreen = 'intro' | 'session' | 'completion';

const TakeABreakModal: React.FC<TakeABreakModalProps> = ({ isOpen, onClose }) => {
  const { theme } = useTheme();
  const { toast } = useToast();
  const [currentScreen, setCurrentScreen] = useState<BreakScreen>('intro');
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [dailyStreak, setDailyStreak] = useState(0);
  const [selectedBackground, setSelectedBackground] = useState<string>('ocean');
  const [selectedSound, setSelectedSound] = useState<string>('waves');
  const [customImage, setCustomImage] = useState<string | null>(null);
  const [currentBackgroundImage, setCurrentBackgroundImage] = useState<number>(0);
  const [isImageTransitioning, setIsImageTransitioning] = useState(false);
  const [currentWaterfallImage, setCurrentWaterfallImage] = useState<number>(0);
  const [isWaterfallImageTransitioning, setIsWaterfallImageTransitioning] = useState(false);
  const [currentRainImage, setCurrentRainImage] = useState<number>(0);
  const [isRainImageTransitioning, setIsRainImageTransitioning] = useState(false);
  const [currentMistImage, setCurrentMistImage] = useState<number>(0);
  const [isMistImageTransitioning, setIsMistImageTransitioning] = useState(false);
  
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const startAudioRef = useRef<HTMLAudioElement | null>(null);
  const endAudioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const backgroundIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Background image paths for ocean theme - separated by light/dark mode
  const oceanBackgroundImages = [
    '/backgrounds/ocean1.jpg',
    '/backgrounds/ocean2.jpg',
    '/backgrounds/ocean3.jpg',
    '/backgrounds/ocean4.jpg',
    '/backgrounds/ocean5.jpg',
    '/backgrounds/ocean6.jpg',
    '/backgrounds/ocean7.jpg',
    '/backgrounds/ocean8.jpg',
    '/backgrounds/ocean9.jpg',
    '/backgrounds/ocean10.jpg'
  ];

  // Theme-specific image sets
  const darkModeImages = [0, 3, 6, 8, 9]; // ocean1, ocean4, ocean7, ocean9, ocean10
  const lightModeImages = [1, 2, 4, 5, 7]; // ocean2, ocean3, ocean5, ocean6, ocean8

  // Background image paths for waterfall theme - separated by light/dark mode
  const waterfallBackgroundImages = [
    '/backgrounds/waterfall1.jpg',
    '/backgrounds/waterfall2.jpg',
    '/backgrounds/waterfall3.jpg',
    '/backgrounds/waterfall4.jpg',
    '/backgrounds/waterfall5.jpg',
    '/backgrounds/waterfall6.jpg',
    '/backgrounds/waterfall7.jpg',
    '/backgrounds/waterfall8.jpg',
    '/backgrounds/waterfall9.jpg',
    '/backgrounds/waterfall10.jpg'
  ];

  // Theme-specific waterfall image sets
  const waterfallDarkModeImages = [0, 1, 2, 3, 4]; // waterfall1, waterfall2, waterfall3, waterfall4, waterfall5
  const waterfallLightModeImages = [5, 6, 7, 8, 9]; // waterfall6, waterfall7, waterfall8, waterfall9, waterfall10

  // Background image paths for rain theme - separated by light/dark mode
  const rainBackgroundImages = [
    '/backgrounds/rain1.jpg',
    '/backgrounds/rain2.jpg',
    '/backgrounds/rain3.jpg',
    '/backgrounds/rain4.jpg',
    '/backgrounds/rain5.jpg',
    '/backgrounds/rain6.jpg',
    '/backgrounds/rain7.jpg',
    '/backgrounds/rain8.jpg',
    '/backgrounds/rain9.jpg',
    '/backgrounds/rain10.jpg'
  ];

  // Theme-specific rain image sets
  const rainDarkModeImages = [0, 1, 2, 3, 4]; // rain1, rain2, rain3, rain4, rain5
  const rainLightModeImages = [5, 6, 7, 8, 9]; // rain6, rain7, rain8, rain9, rain10

  // Background image paths for mist theme - separated by light/dark mode
  const mistBackgroundImages = [
    '/backgrounds/mist1.jpg',
    '/backgrounds/mist2.jpg',
    '/backgrounds/mist3.jpg',
    '/backgrounds/mist4.jpg',
    '/backgrounds/mist5.jpg',
    '/backgrounds/mist6.jpg',
    '/backgrounds/mist7.jpg',
    '/backgrounds/mist8.jpg',
    '/backgrounds/mist9.jpg',
    '/backgrounds/mist10.jpg'
  ];

  // Theme-specific mist image sets
  const mistLightModeImages = [0, 1, 2, 3, 4]; // mist1, mist2, mist3, mist4, mist5
  const mistDarkModeImages = [5, 6, 7, 8, 9]; // mist6, mist7, mist8, mist9, mist10

  // Background options with hooks for future images
  const backgroundOptions = [
    { id: 'ocean', name: 'Ocean', icon: '🌊', description: 'Calming ocean waves' },
    { id: 'forest', name: 'Waterfall', icon: <Waves className="w-6 h-6" />, description: 'Peaceful forest sounds' },
    { id: 'rain', name: 'Rain', icon: '🌧️', description: 'Gentle rain drops' },
    { id: 'mist', name: 'Mist', icon: <CloudFog className="w-6 h-6" />, description: 'Crackling fireplace' }
  ];

  // Sound options with hooks for future audio files
  const soundOptions = [
    { id: 'waves', name: 'Ocean Waves', icon: '🌊', description: 'Gentle ocean sounds' },
    { id: 'forest', name: 'Waterfall', icon: <Waves className="w-6 h-6" />, description: 'Nature sounds' },
    { id: 'rain', name: 'Rain', icon: '🌧️', description: 'Soft rain ambience' },
    { id: 'white-noise', name: 'White Noise', icon: '🔇', description: 'Soothing static' },
    { id: 'silence', name: 'Silence', icon: '🤫', description: 'No background sound' }
  ];

  // Handle background selection
  const handleBackgroundSelect = (backgroundId: string) => {
    setSelectedBackground(backgroundId);
    setCustomImage(null); // Clear custom image when selecting preset
  };

  // Handle custom image upload
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setCustomImage(result);
        setSelectedBackground('custom');
        toast({
          title: "Custom image selected",
          description: "Your photo will be the background for this session.",
        });
      };
      reader.readAsDataURL(file);
    }
  };

  // Trigger file input
  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // Handle sound selection
  const handleSoundSelect = (soundId: string) => {
    setSelectedSound(soundId);
    if (soundId !== 'silence') {
      toast({
        title: "Sound selected",
        description: `${soundOptions.find(s => s.id === soundId)?.name} will play during your session.`,
      });
    }
  };

  // Initialize audio elements
  useEffect(() => {
    startAudioRef.current = new Audio('/sounds/Relaxchosenone.mp3');
    endAudioRef.current = new Audio('/sounds/Waverested.mp3');
    
    startAudioRef.current.volume = 0.7;
    endAudioRef.current.volume = 0.7;
  }, []);

  // Load daily streak from localStorage
  useEffect(() => {
    const savedStreak = localStorage.getItem('mindtide-break-streak');
    if (savedStreak) {
      setDailyStreak(parseInt(savedStreak));
    }
  }, []);

  // Timer effect
  useEffect(() => {
    if (isActive && !isPaused && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prevTime) => {
          if (prevTime <= 1) {
            handleSessionComplete();
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isActive, isPaused, timeLeft]);

  // Start background image cycling when session starts
  const startBackgroundCycling = () => {
    if (selectedBackground === 'ocean') {
      backgroundIntervalRef.current = setInterval(() => {
        setIsImageTransitioning(true);
        
        // Fade transition effect
        setTimeout(() => {
          setCurrentBackgroundImage((prev) => (prev + 1) % oceanBackgroundImages.length);
          setIsImageTransitioning(false);
        }, 1500); // 1.5 second fade transition
      }, 60000); // Change image every 60 seconds
    } else if (selectedBackground === 'forest') {
      backgroundIntervalRef.current = setInterval(() => {
        setIsWaterfallImageTransitioning(true);
        
        // Fade transition effect
        setTimeout(() => {
          setCurrentWaterfallImage((prev) => (prev + 1) % waterfallBackgroundImages.length);
          setIsWaterfallImageTransitioning(false);
        }, 1500); // 1.5 second fade transition
      }, 60000); // Change image every 60 seconds
    } else if (selectedBackground === 'rain') {
      backgroundIntervalRef.current = setInterval(() => {
        setIsRainImageTransitioning(true);
        
        // Fade transition effect
        setTimeout(() => {
          setCurrentRainImage((prev) => (prev + 1) % rainBackgroundImages.length);
          setIsRainImageTransitioning(false);
        }, 1500); // 1.5 second fade transition
      }, 60000); // Change image every 60 seconds
    } else if (selectedBackground === 'mist') {
      backgroundIntervalRef.current = setInterval(() => {
        setIsMistImageTransitioning(true);
        
        // Fade transition effect
        setTimeout(() => {
          setCurrentMistImage((prev) => (prev + 1) % mistBackgroundImages.length);
          setIsMistImageTransitioning(false);
        }, 1500); // 1.5 second fade transition
      }, 60000); // Change image every 60 seconds
    }
  };

  // Stop background image cycling
  const stopBackgroundCycling = () => {
    if (backgroundIntervalRef.current) {
      clearInterval(backgroundIntervalRef.current);
      backgroundIntervalRef.current = null;
    }
  };

  // Handle start break with background cycling
  const handleStartBreak = () => {
    setCurrentScreen('session');
    setIsActive(true);
    setIsPaused(false);
    
    // Randomly select first ocean image based on current theme
    if (selectedBackground === 'ocean') {
      const themeImages = theme === 'dark' ? darkModeImages : lightModeImages;
      const randomIndex = Math.floor(Math.random() * themeImages.length);
      const randomFirstImage = themeImages[randomIndex];
      setCurrentBackgroundImage(randomFirstImage);
      startBackgroundCycling();
    } else if (selectedBackground === 'forest') {
      const themeImages = theme === 'dark' ? waterfallDarkModeImages : waterfallLightModeImages;
      const randomIndex = Math.floor(Math.random() * themeImages.length);
      const randomFirstImage = themeImages[randomIndex];
      setCurrentWaterfallImage(randomFirstImage);
      startBackgroundCycling();
    } else if (selectedBackground === 'rain') {
      const themeImages = theme === 'dark' ? rainDarkModeImages : rainLightModeImages;
      const randomIndex = Math.floor(Math.random() * themeImages.length);
      const randomFirstImage = themeImages[randomIndex];
      setCurrentRainImage(randomFirstImage);
      startBackgroundCycling();
    } else if (selectedBackground === 'mist') {
      const themeImages = theme === 'dark' ? mistDarkModeImages : mistLightModeImages;
      const randomIndex = Math.floor(Math.random() * themeImages.length);
      const randomFirstImage = themeImages[randomIndex];
      setCurrentMistImage(randomFirstImage);
      startBackgroundCycling();
    } else {
      setCurrentBackgroundImage(0);
      setCurrentWaterfallImage(0);
      setCurrentRainImage(0);
      setCurrentMistImage(0);
    }
    
    // Play start sound
    if (startAudioRef.current) {
      startAudioRef.current.play().catch(console.error);
    }
  };

  // Handle pause with background cycling
  const handlePause = () => {
    setIsPaused(!isPaused);
    
    // Pause/resume background cycling
    if (isPaused) {
      if (selectedBackground === 'ocean' || selectedBackground === 'forest' || selectedBackground === 'rain' || selectedBackground === 'mist') {
        startBackgroundCycling();
      }
    } else {
      stopBackgroundCycling();
    }
  };

  // Handle restart with background cycling
  const handleRestart = () => {
    setTimeLeft(300);
    setIsPaused(false);
    setIsActive(true);
    
    // Select new random first ocean image based on current theme
    if (selectedBackground === 'ocean') {
      const themeImages = theme === 'dark' ? darkModeImages : lightModeImages;
      const randomIndex = Math.floor(Math.random() * themeImages.length);
      const randomFirstImage = themeImages[randomIndex];
      setCurrentBackgroundImage(randomFirstImage);
      
      // Restart background cycling
      stopBackgroundCycling();
      startBackgroundCycling();
    } else if (selectedBackground === 'forest') {
      const themeImages = theme === 'dark' ? waterfallDarkModeImages : waterfallLightModeImages;
      const randomIndex = Math.floor(Math.random() * themeImages.length);
      const randomFirstImage = themeImages[randomIndex];
      setCurrentWaterfallImage(randomFirstImage);
      
      // Restart background cycling
      stopBackgroundCycling();
      startBackgroundCycling();
    } else if (selectedBackground === 'rain') {
      const themeImages = theme === 'dark' ? rainDarkModeImages : rainLightModeImages;
      const randomIndex = Math.floor(Math.random() * themeImages.length);
      const randomFirstImage = themeImages[randomIndex];
      setCurrentRainImage(randomFirstImage);
      
      // Restart background cycling
      stopBackgroundCycling();
      startBackgroundCycling();
    } else if (selectedBackground === 'mist') {
      const themeImages = theme === 'dark' ? mistDarkModeImages : mistLightModeImages;
      const randomIndex = Math.floor(Math.random() * themeImages.length);
      const randomFirstImage = themeImages[randomIndex];
      setCurrentMistImage(randomFirstImage);
      stopBackgroundCycling();
      startBackgroundCycling();
    } else {
      setCurrentBackgroundImage(0);
      setCurrentWaterfallImage(0);
      setCurrentRainImage(0);
      setCurrentMistImage(0);
    }
  };

  // Handle end session with background cycling
  const handleEndSession = () => {
    setIsActive(false);
    setIsPaused(false);
    setTimeLeft(300);
    stopBackgroundCycling(); // Stop background cycling
    onClose(); // Close the modal directly instead of showing completion screen
  };

  // Handle session completion with background cycling
  const handleSessionComplete = () => {
    setIsActive(false);
    setIsPaused(false);
    stopBackgroundCycling(); // Stop background cycling
    
    // Play end sound
    if (endAudioRef.current) {
      endAudioRef.current.play().catch(console.error);
    }
    
    // Update daily streak
    const today = new Date().toDateString();
    const lastBreakDate = localStorage.getItem('mindtide-last-break-date');
    
    if (lastBreakDate !== today) {
      const newStreak = dailyStreak + 1;
      setDailyStreak(newStreak);
      localStorage.setItem('mindtide-break-streak', newStreak.toString());
      localStorage.setItem('mindtide-last-break-date', today);
      
      toast({
        title: "Break streak updated!",
        description: `You're on a ${newStreak} day streak of taking mindful breaks.`,
      });
    }
    
    setCurrentScreen('completion');
  };

  const handleDone = () => {
    onClose();
    // Reset for next time
    setCurrentScreen('intro');
    setTimeLeft(300);
    setIsActive(false);
    setIsPaused(false);
  };

  // Reset modal state when opened
  useEffect(() => {
    if (isOpen) {
      setCurrentScreen('intro');
      setTimeLeft(300);
      setIsActive(false);
      setIsPaused(false);
      setSelectedBackground('ocean');
      setSelectedSound('waves');
      setCustomImage(null);
      setCurrentBackgroundImage(0);
      setIsImageTransitioning(false);
      setCurrentWaterfallImage(0);
      setIsWaterfallImageTransitioning(false);
      setCurrentRainImage(0);
      setIsRainImageTransitioning(false);
      setCurrentMistImage(0);
      setIsMistImageTransitioning(false);
      stopBackgroundCycling();
    }
  }, [isOpen]);

  // Cleanup background cycling on unmount
  useEffect(() => {
    return () => {
      stopBackgroundCycling();
    };
  }, []);

  // Preload background images for smoother transitions
  useEffect(() => {
    if (selectedBackground === 'ocean') {
      oceanBackgroundImages.forEach((imagePath) => {
        const img = new Image();
        img.src = imagePath;
      });
    } else if (selectedBackground === 'forest') {
      waterfallBackgroundImages.forEach((imagePath) => {
        const img = new Image();
        img.src = imagePath;
      });
    } else if (selectedBackground === 'rain') {
      rainBackgroundImages.forEach((imagePath) => {
        const img = new Image();
        img.src = imagePath;
      });
    } else if (selectedBackground === 'mist') {
      mistBackgroundImages.forEach((imagePath) => {
        const img = new Image();
        img.src = imagePath;
      });
    }
  }, [selectedBackground]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Get background gradient based on selection
  const getBackgroundGradient = () => {
    if (customImage) {
      return 'bg-cover bg-center bg-no-repeat';
    }
    
    if (theme === 'dark') {
      switch (selectedBackground) {
        case 'ocean': return 'bg-gradient-to-br from-blue-900 via-cyan-900 to-blue-900';
        case 'forest': return 'bg-gradient-to-br from-green-900 via-emerald-900 to-green-900';
        case 'rain': return 'bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900';
        case 'mist': return 'bg-gradient-to-br from-orange-900 via-red-900 to-orange-900';
        default: return 'bg-gradient-to-br from-purple-900 via-blue-900 to-cyan-900';
      }
    } else {
      switch (selectedBackground) {
        case 'ocean': return 'bg-gradient-to-br from-blue-100 via-cyan-100 to-blue-100';
        case 'forest': return 'bg-gradient-to-br from-green-100 via-emerald-100 to-green-100';
        case 'rain': return 'bg-gradient-to-br from-gray-100 via-blue-100 to-gray-100';
        case 'mist': return 'bg-gradient-to-br from-orange-100 via-red-100 to-orange-100';
        default: return 'bg-gradient-to-br from-purple-100 via-blue-100 to-cyan-100';
      }
    }
  };

  // Get background style for gradient backgrounds only
  const getBackgroundStyle = () => {
    // This function is now only used for gradient backgrounds
    // Image backgrounds are handled by separate elements for optimal quality
    return {};
  };

  // Get background image element for optimal quality preservation
  const getBackgroundImageElement = () => {
    if (selectedBackground === 'ocean' && currentScreen === 'session') {
      return (
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `url(${oceanBackgroundImages[currentBackgroundImage]})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            transition: isImageTransitioning ? 'opacity 1.5s ease-in-out' : 'opacity 0.5s ease-in-out',
            zIndex: 0
          }}
        />
      );
    } else if (selectedBackground === 'forest' && currentScreen === 'session') {
      return (
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `url(${waterfallBackgroundImages[currentWaterfallImage]})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            transition: isWaterfallImageTransitioning ? 'opacity 1.5s ease-in-out' : 'opacity 0.5s ease-in-out',
            zIndex: 0
          }}
        />
      );
    } else if (selectedBackground === 'rain' && currentScreen === 'session') {
      return (
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `url(${rainBackgroundImages[currentRainImage]})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            transition: isRainImageTransitioning ? 'opacity 1.5s ease-in-out' : 'opacity 0.5s ease-in-out',
            zIndex: 0
          }}
        />
      );
    } else if (selectedBackground === 'mist' && currentScreen === 'session') {
      return (
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `url(${mistBackgroundImages[currentMistImage]})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            transition: isMistImageTransitioning ? 'opacity 1.5s ease-in-out' : 'opacity 0.5s ease-in-out',
            zIndex: 0
          }}
        />
      );
    }
    return null;
  };

  // Get custom image element for optimal quality preservation
  const getCustomImageElement = () => {
    if (customImage) {
      return (
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `url(${customImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            zIndex: 0
          }}
        />
      );
    }
    return null;
  };

  const getTextColor = () => {
    return theme === 'dark' ? 'text-black' : 'text-white';
  };

  const getSecondaryTextColor = () => {
    return theme === 'dark' ? 'text-black/80' : 'text-white/80';
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Fullscreen Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />
      
      {/* Fullscreen Modal */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative w-full h-full max-w-none max-h-none"
      >
        <Card className={`${getBackgroundGradient()} border-white/20 shadow-2xl w-full h-full rounded-none`}>
          {/* High-quality background images with proper aspect ratio preservation */}
          {getBackgroundImageElement()}
          {getCustomImageElement()}
          
          {/* Semi-transparent overlay for custom images or ocean backgrounds to ensure text readability */}
          {(customImage || (selectedBackground === 'ocean' && currentScreen === 'session') || (selectedBackground === 'forest' && currentScreen === 'session') || (selectedBackground === 'rain' && currentScreen === 'session') || (selectedBackground === 'mist' && currentScreen === 'session')) && (
            <div className={`absolute inset-0 ${customImage ? 'bg-black/30' : 'bg-black/20'} pointer-events-none transition-opacity duration-1000`} style={{ zIndex: 1 }} />
          )}
          
          {/* Subtle gradient overlay behind timer for better readability without affecting image quality */}
          {currentScreen === 'session' && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" style={{ zIndex: 1 }} />
          )}
          
          <CardContent className="p-6 h-full flex flex-col relative z-10">
            {/* Close Button */}
            <Button
              onClick={onClose}
              variant="outline"
              size="icon"
              className="absolute top-8 left-8 btn-journal group relative overflow-hidden z-10"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${theme === 'dark' ? 'from-blue-600 to-cyan-600' : 'from-blue-600 to-purple-600'} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
              <div className="relative">
                <X className="w-5 h-5 text-white" />
              </div>
            </Button>

            <AnimatePresence mode="wait">
              {/* Intro Screen */}
              {currentScreen === 'intro' && (
                <motion.div
                  key="intro"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="text-center space-y-8 flex-1 flex flex-col justify-center items-center"
                >
                  <div className="space-y-6">
                    <div className={`w-24 h-24 mx-auto rounded-full ${theme === 'dark' ? 'bg-cyan-400/20' : 'bg-purple-400/20'} flex items-center justify-center`}>
                      <Moon className={`w-12 h-12 ${theme === 'dark' ? 'text-cyan-400' : 'text-purple-400'}`} />
                    </div>
                    
                    <h2 className={`text-4xl font-bold ${theme === 'dark' ? 'text-purple-400' : 'text-mindTurquoise'}`}>
                      Take a Break
                    </h2>
                    
                    <p className={`text-xl ${theme === 'dark' ? 'text-purple-300' : 'text-mindTurquoise'}`}>
                      Reset your mind in 5 minutes.
                    </p>
                  </div>

                  {/* Background Selection */}
                  <div className="space-y-4">
                    <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-purple-300' : 'text-mindTurquoise'}`}>
                      Choose Your Background
                    </h3>
                    
                    {/* Custom Image Preview */}
                    {customImage && (
                      <div className="flex justify-center mb-4">
                        <div className="relative">
                          <img 
                            src={customImage} 
                            alt="Custom background" 
                            className="w-32 h-32 object-cover rounded-lg border-2 border-white/20"
                          />
                          <Button
                            onClick={() => {
                              setCustomImage(null);
                              setSelectedBackground('ocean');
                            }}
                            variant="outline"
                            size="sm"
                            className="absolute -top-2 -right-2 btn-journal group relative overflow-hidden w-8 h-8 rounded-full"
                          >
                            <div className={`absolute inset-0 bg-gradient-to-r ${theme === 'dark' ? 'from-blue-600 to-cyan-600' : 'from-blue-600 to-purple-600'} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                            <div className="relative">
                              <X className="w-4 h-4 text-white" />
                            </div>
                          </Button>
                        </div>
                      </div>
                    )}
                    
                    <div className="flex flex-wrap justify-center gap-4">
                      {backgroundOptions.map((bg) => (
                        <Button
                          key={bg.id}
                          onClick={() => handleBackgroundSelect(bg.id)}
                          variant="outline"
                          size="default"
                          className={`btn-journal group relative overflow-hidden w-24 h-24 ${
                            selectedBackground === bg.id ? `ring-2 ${theme === 'dark' ? 'ring-purple-400' : 'ring-mindTurquoise'} ring-offset-2` : ''
                          }`}
                        >
                          <div className={`absolute inset-0 bg-gradient-to-r ${theme === 'dark' ? 'from-blue-600 to-cyan-600' : 'from-blue-600 to-purple-600'} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                          <div className="relative flex flex-col items-center space-y-2">
                            {typeof bg.icon === 'string' ? (
                              <span className="text-3xl">{bg.icon}</span>
                            ) : (
                              <div className="text-3xl text-white">{bg.icon}</div>
                            )}
                            <span className="text-white font-semibold text-sm">{bg.name}</span>
                          </div>
                        </Button>
                      ))}
                      <Button
                        onClick={triggerFileInput}
                        variant="outline"
                        size="default"
                        className="btn-journal group relative overflow-hidden w-24 h-24"
                      >
                        <div className={`absolute inset-0 bg-gradient-to-r ${theme === 'dark' ? 'from-blue-600 to-cyan-600' : 'from-blue-600 to-purple-600'} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                        <div className="relative flex flex-col items-center space-y-2">
                          <span className="text-3xl">🖼️</span>
                          <span className="text-white font-semibold text-sm">Upload</span>
                        </div>
                      </Button>
                    </div>
                  </div>

                  {/* Sound Selection */}
                  <div className="space-y-4">
                    <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-purple-300' : 'text-mindTurquoise'}`}>
                      Choose Your Sound
                    </h3>
                    <div className="flex flex-wrap justify-center gap-4">
                      {soundOptions.map((sound) => (
                        <Button
                          key={sound.id}
                          onClick={() => handleSoundSelect(sound.id)}
                          variant="outline"
                          size="default"
                          className={`btn-journal group relative overflow-hidden w-24 h-24 ${
                            selectedSound === sound.id ? `ring-2 ${theme === 'dark' ? 'ring-purple-400' : 'ring-mindTurquoise'} ring-offset-2` : ''
                          }`}
                        >
                          <div className={`absolute inset-0 bg-gradient-to-r ${theme === 'dark' ? 'from-blue-600 to-cyan-600' : 'from-blue-600 to-purple-600'} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                          <div className="relative flex flex-col items-center space-y-2">
                            {typeof sound.icon === 'string' ? (
                              <span className="text-3xl">{sound.icon}</span>
                            ) : (
                              <div className="text-3xl text-white">{sound.icon}</div>
                            )}
                            <span className="text-white font-semibold text-sm">{sound.name}</span>
                          </div>
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Button
                      onClick={handleStartBreak}
                      variant="outline"
                      size="lg"
                      className="w-64 btn-journal group relative overflow-hidden"
                    >
                      <div className={`absolute inset-0 bg-gradient-to-r ${theme === 'dark' ? 'from-blue-600 to-cyan-600' : 'from-blue-600 to-purple-600'} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                      <div className="relative flex items-center space-x-2">
                        <Play className="w-6 h-6 text-white" />
                        <span className="text-white font-semibold text-lg">Start Break</span>
                      </div>
                    </Button>
                    
                    {dailyStreak > 0 && (
                      <div className={`text-lg ${theme === 'dark' ? 'text-purple-300' : 'text-mindTurquoise'}`}>
                        🔥 {dailyStreak} day streak
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* Relaxation Session Screen */}
              {currentScreen === 'session' && (
                <motion.div
                  key="session"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="text-center space-y-8 flex-1 flex flex-col justify-center items-center"
                >
                  {/* Timer Display */}
                  <div className="space-y-6">
                    <div className={`text-8xl font-mono font-bold ${theme === 'dark' ? 'text-purple-400' : 'text-mindTurquoise'}`}>
                      {formatTime(timeLeft)}
                    </div>
                    
                    <p className={`text-2xl ${theme === 'dark' ? 'text-purple-300' : 'text-mindTurquoise'}`}>
                      {isPaused ? 'Paused' : 'Relaxing...'}
                    </p>
                  </div>

                  {/* Session Controls */}
                  <div className="flex justify-center gap-4">
                    <Button
                      onClick={handlePause}
                      variant="outline"
                      size="lg"
                      className="w-32 btn-journal group relative overflow-hidden"
                    >
                      <div className={`absolute inset-0 bg-gradient-to-r ${theme === 'dark' ? 'from-blue-600 to-cyan-600' : 'from-blue-600 to-purple-600'} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                      <div className="relative flex items-center space-x-2">
                        {isPaused ? (
                          <>
                            <Play className="w-5 h-5 text-white" />
                            <span className="text-white font-semibold">Resume</span>
                          </>
                        ) : (
                          <>
                            <Pause className="w-5 h-5 text-white" />
                            <span className="text-white font-semibold">Pause</span>
                          </>
                        )}
                      </div>
                    </Button>
                    
                    <Button
                      onClick={handleRestart}
                      variant="outline"
                      size="lg"
                      className="w-32 btn-journal group relative overflow-hidden"
                    >
                      <div className={`absolute inset-0 bg-gradient-to-r ${theme === 'dark' ? 'from-blue-600 to-cyan-600' : 'from-blue-600 to-purple-600'} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                      <div className="relative flex items-center space-x-2">
                        <RotateCcw className="w-5 h-5 text-white" />
                        <span className="text-white font-semibold">Restart</span>
                      </div>
                    </Button>
                  </div>

                  <Button
                    onClick={handleEndSession}
                    variant="outline"
                    className="w-48 btn-journal group relative overflow-hidden"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-r ${theme === 'dark' ? 'from-blue-600 to-cyan-600' : 'from-blue-600 to-purple-600'} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                    <div className="relative flex items-center space-x-2">
                      <span className="text-white font-semibold">End Session</span>
                    </div>
                  </Button>
                </motion.div>
              )}

              {/* Completion Screen */}
              {currentScreen === 'completion' && (
                <motion.div
                  key="completion"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="text-center space-y-8 flex-1 flex flex-col justify-center items-center"
                >
                  <div className="space-y-6">
                    <div className={`w-24 h-24 mx-auto rounded-full ${theme === 'dark' ? 'bg-green-400/20' : 'bg-emerald-400/20'} flex items-center justify-center`}>
                      <CheckCircle className={`w-12 h-12 ${theme === 'dark' ? 'text-green-400' : 'text-emerald-400'}`} />
                    </div>
                    
                    <h2 className={`text-4xl font-bold ${theme === 'dark' ? 'text-purple-400' : 'text-mindTurquoise'}`}>
                      You did it!
                    </h2>
                    
                    <p className={`text-xl ${theme === 'dark' ? 'text-purple-300' : 'text-mindTurquoise'}`}>
                      Your mind feels lighter.
                    </p>
                    
                    <p className={`text-lg ${theme === 'dark' ? 'text-purple-300' : 'text-mindTurquoise'}`}>
                      Next time, try another mindful break.
                    </p>
                  </div>

                  <Button
                    onClick={handleDone}
                    variant="outline"
                    size="lg"
                    className="w-48 btn-journal group relative overflow-hidden"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-r ${theme === 'dark' ? 'from-blue-600 to-cyan-600' : 'from-blue-600 to-purple-600'} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                    <div className="relative flex items-center space-x-2">
                      <span className="text-white font-semibold">Done</span>
                    </div>
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </motion.div>

      {/* File Input for custom image */}
      <input
        type="file"
        ref={fileInputRef}
        accept="image/*"
        className="hidden"
        onChange={handleImageUpload}
      />
    </div>
  );
};

export default TakeABreakModal;
