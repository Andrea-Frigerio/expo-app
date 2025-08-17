import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Fish, Waves, Anchor, Ship, Shell, Brain } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface OceanFactsCardProps {
  className?: string;
}

const OceanFactsCard: React.FC<OceanFactsCardProps> = ({ className = '' }) => {
  const { theme } = useTheme();
  const [currentFactIndex, setCurrentFactIndex] = useState(0);

  // Ocean facts and trivia
  const oceanFacts = [
    {
      title: "Ocean Depths",
      fact: "The Mariana Trench is 11km deep - deeper than Mount Everest is tall",
      icon: <Anchor className="w-4 h-4 text-blue-400" />,
      category: "Depth"
    },
    {
      title: "Ocean Life",
      fact: "The ocean contains 97% of Earth's water and supports 50-80% of all life",
      icon: <Fish className="w-4 h-4 text-cyan-400" />,
      category: "Life"
    },
    {
      title: "Ocean Waves",
      fact: "Ocean waves can travel thousands of miles before reaching shore",
      icon: <Waves className="w-4 h-4 text-blue-300" />,
      category: "Waves"
    },
    {
      title: "Ocean Exploration",
      fact: "We've explored less than 5% of the world's oceans",
      icon: <Ship className="w-4 h-4 text-indigo-400" />,
      category: "Exploration"
    },
    {
      title: "Ocean Mysteries",
      fact: "The ocean floor is home to more volcanoes than all land combined",
      icon: <Shell className="w-4 h-4 text-orange-400" />,
      category: "Mysteries"
    }
  ];

  const currentFact = oceanFacts[currentFactIndex];

  const nextFact = () => {
    setCurrentFactIndex((prev) => (prev + 1) % oceanFacts.length);
  };

  const getOceanMood = () => {
    const moods = [
      "Perfect for ocean meditation",
      "Connect with marine energy",
      "Feel the ocean's rhythm",
      "Embrace ocean tranquility",
      "Flow like the tides"
    ];
    return moods[currentFactIndex % moods.length];
  };

  return (
    <Card className={`bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 ${theme === 'dark' ? 'hover:animate-glow-turquoise hover:shadow-[0_0_30px_rgba(0,206,209,0.75)]' : 'hover:animate-glow-purple hover:shadow-[0_0_30px_rgba(139,92,246,0.75)]'} hover:scale-[1.02] transform p-4 w-full h-full flex flex-col ${className}`}>
      <CardContent className="p-0 flex flex-col h-full">
        {/* Compact Header */}
        <div className="flex items-center justify-between mb-3">
          <h2 className={`text-lg font-semibold ${theme === 'dark' ? 'text-cyan-400' : 'text-mindTurquoise'} flex items-center gap-2`}>
            <Waves className="w-4 h-4" />
            Ocean Facts
          </h2>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={nextFact}
            className="text-white/70 hover:text-white p-1"
          >
            <Ship className="w-3 h-3 text-cyan-400" />
          </Button>
        </div>
        
        <div className="space-y-3 flex-1 flex flex-col">
          {/* Current Ocean Fact */}
          <div className="flex items-center gap-2">
            {currentFact.icon}
            <div className="flex-1">
                <p className={`text-sm font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>
                  {currentFact.title}
                </p>
                              <p className={`text-xs ${theme === 'dark' ? 'text-black/70 font-semibold' : 'text-white/70 font-semibold'} line-clamp-2`}>
                  {currentFact.fact}
                </p>
            </div>
            <div className="text-right text-xs">
              <Badge 
                variant="secondary" 
                className={`text-xs px-2 py-1 transition-all duration-200 ${
                  theme === 'dark' 
                    ? 'bg-cyan-400/20 text-black hover:bg-cyan-400 hover:text-black' 
                    : 'bg-purple-500/20 text-white hover:bg-purple-500 hover:text-white'
                }`}
              >
                {currentFact.category}
              </Badge>
            </div>
          </div>

          {/* Ocean Stats */}
          <div className="flex justify-between text-xs">
            <div className="flex items-center gap-1">
              <Fish className="w-3 h-3 text-cyan-400" />
              <span className={`${theme === 'dark' ? 'text-black/70 font-semibold' : 'text-white/70 font-semibold'}`}>
                {oceanFacts.length} facts
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Waves className="w-3 h-3 text-blue-400" />
              <span className={`${theme === 'dark' ? 'text-black/70 font-semibold' : 'text-white/70 font-semibold'}`}>
                {currentFactIndex + 1}/{oceanFacts.length}
              </span>
            </div>
          </div>

          {/* Ocean Mood */}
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
                {getOceanMood()}
              </Badge>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default OceanFactsCard; 