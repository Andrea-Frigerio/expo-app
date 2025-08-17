import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Fish, Trash2, Brain, Gamepad2, Target, Star } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface MiniGamesCardProps {
  className?: string;
}

const MiniGamesCard: React.FC<MiniGamesCardProps> = ({ className = '' }) => {
  const { theme } = useTheme();
  const [currentGameIndex, setCurrentGameIndex] = useState(0);

  // Ocean mini-games that rotate daily
  const oceanGames = [
    {
      title: "Guess the Ocean Creature",
      description: "Identify sea animals from silhouettes",
      icon: <Fish className="w-4 h-4 text-cyan-400" />,
      category: "Puzzle",
      difficulty: "Easy",
      points: "100 pts"
    },
    {
      title: "Clean the Ocean",
      description: "Tap to collect trash and save marine life",
      icon: <Trash2 className="w-4 h-4 text-green-400" />,
      category: "Action",
      difficulty: "Medium",
      points: "150 pts"
    },
    {
      title: "Ocean Memory Match",
      description: "Match sea animals with their facts",
      icon: <Brain className="w-4 h-4 text-blue-400" />,
      category: "Memory",
      difficulty: "Hard",
      points: "200 pts"
    },
    {
      title: "Coral Reef Builder",
      description: "Create beautiful coral formations",
      icon: <Target className="w-4 h-4 text-pink-400" />,
      category: "Creative",
      difficulty: "Easy",
      points: "120 pts"
    },
    {
      title: "Deep Sea Explorer",
      description: "Navigate through ocean depths",
      icon: <Gamepad2 className="w-4 h-4 text-purple-400" />,
      category: "Adventure",
      difficulty: "Medium",
      points: "180 pts"
    }
  ];

  const currentGame = oceanGames[currentGameIndex];

  const nextGame = () => {
    setCurrentGameIndex((prev) => (prev + 1) % oceanGames.length);
  };

  const getGameMood = () => {
    const moods = [
      "Perfect for brain training",
      "Boost your focus skills",
      "Enhance memory retention",
      "Stimulate creativity",
      "Improve reaction time"
    ];
    return moods[currentGameIndex % moods.length];
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-500/20 text-green-200';
      case 'Medium': return 'bg-yellow-500/20 text-yellow-200';
      case 'Hard': return 'bg-red-500/20 text-red-200';
      default: return 'bg-blue-500/20 text-blue-200';
    }
  };

  return (
    <Card className={`bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_30px_rgba(0,206,209,0.75)]' : 'hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)]'} hover:scale-[1.02] transform p-4 w-full h-full flex flex-col ${className}`}>
      <CardContent className="p-0 flex flex-col h-full">
        {/* Compact Header */}
        <div className="flex items-center justify-between mb-3">
          <h2 className={`text-lg font-semibold ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'} flex items-center gap-2`}>
            <Gamepad2 className="w-4 h-4" />
            Mini Games
          </h2>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={nextGame}
            className="text-white/70 hover:text-white p-1"
          >
            <Star className="w-3 h-3 text-cyan-400" />
          </Button>
        </div>
        
        <div className="space-y-3 flex-1 flex flex-col">
          {/* Current Game */}
          <div className="flex items-center gap-2">
            {currentGame.icon}
            <div className="flex-1">
                <p className={`text-sm font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>
                  {currentGame.title}
                </p>
                              <p className={`text-xs ${theme === 'dark' ? 'text-black/70 font-semibold' : 'text-white/70 font-semibold'} line-clamp-2`}>
                  {currentGame.description}
                </p>
            </div>
            <div className="text-right text-xs">
              <Badge variant="secondary" className={`${getDifficultyColor(currentGame.difficulty)} text-xs px-2 py-1`}>
                {currentGame.difficulty}
              </Badge>
            </div>
          </div>

          {/* Game Stats */}
          <div className="flex justify-between text-xs">
            <div className="flex items-center gap-1">
              <Target className="w-3 h-3 text-cyan-400" />
              <span className={`${theme === 'dark' ? 'text-black/70 font-semibold' : 'text-white/70 font-semibold'}`}>
                {oceanGames.length} games
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 text-yellow-400" />
              <span className={`${theme === 'dark' ? 'text-black/70 font-semibold' : 'text-white/70 font-semibold'}`}>
                {currentGame.points}
              </span>
            </div>
          </div>

          {/* Game Mood */}
          <div className="pt-2 border-t border-white/10 mt-auto">
            <div className="flex items-center gap-1">
              <Brain className="w-3 h-3 text-cyan-400" />
              <Badge 
                variant="secondary" 
                className={`text-xs px-2 py-1 transition-all duration-200 ${
                  theme === 'dark' 
                    ? 'bg-cyan-400/20 text-black hover:bg-cyan-400 hover:text-black' 
                    : 'bg-purple-500/20 text-white hover:bg-purple-500 hover:text-white'
                }`}
              >
                {getGameMood()}
              </Badge>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MiniGamesCard; 