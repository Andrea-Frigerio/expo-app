import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ChevronDown, Waves, Compass, BookOpen, Gamepad2, Quote, Palette, Sparkles, BarChart3 } from 'lucide-react';
import MindTideLogo from '@/components/MindTideLogo';
import SoundManager from '@/components/SoundManager';
import ThemeToggle from '@/components/ThemeToggle';
import { useTheme } from '@/contexts/ThemeContext';

const Index = () => {
  const { theme } = useTheme();
  
  const scrollToFeatures = () => {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen relative">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-black/10 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Waves className="h-8 w-8 text-cyan-300" />
              <span className="text-xl font-bold text-white">
                <span className="text-cyan-400">Mind</span>
                <span className="text-purple-400">Tide</span>
              </span>
            </div>
            <div className="flex items-center space-x-6">
              <Button
                onClick={() => window.location.href = '/dashboard'}
                className="btn-journal group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative flex items-center space-x-2">
                  <BarChart3 className={`w-5 h-5 group-hover:animate-pulse ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                  <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Dashboard</span>
                  <Waves className={`w-4 h-4 opacity-70 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                </div>
                
                {/* Floating particles */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                  <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                </div>
              </Button>
              <SoundManager className="ml-2" />
              <ThemeToggle size="sm" />
              <Button 
                variant="tide" 
                size="sm"
                onClick={() => window.location.href = '/auth'}
                className="ml-2"
              >
                Login
              </Button>
            </div>
          </div>
        </div>
      </nav>

            {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto">
          {/* Title Section */}
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-6">
            <span className="text-cyan-400 font-bold drop-shadow-lg">Mind</span>
            <span className="text-purple-400 font-bold drop-shadow-lg">Tide</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed mb-8">
            Ride the waves of your mind. Find your calm.
          </p>
          {/* MindTide Logo - Perfectly centered underneath title */}
          <div className="flex items-center justify-center mb-12">
            <div className="w-48 h-48 md:w-60 md:h-60 relative animate-float">
              <MindTideLogo
                width={240}
                height={240}
                className="w-full h-full object-contain drop-shadow-2xl"
              />
            </div>
          </div>
          {/* Get Started Button - Centered below logo */}
          <div className="flex items-center justify-center">
            <Button
              onClick={scrollToFeatures}
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white px-8 py-3 text-lg animate-glow-purple"
            >
              Get Started
              <ChevronDown className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Your Journey to Calm
            </h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Discover tools and features designed to help you navigate the tides of your mind
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Daily Aphorism Card */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)] hover:scale-105 transform">
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <Quote className="h-5 w-5 text-cyan-300" />
                  <CardTitle className="text-white">Daily Aphorism</CardTitle>
                </div>
                <CardDescription className="text-white/70">
                  Wisdom for your daily journey
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-white/80 italic">
                  "The ocean is a mighty harmonist." — William Wordsworth
                </p>
                <Badge className="mt-3 bg-purple-600/20 text-purple-300 border-purple-500/30">
                  Today's Reflection
                </Badge>
              </CardContent>
            </Card>

            {/* Tide Tracker Card */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)] hover:scale-105 transform">
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <Waves className="h-5 w-5 text-cyan-300" />
                  <CardTitle className="text-white">Tide Tracker</CardTitle>
                </div>
                <CardDescription className="text-white/70">
                  Track your mindfulness streak
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-2">7</div>
                  <p className="text-white/80">Days of calm</p>
                  <Badge className="mt-3 bg-cyan-600/20 text-cyan-300 border-cyan-500/30">
                    Current Streak
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Calm Compass Card */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)] hover:scale-105 transform">
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <Compass className="h-5 w-5 text-cyan-300" />
                  <CardTitle className="text-white">Calm Compass</CardTitle>
                </div>
                <CardDescription className="text-white/70">
                  Navigate your emotional landscape
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-2">🌊</div>
                  <p className="text-white/80">Feeling: Serene</p>
                  <Badge className="mt-3 bg-fuchsia-600/20 text-fuchsia-300 border-fuchsia-500/30">
                    Mood Tracker
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Micro Journal Card */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)] hover:scale-105 transform">
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <BookOpen className="h-5 w-5 text-cyan-300" />
                  <CardTitle className="text-white">Micro Journal</CardTitle>
                </div>
                <CardDescription className="text-white/70">
                  Capture moments of clarity
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-white/80">
                  "Today I found peace in the rhythm of the waves..."
                </p>
                <Badge className="mt-3 bg-violet-600/20 text-violet-300 border-violet-500/30">
                  Quick Entry
                </Badge>
              </CardContent>
            </Card>

            {/* Mini Game Card */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)] hover:scale-105 transform">
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <Gamepad2 className="h-5 w-5 text-cyan-300" />
                  <CardTitle className="text-white">Ocean Games</CardTitle>
                </div>
                <CardDescription className="text-white/70">
                  Relaxing mini-games for mindfulness
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-2">🎮</div>
                  <p className="text-white/80">Bubble Pop</p>
                  <Badge className="mt-3 bg-teal-600/20 text-teal-300 border-teal-500/30">
                    Available
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Coming Soon Card */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)] hover:scale-105 transform">
              <CardHeader>
                <CardTitle className="text-white">More Features</CardTitle>
                <CardDescription className="text-white/70">
                  New tools coming soon
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-white/80">
                  We're constantly adding new ways to help you find your calm.
                </p>
                <Badge className="mt-3 bg-white/20 text-white/80 border-white/30">
                  Coming Soon
                </Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Design Gallery Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black/10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              <span className="text-cyan-400">Design</span> <span className="text-purple-400">Gallery</span>
            </h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Experience the smooth animations, micro-interactions, and ocean-themed design elements that make MindTide special
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {/* Ocean Animations */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)] hover:scale-105 transform">
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <Waves className="h-5 w-5 text-cyan-300" />
                  <CardTitle className="text-white">Ocean Animations</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-white/70 mb-4">
                  Fluid wave animations and loading states inspired by the ocean's natural rhythm
                </CardDescription>
                <div className="flex justify-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full animate-pulse opacity-80" />
                </div>
              </CardContent>
            </Card>

            {/* Interactive Elements */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)] hover:scale-105 transform">
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <Sparkles className="h-5 w-5 text-purple-300" />
                  <CardTitle className="text-white">Micro-interactions</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-white/70 mb-4">
                  Subtle hover effects and smooth transitions that respond to your touch
                </CardDescription>
                <div className="flex space-x-2 justify-center">
                  <div className="w-4 h-4 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                  <div className="w-4 h-4 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                  <div className="w-4 h-4 bg-fuchsia-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                </div>
              </CardContent>
            </Card>

            {/* Color Palette */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)] hover:scale-105 transform">
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <Palette className="h-5 w-5 text-fuchsia-300" />
                  <CardTitle className="text-white">Ocean Palette</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-white/70 mb-4">
                  Carefully curated colors that evoke the depths and beauty of the ocean
                </CardDescription>
                <div className="flex space-x-2 justify-center">
                  <div className="w-6 h-6 bg-slate-800 rounded-full" title="Deep Navy" />
                  <div className="w-6 h-6 bg-cyan-400 rounded-full" title="Turquoise" />
                  <div className="w-6 h-6 bg-purple-500 rounded-full" title="Violet" />
                  <div className="w-6 h-6 bg-fuchsia-500 rounded-full" title="Coral" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <Button 
              onClick={() => window.location.href = '/ui-enhancements'}
              variant="outline" 
              className="border-white/30 text-white hover:bg-white/10 hover:text-white px-8 py-3"
            >
              <Sparkles className="mr-2 h-4 w-4" />
              Explore Full Design Gallery
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/20 backdrop-blur-sm border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Waves className="h-6 w-6 text-cyan-300" />
                <span className="text-xl font-bold text-white">
                  <span className="text-cyan-400">Mind</span>
                  <span className="text-purple-400">Tide</span>
                </span>
              </div>
              <p className="text-white/70">
                Your companion for mental wellness and mindfulness.
              </p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Features</h3>
              <ul className="space-y-2 text-white/70">
                <li>Daily Aphorisms</li>
                <li>Tide Tracker</li>
                <li>Calm Compass</li>
                <li>Micro Journal</li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Connect</h3>
              <ul className="space-y-2 text-white/70">
                <li>About Us</li>
                <li>Support</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>
          <Separator className="my-8 bg-white/10" />
          <div className="text-center text-white/60">
            <p>&copy; 2024 MindTide. All rights reserved.</p>
          </div>
        </div>
      </footer>
      
      <style>{`
        @keyframes float {
          0%, 100% { 
            transform: translateY(0px) scale(1);
          }
          50% { 
            transform: translateY(-10px) scale(1.02);
          }
        }
        
        @keyframes glowPurple {
          0%, 100% { 
            box-shadow: 0 0 20px rgba(139, 92, 246, 1), 0 0 40px rgba(139, 92, 246, 0.9);
          }
          50% { 
            box-shadow: 0 0 30px rgba(139, 92, 246, 1), 0 0 60px rgba(139, 92, 246, 1);
          }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-glow-purple {
          animation: glowPurple 2.25s ease-in-out infinite;
        }
        
        /* Precise Text-Width Based Alignment */
        .mindtide-text {
          display: inline-block;
          /* This gives us the exact width of the text */
        }
        
        /* Create alignment based on text width */
        .logo-aligned,
        .button-aligned {
          position: relative;
          display: flex;
          justify-content: center;
          /* Use CSS calc to position relative to text width */
        }
        

      `}</style>
    </div>
  );
};

export default Index;
