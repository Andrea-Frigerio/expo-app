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
  const [fontSize, setFontSize] = useState<number>(18); // default 18px
  const [isBoldMode, setIsBoldMode] = useState(false);
  const [isItalicMode, setIsItalicMode] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const contentEditableRef = useRef<HTMLDivElement>(null);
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

  // Ensure contentEditable maintains left-to-right direction
  useEffect(() => {
    const el = contentEditableRef.current;
    if (!el) return;
    el.style.direction = 'ltr';
    el.style.textAlign = 'left';
    el.style.textTransform = 'none';
    el.setAttribute('dir', 'ltr');
  }, []);

  // Continuously enforce text direction
  useEffect(() => {
    const el = contentEditableRef.current;
    if (!el) return;

    const enforceLTR = () => {
      el.style.direction = 'ltr';
      el.style.textAlign = 'left';
      el.style.textTransform = 'none';
      el.setAttribute('dir', 'ltr');
    };

    enforceLTR();
    el.addEventListener('focus', enforceLTR);
    el.addEventListener('input', enforceLTR);
    el.addEventListener('paste', enforceLTR);

    return () => {
      el.removeEventListener('focus', enforceLTR);
      el.removeEventListener('input', enforceLTR);
      el.removeEventListener('paste', enforceLTR);
    };
  }, []);

  // Update button states when selection changes
  useEffect(() => {
    const el = contentEditableRef.current;
    if (!el) return;

    const handleSelectionChange = () => {
      updateButtonStates();
    };

    // Add event listeners for selection changes
    document.addEventListener('selectionchange', handleSelectionChange);
    el.addEventListener('mouseup', handleSelectionChange);
    el.addEventListener('keyup', handleSelectionChange);

    return () => {
      document.removeEventListener('selectionchange', handleSelectionChange);
      el.removeEventListener('mouseup', handleSelectionChange);
      el.removeEventListener('keyup', handleSelectionChange);
    };
  }, []);

  // Handle text input and suggestions
  const handleTextChange = (e: React.FormEvent<HTMLDivElement>) => {
    const newContent = e.currentTarget.innerText;
    
    // Clean content and normalize
    let cleanContent = newContent
      .replace(/\u200B/g, '') // Remove zero-width spaces
      .replace(/\u200E/g, '') // Remove left-to-right mark
      .replace(/\u200F/g, '') // Remove right-to-left mark
      .replace(/\u202A/g, '') // Remove left-to-right embedding
      .replace(/\u202B/g, '') // Remove right-to-left embedding
      .replace(/\u202C/g, '') // Remove directional formatting
      .replace(/\u202D/g, '') // Remove left-to-right override
      .replace(/\u202E/g, ''); // Remove right-to-left override
    
    // Clean up extra newlines and normalize
    cleanContent = cleanContent
      .replace(/\n\s*\n/g, '\n')
      .trim();
    
    onContentChange(cleanContent);

    // Check for keywords and show suggestions
    const words = cleanContent.toLowerCase().split(' ');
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
    const contentEditable = contentEditableRef.current;
    if (!contentEditable) return;
    
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return;
    
    const range = selection.getRangeAt(0);
    
    // Find the last word before cursor
    const beforeCursor = contentEditable.innerText.substring(0, range.startOffset);
    const words = beforeCursor.split(' ');
    const lastWord = words[words.length - 1];
    
    // Remove the last word and add suggestion
    const newBeforeCursor = words.slice(0, -1).join(' ');
    const newContent = newBeforeCursor + ' ' + suggestion;
    
    // Insert the suggestion
    range.deleteContents();
    range.insertNode(document.createTextNode(newContent));
    
    // Trigger change event
    contentEditable.dispatchEvent(new Event('input', { bubbles: true }));
    setShowSuggestions(false);
  };

  // Check if current selection is bold
  const isSelectionBold = () => {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return false;
    
    const range = selection.getRangeAt(0);
    
    // Check if the selection is entirely within a STRONG element
    const container = range.commonAncestorContainer;
    let element = container.nodeType === Node.TEXT_NODE ? container.parentElement : container;
    
    // Walk up the DOM tree to find if we're inside a STRONG element
    while (element && element !== contentEditableRef.current) {
      if (element instanceof HTMLElement && element.tagName === 'STRONG') {
        return true;
      }
      element = element.parentElement;
    }
    
    return false;
  };

  // Check if current selection is italic
  const isSelectionItalic = () => {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return false;
    
    const range = selection.getRangeAt(0);
    
    // Check if the selection is entirely within an EM element
    const container = range.commonAncestorContainer;
    let element = container.nodeType === Node.TEXT_NODE ? container.parentElement : container;
    
    // Walk up the DOM tree to find if we're inside an EM element
    while (element && element !== contentEditableRef.current) {
      if (element instanceof HTMLElement && element.tagName === 'EM') {
        return true;
      }
      element = element.parentElement;
    }
    
    return false;
  };

  // Update button states based on current selection
  const updateButtonStates = () => {
    setIsBoldMode(isSelectionBold());
    setIsItalicMode(isSelectionItalic());
  };

  // Handle bold formatting
  const handleBold = () => {
    const contentEditable = contentEditableRef.current;
    if (!contentEditable) return;

    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) {
      // Toggle bold mode for new text
      setIsBoldMode(!isBoldMode);
      setIsItalicMode(false);
      return;
    }

    const range = selection.getRangeAt(0);
    const selectedText = range.toString();

    if (selectedText) {
      // Check if text is already bold
      if (isSelectionBold()) {
        // Remove bold formatting by unwrapping the STRONG element
        const container = range.commonAncestorContainer;
        let strongElement = container.nodeType === Node.TEXT_NODE ? container.parentElement : container;
        
        // Find the STRONG element
        while (strongElement && strongElement !== contentEditableRef.current) {
          if (strongElement instanceof HTMLElement && strongElement.tagName === 'STRONG') {
            break;
          }
          strongElement = strongElement.parentElement;
        }
        
        if (strongElement && strongElement instanceof HTMLElement && strongElement.tagName === 'STRONG') {
          // Unwrap the STRONG element
          const parent = strongElement.parentNode;
          while (strongElement.firstChild) {
            parent.insertBefore(strongElement.firstChild, strongElement);
          }
          parent.removeChild(strongElement);
          
          // Restore selection
          const newRange = document.createRange();
          newRange.setStart(parent, 0);
          newRange.setEnd(parent, parent.childNodes.length);
          selection.removeAllRanges();
          selection.addRange(newRange);
        }
        
        setIsBoldMode(false);
      } else {
        // Apply bold formatting
        const boldElement = document.createElement('strong');
        boldElement.textContent = selectedText;
        range.deleteContents();
        range.insertNode(boldElement);
        
        // Restore selection to the bolded text
        const newRange = document.createRange();
        newRange.selectNodeContents(boldElement);
        selection.removeAllRanges();
        selection.addRange(newRange);
        
        setIsBoldMode(true);
      }
      
      // Trigger change event
      contentEditable.dispatchEvent(new Event('input', { bubbles: true }));
    } else {
      // Toggle bold mode for new text
      setIsBoldMode(!isBoldMode);
      setIsItalicMode(false);
    }
  };

  // Handle italic formatting
  const handleItalic = () => {
    const contentEditable = contentEditableRef.current;
    if (!contentEditable) return;

    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) {
      // Toggle italic mode for new text
      setIsItalicMode(!isItalicMode);
      setIsBoldMode(false);
      return;
    }

    const range = selection.getRangeAt(0);
    const selectedText = range.toString();

    if (selectedText) {
      // Check if text is already italic
      if (isSelectionItalic()) {
        // Remove italic formatting by unwrapping the EM element
        const container = range.commonAncestorContainer;
        let emElement = container.nodeType === Node.TEXT_NODE ? container.parentElement : container;
        
        // Find the EM element
        while (emElement && emElement !== contentEditableRef.current) {
          if (emElement instanceof HTMLElement && emElement.tagName === 'EM') {
            break;
          }
          emElement = emElement.parentElement;
        }
        
        if (emElement && emElement instanceof HTMLElement && emElement.tagName === 'EM') {
          // Unwrap the EM element
          const parent = emElement.parentNode;
          while (emElement.firstChild) {
            parent.insertBefore(emElement.firstChild, emElement);
          }
          parent.removeChild(emElement);
          
          // Restore selection
          const newRange = document.createRange();
          newRange.setStart(parent, 0);
          newRange.setEnd(parent, parent.childNodes.length);
          selection.removeAllRanges();
          selection.addRange(newRange);
        }
        
        setIsItalicMode(false);
      } else {
        // Apply italic formatting
        const italicElement = document.createElement('em');
        italicElement.textContent = selectedText;
        range.deleteContents();
        range.insertNode(italicElement);
        
        // Restore selection to the italicized text
        const newRange = document.createRange();
        newRange.selectNodeContents(italicElement);
        selection.removeAllRanges();
        selection.addRange(newRange);
        
        setIsItalicMode(true);
      }
      
      // Trigger change event
      contentEditable.dispatchEvent(new Event('input', { bubbles: true }));
    } else {
      // Toggle italic mode for new text
      setIsItalicMode(!isItalicMode);
      setIsBoldMode(false);
    }
  };

  // Font options with oceanic aesthetic
  const fontOptions = [
    { value: 'serif', label: 'Serif', className: 'font-serif', description: 'Classic journal feel' },
    { value: 'sans', label: 'Sans', className: 'font-sans', description: 'Modern and clean' },
    { value: 'mono', label: 'Monospace', className: 'font-mono', description: 'Technical & introspective' },
    { value: 'cursive', label: 'Cursive', className: 'font-cursive', description: 'Creative & expressive' }
  ];



  // Font mapping for valid CSS font-family values
  const fontMap: Record<string, string> = {
    serif: 'serif',
    sans: 'sans-serif',
    monospace: 'monospace',
    cursive: 'cursive'
  };

  // Get the properly mapped font value
  const appliedFont = fontMap[selectedFont?.toLowerCase() || 'serif'] || 'serif';





  // Get current font class
  const getFontClass = () => {
    const font = fontOptions.find(f => f.value === selectedFont);
    return font?.className || 'font-serif';
  };

  // Get valid CSS font family value
  const getValidFontFamily = (fontKey: string) => {
    return fontMap[fontKey] || fontKey;
  };







  // Get actual text content length (without markdown formatting)
  const getActualTextLength = () => {
    const el = contentEditableRef.current;
    if (!el) return 0;
    const text = el.innerText
      .replace(/\u200B/g, '') // strip zero-width chars if any
      .trim();

    // Count characters by code points (handles emojis/surrogates better)
    return Array.from(text).length;
  };

  // Get word count
  const getWordCount = () => {
    const el = contentEditableRef.current;
    if (!el) return 0;
    const text = el.innerText
      .replace(/\u200B/g, '') // strip zero-width chars if any
      .trim();

    // Words: sequences of non-whitespace
    return text.length ? text.split(/\s+/).filter(Boolean).length : 0;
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
    <div className="h-full flex flex-col" dir="ltr" style={{ direction: 'ltr' }}>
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
                          <div className={`absolute inset-0 transition-opacity duration-300 ${
                            selectedFont === font.value 
                              ? 'opacity-100' 
                              : 'opacity-0 group-hover:opacity-100'
                          } ${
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
                    
                    {/* Font Size Dropdown */}
                    <div className="flex items-center space-x-2 ml-4">
                      <span className={`text-sm font-medium mr-2 transition-colors duration-300 ${
                        theme === 'dark' ? 'text-cyan-400/70' : 'text-purple-600/70'
                      }`}>Size:</span>
                      <select
                        value={fontSize}
                        onChange={(e) => setFontSize(parseInt(e.target.value))}
                        className={`btn-journal group relative overflow-hidden transition-all duration-300 ${
                          theme === 'dark' 
                            ? 'bg-gradient-to-r from-blue-900/50 to-blue-800/50 border-blue-700/50 text-cyan-400' 
                            : 'bg-white/10 backdrop-blur-sm border-white/20 text-purple-600'
                        } border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-white/50`}
                        style={{ marginLeft: '8px' }}
                      >
                        {[14, 18, 24, 36].map(size => (
                          <option 
                            key={size} 
                            value={size}
                            style={{
                              backgroundColor: theme === 'dark' ? '#1e3a8a' : '#ffffff',
                              color: theme === 'dark' ? '#40E0D0' : '#9333ea',
                              fontWeight: 'bold',
                              WebkitTextFillColor: theme === 'dark' ? '#40E0D0' : '#9333ea'
                            }}
                          >
                            {size} px
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                 
                 <div className="flex items-center space-x-3">
                   <span className={`text-sm font-medium mr-2 transition-colors duration-300 ${
                     theme === 'dark' ? 'text-cyan-400/70' : 'text-purple-600/70'
                   }`}>Style:</span>
                   <div className="flex items-center space-x-2">
                     <Button
                       onClick={handleBold}
                       className={`btn-journal group relative overflow-hidden ${
                         isBoldMode ? 'ring-2 ring-white/50' : ''
                       }`}
                       title="Bold text"
                     >
                       <div className={`absolute inset-0 transition-opacity duration-300 ${
                         isBoldMode 
                           ? 'opacity-100' 
                           : 'opacity-0 group-hover:opacity-100'
                       } ${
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
                       onClick={handleItalic}
                       className={`btn-journal group relative overflow-hidden ${
                         isItalicMode ? 'ring-2 ring-white/50' : ''
                       }`}
                       title="Italic text"
                     >
                       <div className={`absolute inset-0 transition-opacity duration-300 ${
                         isItalicMode 
                           ? 'opacity-100' 
                           : 'opacity-0 group-hover:opacity-100'
                       } ${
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
                       onClick={() => {
                         const contentEditable = contentEditableRef.current;
                         if (!contentEditable) return;
                         
                         const selection = window.getSelection();
                         if (!selection || selection.rangeCount === 0) return;
                         
                         const range = selection.getRangeAt(0);
                         
                         // Insert list item at cursor position
                         const listItem = document.createElement('div');
                         listItem.innerHTML = '- ';
                         range.insertNode(listItem);
                         
                         // Set cursor position after list marker
                         const newRange = document.createRange();
                         newRange.setStartAfter(listItem);
                         newRange.collapse(true);
                         selection.removeAllRanges();
                         selection.addRange(newRange);
                         
                         // Trigger change event
                         contentEditable.dispatchEvent(new Event('input', { bubbles: true }));
                       }}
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

             {/* Rich Text Editor */}
             <div className="flex-1 relative">
               <div style={{ position: 'relative', minHeight: '300px' }}>
                 {/* Placeholder */}
                 {content.length === 0 && (
                   <div style={{
                     position: 'absolute',
                     top: 0,
                     left: 0,
                     color: theme === 'dark' ? '#40E0D0' : '#888',
                     pointerEvents: 'none',
                     userSelect: 'none',
                     fontFamily: appliedFont
                   }}>
                     Let your tides flow...
                   </div>
                 )}

                 <div
                   ref={contentEditableRef}
                   contentEditable
                   onInput={(e) => {
                     const newContent = e.currentTarget.innerText;
                     onContentChange(newContent);
                     handleTextChange(e);
                   }}
                   onKeyDown={handleKeyDown}
                   onSelect={() => {
                     // Update button states based on current selection
                     updateButtonStates();
                   }}
                   onPaste={(e) => {
                     e.preventDefault();
                     const text = e.clipboardData.getData('text/plain');
                     document.execCommand('insertText', false, text);
                   }}
                   onCompositionEnd={(e) => {
                     // Ensure proper text direction after IME composition
                     if (e.currentTarget) {
                       e.currentTarget.style.direction = 'ltr';
                       e.currentTarget.style.textAlign = 'left';
                     }
                   }}
                   suppressContentEditableWarning
                   style={{
                     minHeight: '300px',
                     whiteSpace: 'pre-wrap',
                     wordWrap: 'break-word',
                     outline: 'none',
                     fontFamily: appliedFont,     // your selected font (serif, sans, monospace, cursive)
                     fontSize: `${fontSize}px`,   // dynamic font size
                     direction: 'ltr',
                     textAlign: 'left',
                     unicodeBidi: 'plaintext',
                     color: theme === 'dark' ? '#40E0D0' : '#000000', // turquoise in dark mode, black in light mode
                   }}
                 />
               </div>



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
                    {getActualTextLength()} characters • {getWordCount()} words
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