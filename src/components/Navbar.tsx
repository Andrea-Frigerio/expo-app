import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";
import { Menu, X, Waves, Home, BarChart3 } from "lucide-react";
import MindTideLogo from "./MindTideLogo";
import ThemeToggle from "./ThemeToggle";
import { useTheme } from "@/contexts/ThemeContext";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

interface NavbarProps {
  currentPage?: 'home' | 'dashboard' | 'other';
}

const Navbar = ({ currentPage = 'other' }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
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

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className="mindtide-navbar m-4 rounded-3xl">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-36 h-18 relative overflow-hidden rounded-xl group-hover:animate-wave">
              <MindTideLogo 
                width={72} 
                height={72} 
                className="object-contain"
              />
            </div>
            <span className="text-xl font-bold text-white">
              <span className="text-cyan-400">Mind</span>
              <span className="text-purple-400">Tide</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {currentPage === 'dashboard' ? (
              <Link to="/">
                <Button className="btn-journal group relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative flex items-center space-x-2">
                    <Home className={`w-5 h-5 group-hover:animate-pulse ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                    <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Home</span>
                    <Waves className={`w-4 h-4 opacity-70 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                  </div>
                  
                  {/* Floating particles */}
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                  </div>
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/dashboard">
                  <Button
                    className="btn-journal group relative overflow-hidden"
                    size="mobile"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative flex items-center space-x-2">
                      <BarChart3 className={`w-5 h-5 group-hover:animate-pulse ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                      <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Dashboard</span>
                    </div>
                    
                    {/* Floating particles */}
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                      <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                    </div>
                  </Button>
                </Link>
                {isLoggedIn ? (
                  <Button
                    onClick={handleLogout}
                    className="btn-journal group relative overflow-hidden"
                    size="mobile"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative z-10">
                      <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Logout</span>
                    </div>
                    
                    {/* Floating particles */}
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                      <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                    </div>
                  </Button>
                ) : (
                  <Link to="/auth">
                    <Button className="btn-journal group relative overflow-hidden" size="mobile">
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="relative z-10">
                        <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Login</span>
                      </div>
                      
                      {/* Floating particles */}
                      <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                        <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                      </div>
                    </Button>
                  </Link>
                )}
              </>
            )}
            
            {/* Theme Toggle */}
            <ThemeToggle size="md" />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <ThemeToggle size="md" />
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMenu}
              className="text-foreground hover:text-primary"
            >
              {isMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-border/30">
            <div className="flex flex-col space-y-3">
              {currentPage === 'dashboard' ? (
                <Link to="/" onClick={() => setIsMenuOpen(false)}>
                  <Button className="btn-journal group relative overflow-hidden w-full justify-start">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative flex items-center space-x-2">
                      <Home className={`w-5 h-5 group-hover:animate-pulse ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                      <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Home</span>
                      <Waves className={`w-4 h-4 opacity-70 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                    </div>
                    
                    {/* Floating particles */}
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                      <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                    </div>
                  </Button>
                </Link>
              ) : (
                <>
                  <Link to="/dashboard" onClick={() => setIsMenuOpen(false)}>
                    <Button className="btn-journal group relative overflow-hidden w-full justify-start">
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="relative flex items-center space-x-2">
                        <BarChart3 className={`w-5 h-5 group-hover:animate-pulse ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                        <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Dashboard</span>
                      </div>
                      
                      {/* Floating particles */}
                      <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                        <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                      </div>
                    </Button>
                  </Link>
                  {isLoggedIn ? (
                    <Button 
                      onClick={() => {
                        handleLogout();
                        setIsMenuOpen(false);
                      }}
                      className="btn-journal group relative overflow-hidden w-full justify-start"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="relative z-10">
                        <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Logout</span>
                      </div>
                      
                      {/* Floating particles */}
                      <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                        <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                      </div>
                    </Button>
                  ) : (
                    <Link to="/auth" onClick={() => setIsMenuOpen(false)}>
                      <Button className="btn-journal group relative overflow-hidden w-full justify-start">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div className="relative z-10">
                          <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Login</span>
                        </div>
                        
                        {/* Floating particles */}
                        <div className="absolute inset-0 pointer-events-none">
                          <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                          <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                        </div>
                      </Button>
                    </Link>
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;