import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Brain, 
  Calendar, 
  TrendingUp, 
  Play, 
  Clock, 
  Target,
  Award,
  BarChart3,
  ArrowLeft,
  Flame,
  Moon,
  Sun,
  Gamepad2,
  Trophy,
  Star,
  Zap,
  Sparkles,
  Crown,
  Fish,
  Trash2,
  Heart,
  Share2,
  Timer
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '@/contexts/ThemeContext';
import TakeABreakModal from './TakeABreakModal';

interface MindfulMinutesProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab?: 'metrics' | 'achievements' | 'actions';
  onTabChange?: (tab: 'metrics' | 'achievements' | 'actions') => void;
}

const MindfulMinutes: React.FC<MindfulMinutesProps> = ({ isOpen, onClose, activeTab = 'metrics', onTabChange }) => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [currentActiveTab, setCurrentActiveTab] = useState<'metrics' | 'achievements' | 'actions'>(activeTab);
  const [isTakeABreakOpen, setIsTakeABreakOpen] = useState(false);
  
  // Update local state when prop changes
  useEffect(() => {
    setCurrentActiveTab(activeTab);
  }, [activeTab]);

  // Handle tab change
  const handleTabChange = (tab: 'metrics' | 'achievements' | 'actions') => {
    setCurrentActiveTab(tab);
    onTabChange?.(tab);
  };

  // Enhanced meditation data
  const [currentStreak, setCurrentStreak] = useState(7);
  const [totalMinutes, setTotalMinutes] = useState(127);
  const [weeklyGoal, setWeeklyGoal] = useState(60);
  const [weeklyProgress, setWeeklyProgress] = useState(45);
  const [monthlyMinutes, setMonthlyMinutes] = useState(320);
  const [yearlyMinutes, setYearlyMinutes] = useState(2840);

  // Weekly data for chart
  const weeklyData = [
    { day: 'Mon', minutes: 60, goal: 10, completed: true },
    { day: 'Tue', minutes: 10, goal: 10, completed: true },
    { day: 'Wed', minutes: 20, goal: 10, completed: true },
    { day: 'Thu', minutes: 5, goal: 10, completed: false },
    { day: 'Fri', minutes: 0, goal: 10, completed: false },
    { day: 'Sat', minutes: 67, goal: 10, completed: true },
    { day: 'Sun', minutes: 0, goal: 10, completed: false },
  ];

  // Monthly trend data
  const monthlyTrends = [
    { month: 'Jan', minutes: 280, trend: '+5%' },
    { month: 'Feb', minutes: 320, trend: '+14%' },
    { month: 'Mar', minutes: 290, trend: '-9%' },
    { month: 'Apr', minutes: 350, trend: '+21%' },
    { month: 'May', minutes: 380, trend: '+9%' },
    { month: 'Jun', minutes: 420, trend: '+11%' },
  ];

  // Recent achievements
  const recentAchievements = [
    { title: "7-Day Streak", description: "Meditated for 7 consecutive days", icon: Flame, color: "text-orange-500", bgColor: "bg-orange-500/20" },
    { title: "Mindful Master", description: "Completed 100 total minutes", icon: Brain, color: "text-blue-500", bgColor: "bg-blue-500/20" },
    { title: "Deep Diver", description: "Achieved 20-minute session", icon: Moon, color: "text-purple-500", bgColor: "bg-purple-500/20" },
  ];

  // Game data with achievements and time tracking
  const games = [
    {
      id: 1,
      title: "Guess the Ocean Creature",
      category: "Puzzle",
      difficulty: "Easy",
      timeSpent: 45,
      totalTime: 120,
      completed: true,
      achievements: [
        { title: "First Catch", description: "Correctly identified 5 creatures", icon: Fish, earned: true, rarity: "common" },
        { title: "Marine Expert", description: "100% accuracy in one session", icon: Brain, earned: true, rarity: "rare" },
        { title: "Speed Demon", description: "Completed in under 2 minutes", icon: Zap, earned: false, rarity: "epic" }
      ],
      icon: Fish,
      color: "text-cyan-400",
      bgColor: "bg-cyan-400/20"
    },
    {
      id: 2,
      title: "Clean the Ocean",
      category: "Action",
      difficulty: "Medium",
      timeSpent: 78,
      totalTime: 180,
      completed: true,
      achievements: [
        { title: "Ocean Guardian", description: "Collected 50 pieces of trash", icon: Trash2, earned: true, rarity: "common" },
        { title: "Eco Warrior", description: "Perfect score in one session", icon: Target, earned: true, rarity: "rare" },
        { title: "Marine Savior", description: "Saved 100 marine creatures", icon: Fish, earned: false, rarity: "legendary" }
      ],
      icon: Trash2,
      color: "text-green-400",
      bgColor: "bg-green-400/20"
    },
    {
      id: 3,
      title: "Ocean Memory Match",
      category: "Memory",
      difficulty: "Hard",
      timeSpent: 120,
      totalTime: 300,
      completed: false,
      achievements: [
        { title: "Memory Master", description: "Completed 3 levels", icon: Brain, earned: true, rarity: "common" },
        { title: "Perfect Recall", description: "No mistakes in one level", icon: Star, earned: false, rarity: "rare" },
        { title: "Ocean Scholar", description: "Learned 20 ocean facts", icon: Award, earned: false, rarity: "epic" }
      ],
      icon: Brain,
      color: "text-blue-400",
      bgColor: "bg-blue-400/20"
    }
  ];

  // Overall achievements and stats
  const overallStats = {
    totalGames: games.length,
    completedGames: games.filter(g => g.completed).length,
    totalTimeSpent: games.reduce((sum, g) => sum + g.timeSpent, 0),
    totalAchievements: games.reduce((sum, g) => sum + g.achievements.filter(a => a.earned).length, 0),
    totalPossibleAchievements: games.reduce((sum, g) => sum + g.achievements.length, 0),
    currentStreak: 3,
    bestStreak: 7
  };

  // Quick action items
  const quickActions = [
    {
      id: 1,
      title: "Start Meditation",
      description: "Begin a new mindfulness session",
      icon: Play,
      color: "text-blue-400",
      bgColor: "bg-blue-400/20",
      action: () => navigate('/meditation'),
      priority: "high",
      badge: "Timer Focused"
    },
    {
      id: 2,
      title: "Quick Breathing",
      description: "1-minute guided breathing exercise",
      icon: Brain,
      color: "text-cyan-400",
      bgColor: "bg-cyan-400/20",
      action: () => {
        onClose(); // Close the modal
        navigate('/meditation?session=quick-breathing');
      },
      priority: "high",
      badge: "Micro Session"
    },
    {
      id: 3,
      title: "Log Mood",
      description: "Track how you're feeling today",
      icon: Heart,
      color: "text-pink-400",
      bgColor: "bg-pink-400/20",
      action: () => console.log('Log mood'),
      priority: "medium",
      badge: "Daily Check-in"
    },
    {
      id: 4,
      title: "Take a Break",
      description: "Guided 5-minute relaxation",
      icon: Moon,
      color: "text-purple-400",
      bgColor: "bg-purple-400/20",
      action: () => setIsTakeABreakOpen(true),
      priority: "medium",
      badge: "Stress Relief"
    }
  ];

  const handleStartMeditation = () => {
    navigate('/meditation');
  };

  const handleViewHistory = () => {
    console.log('View meditation history');
  };

  const handleSetGoal = () => {
    console.log('Set new goal');
  };

  const getProgressColor = (completed: boolean) => {
    return completed 
      ? theme === 'dark' ? 'from-cyan-500 to-blue-500' : 'from-mindTurquoise to-blue-500'
      : 'from-gray-300 to-gray-400';
  };

  const getTrendColor = (trend: string) => {
    return trend.startsWith('+') ? 'text-green-500' : 'text-red-500';
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-500/20 text-green-200 border-green-500/30';
      case 'Medium': return 'bg-yellow-500/20 text-yellow-200 border-yellow-500/30';
      case 'Hard': return 'bg-red-500/20 text-red-200 border-red-500/30';
      default: return 'bg-blue-500/20 text-blue-200 border-blue-500/30';
    }
  };

  const getRarityColor = (rarity: string) => {
    if (theme === 'dark') {
      switch (rarity) {
        case 'common': return 'bg-gray-500/30 text-gray-100 border-gray-400/50';
        case 'rare': return 'bg-blue-500/30 text-blue-100 border-blue-400/50';
        case 'epic': return 'bg-purple-500/30 text-purple-100 border-purple-400/50';
        case 'legendary': return 'bg-yellow-500/30 text-yellow-100 border-yellow-400/50';
        default: return 'bg-gray-500/30 text-gray-100 border-gray-400/50';
      }
    } else {
      switch (rarity) {
        case 'common': return 'bg-gray-500/30 text-gray-900 border-gray-600/50';
        case 'rare': return 'bg-blue-500/30 text-blue-900 border-blue-600/50';
        case 'epic': return 'bg-purple-500/30 text-purple-900 border-purple-600/50';
        case 'legendary': return 'bg-yellow-500/30 text-yellow-900 border-yellow-600/50';
        default: return 'bg-gray-500/30 text-gray-900 border-gray-600/50';
      }
    }
  };

  const getRarityIcon = (rarity: string) => {
    switch (rarity) {
      case 'common': return <Star className="w-3 h-3" />;
      case 'rare': return <Star className="w-3 h-3" />;
      case 'epic': return <Sparkles className="w-3 h-3" />;
      case 'legendary': return <Crown className="w-3 h-3" />;
      default: return <Star className="w-3 h-3" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500/20 text-red-700 dark:text-red-200 border-red-500/30 dark:border-red-500/30';
      case 'medium': return 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-200 border-yellow-500/30 dark:border-yellow-500/30';
      case 'low': return 'bg-blue-500/20 text-blue-700 dark:text-blue-200 border-blue-500/30 dark:border-blue-500/30';
      default: return 'bg-gray-500/20 text-gray-700 dark:text-gray-200 border-gray-500/30 dark:border-gray-500/30';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-7xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 p-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                onClick={onClose}
                variant="ghost"
                size="icon"
                className="hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className={`text-3xl font-bold ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'}`}>
                  Mindful Minutes & Wellness Hub
                </h1>
                <p className={`text-gray-600 dark:text-gray-300`}>
                  Track your meditation journey, game achievements, and quick actions
                </p>
              </div>
            </div>
            
            {/* Theme Toggle Button */}
            <Button
              onClick={toggleTheme}
              variant="ghost"
              size="icon"
              className={`transition-colors ${
                theme === 'dark' 
                  ? 'bg-cyan-400 hover:bg-cyan-500' 
                  : 'bg-purple-500 hover:bg-purple-600'
              }`}
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-purple-600" />
              ) : (
                <Moon className="w-5 h-5 text-cyan-400" />
              )}
            </Button>
          </div>
        </div>

        {/* Tab Navigation - Sticky at top */}
        <div className="sticky top-0 z-20 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
          <div className="flex space-x-1 p-4">
            <Button
              variant="ghost"
              onClick={() => handleTabChange('metrics')}
              className={`group relative overflow-hidden transition-all duration-300 ${
                currentActiveTab === 'metrics' 
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg' 
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gradient-to-r hover:from-blue-600 hover:to-cyan-600 hover:text-white hover:shadow-lg'
              }`}
            >
              <div className="relative flex items-center space-x-2">
                <BarChart3 className="w-4 h-4 mr-2" />
                <span className="font-semibold">Meditation Metrics</span>
              </div>
            </Button>
            
            <Button
              variant="ghost"
              onClick={() => handleTabChange('achievements')}
              className={`group relative overflow-hidden transition-all duration-300 ${
                currentActiveTab === 'achievements' 
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg' 
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 hover:text-white hover:shadow-lg'
              }`}
            >
              <div className="relative flex items-center space-x-2">
                <Trophy className="w-4 h-4 mr-2" />
                <span className="font-semibold">Game Achievements</span>
              </div>
            </Button>
            
            <Button
              variant="ghost"
              onClick={() => handleTabChange('actions')}
              className={`group relative overflow-hidden transition-all duration-300 ${
                currentActiveTab === 'actions' 
                  ? 'bg-gradient-to-r from-blue-600 to-green-600 text-white shadow-lg' 
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gradient-to-r hover:from-blue-600 hover:to-green-600 hover:text-white hover:shadow-lg'
              }`}
            >
              <div className="relative flex items-center space-x-2">
                <Zap className="w-4 h-4 mr-2" />
                <span className="font-semibold">Quick Actions</span>
              </div>
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Meditation Metrics Tab */}
          {currentActiveTab === 'metrics' && (
            <div className="space-y-6">
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-blue-200/50 dark:border-blue-700/50 shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] dark:shadow-[0_0_20px_rgba(59,130,246,0.3)] dark:hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-all duration-300">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                    <Brain className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Total Minutes</p>
                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{totalMinutes}</p>
                        <p className="text-xs text-green-500 font-medium">+12% from last week</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-200/50 dark:border-green-700/50 shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:shadow-[0_0_30px_rgba(34,197,94,0.5)] dark:shadow-[0_0_20px_rgba(34,197,94,0.3)] dark:hover:shadow-[0_0_30px_rgba(34,197,94,0.5)] transition-all duration-300">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                    <Flame className="w-5 h-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Current Streak</p>
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">{currentStreak} days</p>
                        <p className="text-xs text-green-500 font-medium">🔥 Keep going!</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-200/50 dark:border-purple-700/50 shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] dark:shadow-[0_0_20px_rgba(168,85,247,0.3)] dark:hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] transition-all duration-300">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-cyan-500/20 dark:bg-purple-500/20 rounded-lg flex items-center justify-center">
                    <Target className="w-5 h-5 text-cyan-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Weekly Goal</p>
                    <p className="text-2xl font-bold text-cyan-600 dark:text-purple-400">{weeklyProgress}/{weeklyGoal}</p>
                        <p className="text-xs text-blue-500 font-medium">{Math.round((weeklyProgress/weeklyGoal)*100)}% complete</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-orange-500/10 to-red-500/10 border-orange-200/50 dark:border-orange-700/50 shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] dark:shadow-[0_0_20px_rgba(249,115,22,0.3)] dark:hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] transition-all duration-300">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">This Month</p>
                    <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">{monthlyMinutes}</p>
                        <p className="text-xs text-green-500 font-medium">+8% from last month</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

              {/* Weekly Progress Graph */}
                     <Card className="border-gray-200 dark:border-gray-700 shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] dark:shadow-[0_0_20px_rgba(6,182,212,0.3)] dark:hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all duration-300 overflow-hidden">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5" />
                <span>Weekly Progress</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
                                          <div className="relative h-56">
                    {/* Calculate dynamic scale */}
                    {(() => {
                      const maxMinutes = Math.max(...weeklyData.map(d => d.minutes));
                      const minMinutes = Math.min(...weeklyData.map(d => d.minutes));
                      const range = maxMinutes - minMinutes;
                      const step = Math.ceil(range / 4);
                      const yLabels = [];
                      
                      for (let i = 0; i <= 4; i++) {
                        yLabels.push(minMinutes + (step * i));
                      }
                      
                      return (
                        <>
                          {/* Theme-aware background */}
                          <div className="absolute inset-0 bg-white dark:bg-black rounded-lg"></div>
                          
                          {/* Y-axis labels - turquoise in light mode, turquoise in dark mode */}
                          <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-cyan-600 dark:text-teal-400 ml-4" style={{ bottom: '15%' }}>
                            {(() => {
                              // Dynamic Y-axis scaling: max = slightly above highest value
                              const dynamicMax = Math.ceil(maxMinutes * 1.1);
                              const dynamicMin = Math.max(0, Math.floor(minMinutes * 0.9));
                              const step = (dynamicMax - dynamicMin) / 4;
                              
                              return Array.from({length: 5}, (_, i) => {
                                const value = dynamicMax - (i * step);
                                return (
                                  <span key={i} className="text-xs font-medium">
                                    {Math.round(value)}m
                                  </span>
                                );
                              });
                            })()}
                          </div>
                          
                          {/* Minimalist glowing bar chart with dark background */}
                          <svg className="absolute inset-0 w-full h-full ml-12" viewBox="0 0 100 100" preserveAspectRatio="none">
                            {/* Gradient definitions for glowing bars */}
                            <defs>
                              <linearGradient id="barGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor={theme === 'dark' ? '#a855f7' : '#06b6d4'} stopOpacity="1"/>
                                <stop offset="100%" stopColor={theme === 'dark' ? '#7c3aed' : '#0891b2'} stopOpacity="0.8"/>
                              </linearGradient>
                              <linearGradient id="glowGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor={theme === 'dark' ? '#a855f7' : '#06b6d4'} stopOpacity="0.6"/>
                                <stop offset="100%" stopColor={theme === 'dark' ? '#7c3aed' : '#0891b2'} stopOpacity="0.2"/>
                              </linearGradient>
                              <filter id="glow">
                                <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                                <feMerge> 
                                  <feMergeNode in="coloredBlur"/>
                                  <feMergeNode in="SourceGraphic"/>
                                </feMerge>
                              </filter>
                            </defs>
                            
                            {/* Theme-aware background */}
                            <rect width="100" height="100" fill={theme === 'dark' ? '#000000' : '#ffffff'}/>
                            
                            {/* Glowing vertical bars with smooth wave pattern */}
                            {weeklyData.map((day, index) => {
                              const dynamicMax = Math.ceil(maxMinutes * 1.1);
                              const dynamicMin = Math.max(0, Math.floor(minMinutes * 0.9));
                              
                              // Calculate bar dimensions and positioning
                              const barWidth = 8;
                              const spacing = (100 - (weeklyData.length * barWidth)) / (weeklyData.length + 1);
                              const x = spacing + (index * (barWidth + spacing)) + (barWidth / 2);
                              const barHeight = Math.max(2, ((day.minutes - dynamicMin) / (dynamicMax - dynamicMin)) * 70);
                              const y = 75 - barHeight;
                              
                              // Handle inactive days with subtle styling
                              const isInactive = day.minutes === 0;
                              const barOpacity = isInactive ? 0.3 : 1;
                              const glowOpacity = isInactive ? 0.1 : 0.6;
                              
                              return (
                                <g key={index}>
                                  {/* Glow effect behind the bar */}
                                  <rect
                                    x={x - barWidth/2 - 1}
                                    y={y - 1}
                                    width={barWidth + 2}
                                    height={barHeight + 2}
                                    rx="4"
                                    fill="url(#glowGradient)"
                                    opacity={glowOpacity}
                                    filter="url(#glow)"
                                  />
                                  
                                  {/* Main glowing bar with rounded edges */}
                                  <rect
                                    x={x - barWidth/2}
                                    y={y}
                                    width={barWidth}
                                    height={barHeight}
                                    rx="4"
                                    fill="url(#barGradient)"
                                    opacity={barOpacity}
                                    className="cursor-pointer hover:opacity-100 transition-all duration-300"
                                  />
                                  
                                  {/* Subtle highlight on top of bar */}
                                  <rect
                                    x={x - barWidth/2 + 1}
                                    y={y + 1}
                                    width={barWidth - 2}
                                    height="2"
                                    rx="1"
                                    fill="#ffffff"
                                    opacity={isInactive ? 0.1 : 0.3}
                                  />
                                  
                                  {/* Tooltip */}
                                  <title>{`${day.day}: ${day.minutes} minutes${isInactive ? ' (inactive)' : ''}`}</title>
                                </g>
                              );
                            })}
                          </svg>
                          
                                                      {/* X-axis labels centered under each bar */}
                            {weeklyData.map((day, index) => {
                              const dynamicMax = Math.ceil(maxMinutes * 1.1);
                              const dynamicMin = Math.max(0, Math.floor(minMinutes * 0.9));
                              
                              // Calculate bar positioning to match exactly
                              const barWidth = 8;
                              const spacing = (100 - (weeklyData.length * barWidth)) / (weeklyData.length + 1);
                              const x = spacing + (index * (barWidth + spacing)) + (barWidth / 2);
                              
                              // Convert SVG coordinates to container coordinates with proper offset
                              const containerX = ((x / 100) * 100) + 4; // Moved slightly more to the left
                              
                              return (
                                <div 
                                  key={day.day} 
                                  className="absolute flex flex-col items-center"
                                  style={{ 
                                    left: `${containerX}%`,
                                    transform: 'translateX(-50%)',
                                    bottom: '2px'
                                  }}
                                >
                                <span className="text-xs text-cyan-600 dark:text-teal-400 font-medium">
                                  {day.day}
                                </span>
                                <span className={`text-xs mt-1 font-semibold ${
                                  day.minutes === 0 
                                    ? 'text-gray-500 dark:text-gray-400' 
                                    : 'text-cyan-500 dark:text-teal-300'
                                }`}>
                                  {day.minutes}m
                                </span>
                    </div>
                            );
                          })}
                        </>
                      );
                    })()}
                  </div>
                </CardContent>
              </Card>

              {/* Monthly Trends */}
                             <Card className="border-gray-200 dark:border-gray-700 shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] dark:shadow-[0_0_20px_rgba(249,115,22,0.3)] dark:hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5" />
                    <span>Monthly Trends</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    {monthlyTrends.slice(-3).map((month, index) => (
                      <div key={month.month} className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div className="text-sm text-gray-400">{month.month}</div>
                        <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
                          {month.minutes}
                        </div>
                        <div className={`text-sm ${getTrendColor(month.trend)}`}>
                          {month.trend}
                        </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

              {/* Recent Achievements */}
            <Card className="border-gray-200 dark:border-gray-700 shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] dark:shadow-[0_0_20px_rgba(168,85,247,0.3)] dark:hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                    <Award className="w-5 h-5" />
                    <span>Recent Achievements</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                    {recentAchievements.map((achievement, index) => (
                      <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div className={`w-8 h-8 rounded-lg ${achievement.bgColor} flex items-center justify-center`}>
                          <achievement.icon className={`w-4 h-4 ${achievement.color}`} />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-gray-800 dark:text-gray-200">{achievement.title}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{achievement.description}</div>
                        </div>
                        <Star className="w-4 h-4 text-yellow-400" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Game Achievements Tab */}
          {currentActiveTab === 'achievements' && (
            <div className="space-y-6">
              {/* Overall Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-lg border border-cyan-200/50 dark:border-purple-700/50 shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] dark:shadow-[0_0_20px_rgba(168,85,247,0.3)] dark:hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] transition-all duration-300">
                  <div className="text-2xl font-bold text-cyan-600 dark:text-purple-400">
                    {overallStats.completedGames}/{overallStats.totalGames}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Games Completed</div>
                  <div className="text-xs text-green-500 font-medium">
                    {Math.round((overallStats.completedGames/overallStats.totalGames)*100)}% complete
                  </div>
                </div>
                
                <div className="text-center p-4 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-lg border border-green-200/50 dark:border-green-700/50 shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:shadow-[0_0_30px_rgba(34,197,94,0.5)] dark:shadow-[0_0_20px_rgba(34,197,94,0.3)] dark:hover:shadow-[0_0_30px_rgba(34,197,94,0.5)] transition-all duration-300">
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                    {overallStats.totalTimeSpent}m
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Total Time Spent</div>
                  <div className="text-xs text-blue-500 font-medium">
                    {Math.round(overallStats.totalTimeSpent/60)} hours
                  </div>
                </div>
                
                <div className="text-center p-4 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 rounded-lg border border-yellow-200/50 dark:border-yellow-700/50 shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] dark:shadow-[0_0_20px_rgba(249,115,22,0.3)] dark:hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] transition-all duration-300">
                  <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                    {overallStats.currentStreak}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Day Streak</div>
                  <div className="text-xs text-orange-500 font-medium">
                    Best: {overallStats.bestStreak} days
                  </div>
                </div>
                
                <div className="text-center p-4 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-lg border border-cyan-200/50 dark:border-cyan-700/50 shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] dark:shadow-[0_0_20px_rgba(6,182,212,0.3)] dark:hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all duration-300">
                  <div className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">
                    {overallStats.totalAchievements}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Achievements</div>
                  <div className="text-xs text-cyan-500 font-medium">
                    {Math.round((overallStats.totalAchievements/overallStats.totalPossibleAchievements)*100)}% earned
                  </div>
                </div>
              </div>

              {/* Games List with Achievements */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Games & Progress</h3>
                
                {games.map((game) => (
                  <Card key={game.id} className="border-gray-200 dark:border-gray-700 shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] dark:shadow-[0_0_20px_rgba(168,85,247,0.3)] dark:hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] transition-all duration-300">
                    <CardContent className="p-4 space-y-3">
                      {/* Game Header */}
                      <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                          <div className={`w-8 h-8 rounded-lg ${game.bgColor} flex items-center justify-center`}>
                            <game.icon className={`w-4 h-4 ${game.color}`} />
                          </div>
                          <div>
                            <div className="font-medium text-gray-800 dark:text-gray-200">{game.title}</div>
                            <div className="flex items-center space-x-2">
                              <Badge variant="outline" className={`text-xs ${getDifficultyColor(game.difficulty)}`}>
                                {game.difficulty}
                              </Badge>
                              <span className="text-xs text-gray-600 dark:text-gray-400">{game.category}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className="text-sm font-bold text-gray-800 dark:text-gray-200">{game.timeSpent}m</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">of {game.totalTime}m</div>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-600 dark:text-gray-400">Progress</span>
                          <span className="text-gray-800 dark:text-gray-200">
                            {Math.round((game.timeSpent/game.totalTime)*100)}%
                          </span>
                        </div>
                        <Progress 
                          value={(game.timeSpent/game.totalTime)*100} 
                          className="h-2"
                        />
                      </div>

                      {/* Achievements */}
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Achievements</span>
                          <span className="text-xs text-gray-800 dark:text-gray-200">
                            {game.achievements.filter(a => a.earned).length}/{game.achievements.length}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 gap-2">
                          {game.achievements.map((achievement, index) => (
                            <div key={index} className={`flex items-center space-x-2 p-2 rounded ${
                              achievement.earned ? 'bg-gray-50 dark:bg-gray-800' : 'bg-gray-50/50 dark:bg-gray-800/50 opacity-50'
                            }`}>
                              <div className={`w-6 h-6 rounded flex items-center justify-center ${
                                achievement.earned ? game.bgColor : 'bg-gray-500/20'
                              }`}>
                                {achievement.earned ? (
                                  <achievement.icon className={`w-3 h-3 ${game.color}`} />
                                ) : (
                                  <Target className="w-3 h-3 text-gray-400" />
                                )}
                              </div>
                              <div className="flex-1">
                                <div className="text-xs font-medium text-gray-800 dark:text-gray-200">{achievement.title}</div>
                                <div className="text-xs text-gray-500 dark:text-gray-400">{achievement.description}</div>
                              </div>
                              <Badge variant="outline" className={`text-xs ${getRarityColor(achievement.rarity)}`}>
                                {getRarityIcon(achievement.rarity)}
                                <span className="ml-1 capitalize">{achievement.rarity}</span>
                              </Badge>
                    </div>
                  ))}
                        </div>
                </div>
              </CardContent>
            </Card>
                ))}
              </div>
            </div>
          )}

          {/* Quick Actions Tab */}
          {currentActiveTab === 'actions' && (
            <div className="space-y-6">
              {/* Featured Action - Meditation */}
              <Card className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] dark:shadow-[0_0_20px_rgba(168,85,247,0.3)] dark:hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                        <Play className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">Start Meditation Session</h3>
                        <p className="text-gray-600 dark:text-gray-400">Timer-focused meditation with guided breathing</p>
                      </div>
                    </div>

                  </div>
                  
                                     <div className="flex items-center justify-between">
                     <div className="flex items-center space-x-6 text-sm">
                       <div className="flex items-center space-x-2">
                         <Star className="w-4 h-4 text-yellow-400" />
                         <span className="text-gray-600 dark:text-gray-400">Recommended</span>
                       </div>
                       <div className="flex items-center space-x-2">
                         <Target className="w-4 h-4 text-cyan-400 dark:text-blue-400" />
                         <span className="text-gray-600 dark:text-gray-400">Daily Goal</span>
                       </div>
                     </div>
                     
                <Button
                  onClick={handleStartMeditation}
                       className="btn-journal group relative overflow-hidden"
                       size="lg"
                >
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                    theme === 'dark' 
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600' 
                      : 'bg-gradient-to-r from-[#8A2BE2] to-[#FF00FF]'
                  }`}></div>
                  <div className="relative flex items-center space-x-2">
                         <Play className={`w-5 h-5 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                         <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Start Now</span>
                       </div>
                     </Button>
                   </div>
                </CardContent>
              </Card>

              {/* Other Quick Actions Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {quickActions.slice(1).map((action) => (
                  <Card key={action.id} className="border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] dark:shadow-[0_0_20px_rgba(168,85,247,0.3)] dark:hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] transition-all duration-300">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className={`w-10 h-10 rounded-lg ${action.bgColor} flex items-center justify-center`}>
                            <action.icon className={`w-5 h-5 ${action.color}`} />
                          </div>
                          <div>
                            <div className="font-medium text-gray-800 dark:text-gray-200">{action.title}</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">{action.description}</div>
                          </div>
                  </div>
                  
                        <Badge variant="outline" className={`text-xs ${getPriorityColor(action.priority)}`}>
                          {action.priority}
                        </Badge>
                  </div>

                <Button
                        onClick={action.action}
                  className="w-full btn-journal group relative overflow-hidden"
                >
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                    theme === 'dark' 
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600' 
                      : 'bg-gradient-to-r from-[#8A2BE2] to-[#FF00FF]'
                  }`}></div>
                  <div className="relative flex items-center space-x-2 z-10">
                        <action.icon className={`w-4 h-4 mr-2 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                        <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>{action.title}</span>
                  </div>
                </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Quick Stats Summary */}
              <Card className="bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] dark:shadow-[0_0_20px_rgba(168,85,247,0.3)] dark:hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] transition-all duration-300">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-6">
                      <div className="flex items-center space-x-2">
                        <Target className="w-4 h-4 text-cyan-400 dark:text-blue-400" />
                        <span className="text-gray-600 dark:text-gray-400">Daily Goal: 15 min</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Trophy className="w-4 h-4 text-yellow-400" />
                        <span className="text-gray-600 dark:text-gray-400">Streak: 7 days</span>
                      </div>
                    </div>

                <Button
                  variant="outline"
                      size="sm"
                      className="border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                      <BarChart3 className="w-3 h-3 mr-1" />
                      View All
                </Button>
                  </div>
              </CardContent>
            </Card>
          </div>
          )}
        </div>
      </div>
      <TakeABreakModal isOpen={isTakeABreakOpen} onClose={() => setIsTakeABreakOpen(false)} />
    </div>
  );
};

export default MindfulMinutes;
