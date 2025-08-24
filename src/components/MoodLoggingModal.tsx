import React, { useState, useEffect } from 'react';
import { X, Save, BookOpen, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useTheme } from '@/contexts/ThemeContext';
import { useToast } from '@/hooks/use-toast';
import OceanBackground from './OceanBackground';
import AnimatedBackground from './AnimatedBackground';

export type MoodLevel = 1 | 2 | 3 | 4 | 5;

export interface MoodLog {
  id: string;
  date: string;
  mood: MoodLevel;
  note?: string;
  background?: 'Ocean' | 'Waterfall' | 'Rain' | 'Mist';
  sessionDuration?: number;
  timestamp: Date;
}

interface MoodLoggingModalProps {
  isOpen: boolean;
  onClose: () => void;
  lastSessionBackground?: 'Ocean' | 'Waterfall' | 'Rain' | 'Mist';
  lastSessionDuration?: number;
}

const MoodLoggingModal: React.FC<MoodLoggingModalProps> = ({ 
  isOpen, 
  onClose, 
  lastSessionBackground, 
  lastSessionDuration 
}) => {
  const [currentView, setCurrentView] = useState<'mood' | 'note' | 'history'>('mood');
  const [selectedMood, setSelectedMood] = useState<MoodLevel | null>(null);
  const [note, setNote] = useState('');
  const [moodLogs, setMoodLogs] = useState<MoodLog[]>([]);
  
  const { theme } = useTheme();
  const { toast } = useToast();

  // Mood configurations with existing Mindtide theme colors
  const moodConfigs = {
    1: {
      emoji: '😞',
      title: 'Sad',
      description: 'Feeling down or overwhelmed',
      color: 'from-red-500 to-red-600'
    },
    2: {
      emoji: '😐',
      title: 'Neutral',
      description: 'Feeling okay, neither good nor bad',
      color: 'from-gray-500 to-gray-600'
    },
    3: {
      emoji: '🙂',
      title: 'Calm',
      description: 'Feeling peaceful and relaxed',
      color: 'from-cyan-500 to-cyan-600'
    },
    4: {
      emoji: '😄',
      title: 'Happy',
      description: 'Feeling joyful and content',
      color: 'from-green-500 to-green-600'
    },
    5: {
      emoji: '😌',
      title: 'Bliss',
      description: 'Feeling absolutely wonderful',
      color: 'from-purple-500 to-purple-600'
    }
  };

  // Load mood logs from localStorage on component mount
  useEffect(() => {
    const savedLogs = localStorage.getItem('mindtide-mood-logs');
    if (savedLogs) {
      const parsedLogs = JSON.parse(savedLogs).map((log: any) => ({
        ...log,
        timestamp: new Date(log.timestamp)
      }));
      setMoodLogs(parsedLogs);
    }
  }, []);

  // Handle mood selection
  const handleMoodSelect = (mood: MoodLevel) => {
    setSelectedMood(mood);
    setCurrentView('note');
  };

  // Handle note input and save
  const handleSaveMood = () => {
    if (!selectedMood) return;

    const newMoodLog: MoodLog = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      mood: selectedMood,
      note: note.trim() || undefined,
      background: lastSessionBackground,
      sessionDuration: lastSessionDuration,
      timestamp: new Date()
    };

    const updatedLogs = [newMoodLog, ...moodLogs];
    setMoodLogs(updatedLogs);
    localStorage.setItem('mindtide-mood-logs', JSON.stringify(updatedLogs));

    // Show success toast
    toast({
      title: "Mood logged! 🌊",
      description: `Your ${moodConfigs[selectedMood].title} mood has been recorded.`,
    });

    // Reset and close
    setSelectedMood(null);
    setNote('');
    setCurrentView('mood');
    onClose();
  };

  // Handle back navigation
  const handleBack = () => {
    if (currentView === 'note') {
      setCurrentView('mood');
      setSelectedMood(null);
      setNote('');
    } else if (currentView === 'history') {
      setCurrentView('mood');
    }
  };

  if (!isOpen) return null;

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
      <div className={`relative w-full h-full max-w-4xl max-h-[90vh] mx-4 rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 ${
        theme === 'dark' 
          ? 'bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950' 
          : 'bg-gradient-to-br from-cyan-400 via-purple-400 to-emerald-400'
      }`}>
        
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 z-10 p-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {currentView !== 'mood' && (
              <Button
                onClick={handleBack}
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
            )}
            
            <h1 className={`text-2xl font-bold ml-4 ${
              theme === 'dark' 
                ? 'text-purple-600'
                : 'text-purple-600'
            }`}>
              {currentView === 'mood' && 'How are you feeling?'}
              {currentView === 'note' && 'Add a note (optional)'}
              {currentView === 'history' && 'Mood History'}
            </h1>
          </div>
          
          <div className="flex items-center space-x-2">
            {currentView === 'mood' && (
              <Button
                onClick={() => setCurrentView('history')}
                className="btn-journal group relative overflow-hidden px-4 py-2 h-auto"
              >
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                  theme === 'dark' 
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600' 
                    : 'bg-gradient-to-r from-blue-600 to-purple-600'
                }`}></div>
                <div className="relative flex items-center space-x-2">
                  <BookOpen className={`w-4 h-4 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                  <span className={`text-sm font-medium ${theme === 'dark' ? 'text-black' : 'text-white'}`}>
                    History
                  </span>
                </div>
                
                {/* Floating particles */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                  <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                </div>
              </Button>
            )}
            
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
          </div>
        </div>

        {/* Content */}
        <div className="h-full pt-16 pb-4 px-6 relative">
          {/* Mood Selection View */}
          {currentView === 'mood' && (
            <div className="h-full flex flex-col">
              {/* Title */}
              <div className="text-center mb-6">
                <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-400'} mb-2`}>
                  How are your waters today?
                </h2>
                <p className={`text-sm ${theme === 'dark' ? 'text-cyan-400/70' : 'text-cyan-400/90'} mb-2`}>
                  Choose the mood that best reflects your current emotional state
                </p>
              </div>

              {/* Mood Options */}
              <div className="flex-1 flex items-center justify-center">
                <div className="w-full max-w-4xl grid grid-cols-5 gap-4">
                  {Object.entries(moodConfigs).map(([level, config]) => (
                    <Card
                      key={level}
                      className={`group cursor-pointer transition-all duration-300 transform hover:scale-105 hover:shadow-2xl bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 border-0 overflow-hidden h-48 ${
                        theme === 'dark' 
                          ? 'hover:animate-glow-turquoise hover:shadow-[0_0_20px_rgba(0,206,209,0.5)]' 
                          : 'hover:animate-glow-purple hover:shadow-[0_0_20px_rgba(139,92,246,0.5)]'
                      }`}
                      onClick={() => handleMoodSelect(parseInt(level) as MoodLevel)}
                    >
                      <CardContent className="p-6 text-center h-full flex flex-col justify-center">
                        <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                          {config.emoji}
                        </div>
                        
                        <h3 className={`text-xl font-bold mb-2 transition-colors ${
                          theme === 'dark' ? 'text-cyan-400' : 'text-white'
                        }`}>
                          {config.title}
                        </h3>
                        
                        <p className={`text-sm transition-colors ${
                          theme === 'dark' ? 'text-cyan-400/70' : 'text-white/90'
                        }`}>
                          {config.description}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Session Info if available */}
              {lastSessionBackground && (
                <div className="text-center mt-6">
                  <p className={`text-sm ${theme === 'dark' ? 'text-cyan-400/70' : 'text-white/80'}`}>
                    📍 Just completed: {lastSessionBackground} session
                    {lastSessionDuration && ` (${lastSessionDuration} min)`}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Note Input View */}
          {currentView === 'note' && selectedMood && (
            <div className="h-full flex flex-col">
              <div className="text-center mb-6">
                <div className="text-6xl mb-4">{moodConfigs[selectedMood].emoji}</div>
                <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-cyan-400' : 'text-white'} mb-2`}>
                  {moodConfigs[selectedMood].title}
                </h2>
                <p className={`text-sm ${theme === 'dark' ? 'text-cyan-400/70' : 'text-white/90'}`}>
                  {moodConfigs[selectedMood].description}
                </p>
              </div>

              <div className="flex-1 flex flex-col justify-center max-w-2xl mx-auto w-full">
                <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                  <CardContent className="p-6">
                    <label className={`block text-sm font-medium mb-3 ${theme === 'dark' ? 'text-cyan-400' : 'text-purple-600'}`}>
                      How are you feeling? (optional)
                    </label>
                    <textarea
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="e.g., Feeling stressed because of work, or just feeling grateful for today..."
                      maxLength={140}
                      className={`w-full h-32 p-4 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 resize-none focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                        theme === 'dark' ? 'focus:ring-cyan-400' : 'focus:ring-purple-400'
                      }`}
                    />
                    <div className="text-right mt-2">
                      <span className={`text-xs ${theme === 'dark' ? 'text-cyan-400/70' : 'text-white/70'}`}>
                        {note.length}/140
                      </span>
                    </div>
                  </CardContent>
                </Card>

                <div className="mt-6 text-center">
                  <Button
                    onClick={handleSaveMood}
                    className="btn-journal group relative overflow-hidden px-8 py-3 text-lg"
                  >
                    <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                      theme === 'dark' 
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-600' 
                        : 'bg-gradient-to-r from-blue-600 to-purple-600'
                    }`}></div>
                    <div className="relative flex items-center space-x-2">
                      <Save className={`w-5 h-5 ${theme === 'dark' ? 'text-black' : 'text-white'}`} />
                      <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Save Mood</span>
                    </div>
                    
                    {/* Floating particles */}
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                      <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                    </div>
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* History View */}
          {currentView === 'history' && (
            <div className="h-full flex flex-col">
              <div className="mb-6 mt-8">
                <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-400'} mb-4`}>
                  Your Mood Journey
                </h2>
              </div>

              <div className="flex-1 overflow-y-auto">
                {moodLogs.map((log) => (
                  <Card key={log.id} className="mb-4 bg-white/10 backdrop-blur-sm border-white/20">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="text-3xl">{moodConfigs[log.mood].emoji}</div>
                          <div>
                            <h3 className={`font-semibold ${theme === 'dark' ? 'text-cyan-400' : 'text-white'}`}>
                              {moodConfigs[log.mood].title}
                            </h3>
                            <p className={`text-sm ${theme === 'dark' ? 'text-cyan-400/70' : 'text-white/70'}`}>
                              {new Date(log.timestamp).toLocaleDateString()}
                            </p>
                            {log.note && (
                              <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-cyan-400/90' : 'text-white/90'}`}>
                                {log.note}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          {log.background && (
                            <div className={`inline-block px-2 py-1 rounded text-xs ${theme === 'dark' ? 'bg-cyan-500/20 text-cyan-400' : 'bg-purple-500/20 text-purple-400'}`}>
                              {log.background}
                            </div>
                          )}
                          {log.sessionDuration && (
                            <div className={`inline-block px-2 py-1 rounded text-xs mt-1 ${theme === 'dark' ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-500/20 text-blue-400'}`}>
                              {log.sessionDuration} min
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                
                {moodLogs.length === 0 && (
                  <div className="text-center py-12">
                    <div className="text-6xl mb-4">🌊</div>
                    <p className={`text-lg ${theme === 'dark' ? 'text-cyan-400/70' : 'text-white/70'}`}>
                      No mood logs yet. Start your journey by logging your first mood!
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MoodLoggingModal;
