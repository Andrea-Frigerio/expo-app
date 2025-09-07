import React from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import ThemeToggle from '@/components/ThemeToggle';
import { Button } from '@/components/ui/button';
// import { Square } from 'lucide-react';

const Landing = () => {
  const { theme } = useTheme();
  const { isLoggedIn, logout } = useAuth();
  const { toast } = useToast();
  
  const handleLogout = () => {
    logout();
    toast({
      title: "Logged out successfully",
      description: "You have been logged out. Come back soon!",
    });
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-cyan-900">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-black/10 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <span className="text-xl font-bold text-white">
              <span className="text-cyan-400">Mind</span>
              <span className="text-purple-400">Tide</span>
            </span>
            
            {/* Theme Toggle Button */}
            <ThemeToggle size="md" />
          </div>
        </div>
      </div>
      
      <div className="flex items-center justify-center h-screen">
        <div className="text-center space-y-6">
          <h1 className="text-4xl font-bold text-white mb-4">Welcome to MindTide - TEST 123</h1>
          <p className="text-white/80 mb-8">Your journey to mindful wellness begins here</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* Dashboard Button */}
            <Button
              onClick={() => window.location.href = '/dashboard'}
              className="btn-journal group relative overflow-hidden"
            >
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                theme === 'dark' 
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600' 
                  : 'bg-gradient-to-r from-blue-600 to-purple-600'
              }`}></div>
              <div className="relative flex items-center space-x-2">
                <span className="text-black text-lg">📊 </span>
                <span className="font-semibold text-black">Dashboard</span>
              </div>
              
              {/* Floating particles */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
              </div>
            </Button>

            {/* Login/Logout Button */}
            <Button
              onClick={isLoggedIn ? handleLogout : () => window.location.href = '/auth'}
              className="btn-journal group relative overflow-hidden"
            >
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                theme === 'dark' 
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600' 
                  : 'bg-gradient-to-r from-blue-600 to-purple-600'
              }`}></div>
              <div className="relative z-10">
                <span className="font-semibold text-black">
                  {isLoggedIn ? 'Logout' : 'Login'}
                </span>
              </div>
              
              {/* Floating particles */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
              </div>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;