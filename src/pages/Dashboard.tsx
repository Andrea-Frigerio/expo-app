import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Heart, 
  Brain, 
  Moon, 
  Timer, 
  TrendingUp, 
  Waves,
  BarChart3,
  Calendar,
  Settings,
  Play,
  LogOut
} from "lucide-react";
import Navbar from "@/components/Navbar";
import DashboardWeather from "@/components/DashboardWeather";
import OceanFactsCard from "@/components/OceanFactsCard";
import MiniGamesCard from "@/components/MiniGamesCard";

import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { useTheme } from "@/contexts/ThemeContext";

const Dashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { theme } = useTheme();

  const handleLogout = () => {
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

  const quickStats = [
    {
      title: "Mindful Minutes",
      value: "127",
      change: "+12%",
      icon: Brain,
      gradient: "bg-gradient-to-r from-purple-600 to-cyan-600"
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
      gradient: "bg-gradient-to-r from-blue-500 to-purple-600"
    },
    {
      title: "Screen Time",
      value: "4.2h",
      change: "-15%",
      icon: Timer,
      gradient: "bg-gradient-to-r from-purple-600 to-cyan-600"
    }
  ];

  const features = [
    {
      title: "Mood Tracker",
      description: "Track your emotional patterns and identify triggers",
      icon: Heart,
      color: "text-green-400",
      bgColor: "bg-green-400/10"
    },
    {
      title: "Mindful Breaks",
      description: "Guided breathing exercises and micro-meditations",
      icon: Brain,
      color: "text-cyan-400",
      bgColor: "bg-cyan-400/10"
    },
    {
      title: "Digital Wellness",
      description: "Monitor and improve your relationship with technology",
      icon: BarChart3,
      color: "text-purple-400",
      bgColor: "bg-purple-400/10"
    },
    {
      title: "Sleep Insights",
      description: "Understand your sleep patterns and improve rest quality",
      icon: Moon,
      color: "text-cyan-400",
      bgColor: "bg-cyan-400/10"
    },
    {
      title: "Progress Analytics",
      description: "Visualize your wellness journey with detailed insights",
      icon: TrendingUp,
      color: "text-green-400",
      bgColor: "bg-green-400/10"
    },
    {
      title: "Habit Builder",
      description: "Create and maintain healthy digital habits",
      icon: Calendar,
      color: "text-green-400",
      bgColor: "bg-green-400/10"
    }
  ];

  return (
    <div className="min-h-screen relative">
      <div className="parallax-content">
        <Navbar isLoggedIn={true} onLogout={handleLogout} />

        <div className="container mx-auto px-6 py-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className={`text-3xl md:text-4xl font-bold ${theme === 'dark' ? 'text-black' : 'text-white'} mb-2`}>
              Welcome back to{" "}
              <span className="text-cyan-400 font-bold drop-shadow-lg">Mind</span>
              <span className="text-purple-400 font-bold drop-shadow-lg">Tide</span>
            </h1>
            <p className={`text-lg ${theme === 'dark' ? 'text-black/90' : 'text-white'}`}>
              How are you feeling today? Let's continue your wellness journey.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {quickStats.map((stat, index) => (
              <Card key={index} className={`bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_20px_rgba(0,206,209,0.5)]' : 'hover:animate-glow-purple hover:shadow-[0_0_20px_rgba(139,92,246,0.5)]'} hover:scale-105 transform`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className={`text-sm ${theme === 'dark' ? 'text-cyan-400/80' : 'text-white'} mb-1`}>{stat.title}</p>
                      <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>{stat.value}</p>
                      <p className={`text-sm ${theme === 'dark' ? 'text-cyan-400/70' : 'text-white'}`}>{stat.change} from last week</p>
                    </div>
                    <div className={`w-12 h-12 rounded-xl ${stat.gradient} flex items-center justify-center`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>



          {/* Weather, Ocean Facts, and Quick Actions - Stacked Vertically */}
          <div className="space-y-6 mb-8">
            {/* Weather, Ocean Facts, and Mini Games - Three Columns */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <OceanFactsCard />
              <DashboardWeather />
              <MiniGamesCard />
            </div>
            
            {/* Quick Actions */}
            <Card className={`bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_20px_rgba(0,206,209,0.5)]' : 'hover:animate-glow-purple hover:shadow-[0_0_20px_rgba(139,92,246,0.5)]'} hover:scale-[1.02] transform p-6`}>
              <CardContent className="p-0">
                <h2 className={`text-xl font-semibold ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'} mb-4`}>Quick Actions</h2>
                <div className="flex flex-wrap gap-3">
                  <Button variant="tide" onClick={comingSoonToast} className="group">
                    <Play className="w-4 h-4 group-hover:animate-pulse mr-2" />
                    Start Meditation
                  </Button>
                  <Button variant="tide" onClick={comingSoonToast}>
                    <Heart className="w-4 h-4 mr-2" />
                    Log Mood
                  </Button>
                  <Button variant="tide" onClick={comingSoonToast}>
                    <Timer className="w-4 h-4 mr-2" />
                    Take a Break
                  </Button>
                  <Button variant="tide" onClick={comingSoonToast}>
                    <Settings className="w-4 h-4 mr-2" />
                    Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Feature Cards */}
          <div className="mb-8">
            <h2 className={`text-2xl font-semibold ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'} mb-6`}>Your Wellness Tools</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <Card 
                  key={index} 
                  className={`bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_20px_rgba(0,206,209,0.5)]' : 'hover:animate-glow-purple hover:shadow-[0_0_20px_rgba(139,92,246,0.5)]'} hover:scale-105 transform cursor-pointer group`}
                  onClick={comingSoonToast}
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 rounded-xl ${feature.bgColor} flex items-center justify-center group-hover:scale-110 transition-smooth`}>
                        <feature.icon className={`w-6 h-6 ${feature.color}`} />
                      </div>
                      <div>
                        <CardTitle className={`text-lg ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`}>{feature.title}</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <CardDescription className={`${theme === 'dark' ? 'text-black/80' : 'text-white'}`}>
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Today's Inspiration */}
          <Card className={`bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_20px_rgba(0,206,209,0.5)]' : 'hover:animate-glow-purple hover:shadow-[0_0_20px_rgba(139,92,246,0.5)]'} hover:scale-[1.02] transform`}>
            <CardContent className="p-8 text-center">
              <Waves className={`w-12 h-12 mx-auto mb-4 ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'} animate-pulse`} />
              <h3 className={`text-xl font-semibold ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'} mb-2`}>
                Today's Mindful Moment
              </h3>
              <p className={`text-lg ${theme === 'dark' ? 'text-black/80' : 'text-white'} italic max-w-2xl mx-auto`}>
                "Like the ocean tides, our thoughts and emotions naturally ebb and flow. 
                The key is learning to surf the waves rather than fighting against them."
              </p>
              <Button variant="tide" className="mt-6" onClick={comingSoonToast}>
                Explore More Insights
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;