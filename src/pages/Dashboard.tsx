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
  Play
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const Dashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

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
      gradient: "bg-gradient-tide"
    },
    {
      title: "Stress Level",
      value: "Low",
      change: "-23%",
      icon: Heart,
      gradient: "bg-gradient-wave"
    },
    {
      title: "Sleep Quality",
      value: "Good",
      change: "+8%",
      icon: Moon,
      gradient: "bg-gradient-ocean"
    },
    {
      title: "Screen Time",
      value: "4.2h",
      change: "-15%",
      icon: Timer,
      gradient: "bg-gradient-tide"
    }
  ];

  const features = [
    {
      title: "Mood Tracker",
      description: "Track your emotional patterns and identify triggers",
      icon: Heart,
      color: "text-sea-green",
      bgColor: "bg-sea-green/10"
    },
    {
      title: "Mindful Breaks",
      description: "Guided breathing exercises and micro-meditations",
      icon: Brain,
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      title: "Digital Wellness",
      description: "Monitor and improve your relationship with technology",
      icon: BarChart3,
      color: "text-purple-tide",
      bgColor: "bg-purple-tide/10"
    },
    {
      title: "Sleep Insights",
      description: "Understand your sleep patterns and improve rest quality",
      icon: Moon,
      color: "text-turquoise-wave",
      bgColor: "bg-turquoise-wave/10"
    },
    {
      title: "Progress Analytics",
      description: "Visualize your wellness journey with detailed insights",
      icon: TrendingUp,
      color: "text-accent",
      bgColor: "bg-accent/10"
    },
    {
      title: "Habit Builder",
      description: "Create and maintain healthy digital habits",
      icon: Calendar,
      color: "text-sea-green",
      bgColor: "bg-sea-green/10"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-ocean">
      <Navbar isLoggedIn={true} onLogout={handleLogout} />

      <div className="container mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Welcome back to{" "}
            <span className="bg-gradient-tide bg-clip-text text-transparent">
              MindTide
            </span>
          </h1>
          <p className="text-lg text-muted-foreground">
            How are you feeling today? Let's continue your wellness journey.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {quickStats.map((stat, index) => (
            <Card key={index} className="glass-card border-border/30 hover:scale-105 transition-smooth">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-sm text-accent">{stat.change} from last week</p>
                  </div>
                  <div className={`w-12 h-12 rounded-xl ${stat.gradient} flex items-center justify-center`}>
                    <stat.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="glass-card p-6 mb-8 border-border/30">
          <h2 className="text-xl font-semibold text-foreground mb-4">Quick Actions</h2>
          <div className="flex flex-wrap gap-3">
            <Button variant="tide" onClick={comingSoonToast} className="group">
              <Play className="w-4 h-4 mr-2 group-hover:animate-pulse" />
              Start Meditation
            </Button>
            <Button variant="wave" onClick={comingSoonToast}>
              <Heart className="w-4 h-4 mr-2" />
              Log Mood
            </Button>
            <Button variant="ocean" onClick={comingSoonToast}>
              <Timer className="w-4 h-4 mr-2" />
              Take a Break
            </Button>
            <Button variant="glass" onClick={comingSoonToast}>
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-foreground mb-6">Your Wellness Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="glass-card border-border/30 hover:scale-105 transition-smooth cursor-pointer group"
                onClick={comingSoonToast}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 rounded-xl ${feature.bgColor} flex items-center justify-center group-hover:scale-110 transition-smooth`}>
                      <feature.icon className={`w-6 h-6 ${feature.color}`} />
                    </div>
                    <div>
                      <CardTitle className="text-lg text-foreground">{feature.title}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <CardDescription className="text-muted-foreground">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Today's Inspiration */}
        <Card className="glass-card border-border/30">
          <CardContent className="p-8 text-center">
            <Waves className="w-12 h-12 mx-auto mb-4 text-primary animate-wave" />
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Today's Mindful Moment
            </h3>
            <p className="text-lg text-muted-foreground italic max-w-2xl mx-auto">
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
  );
};

export default Dashboard;