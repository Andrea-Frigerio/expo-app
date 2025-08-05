import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Save, Sparkles, MessageCircle } from 'lucide-react';
import { MoodType } from './JournalModal';

interface JournalEditorProps {
  content: string;
  onContentChange: (content: string) => void;
  onSave: () => void;
  mood: MoodType;
  moodConfig: {
    background: string;
    sound: string;
    description: string;
    emoji: string;
  };
}

const JournalEditor: React.FC<JournalEditorProps> = ({
  content,
  onContentChange,
  onSave,
  mood,
  moodConfig
}) => {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Emoji suggestions based on keywords
  const emojiSuggestions = {
    tired: ['🐋', 'like a drifting whale?'],
    happy: ['🐬', 'like a leaping dolphin?'],
    sad: ['🌊', 'like gentle waves?'],
    angry: ['⚡', 'like a storm brewing?'],
    calm: ['🌤', 'like a peaceful bay?'],
    excited: ['🌈', 'like a sunlit reef?'],
    anxious: ['🌪', 'like turbulent waters?'],
    peaceful: ['🌅', 'like a calm sunrise?'],
    grateful: ['🌊', 'like the ocean\'s embrace?'],
    overwhelmed: ['🌊', 'like crashing waves?'],
    hopeful: ['🌅', 'like a new dawn?'],
    content: ['🌤', 'like a gentle breeze?']
  };

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [content]);

  // Handle text input and suggestions
  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newContent = e.target.value;
    onContentChange(newContent);

    // Check for keywords and show suggestions
    const words = newContent.toLowerCase().split(' ');
    const lastWord = words[words.length - 1];
    
    if (lastWord && emojiSuggestions[lastWord as keyof typeof emojiSuggestions]) {
      const suggestion = emojiSuggestions[lastWord as keyof typeof emojiSuggestions];
      setSuggestions([`${suggestion[0]} ${suggestion[1]}`]);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  // Insert suggestion
  const insertSuggestion = (suggestion: string) => {
    const words = content.split(' ');
    words.pop(); // Remove the last word (the keyword)
    const newContent = words.join(' ') + ' ' + suggestion;
    onContentChange(newContent);
    setShowSuggestions(false);
  };

  // Handle keyboard shortcuts
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey) {
      if (e.key === 's') {
        e.preventDefault();
        onSave();
      }
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="text-4xl mb-2">{moodConfig.emoji}</div>
        <h2 className="text-2xl font-bold text-black mb-2">
          {mood === 'calm' && 'Calm Bay'}
          {mood === 'energized' && 'Rolling Waves'}
          {mood === 'stormy' && 'Stormy Sea'}
          {mood === 'numb' && 'Frozen Depths'}
          {mood === 'joyful' && 'Sunlit Reef'}
          {mood === 'misty' && 'Misty Horizon'}
        </h2>
        <p className="text-black/70">{moodConfig.description}</p>
      </div>

      {/* Editor Container */}
      <div className="flex-1 flex flex-col">
        <Card className="flex-1 bg-white/80 backdrop-blur-sm border-0 shadow-xl">
          <CardContent className="p-6 h-full flex flex-col">
                         {/* Rich Text Toolbar */}
             <div className="mb-6 p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl border border-purple-200">
               <div className="flex items-center justify-between">
                 <div className="flex items-center space-x-3">
                   <span className="text-sm font-medium text-black/70 mr-2">Format:</span>
                   <div className="flex items-center space-x-2">
                     <Button
                       variant="ghost"
                       size="sm"
                       onClick={() => onContentChange(content + '\n# ')}
                       className="text-sm hover:bg-purple-200 hover:text-purple-700 transition-colors"
                     >
                       H1
                     </Button>
                     <Button
                       variant="ghost"
                       size="sm"
                       onClick={() => onContentChange(content + '\n## ')}
                       className="text-sm hover:bg-purple-200 hover:text-purple-700 transition-colors"
                     >
                       H2
                     </Button>
                   </div>
                 </div>
                 
                 <div className="flex items-center space-x-3">
                   <span className="text-sm font-medium text-black/70 mr-2">Style:</span>
                   <div className="flex items-center space-x-2">
                     <Button
                       variant="ghost"
                       size="sm"
                       onClick={() => onContentChange(content + '\n**bold**')}
                       className="text-sm font-bold hover:bg-purple-200 hover:text-purple-700 transition-colors"
                     >
                       B
                     </Button>
                     <Button
                       variant="ghost"
                       size="sm"
                       onClick={() => onContentChange(content + '\n*italic*')}
                       className="text-sm italic hover:bg-purple-200 hover:text-purple-700 transition-colors"
                     >
                       I
                     </Button>
                     <Button
                       variant="ghost"
                       size="sm"
                       onClick={() => onContentChange(content + '\n- ')}
                       className="text-sm hover:bg-purple-200 hover:text-purple-700 transition-colors"
                     >
                       •
                     </Button>
                   </div>
                 </div>
               </div>
             </div>

            {/* Textarea */}
            <div className="flex-1 relative">
              <textarea
                ref={textareaRef}
                value={content}
                onChange={handleTextChange}
                onKeyDown={handleKeyDown}
                placeholder="Let your tides flow..."
                className="w-full h-full resize-none border-0 bg-transparent text-black placeholder-black/50 text-lg leading-relaxed focus:outline-none focus:ring-0"
                style={{ minHeight: '300px' }}
              />

              {/* Suggestions */}
              {showSuggestions && suggestions.length > 0 && (
                <div className="absolute bottom-full left-0 mb-2 bg-white rounded-lg shadow-lg border p-2 z-10">
                  {suggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => insertSuggestion(suggestion)}
                      className="block w-full text-left px-3 py-2 hover:bg-purple-100 rounded text-sm text-black"
                    >
                      <Sparkles className="inline w-4 h-4 mr-2 text-yellow-500" />
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Character count and save button */}
            <div className="mt-6 pt-6 border-t border-purple-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="text-sm text-black/70 bg-purple-100 px-3 py-1 rounded-full">
                    {content.length} characters
                  </div>
                  <div className="text-xs text-black/50">
                    Press Ctrl+S to save
                  </div>
                </div>
                
                <Button
                  onClick={onSave}
                  disabled={!content.trim()}
                  className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-semibold"
                >
                  <MessageCircle className="w-5 h-5 mr-3" />
                  Bottle This Thought 🫧
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Floating particles based on mood */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {mood === 'joyful' && (
          <>
            <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
            <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-purple-500 rounded-full animate-ping"></div>
            <div className="absolute bottom-1/4 left-1/2 w-2 h-2 bg-purple-300 rounded-full animate-bounce"></div>
          </>
        )}
        {mood === 'calm' && (
          <>
            <div className="absolute top-1/3 left-1/3 w-2 h-2 bg-purple-300 rounded-full animate-pulse"></div>
            <div className="absolute bottom-1/3 right-1/3 w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
          </>
        )}
        {mood === 'stormy' && (
          <>
            <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-purple-600 rounded-full animate-ping"></div>
            <div className="absolute bottom-1/4 right-1/4 w-2 h-2 bg-purple-500 rounded-full animate-bounce"></div>
          </>
        )}
      </div>
    </div>
  );
};

export default JournalEditor; 