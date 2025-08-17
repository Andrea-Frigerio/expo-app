import React, { useState, useEffect, useRef } from 'react';
import { X, Save, Volume2, VolumeX, BookOpen, Clock, Filter, Sun, Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useTheme } from '@/contexts/ThemeContext';
import { useToast } from '@/hooks/use-toast';
import JournalEditor from './JournalEditor';
import JournalHistory from './JournalHistory';
import MoodSelector from './MoodSelector';
import OceanBackground from './OceanBackground';
import AnimatedBackground from './AnimatedBackground';

export type MoodType = 'calm' | 'energized' | 'stormy' | 'numb' | 'joyful' | 'misty';

export interface JournalEntry {
  id: string;
  content: string;
  mood: MoodType;
  timestamp: Date;
  title?: string;
}

interface JournalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const JournalModal: React.FC<JournalModalProps> = ({ isOpen, onClose }) => {
  const [currentView, setCurrentView] = useState<'mood' | 'editor' | 'history'>('mood');
  const [selectedMood, setSelectedMood] = useState<MoodType | null>(null);
  const [journalContent, setJournalContent] = useState('');
  const [isSoundEnabled, setIsSoundEnabled] = useState(false);
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [filteredMood, setFilteredMood] = useState<MoodType | 'all'>('all');
  
  const { theme, toggleTheme } = useTheme();
  const { toast } = useToast();
  const oceanAudioRef = useRef<HTMLAudioElement | null>(null);

  // Mood configurations with deep blue sea palette
  const moodConfigs = {
    calm: {
      background: 'bg-[#8BCBFC]',
      sound: '/sounds/waves.mp3',
      description: 'Peaceful, reflective',
      emoji: '🌤'
    },
    energized: {
      background: 'bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800',
      sound: '/sounds/waves.mp3',
      description: 'Energized, scattered',
      emoji: '🌊'
    },
    stormy: {
      background: 'bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950',
      sound: '/sounds/waves.mp3',
      description: 'Angry, overwhelmed',
      emoji: '🌪'
    },
    numb: {
      background: 'bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900',
      sound: '/sounds/waves.mp3',
      description: 'Numb, quiet',
      emoji: '🧊'
    },
    joyful: {
      background: 'bg-gradient-to-br from-blue-600 via-blue-500 to-blue-700',
      sound: '/sounds/waves.mp3',
      description: 'Joyful, inspired',
      emoji: '🌈'
    },
    misty: {
      background: 'bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800',
      sound: '/sounds/waves.mp3',
      description: 'Misty, contemplative',
      emoji: '🌫'
    }
  };

  // Initialize Ocean Sounds audio
  useEffect(() => {
    if (isOpen && isSoundEnabled) {
      // Initialize Ocean Sounds audio
      if (!oceanAudioRef.current) {
        oceanAudioRef.current = new Audio('/sounds/Oceansounds.mp3');
        oceanAudioRef.current.loop = true;
        oceanAudioRef.current.volume = 0.5;
        oceanAudioRef.current.preload = 'auto';
        oceanAudioRef.current.muted = false;
        oceanAudioRef.current.autoplay = false;
        
        console.log('🔊 Ocean Sounds audio initialized for journal');
      }
      
      // Play Ocean Sounds
      if (oceanAudioRef.current && oceanAudioRef.current.paused) {
        oceanAudioRef.current.play().catch(error => {
          console.error('Failed to play Ocean Sounds:', error);
        });
      }
    }

    return () => {
      if (oceanAudioRef.current) {
        oceanAudioRef.current.pause();
        oceanAudioRef.current.currentTime = 0;
      }
    };
  }, [isOpen, isSoundEnabled]);

  // Cleanup audio when modal closes
  useEffect(() => {
    if (!isOpen && oceanAudioRef.current) {
      // Fade out and stop when modal closes
      const currentVolume = oceanAudioRef.current.volume;
      const fadeOutDuration = 500; // 0.5 second fade-out
      const steps = 10;
      const volumeStep = currentVolume / steps;
      const stepDuration = fadeOutDuration / steps;
      
      let currentStep = 0;
      const fadeOutInterval = setInterval(() => {
        if (oceanAudioRef.current && currentStep < steps) {
          currentStep++;
          oceanAudioRef.current.volume = Math.max(currentVolume - (currentStep * volumeStep), 0);
        } else {
          clearInterval(fadeOutInterval);
          // Stop after fade-out
          if (oceanAudioRef.current) {
            oceanAudioRef.current.pause();
            oceanAudioRef.current.currentTime = 0;
            oceanAudioRef.current.volume = 0.5; // Reset to default volume
          }
        }
      }, stepDuration);
      
      // Reset sound state
      setIsSoundEnabled(false);
    }
  }, [isOpen]);

  // Handle Ocean Sounds toggle with smooth fade effects
  const handleOceanSoundsToggle = async () => {
    if (isSoundEnabled) {
      // Fade out and stop
      if (oceanAudioRef.current) {
        const currentVolume = oceanAudioRef.current.volume;
        const fadeOutDuration = 1000; // 1 second fade-out
        const steps = 20;
        const volumeStep = currentVolume / steps;
        const stepDuration = fadeOutDuration / steps;
        
        let currentStep = 0;
        const fadeOutInterval = setInterval(() => {
          if (oceanAudioRef.current && currentStep < steps) {
            currentStep++;
            oceanAudioRef.current.volume = Math.max(currentVolume - (currentStep * volumeStep), 0);
          } else {
            clearInterval(fadeOutInterval);
            // Stop after fade-out
            if (oceanAudioRef.current) {
              oceanAudioRef.current.pause();
              oceanAudioRef.current.currentTime = 0;
              oceanAudioRef.current.volume = 0.5; // Reset to default volume
            }
          }
        }, stepDuration);
      }
      setIsSoundEnabled(false);
    } else {
      // Start and fade in
      setIsSoundEnabled(true);
      // The useEffect will handle the audio initialization and play
    }
  };

  // Handle mood selection
  const handleMoodSelect = (mood: MoodType) => {
    setSelectedMood(mood);
    setCurrentView('editor');
  };

  // Handle journal save
  const handleSaveJournal = () => {
    if (!journalContent.trim() || !selectedMood) return;

    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      content: journalContent,
      mood: selectedMood,
      timestamp: new Date(),
      title: journalContent.split('\n')[0].slice(0, 50) + '...'
    };

    setEntries(prev => [newEntry, ...prev]);
    setJournalContent('');
    setSelectedMood(null);
    setCurrentView('mood');

    toast({
      title: "Thought bottled! 🫧",
      description: "Your journal entry has been saved with a floating bottle animation.",
    });
  };

  // Handle back to mood selection
  const handleBackToMood = () => {
    setCurrentView('mood');
    setSelectedMood(null);
    setJournalContent('');
  };

  // Handle view history
  const handleViewHistory = () => {
    setCurrentView('history');
  };

  // Handle back to main
  const handleBackToMain = () => {
    setCurrentView('mood');
    setFilteredMood('all');
  };

  if (!isOpen) return null;

  const currentConfig = selectedMood ? moodConfigs[selectedMood] : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Ocean Background */}
      <OceanBackground />
      
      {/* Animated Background */}
      <AnimatedBackground />
      
      {/* Modal Container */}
       <div className={`relative w-full h-full max-w-6xl max-h-[95vh] mx-4 rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 ${
         currentConfig 
           ? (theme === 'dark' ? 'bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950' : 'bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800')
           : theme === 'dark' ? 'bg-gradient-to-br from-blue-900 via-purple-900 to-cyan-900' : 'bg-gradient-to-br from-cyan-400 via-purple-400 to-emerald-400'
       }`}>
        
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 z-10 p-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {currentView === 'editor' ? (
              <Button
                onClick={handleBackToMood}
                className="btn-journal group relative overflow-hidden"
              >
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                  theme === 'dark' 
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600' 
                    : 'bg-gradient-to-r from-blue-600 to-purple-600'
                }`}></div>
                <div className="relative flex items-center space-x-2">
                  <X className={`w-4 h-4 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                  <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Back</span>
                </div>
                
                {/* Floating particles */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                  <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                </div>
              </Button>
            ) : currentView === 'history' ? (
              <Button
                onClick={handleBackToMain}
                className="btn-journal group relative overflow-hidden"
              >
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                  theme === 'dark' 
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600' 
                    : 'bg-gradient-to-r from-blue-600 to-purple-600'
                }`}></div>
                <div className="relative flex items-center space-x-2">
                  <X className={`w-4 h-4 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                  <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Back</span>
                </div>
                
                {/* Floating particles */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                  <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                </div>
              </Button>
            ) : (
              <Button
                onClick={onClose}
                className="btn-journal group relative overflow-hidden"
              >
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                  theme === 'dark' 
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600' 
                    : 'bg-gradient-to-r from-blue-600 to-purple-600'
                }`}></div>
                <div className="relative flex items-center space-x-2">
                  <X className={`w-4 h-4 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                  <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Close</span>
                </div>
                
                {/* Floating particles */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                  <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                </div>
              </Button>
            )}
            {currentView !== 'editor' && currentView !== 'history' && (
              <Button
                onClick={handleViewHistory}
                className="btn-journal group relative overflow-hidden"
              >
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                  theme === 'dark' 
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600' 
                    : 'bg-gradient-to-r from-blue-600 to-purple-600'
                }`}></div>
                <div className="relative flex items-center space-x-2">
                  <BookOpen className={`w-4 h-4 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                  <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>View Bottled Entries</span>
                </div>
                
                {/* Floating particles */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                  <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                </div>
              </Button>
            )}
            <h1 className={`text-2xl font-bold ml-4 ${
              theme === 'dark' 
                ? 'text-purple-600'
                : 'text-cyan-400'
            }`}>
              {currentView === 'editor' ? 'Journal Entry' : ''}
            </h1>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              onClick={handleOceanSoundsToggle}
              disabled={false}
              className="btn-journal group relative overflow-hidden px-4 py-2 h-auto"
            >
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                theme === 'dark' 
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600' 
                  : 'bg-gradient-to-r from-blue-600 to-purple-600'
              }`}></div>
              <div className="relative flex items-center space-x-2">
                {isSoundEnabled ? (
                  <Volume2 className={`w-4 h-4 ${theme === 'dark' ? 'text-black' : 'text-cyan-400'}`} />
                ) : (
                  <VolumeX className={`w-4 h-4 ${theme === 'dark' ? 'text-black' : 'text-gray-400'}`} />
                )}
                <span className={`text-sm font-medium ${theme === 'dark' ? 'text-black' : (isSoundEnabled ? 'text-white' : 'text-white/70')}`}>
                  Ocean Sounds
                </span>
              </div>
              
              {/* Floating particles */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
              </div>
            </Button>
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

        {/* Content */}
        <div className="h-full pt-16 pb-4 px-6 relative">
          {currentView === 'mood' && (
            <>
              <MoodSelector onMoodSelect={handleMoodSelect} />
            </>
          )}
          
          {currentView === 'editor' && selectedMood && (
            <JournalEditor
              content={journalContent}
              onContentChange={setJournalContent}
              onSave={handleSaveJournal}
              mood={selectedMood}
              moodConfig={currentConfig!}
            />
          )}
          
          {currentView === 'history' && (
            <JournalHistory
              entries={entries}
              filteredMood={filteredMood}
              onFilterChange={setFilteredMood}
            />
          )}
        </div>


      </div>
    </div>
  );
};

export default JournalModal; 