import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";
import { Menu, X, Waves } from "lucide-react";
import MindTideLogo from "./MindTideLogo";
import ThemeToggle from "./ThemeToggle";
import { useTheme } from "@/contexts/ThemeContext";

interface NavbarProps {
  isLoggedIn?: boolean;
  onLogout?: () => void;
}

const Navbar = ({ isLoggedIn = false, onLogout }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme } = useTheme();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className="mindtide-navbar m-4 rounded-3xl">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-24 h-12 relative overflow-hidden rounded-xl group-hover:animate-wave">
              <MindTideLogo 
                width={48} 
                height={48} 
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
            {isLoggedIn ? (
              <>
                <Link to="/dashboard">
                  <Button variant="ghost" className="text-mindTurquoise hover:text-mindFuchsia transition-colors duration-300">
                    Dashboard
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  onClick={onLogout}
                  className={`hover:bg-destructive/10 hover:text-destructive hover:border-destructive ${theme === 'dark' ? 'text-purple-400' : 'text-white bg-mindViolet border-mindViolet hover:bg-mindViolet/90'}`}
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link to="/auth">
                  <Button variant="ghost" className="text-mindTurquoise hover:text-mindFuchsia transition-colors duration-300">
                    Login
                  </Button>
                </Link>
                <Link to="/auth">
                  <Button variant="tide">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
            
            {/* Theme Toggle */}
            <ThemeToggle size="sm" />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <ThemeToggle size="sm" />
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
              {isLoggedIn ? (
                <>
                  <Link to="/dashboard" onClick={() => setIsMenuOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start text-mindTurquoise hover:text-mindFuchsia transition-colors duration-300">
                      Dashboard
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    onClick={() => {
                      onLogout?.();
                      setIsMenuOpen(false);
                    }}
                    className={`w-full hover:bg-destructive/10 hover:text-destructive hover:border-destructive ${theme === 'dark' ? 'text-purple-400' : 'text-white bg-mindViolet border-mindViolet hover:bg-mindViolet/90'}`}
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Link to="/auth" onClick={() => setIsMenuOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start text-mindTurquoise hover:text-mindFuchsia transition-colors duration-300">
                      Login
                    </Button>
                  </Link>
                  <Link to="/auth" onClick={() => setIsMenuOpen(false)}>
                    <Button variant="tide" className="w-full">
                      Get Started
                    </Button>
                  </Link>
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