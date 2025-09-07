import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ChevronDown, Compass, BookOpen, Gamepad2, Quote, Palette, Sparkles, BarChart3, Menu, X } from 'lucide-react';
import MindTideLogo from '@/components/MindTideLogo';
import ThemeToggle from '@/components/ThemeToggle';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import HorizontalCardCarousel from '@/components/HorizontalCardCarousel';

const Index = () => {
  const { theme } = useTheme();
  const { isLoggedIn, logout } = useAuth();
  const { toast } = useToast();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const scrollToFeatures = () => {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLogout = () => {
    logout();
    toast({
      title: "Logged out successfully",
      description: "You have been logged out. Come back soon!",
    });
  };

  return (
    <div className="min-h-screen relative">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-black/10 backdrop-blur-sm border-b border-white/10 navbar">
        <div className="max-w-7xl mx-auto px-1 sm:px-4 md:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              {/* Custom Wave Pattern matching the logo */}
              <div className="h-6 w-6 sm:h-8 sm:w-8 flex items-center justify-center">
                <svg 
                  viewBox="0 0 32 32" 
                  className="h-full w-full text-cyan-300"
                  fill="currentColor"
                >
                  {/* Wave pattern matching the logo design */}
                  <path d="M2 24c2-2 4-3 6-3s4 1 6 3 4 3 6 3 4-1 6-3 4-3 6-3 4 1 6 3" 
                        stroke="currentColor" 
                        strokeWidth="1.5" 
                        fill="none" 
                        strokeLinecap="round"/>
                  <path d="M2 20c2-2 4-3 6-3s4 1 6 3 4 3 6 3 4-1 6-3 4-3 6-3 4 1 6 3" 
                        stroke="currentColor" 
                        strokeWidth="1.5" 
                        fill="none" 
                        strokeLinecap="round"/>
                  <path d="M2 16c2-2 4-3 6-3s4 1 6 3 4 3 6 3 4-1 6-3 4-3 6-3 4 1 6 3" 
                        stroke="currentColor" 
                        strokeWidth="1.5" 
                        fill="none" 
                        strokeLinecap="round"/>
                </svg>
              </div>
              <span className="text-lg sm:text-xl font-bold text-white">
                <span className="text-cyan-400">Mind</span>
                <span className="text-purple-400">Tide</span>
              </span>
            </div>
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
              <Button
                onClick={() => window.location.href = '/dashboard'}
                className="btn-journal group relative overflow-hidden"
                size="mobile"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative flex items-center space-x-2">
                  <BarChart3 className={`w-5 h-5 group-hover:animate-pulse ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                  <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Dashboard</span>
                  {/* Custom Wave Pattern */}
                  <svg 
                    viewBox="0 0 16 16" 
                    className={`w-4 h-4 opacity-70 ${theme === 'dark' ? 'text-black' : 'text-white'}`}
                    fill="currentColor"
                  >
                    <path d="M1 12c1-1 2-1.5 3-1.5s2 0.5 3 1.5 2 1.5 3 1.5 2-0.5 3-1.5" 
                          stroke="currentColor" 
                          strokeWidth="1" 
                          fill="none" 
                          strokeLinecap="round"/>
                    <path d="M1 10c1-1 2-1.5 3-1.5s2 0.5 3 1.5 2 1.5 3 1.5 2-0.5 3-1.5" 
                          stroke="currentColor" 
                          strokeWidth="1" 
                          fill="none" 
                          strokeLinecap="round"/>
                    <path d="M1 8c1-1 2-1.5 3-1.5s2 0.5 3 1.5 2 1.5 3 1.5 2-0.5 3-1.5" 
                          stroke="currentColor" 
                          strokeWidth="1" 
                          fill="none" 
                          strokeLinecap="round"/>
                  </svg>
                </div>
                
                {/* Floating particles */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                  <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                </div>
              </Button>
              
              <Button
                onClick={isLoggedIn ? handleLogout : () => window.location.href = '/auth'}
                className="btn-journal group relative overflow-hidden"
                size="mobile"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>
                    {isLoggedIn ? 'Logout' : 'Login'}
                  </span>
                </div>
                
                {/* Floating particles */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                  <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                </div>
              </Button>
              
              <ThemeToggle size="sm" />
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-md text-white hover:bg-white/10 transition"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-black/20 backdrop-blur-sm border-b border-white/10 px-4 pt-2 pb-4 space-y-3 shadow-lg">
          <Button
            onClick={() => window.location.href = '/dashboard'}
            className="w-full btn-journal group relative overflow-hidden"
            size="mobile"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center justify-center space-x-2">
              <BarChart3 className={`w-4 h-4 group-hover:animate-pulse ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
              <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Dashboard</span>
            </div>
          </Button>
          
          <Button
            onClick={isLoggedIn ? handleLogout : () => window.location.href = '/auth'}
            className="w-full btn-journal group relative overflow-hidden"
            size="mobile"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10">
              <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>
                {isLoggedIn ? 'Logout' : 'Login'}
              </span>
            </div>
          </Button>
          
          <div className="flex justify-center">
            <ThemeToggle size="sm" />
          </div>
        </div>
      )}

            {/* Hero Section */}
      <section className="relative min-h-screen flex items-start sm:items-center justify-center px-4 sm:px-6 lg:px-8 hero-section">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto hero-content pt-20 sm:pt-0">
          {/* Title Section */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white tracking-tight mb-1 sm:mb-3 md:mb-6 animate-wave">
            <span className="text-cyan-400 font-bold drop-shadow-lg">Mind</span>
            <span className="text-purple-400 font-bold drop-shadow-lg">Tide</span>
          </h1>
          <p className="text-sm sm:text-lg md:text-xl lg:text-2xl text-white/90 leading-relaxed mb-4 sm:mb-6 md:mb-8 animate-wave-delayed px-4">
            Ride the waves of your mind. Find your calm.
          </p>
          {/* MindTide Logo - Centered with hero text */}
          <div className="flex items-center justify-center mb-8 sm:mb-8 md:mb-12 animate-wave">
            <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-48 md:h-48 lg:w-60 lg:h-60 relative animate-float hero-logo">
              <MindTideLogo
                width={240}
                height={240}
                className="w-full h-full object-contain drop-shadow-2xl"
              />
            </div>
          </div>
          {/* Get Started Button - Centered below logo */}
          <div className="flex items-center justify-center animate-wave-delayed mt-1 sm:mt-6">
            <Button
              onClick={scrollToFeatures}
              size="mobile"
              className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white px-4 sm:px-6 md:px-8 py-2 sm:py-3 text-sm sm:text-base md:text-lg animate-glow-purple"
            >
              Get Started
              <ChevronDown className="ml-1 sm:ml-2 h-4 w-4 sm:h-5 sm:w-5" />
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

          {/* Horizontal Card Carousel */}
          <HorizontalCardCarousel />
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
                  {/* Custom Wave Pattern */}
                  <svg 
                    viewBox="0 0 20 20" 
                    className="h-5 w-5 text-cyan-300"
                    fill="currentColor"
                  >
                    <path d="M1 15c1.5-1.5 3-2 5-2s3.5 0.5 5 2 3 2 5 2 3.5-0.5 5-2" 
                          stroke="currentColor" 
                          strokeWidth="1.2" 
                          fill="none" 
                          strokeLinecap="round"/>
                    <path d="M1 12c1.5-1.5 3-2 5-2s3.5 0.5 5 2 3 2 5 2 3.5-0.5 5-2" 
                          stroke="currentColor" 
                          strokeWidth="1.2" 
                          fill="none" 
                          strokeLinecap="round"/>
                    <path d="M1 9c1.5-1.5 3-2 5-2s3.5 0.5 5 2 3 2 5 2 3.5-0.5 5-2" 
                          stroke="currentColor" 
                          strokeWidth="1.2" 
                          fill="none" 
                          strokeLinecap="round"/>
                  </svg>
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
                {/* Custom Wave Pattern */}
                <svg 
                  viewBox="0 0 24 24" 
                  className="h-6 w-6 text-cyan-300"
                  fill="currentColor"
                >
                  <path d="M1 18c2-2 4-3 6-3s4 1 6 3 4 3 6 3 4-1 6-3" 
                        stroke="currentColor" 
                        strokeWidth="1.5" 
                        fill="none" 
                        strokeLinecap="round"/>
                  <path d="M1 15c2-2 4-3 6-3s4 1 6 3 4 3 6 3 4-1 6-3" 
                        stroke="currentColor" 
                        strokeWidth="1.5" 
                        fill="none" 
                        strokeLinecap="round"/>
                  <path d="M1 12c2-2 4-3 6-3s4 1 6 3 4 3 6 3 4-1 6-3" 
                        stroke="currentColor" 
                        strokeWidth="1.5" 
                        fill="none" 
                        strokeLinecap="round"/>
                </svg>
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
