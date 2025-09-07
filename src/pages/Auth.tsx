import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Waves, Eye, EyeOff } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useTheme } from "@/contexts/ThemeContext";
import { useAuth } from "@/contexts/AuthContext";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { theme } = useTheme();
  const { login } = useAuth();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isSubmitting) return; // Prevent double submission
    
    if (!isLogin && formData.password !== formData.confirmPassword) {
      toast({
        title: "Passwords don't match",
        description: "Please make sure your passwords match.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate successful auth
    toast({
      title: isLogin ? "Welcome back!" : "Account created!",
      description: isLogin 
        ? "You've successfully logged into MindTide." 
        : "Welcome to your MindTide journey.",
    });
    
    // Set login state and navigate to dashboard
    login(rememberMe);
    setTimeout(() => {
      navigate("/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative">
      <div className="parallax-content">

      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-4 mb-2">
            <Link 
              to="/" 
              className="bg-purple-600/20 backdrop-blur-sm border border-purple-500/30 p-2 rounded-xl hover:scale-105 transition-smooth group hover:bg-purple-600/30"
            >
              <ArrowLeft className="w-4 h-4 text-cyan-400 group-hover:text-cyan-300" />
            </Link>
            <h1 className="text-3xl font-bold text-white">
              Welcome to{" "}
              <span className="text-3xl font-bold">
                <span className="text-cyan-400">Mind</span>
                <span className="text-purple-400">Tide</span>
              </span>
            </h1>
          </div>
          <p className="text-white">
            Your journey to digital wellness begins here
          </p>
        </div>

        {/* Auth Form */}
        <Card className="bg-green-900/40 backdrop-blur-sm border border-green-700/50 shadow-xl shadow-purple-500/30 ring-2 ring-purple-500/50">
          <CardHeader className="text-center pb-4">
            <Tabs value={isLogin ? "login" : "signup"} className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-muted/20">
                <TabsTrigger 
                  value="login" 
                  onClick={() => setIsLogin(true)}
                  className="data-[state=active]:bg-mindTurquoise data-[state=active]:text-white hover:bg-mindTurquoise/50 hover:text-white transition-colors text-white/80 data-[state=inactive]:text-white/80"
                >
                  Login
                </TabsTrigger>
                <TabsTrigger 
                  value="signup" 
                  onClick={() => setIsLogin(false)}
                  className="data-[state=active]:bg-purple-600 data-[state=active]:text-white data-[state=active]:border-purple-500 hover:bg-purple-600 hover:text-white transition-colors text-purple-300 data-[state=inactive]:text-purple-300 hover:bg-purple-600/90"
                >
                  Sign Up
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>

          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Field */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-white">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="bg-input/50 border-border/50 focus:border-primary focus:ring-primary/20 text-white placeholder:text-white/70"
                />
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-white">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                    className="bg-input/50 border-border/50 focus:border-primary focus:ring-primary/20 pr-10 text-white placeholder:text-white/70"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <Eye className="h-4 w-4 text-muted-foreground" />
                    )}
                  </Button>
                </div>
              </div>

              {/* Remember Me Checkbox */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="rememberMe"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 text-purple-600 bg-input/50 border-border/50 rounded focus:ring-purple-500 focus:ring-2"
                  />
                  <Label htmlFor="rememberMe" className="text-white text-sm cursor-pointer">
                    Remember me
                  </Label>
                </div>
                <p className="text-xs text-white/60 ml-6">
                  Stay logged in on this device for 30 days
                </p>
              </div>

              {/* Confirm Password Field (Sign Up Only) */}
              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-white">Confirm Password</Label>
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    required
                    className="bg-input/50 border-border/50 focus:border-primary focus:ring-primary/20 text-white placeholder:text-white/70"
                  />
                </div>
              )}

              {/* Submit Button */}
              <Button 
                type="submit" 
                className="w-full btn-journal group relative overflow-hidden"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Processing...</span>
                  </div>
                ) : (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative flex items-center space-x-2">
                      <span className="font-semibold">{isLogin ? "Sign In" : "Create Account"}</span>
                      <Waves className="group-hover:animate-wave" />
                    </div>
                    
                    {/* Floating particles */}
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                      <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                    </div>
                  </>
                )}
              </Button>
            </form>

            {/* Forgot Password Link (Login Only) */}
            {isLogin && (
              <div className="text-center">
                <Button variant="link" className="text-mindTurquoise hover:text-mindFuchsia transition-colors duration-300 p-0">
                  Forgot your password?
                </Button>
              </div>
            )}

            {/* Terms Text (Sign Up Only) */}
            {!isLogin && (
              <p className="text-xs text-muted-foreground text-center">
                By creating an account, you agree to our{" "}
                <Button variant="link" className="p-0 h-auto text-xs text-mindTurquoise hover:text-mindFuchsia transition-colors duration-300">
                  Terms of Service
                </Button>{" "}
                and{" "}
                <Button variant="link" className="p-0 h-auto text-xs text-mindTurquoise hover:text-mindFuchsia transition-colors duration-300">
                  Privacy Policy
                </Button>
              </p>
            )}
          </CardContent>
        </Card>
      </div>
      </div>
    </div>
  );
};

export default Auth;