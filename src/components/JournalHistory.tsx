import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Clock, Filter, BookOpen, X } from 'lucide-react';
import { JournalEntry, MoodType } from './JournalModal';

interface JournalHistoryProps {
  entries: JournalEntry[];
  filteredMood: MoodType | 'all';
  onFilterChange: (mood: MoodType | 'all') => void;
}

const JournalHistory: React.FC<JournalHistoryProps> = ({
  entries,
  filteredMood,
  onFilterChange
}) => {
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);

  const moodConfigs = {
    calm: { emoji: '🌤', color: 'from-purple-200 to-purple-300' },
    energized: { emoji: '🌊', color: 'from-purple-300 to-purple-400' },
    stormy: { emoji: '🌪', color: 'from-purple-400 to-purple-500' },
    numb: { emoji: '🧊', color: 'from-purple-100 to-purple-200' },
    joyful: { emoji: '🌈', color: 'from-purple-300 to-purple-400' },
    misty: { emoji: '🌫', color: 'from-purple-150 to-purple-250' }
  };

  const filteredEntries = entries.filter(entry => 
    filteredMood === 'all' || entry.mood === filteredMood
  );

  const formatDate = (date: Date) => {
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Today';
    if (diffDays === 2) return 'Yesterday';
    if (diffDays <= 7) return `${diffDays - 1} days ago`;
    
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-black mb-2 flex items-center justify-center">
          <BookOpen className="w-8 h-8 mr-3 text-cyan-400" />
          Bottled Entries
        </h1>
        <p className="text-black/70">
          Your thoughts preserved in time, like messages in bottles
        </p>
      </div>

      {/* Mood Filter */}
      <div className="mb-8">
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-purple-200">
          <div className="flex items-center justify-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-black/70" />
              <span className="text-black/70 font-medium">Filter by mood:</span>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button
                variant={filteredMood === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => onFilterChange('all')}
                className="rounded-full px-4 py-2"
              >
                All
              </Button>
              
              {Object.entries(moodConfigs).map(([mood, config]) => (
                <Button
                  key={mood}
                  variant={filteredMood === mood ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => onFilterChange(mood as MoodType)}
                  className="rounded-full px-4 py-2 hover:scale-105 transition-transform"
                >
                  <span className="mr-2">{config.emoji}</span>
                  {mood.charAt(0).toUpperCase() + mood.slice(1)}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Entries Timeline */}
      <div className="flex-1 overflow-y-auto">
        {filteredEntries.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🫧</div>
            <h3 className="text-xl font-semibold text-black/70 mb-2">
              No bottled thoughts yet
            </h3>
            <p className="text-black/50">
              Start journaling to see your entries here
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredEntries.map((entry) => {
              const config = moodConfigs[entry.mood];
              return (
                <Card
                  key={entry.id}
                  className={`group cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl bg-gradient-to-r ${config.color} border-0 overflow-hidden`}
                  onClick={() => setSelectedEntry(entry)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="text-2xl">{config.emoji}</div>
                        <div>
                          <CardTitle className="text-black text-lg">
                            {entry.title || 'Untitled Entry'}
                          </CardTitle>
                          <div className="flex items-center space-x-4 text-sm text-black/70">
                            <div className="flex items-center">
                              <Calendar className="w-4 h-4 mr-1" />
                              {formatDate(entry.timestamp)}
                            </div>
                            <div className="flex items-center">
                              <Clock className="w-4 h-4 mr-1" />
                              {formatTime(entry.timestamp)}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-sm text-black/70 bg-white/20 px-3 py-1 rounded-full">
                        {entry.content.length} chars
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="pt-0">
                    <p className="text-black/80 line-clamp-3">
                      {entry.content.length > 150 
                        ? entry.content.substring(0, 150) + '...'
                        : entry.content
                      }
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* Entry Detail Modal */}
      {selectedEntry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full mx-4 max-h-[80vh] overflow-hidden">
            <div className="p-6 border-b border-purple-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="text-3xl">{moodConfigs[selectedEntry.mood].emoji}</div>
                  <div>
                    <h3 className="text-xl font-bold text-black">
                      {selectedEntry.title || 'Untitled Entry'}
                    </h3>
                    <div className="flex items-center space-x-4 text-sm text-black/70">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {formatDate(selectedEntry.timestamp)}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {formatTime(selectedEntry.timestamp)}
                      </div>
                    </div>
                  </div>
                </div>
                
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSelectedEntry(null)}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </div>
            
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              <div className="prose prose-lg max-w-none">
                <pre className="whitespace-pre-wrap font-sans text-black/80 leading-relaxed">
                  {selectedEntry.content}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalHistory; 