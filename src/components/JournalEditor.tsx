import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Save, Sparkles, MessageCircle } from 'lucide-react';
import { MoodType } from './JournalModal';
import { useTheme } from '@/contexts/ThemeContext';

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
  const [selectedFont, setSelectedFont] = useState('serif');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { theme } = useTheme();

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

  // Font options with oceanic aesthetic
  const fontOptions = [
    { value: 'serif', label: 'Serif', className: 'font-serif', description: 'Classic journal feel' },
    { value: 'sans', label: 'Sans', className: 'font-sans', description: 'Modern and clean' },
    { value: 'mono', label: 'Monospace', className: 'font-mono', description: 'Technical & introspective' },
    { value: 'cursive', label: 'Cursive', className: 'font-cursive', description: 'Creative & expressive' }
  ];

  // Get current font class
  const getFontClass = () => {
    const font = fontOptions.find(f => f.value === selectedFont);
    return font?.className || 'font-serif';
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
        <h2 className={`text-2xl font-bold mb-2 transition-colors duration-300 ${
          theme === 'dark' 
            ? (mood === 'calm' || mood === 'energized' || mood === 'stormy' || mood === 'numb' || mood === 'joyful' || mood === 'misty' ? 'text-purple-600' : 'text-black')
            : (mood === 'calm' ? 'text-cyan-400' : 'text-cyan-400')
        }`}>
          {mood === 'calm' && 'Calm Bay'}
          {mood === 'energized' && 'Rolling Waves'}
          {mood === 'stormy' && 'Stormy Sea'}
          {mood === 'numb' && 'Frozen Depths'}
          {mood === 'joyful' && 'Sunlit Reef'}
          {mood === 'misty' && 'Misty Horizon'}
        </h2>
        <p className={`transition-colors duration-300 ${
          theme === 'dark' 
            ? (mood === 'calm' || mood === 'energized' || mood === 'stormy' || mood === 'numb' || mood === 'joyful' || mood === 'misty' ? 'text-purple-600/70' : 'text-black/70')
            : (mood === 'calm' ? 'text-cyan-400/70' : 'text-cyan-400/70')
        }`}>{moodConfig.description}</p>
      </div>

      {/* Editor Container */}
      <div className="flex-1 flex flex-col">
        <Card className={`flex-1 backdrop-blur-sm border-0 shadow-xl transition-all duration-300 ${
          theme === 'dark' 
            ? 'bg-[#062d3e]' 
            : 'bg-white/80'
        }`}>
          <CardContent className="p-6 h-full flex flex-col">
                                                   {/* Font Selection */}
             <div className={`mb-6 p-4 rounded-xl border transition-all duration-300 ${
               theme === 'dark'
                 ? 'bg-gradient-to-r from-blue-900/50 to-blue-800/50 border-blue-700/50'
                 : 'bg-white/10 backdrop-blur-sm border-white/20'
             }`}>
               <div className="flex items-center justify-between">
                 <div className="flex items-center space-x-3">
                   <span className={`text-sm font-medium mr-2 transition-colors duration-300 ${
                     theme === 'dark' ? 'text-cyan-400/70' : 'text-purple-600/70'
                   }`}>Font:</span>
                                       <div className="flex items-center space-x-2">
                      {fontOptions.map((font) => (
                        <Button
                          key={font.value}
                          onClick={() => setSelectedFont(font.value)}
                          className={`btn-journal group relative overflow-hidden ${
                            selectedFont === font.value ? 'ring-2 ring-white/50' : ''
                          }`}
                          title={font.description}
                        >
                          <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                            theme === 'dark' 
                              ? 'bg-gradient-to-r from-blue-600 to-cyan-600' 
                              : 'bg-gradient-to-r from-blue-600 to-purple-600'
                          }`}></div>
                          <div className="relative flex items-center space-x-2">
                            <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'} ${font.className}`}>{font.label}</span>
                          </div>
                          
                          {/* Floating particles */}
                          <div className="absolute inset-0 pointer-events-none">
                            <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                            <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                          </div>
                        </Button>
                      ))}
                    </div>
                 </div>
                 
                 <div className="flex items-center space-x-3">
                   <span className={`text-sm font-medium mr-2 transition-colors duration-300 ${
                     theme === 'dark' ? 'text-cyan-400/70' : 'text-purple-600/70'
                   }`}>Style:</span>
                   <div className="flex items-center space-x-2">
                     <Button
                       onClick={() => onContentChange(content + '\n**bold**')}
                       className="btn-journal group relative overflow-hidden"
                       title="Bold text"
                     >
                       <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                         theme === 'dark' 
                           ? 'bg-gradient-to-r from-blue-600 to-cyan-600' 
                           : 'bg-gradient-to-r from-blue-600 to-purple-600'
                       }`}></div>
                       <div className="relative flex items-center space-x-2">
                         <span className={`font-semibold font-bold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>B</span>
                       </div>
                       
                       {/* Floating particles */}
                       <div className="absolute inset-0 pointer-events-none">
                         <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                         <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                       </div>
                     </Button>
                     <Button
                       onClick={() => onContentChange(content + '\n*italic*')}
                       className="btn-journal group relative overflow-hidden"
                       title="Italic text"
                     >
                       <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                         theme === 'dark' 
                           ? 'bg-gradient-to-r from-blue-600 to-cyan-600' 
                           : 'bg-gradient-to-r from-blue-600 to-purple-600'
                       }`}></div>
                       <div className="relative flex items-center space-x-2">
                         <span className={`font-semibold italic ${theme === 'dark' ? 'text-black' : 'text-white'}`}>I</span>
                       </div>
                       
                       {/* Floating particles */}
                       <div className="absolute inset-0 pointer-events-none">
                         <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                         <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                       </div>
                     </Button>
                     <Button
                       onClick={() => onContentChange(content + '\n- ')}
                       className="btn-journal group relative overflow-hidden"
                       title="List item"
                     >
                       <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                         theme === 'dark' 
                           ? 'bg-gradient-to-r from-blue-600 to-cyan-600' 
                           : 'bg-gradient-to-r from-blue-600 to-purple-600'
                       }`}></div>
                       <div className="relative flex items-center space-x-2">
                         <span className={`font-semibold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>•</span>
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
             </div>

             {/* Textarea */}
             <div className="flex-1 relative">
                               <textarea
                  ref={textareaRef}
                  value={content}
                  onChange={handleTextChange}
                  onKeyDown={handleKeyDown}
                  placeholder="Let your tides flow..."
                  className={`w-full h-full resize-none border-0 bg-transparent text-lg leading-relaxed focus:outline-none focus:ring-0 transition-colors duration-300 ${getFontClass()} ${
                    theme === 'dark'
                      ? 'text-cyan-400 placeholder-cyan-400/50'
                      : 'text-purple-600 placeholder-purple-600/50'
                  }`}
                  style={{ minHeight: '300px' }}
                />

              {/* Suggestions */}
              {showSuggestions && suggestions.length > 0 && (
                <div className={`absolute bottom-full left-0 mb-2 rounded-lg shadow-lg border p-2 z-10 transition-all duration-300 ${
                  theme === 'dark'
                    ? 'bg-[#062d3e] border-blue-700/50'
                    : 'bg-white border-gray-200'
                }`}>
                  {suggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => insertSuggestion(suggestion)}
                      className={`block w-full text-left px-3 py-2 rounded text-sm transition-colors duration-300 ${
                        theme === 'dark'
                          ? 'hover:bg-blue-700/50 text-cyan-400'
                          : 'hover:bg-purple-100 text-purple-600'
                      }`}
                    >
                      <Sparkles className="inline w-4 h-4 mr-2 text-yellow-500" />
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Character count and save button */}
            <div className={`mt-6 pt-6 border-t transition-colors duration-300 ${
              theme === 'dark' ? 'border-blue-700/50' : 'border-purple-200'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`text-sm px-3 py-1 rounded-full transition-all duration-300 ${
                    theme === 'dark'
                      ? 'text-cyan-400/70 bg-blue-900/50'
                      : 'text-purple-600/70 bg-purple-100'
                  }`}>
                    {content.length} characters
                  </div>
                  <div className={`text-xs transition-colors duration-300 ${
                    theme === 'dark' ? 'text-cyan-400/50' : 'text-purple-600/50'
                  }`}>
                    Press Ctrl+S to save
                  </div>
                </div>
                
                <Button
                  onClick={onSave}
                  disabled={!content.trim()}
                  className={`px-8 py-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-semibold ${
                    theme === 'dark'
                      ? 'bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white'
                      : 'bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white'
                  }`}
                >
                  <MessageCircle className="w-5 h-5 mr-3" />
                  Bottle This Thought 🫧
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      
    </div>
  );
};

export default JournalEditor; 