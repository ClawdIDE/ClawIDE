import React, { useState, useRef, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';

interface TerminalInputProps {
  onSend: (text: string) => void;
  disabled: boolean;
  history: string[];
}

const TerminalInput: React.FC<TerminalInputProps> = ({ onSend, disabled, history }) => {
  const [input, setInput] = useState('');
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-focus on mount and when re-enabled
  useEffect(() => {
    if (!disabled && textareaRef.current) {
        textareaRef.current.focus();
    }
  }, [disabled]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        navigateHistory('up');
    } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        navigateHistory('down');
    }
  };

  const navigateHistory = (direction: 'up' | 'down') => {
      if (history.length === 0) return;

      let newIndex = historyIndex;

      if (direction === 'up') {
          if (newIndex === null) {
              newIndex = history.length - 1;
          } else {
              newIndex = Math.max(0, newIndex - 1);
          }
      } else {
          if (newIndex === null) return;
          newIndex = newIndex + 1;
          if (newIndex >= history.length) {
              newIndex = null;
          }
      }

      setHistoryIndex(newIndex);
      if (newIndex === null) {
          setInput('');
      } else {
          setInput(history[newIndex]);
      }
      
      // Move cursor to end
      setTimeout(() => {
          if (textareaRef.current) {
            textareaRef.current.setSelectionRange(textareaRef.current.value.length, textareaRef.current.value.length);
            adjustHeight();
          }
      }, 0);
  };

  const handleSubmit = () => {
    if (!input.trim() || disabled) return;
    onSend(input);
    setInput('');
    setHistoryIndex(null); // Reset history pointer
    if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
    }
  };

  const adjustHeight = () => {
    if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
        textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
      }
  };

  // Auto-resize
  useEffect(() => {
    adjustHeight();
  }, [input]);

  return (
    <div className="w-full bg-[#0c0c0c] border-t border-[#333] p-4">
        <div className="max-w-5xl mx-auto flex items-start gap-2">
            
            {/* Prompt Label */}
            <div className="flex-shrink-0 font-mono text-sm md:text-base pt-[2px] select-none">
                {disabled ? (
                   <span className="text-yellow-500 animate-pulse">processing...</span>
                ) : (
                   <div className="flex items-center">
                       <span className="text-green-500 font-bold">user@clawd</span>
                       <span className="text-slate-500">:</span>
                       <span className="text-blue-500 font-bold">~</span>
                       <span className="text-slate-500">$</span>
                   </div>
                )}
            </div>

            {/* Input Area */}
            <div className="flex-1 relative">
                <textarea
                    ref={textareaRef}
                    value={input}
                    onChange={(e) => {
                        setInput(e.target.value);
                        setHistoryIndex(null); // Reset history if user types
                    }}
                    onKeyDown={handleKeyDown}
                    disabled={disabled}
                    autoFocus
                    rows={1}
                    className="w-full bg-transparent text-slate-100 font-mono text-sm md:text-base focus:outline-none resize-none caret-block overflow-hidden pl-1"
                    style={{ caretColor: '#22c55e' }} /* Green block cursor */
                    spellCheck={false}
                    autoComplete="off"
                />
            </div>
        </div>
        
        {/* Helper Footer (very minimal) */}
        {!disabled && (
            <div className="max-w-5xl mx-auto mt-1 pl-1 text-[10px] text-slate-600 font-mono uppercase tracking-widest">
                [ENTER] Execute &nbsp; [SHIFT+ENTER] Newline &nbsp; [↑/↓] History
            </div>
        )}
    </div>
  );
};

export default TerminalInput;