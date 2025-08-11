import React, { useEffect, useRef, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Quote, Waves, Compass, BookOpen, Gamepad2, Sparkles, Brain, Heart, Sun, Moon, Star, Zap } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface CardData {
  id: number;
  icon: React.ReactNode;
  title: string;
  description: string;
  content: React.ReactNode;
  badge: {
    text: string;
    variant: 'default' | 'secondary' | 'destructive' | 'outline';
    className?: string;
  };
  background: string;
  iconBg: string;
}

const HorizontalCardCarousel: React.FC = () => {
  const { theme } = useTheme();
  const [isHovered, setIsHovered] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>();
  const translateX = useRef(0);
  const touchStartX = useRef(0);
  const touchStartTranslateX = useRef(0);
  const isDragging = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Get glow effect based on theme
  const getGlowEffect = () => {
    if (theme === 'dark') {
      return 'animate-glow-turquoise shadow-[0_0_40px_rgba(0,206,209,0.6)] ring-2 ring-cyan-400/30';
    } else {
      return 'animate-glow-purple shadow-[0_0_40px_rgba(139,92,246,0.6)] ring-2 ring-purple-400/30';
    }
  };

  const getHoverGlowEffect = () => {
    if (theme === 'dark') {
      return 'hover:scale-105 hover:animate-glow-turquoise hover:shadow-[0_0_30px_rgba(0,206,209,0.75)]';
    } else {
      return 'hover:scale-105 hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)]';
    }
  };

  const cards: CardData[] = [
    {
      id: 1,
      icon: <Brain className="h-6 w-6 text-white" />,
      title: "Daily Aphorism",
      description: "Wisdom for your daily journey",
      content: (
        <div className="space-y-6">
          <div className="text-center">
            <div className="text-6xl mb-4">🧠</div>
            <p className="text-white/90 italic text-xl leading-relaxed font-serif">
              "The ocean is a mighty harmonist."
            </p>
            <p className="text-white/70 text-lg mt-3">— William Wordsworth</p>
          </div>
          <div className="flex justify-center space-x-2">
            <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse"></div>
            <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
          </div>
          <div className="text-center">
            <p className="text-white/80 text-base">Reflection #247</p>
          </div>
        </div>
      ),
      badge: {
        text: "Today's Reflection",
        variant: "outline",
        className: "bg-purple-600/30 text-purple-200 border-purple-400/50"
      },
      background: "linear-gradient(135deg, rgba(139, 92, 246, 0.15) 0%, rgba(0, 206, 209, 0.1) 100%)",
      iconBg: "linear-gradient(135deg, #8B5CF6 0%, #00CED1 100%)"
    },
    {
      id: 2,
      icon: <Waves className="h-6 w-6 text-white" />,
      title: "Tide Tracker",
      description: "Track your mindfulness streak",
      content: (
        <div className="space-y-6">
          <div className="text-center">
            <div className="text-6xl mb-4">🌊</div>
            <div className="text-5xl font-bold text-white mb-3">7</div>
            <p className="text-white/90 text-xl font-semibold">Days of calm</p>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-white/80">
              <span className="text-sm">Current Streak</span>
              <span className="text-sm font-medium">7 days</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-3">
              <div className="bg-gradient-to-r from-cyan-400 to-purple-500 h-3 rounded-full w-7/7 animate-pulse"></div>
            </div>
            <div className="flex justify-center space-x-1">
              {[...Array(7)].map((_, i) => (
                <div key={i} className="w-3 h-3 bg-cyan-300 rounded-full animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
              ))}
            </div>
          </div>
          <div className="text-center">
            <p className="text-white/70 text-sm">Best streak: 21 days</p>
          </div>
        </div>
      ),
      badge: {
        text: "Current Streak",
        variant: "outline",
        className: "bg-cyan-600/30 text-cyan-200 border-cyan-400/50"
      },
      background: "linear-gradient(135deg, rgba(0, 206, 209, 0.15) 0%, rgba(34, 197, 94, 0.1) 100%)",
      iconBg: "linear-gradient(135deg, #00CED1 0%, #22C55E 100%)"
    },
    {
      id: 3,
      icon: <Heart className="h-6 w-6 text-white" />,
      title: "Calm Compass",
      description: "Navigate your emotional landscape",
      content: (
        <div className="space-y-4">
          <div className="text-center">
            <div className="text-5xl mb-3">🧭</div>
            <p className="text-white/90 text-base mb-2 font-semibold">Feeling: Serene</p>
            <div className="w-full bg-white/20 rounded-full h-2 mb-3">
              <div className="bg-gradient-to-r from-cyan-400 to-purple-500 h-2 rounded-full w-3/4 animate-pulse"></div>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center text-white/80">
              <span className="text-xs">Energy Level</span>
              <span className="text-xs font-medium">75%</span>
            </div>
            <div className="flex justify-between items-center text-white/80">
              <span className="text-xs">Stress Level</span>
              <span className="text-xs font-medium">Low</span>
            </div>
            <div className="flex justify-between items-center text-white/80">
              <span className="text-xs">Focus</span>
              <span className="text-xs font-medium">High</span>
            </div>
          </div>
          <div className="text-center mt-3">
            <div className="flex justify-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
              <span className="text-white/70 text-xs">Mood: Stable</span>
            </div>
          </div>
        </div>
      ),
      badge: {
        text: "Mood Tracker",
        variant: "outline",
        className: "bg-fuchsia-600/30 text-fuchsia-200 border-fuchsia-400/50"
      },
      background: "linear-gradient(135deg, rgba(236, 72, 153, 0.15) 0%, rgba(139, 92, 246, 0.1) 100%)",
      iconBg: "linear-gradient(135deg, #EC4899 0%, #8B5CF6 100%)"
    },
    {
      id: 4,
      icon: <BookOpen className="h-6 w-6 text-white" />,
      title: "Micro Journal",
      description: "Capture moments of clarity",
      content: (
        <div className="space-y-6">
          <div className="text-center">
            <div className="text-6xl mb-4">📖</div>
            <div className="space-y-4">
              <p className="text-white/90 text-lg leading-relaxed italic">
                "Today I found peace in the rhythm of the waves..."
              </p>
              <div className="w-full bg-white/10 rounded-lg p-3">
                <p className="text-white/80 text-sm text-center">Journal Entry</p>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-white/70">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-violet-400 rounded-full"></div>
                <span className="text-sm">Last entry: 2 hours ago</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-white/70">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                <span className="text-sm">Total entries: 47</span>
              </div>
            </div>
          </div>
          <div className="text-center">
            <div className="flex justify-center space-x-2">
              <div className="w-3 h-3 bg-violet-400 rounded-full animate-bounce"></div>
              <span className="text-white/70 text-sm">Ready to write</span>
            </div>
          </div>
        </div>
      ),
      badge: {
        text: "Quick Entry",
        variant: "outline",
        className: "bg-violet-600/30 text-violet-200 border-violet-400/50"
      },
      background: "linear-gradient(135deg, rgba(139, 92, 246, 0.15) 0%, rgba(236, 72, 153, 0.1) 100%)",
      iconBg: "linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)"
    },
    {
      id: 5,
      icon: <Gamepad2 className="h-6 w-6 text-white" />,
      title: "Ocean Games",
      description: "Relaxing mini-games for mindfulness",
      content: (
        <div className="space-y-6">
          <div className="text-center">
            <div className="text-6xl mb-4">🎮</div>
            <div className="space-y-4">
              <p className="text-white/90 text-xl font-semibold">Bubble Pop</p>
              <div className="w-full bg-white/10 rounded-lg p-4">
                <div className="flex justify-center space-x-3 mb-3">
                  <div className="w-4 h-4 bg-teal-400 rounded-full animate-bounce"></div>
                  <div className="w-4 h-4 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-4 h-4 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
                <p className="text-white/80 text-sm">Pop bubbles to relax</p>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-white/70">
              <span className="text-sm">High Score</span>
              <span className="text-sm font-medium">2,847</span>
            </div>
            <div className="flex justify-between items-center text-white/70">
              <span className="text-sm">Games Played</span>
              <span className="text-sm font-medium">23</span>
            </div>
          </div>
          <div className="text-center">
            <div className="flex justify-center space-x-2">
              <div className="w-3 h-3 bg-teal-400 rounded-full animate-pulse"></div>
              <span className="text-white/70 text-sm">Ready to play</span>
            </div>
          </div>
        </div>
      ),
      badge: {
        text: "Available",
        variant: "outline",
        className: "bg-teal-600/30 text-teal-200 border-teal-400/50"
      },
      background: "linear-gradient(135deg, rgba(20, 184, 166, 0.15) 0%, rgba(0, 206, 209, 0.1) 100%)",
      iconBg: "linear-gradient(135deg, #14B8A6 0%, #00CED1 100%)"
    },
    {
      id: 6,
      icon: <Star className="h-6 w-6 text-white" />,
      title: "More Features",
      description: "New tools coming soon",
      content: (
        <div className="space-y-6">
          <div className="text-center">
            <div className="text-6xl mb-4">⭐</div>
            <div className="space-y-4">
              <p className="text-white/90 text-lg leading-relaxed">
                We're constantly adding new ways to help you find your calm.
              </p>
              <div className="w-full bg-white/10 rounded-lg p-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full animate-ping"></div>
                    <span className="text-white/80 text-sm">Meditation Timer</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-orange-400 rounded-full animate-ping" style={{ animationDelay: '0.2s' }}></div>
                    <span className="text-white/80 text-sm">Breathing Exercises</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-red-400 rounded-full animate-ping" style={{ animationDelay: '0.4s' }}></div>
                    <span className="text-white/80 text-sm">Sleep Stories</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="text-center">
            <div className="flex justify-center space-x-2">
              <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
              <span className="text-white/70 text-sm">Coming soon...</span>
            </div>
          </div>
        </div>
      ),
      badge: {
        text: "Coming Soon",
        variant: "outline",
        className: "bg-yellow-600/30 text-yellow-200 border-yellow-400/50"
      },
      background: "linear-gradient(135deg, rgba(234, 179, 8, 0.15) 0%, rgba(139, 92, 246, 0.1) 100%)",
      iconBg: "linear-gradient(135deg, #EAB308 0%, #8B5CF6 100%)"
    }
  ];

  const animateCarousel = () => {
    if (!trackRef.current || isDragging.current) return; // Only pause on actual dragging
    
    // Smooth horizontal movement - always scrolling
    translateX.current -= 0.8; // Slower, more elegant movement
    
    // Calculate total width of all cards including margins
    const cardWidth = 550; // Updated card width for consistent sizing
    const cardMargin = 32; // 2rem = 32px
    const totalCardWidth = cardWidth + cardMargin;
    const totalCardsWidth = cards.length * totalCardWidth;
    
    // Reset position when all cards have moved through
    if (translateX.current <= -totalCardsWidth) {
      translateX.current = 0;
    }
    
    // Apply transform for smooth animation
    trackRef.current.style.transform = `translateX(${translateX.current}px)`;
    
    // Always continue the animation
    animationRef.current = requestAnimationFrame(animateCarousel);
  };

  // Handle card hover - pause animation
  const handleCardHover = () => {
    setIsHovered(true);
    // Pause the animation by canceling the current frame
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = undefined;
    }
  };

  // Handle card leave - resume animation
  const handleCardLeave = () => {
    setIsHovered(false);
    // Resume animation immediately if not dragging
    if (!isDragging.current && !animationRef.current) {
      animationRef.current = requestAnimationFrame(animateCarousel);
    }
  };

  // Touch event handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartTranslateX.current = translateX.current;
    isDragging.current = true;
    
    // Pause auto-animation during touch
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = undefined;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    
    const touchX = e.touches[0].clientX;
    const deltaX = touchX - touchStartX.current;
    
    // Move cards with touch
    translateX.current = touchStartTranslateX.current + deltaX;
    
    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(${translateX.current}px)`;
    }
  };

  const handleTouchEnd = () => {
    isDragging.current = false;
    
    // Resume auto-animation immediately after touch ends
    if (!animationRef.current) {
      animationRef.current = requestAnimationFrame(animateCarousel);
    }
  };

  useEffect(() => {
    // Start animation immediately
    if (!animationRef.current) {
      animationRef.current = requestAnimationFrame(animateCarousel);
    }
    
    // Safety mechanism: ensure animation is always running
    const safetyInterval = setInterval(() => {
      if (!animationRef.current && !isDragging.current) {
        animationRef.current = requestAnimationFrame(animateCarousel);
      }
    }, 1000); // Check every second
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      clearInterval(safetyInterval);
    };
  }, []); // Remove isHovered dependency to prevent restart issues

  // Duplicate cards for seamless infinite loop
  const duplicatedCards = [...cards, ...cards, ...cards];

  return (
    <div 
      ref={containerRef}
      className="carousel-container"
    >
      <div 
        ref={trackRef}
        className="carousel-track"
        style={{
          transform: 'translateX(0px)',
          transition: 'transform 0.1s ease-out'
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {duplicatedCards.map((card, index) => {
          return (
            <div 
              key={`${card.id}-${index}`}
              className="carousel-card transition-all duration-700 w-[550px]"
              onMouseEnter={handleCardHover}
              onMouseLeave={handleCardLeave}
            >
              <Card 
                className="backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-700 transform cursor-pointer overflow-hidden h-[500px] flex flex-col hover:scale-105 hover:shadow-[0_0_30px_rgba(139,92,246,0.4)] dark:hover:shadow-[0_0_30px_rgba(0,206,209,0.4)]"
                style={{ background: card.background }}
              >
                {/* Card Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-gradient-to-br from-white to-transparent transform translate-x-16 -translate-y-16"></div>
                  <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-gradient-to-tr from-white to-transparent transform -translate-x-12 translate-y-12"></div>
                </div>
                
                <CardHeader className="pb-6 relative z-10 flex-shrink-0">
                  <div className="flex items-center space-x-6">
                    <div 
                      className="p-4 rounded-xl shadow-lg"
                      style={{ background: card.iconBg }}
                    >
                      {React.cloneElement(card.icon as React.ReactElement, { 
                        className: "h-8 w-8 text-white" 
                      })}
                    </div>
                    <div>
                      <CardTitle className="text-white text-2xl font-bold">{card.title}</CardTitle>
                      <CardDescription className="text-white/80 text-lg mt-2 font-medium">
                        {card.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-4 relative z-10 flex-1 flex flex-col min-h-0">
                  <div className="text-white/90 text-lg leading-relaxed flex-1 flex flex-col justify-between overflow-hidden">
                    {card.content}
                  </div>
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <Badge className={`text-base font-medium px-4 py-2 ${card.badge.className}`}>
                      {card.badge.text}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          );
        })}
      </div>
      
      {/* Mobile touch indicator */}
      <div className="md:hidden text-center mt-4">
        <p className="text-white/60 text-sm">Swipe to explore more features</p>
      </div>
    </div>
  );
};

export default HorizontalCardCarousel;
