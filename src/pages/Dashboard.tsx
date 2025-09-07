import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  BarChart3, 
  Heart, 
  Timer, 
  BookOpen, 
  Brain, 
  TrendingUp, 
  Play, 
  Settings, 
  Waves,
  Moon,
  Wind
} from "lucide-react";
import Navbar from "@/components/Navbar";
import JournalButton from "@/components/JournalButton";
import JournalModal from "@/components/JournalModal";
import MindfulMinutes from "@/components/MindfulMinutes";
import TakeABreakModal from "@/components/TakeABreakModal";
import OceanFactsCard from "@/components/OceanFactsCard";
import { CurrentLocationWeatherCard } from "@/components/CurrentLocationWeatherCard";
import MiniGamesCard from "@/components/MiniGamesCard";
import MindfulMomentCard from "@/components/cards/MindfulMomentCard";
import MoodLoggingModal from "@/components/MoodLoggingModal";
import { useTheme } from "@/contexts/ThemeContext";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";

const Dashboard = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  const { theme } = useTheme();
  const { logout } = useAuth();
  const [isJournalOpen, setIsJournalOpen] = useState(false);
  const [isMindfulMinutesOpen, setIsMindfulMinutesOpen] = useState(false);
  const [mindfulMinutesTab, setMindfulMinutesTab] = useState<'metrics' | 'achievements' | 'actions'>('metrics');
  const [isMoodLoggingOpen, setIsMoodLoggingOpen] = useState(false);
  const [isTakeABreakOpen, setIsTakeABreakOpen] = useState(false);

  // Handle URL parameters for opening modals
  useEffect(() => {
    const openModal = searchParams.get('open');
    const tab = searchParams.get('tab') as 'metrics' | 'achievements' | 'actions';
    
    if (openModal === 'mindful-minutes') {
      setIsMindfulMinutesOpen(true);
      if (tab && ['metrics', 'achievements', 'actions'].includes(tab)) {
        setMindfulMinutesTab(tab);
      }
    }
  }, [searchParams]);

  const handleLogout = () => {
    logout();
    toast({
      title: "See you later!",
      description: "You've been logged out successfully.",
    });
    navigate("/");
  };

  const comingSoonToast = () => {
    toast({
      title: "Coming Soon!",
      description: "This feature is currently in development.",
    });
  };

  const handleFeatureClick = (title: string) => {
    if (title === "Ocean Journal") {
      setIsJournalOpen(true);
    } else if (title === "Mindful Minutes") {
      setIsMindfulMinutesOpen(true);
    } else if (title === "Mindful Breaks") {
      setIsTakeABreakOpen(true);
    } else {
      comingSoonToast();
    }
  };

  const quickStats = [
    {
      title: "Mindful Minutes",
      value: "127",
      change: "+12%",
      icon: Brain,
      gradient: "bg-gradient-to-r from-cyan-600 to-cyan-600"
    },
    {
      title: "Stress Level",
      value: "Low",
      change: "-23%",
      icon: Heart,
      gradient: "bg-gradient-to-r from-cyan-500 to-green-500"
    },
    {
      title: "Sleep Quality",
      value: "Good",
      change: "+8%",
      icon: Moon,
      gradient: "bg-gradient-to-r from-blue-500 to-cyan-600"
    },
    {
      title: "Screen Time",
      value: "4.2h",
      change: "-15%",
      icon: Timer,
      gradient: "bg-gradient-to-r from-cyan-600 to-cyan-600"
    }
  ];

  const features = [
    {
      title: "Ocean Journal",
      description: "Track your daily mood and emotional patterns",
      icon: BookOpen,
      bgColor: "bg-blue-500/20",
      color: "text-blue-400",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      title: "Mood Tracker", 
      description: "Monitor your emotional well-being over time",
      icon: Heart,
      bgColor: "bg-purple-500/20",
      color: "text-purple-400",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "Mindful Breaks",
      description: "Take mindful breaks throughout your day",
      icon: Timer,
      bgColor: "bg-green-500/20", 
      color: "text-green-400",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      title: "Breathing Exercises",
      description: "Practice breathing techniques for relaxation",
      icon: Wind,
      bgColor: "bg-cyan-500/20",
      color: "text-cyan-400",
      gradient: "from-cyan-500 to-blue-500"
    },
    {
      title: "Meditation Timer",
      description: "Set custom meditation sessions",
      icon: Moon,
      bgColor: "bg-indigo-500/20",
      color: "text-indigo-400", 
      gradient: "from-indigo-500 to-purple-500"
    },
    {
      title: "Wellness Insights",
      description: "Get personalized wellness recommendations",
      icon: Brain,
      bgColor: "bg-pink-500/20",
      color: "text-pink-400",
      gradient: "from-pink-500 to-rose-500"
    }
  ];

  return (
    <div className="min-h-screen relative">
      <div className="parallax-content">
        <Navbar currentPage="dashboard" />

        <div className="container mx-auto px-6 py-6">
          {/* Welcome Section */}
          <div className="mb-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className={`text-3xl md:text-4xl font-bold ${theme === 'dark' ? 'text-black' : 'text-white'} mb-2`}>
                  Welcome back to{" "}
                  <span className="text-cyan-400 font-bold drop-shadow-lg">Mind</span>
                  <span className="text-purple-400 font-bold drop-shadow-lg">Tide</span>
                </h1>
                <p className={`text-lg ${theme === 'dark' ? 'text-black' : 'text-white'}`}>
                  How are you feeling today? Let's continue your wellness journey.
                </p>
              </div>
              
              {/* Quick Micro-Meditation Button - Removed, now available in MeditationTool */}
            </div>
          </div>

          {/* Quick Stats - Mobile Optimized */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 mb-4 sm:mb-6">
            {quickStats.map((stat, index) => (
              <Card 
                key={index} 
                className={`bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_20px_rgba(0,206,209,0.5)]' : 'hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)]'} hover:scale-105 transform cursor-pointer`}
                onClick={() => stat.title === "Mindful Minutes" ? setIsMindfulMinutesOpen(true) : null}
              >
                <CardContent className="p-2 sm:p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <p className={`text-xs sm:text-sm ${theme === 'dark' ? 'text-black font-bold' : 'text-white font-bold'} mb-1 truncate`}>{stat.title}</p>
                      <p className={`text-lg sm:text-xl font-bold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>{stat.value}</p>
                      <p className={`text-xs ${theme === 'dark' ? 'text-black font-bold' : 'text-white font-bold'} hidden sm:block`}>{stat.change} from last week</p>
                    </div>
                    <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg ${stat.gradient} flex items-center justify-center flex-shrink-0`}>
                      <stat.icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Weather, Ocean Facts, and Quick Actions - Stacked Vertically */}
          <div className="space-y-4 mb-6">
            {/* Weather, Ocean Facts, and Mini Games - Mobile Optimized */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              <div className="flex justify-center">
                <div className="w-full max-w-sm h-full">
                  <OceanFactsCard />
                </div>
              </div>
              <div className="flex justify-center">
                <div className="w-full max-w-sm h-full">
                  <CurrentLocationWeatherCard />
                </div>
              </div>
              <div className="flex justify-center">
                <div className="w-full max-w-sm h-full">
                  <MiniGamesCard />
                </div>
              </div>
            </div>
              
            {/* Quick Actions */}
            <Card className={`bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_20px_rgba(0,206,209,0.5)]' : 'hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)]'} hover:scale-[1.02] transform p-4`}>
              <CardContent className="p-0">
                <h2 className={`text-base sm:text-lg font-semibold ${theme === 'dark' ? 'text-[#9570DD]' : 'text-mindTurquoise'} mb-2 sm:mb-3`}>Quick Actions</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap gap-2">
                  <JournalButton onClick={() => setIsJournalOpen(true)} />
                  <Button
                    onClick={() => navigate('/meditation')}
                    className="btn-journal group relative overflow-hidden"
                    size="mobile"
                  >
                    <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                      theme === 'dark' 
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-600' 
                        : 'bg-gradient-to-r from-[#8A2BE2] to-[#FF00FF]'
                    }`}></div>
                    <div className="relative flex items-center space-x-2">
                      <Play className={`w-4 h-4 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                      <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Start Meditation</span>
                    </div>
                    
                    {/* Floating particles */}
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                      <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                    </div>
                  </Button>
                  <Button
                    onClick={() => setIsMoodLoggingOpen(true)}
                    className="btn-journal group relative overflow-hidden"
                    size="mobile"
                  >
                    <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                      theme === 'dark' 
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-600' 
                        : 'bg-gradient-to-r from-[#8A2BE2] to-[#FF00FF]'
                    }`}></div>
                    <div className="relative flex items-center space-x-2">
                      <Heart className={`w-4 h-4 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                      <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Log Mood</span>
                    </div>
                    
                    {/* Floating particles */}
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                      <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                    </div>
                  </Button>
                  <Button
                    onClick={() => setIsTakeABreakOpen(true)}
                    className="btn-journal group relative overflow-hidden"
                  >
                    <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                      theme === 'dark' 
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-600' 
                        : 'bg-gradient-to-r from-[#8A2BE2] to-[#FF00FF]'
                    }`}></div>
                    <div className="relative flex items-center space-x-2">
                      <Timer className={`w-4 h-4 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                      <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Take a Break</span>
                    </div>
                    
                    {/* Floating particles */}
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                      <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                    </div>
                  </Button>

                  <Button
                    onClick={comingSoonToast}
                    className="btn-journal group relative overflow-hidden"
                  >
                    <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                      theme === 'dark' 
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-600' 
                        : 'bg-gradient-to-r from-[#8A2BE2] to-[#FF00FF]'
                    }`}></div>
                    <div className="relative flex items-center space-x-2">
                      <Settings className={`w-4 h-4 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                      <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Settings</span>
                    </div>
                    
                    {/* Floating particles */}
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                      <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Feature Cards */}
          <div className="mb-6">
            <h2 className={`text-xl font-semibold ${theme === 'dark' ? 'text-[#9570DD]' : 'text-mindTurquoise'} mb-4`}>Your Wellness Tools</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {features.map((feature, index) => (
                <Card 
                  key={index} 
                  className={`bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_20px_rgba(0,206,209,0.5)]' : 'hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)]'} hover:scale-105 transform cursor-pointer group`}
                  onClick={() => handleFeatureClick(feature.title)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-lg ${feature.bgColor} flex items-center justify-center group-hover:scale-110 transition-smooth`}>
                        <feature.icon className={`w-5 h-5 ${feature.color}`} />
                      </div>
                      <div>
                        <CardTitle className={`text-base ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`}>{feature.title}</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <CardDescription className={`${theme === 'dark' ? 'text-black' : 'text-white'}`}>
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Today's Mindful Moment */}
          <MindfulMomentCard />
        </div>
      </div>

      {/* Journal Modal */}
      <JournalModal 
        isOpen={isJournalOpen} 
        onClose={() => setIsJournalOpen(false)} 
      />

      {/* Mindful Minutes Modal */}
      <MindfulMinutes
        isOpen={isMindfulMinutesOpen}
        onClose={() => setIsMindfulMinutesOpen(false)}
        activeTab={mindfulMinutesTab}
        onTabChange={(tab) => setMindfulMinutesTab(tab)}
      />

      {/* Mood Logging Modal */}
      <MoodLoggingModal
        isOpen={isMoodLoggingOpen}
        onClose={() => setIsMoodLoggingOpen(false)}
      />

      {/* Take a Break Modal */}
      <TakeABreakModal
        isOpen={isTakeABreakOpen}
        onClose={() => setIsTakeABreakOpen(false)}
      />
    </div>
  );
};

export default Dashboard;