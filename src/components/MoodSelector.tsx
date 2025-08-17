import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MoodType } from './JournalModal';
import { useTheme } from '../contexts/ThemeContext';

interface MoodSelectorProps {
  onMoodSelect: (mood: MoodType) => void;
}

const MoodSelector: React.FC<MoodSelectorProps> = ({ onMoodSelect }) => {
  const { theme } = useTheme();
  const moods = [
    {
      type: 'calm' as MoodType,
      emoji: '🌤',
      title: 'Calm Bay',
      description: 'Peaceful, reflective',
      color: 'from-cyan-200 to-cyan-300',
      hoverColor: 'hover:from-cyan-300 hover:to-cyan-400',
      textColor: 'text-black',
      descColor: 'text-black/70'
    },
    {
      type: 'energized' as MoodType,
      emoji: '🌊',
      title: 'Rolling Waves',
      description: 'Energized, scattered',
      color: 'from-cyan-300 to-cyan-400',
      hoverColor: 'hover:from-cyan-400 hover:to-cyan-500',
      textColor: 'text-black',
      descColor: 'text-black/70'
    },
    {
      type: 'stormy' as MoodType,
      emoji: '🌪',
      title: 'Stormy Sea',
      description: 'Angry, overwhelmed',
      color: 'from-cyan-400 to-cyan-500',
      hoverColor: 'hover:from-cyan-500 hover:to-cyan-600',
      textColor: 'text-black',
      descColor: 'text-black/70'
    },
    {
      type: 'numb' as MoodType,
      emoji: '🧊',
      title: 'Frozen Depths',
      description: 'Numb, quiet',
      color: 'from-cyan-100 to-cyan-200',
      hoverColor: 'hover:from-cyan-200 hover:to-cyan-300',
      textColor: 'text-black',
      descColor: 'text-black/70'
    },
    {
      type: 'joyful' as MoodType,
      emoji: '🌈',
      title: 'Sunlit Reef',
      description: 'Joyful, inspired',
      color: 'from-cyan-300 to-cyan-400',
      hoverColor: 'hover:from-cyan-400 hover:to-cyan-500',
      textColor: 'text-black',
      descColor: 'text-black/70'
    },
    {
      type: 'misty' as MoodType,
      emoji: '☁️',
      title: 'Misty Horizon',
      description: 'Uncertain, searching',
      color: 'from-cyan-150 to-cyan-250',
      hoverColor: 'hover:from-cyan-250 hover:to-cyan-350',
      textColor: 'text-black',
      descColor: 'text-black/70'
    }
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Title */}
      <div className="text-center mb-2">
        <h1 className={`text-3xl font-bold ${theme === 'dark' ? 'text-cyan-400' : 'text-white'}`}>
          How are your waters today?
        </h1>
      </div>

      {/* Description - Compact */}
      <div className="text-center mb-4">
        <p className={`text-sm font-bold ${theme === 'dark' ? 'text-cyan-400/70' : 'text-white'}`}>
          Choose the mood that best reflects your current emotional state.
        </p>
      </div>

      {/* Mood Options - Full Space Utilization */}
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full h-full grid grid-cols-3 gap-4 p-4">
          {moods.map((mood, index) => (
            <Card
              key={mood.type}
              className={`group cursor-pointer transition-all duration-300 transform hover:scale-105 hover:shadow-2xl bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 border-0 overflow-hidden h-full ${
                theme === 'dark' 
                  ? 'hover:animate-glow-turquoise hover:shadow-[0_0_20px_rgba(0,206,209,0.5)]' 
                  : 'hover:animate-glow-purple hover:shadow-[0_0_20px_rgba(139,92,246,0.5)]'
              }`}
              onClick={() => onMoodSelect(mood.type)}
            >
              <CardContent className="p-4 text-center h-full flex flex-col justify-center">
                <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform duration-300">
                  {mood.emoji}
                </div>
                
                <h3 className={`text-lg font-bold mb-2 transition-colors ${
                  theme === 'dark' ? 'text-cyan-400' : 'text-white'
                }`}>
                  {mood.title}
                </h3>
                
                <p className={`text-sm font-semibold transition-colors ${
                  theme === 'dark' ? 'text-cyan-400/70' : 'text-white/90'
                }`}>
                  {mood.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MoodSelector; 