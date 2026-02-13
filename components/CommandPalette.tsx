import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Command } from '../types';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  commands: Command[];
}

const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose, commands }) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const categories = useMemo(() => {
    const uniqueCats = new Set(commands.map(c => c.category));
    return ['All', ...Array.from(uniqueCats).sort()];
  }, [commands]);

  useEffect(() => {
    if (isOpen) {
      setSearch('');
      setSelectedCategory('All');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [isOpen]);

  const filteredCommands = useMemo(() => {
    return commands.filter(cmd => {
      const matchesSearch = cmd.command.toLowerCase().includes(search.toLowerCase()) || 
                            cmd.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || cmd.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [commands, search, selectedCategory]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [filteredCommands]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => Math.min(prev + 1, filteredCommands.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredCommands[selectedIndex]) {
        filteredCommands[selectedIndex].action([]);
        onClose();
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'Tab') {
       e.preventDefault();
       const currentCatIndex = categories.indexOf(selectedCategory);
       const nextCatIndex = (currentCatIndex + 1) % categories.length;
       setSelectedCategory(categories[nextCatIndex]);
    }
  };

  useEffect(() => {
    if (listRef.current && filteredCommands.length > 0) {
      const activeItem = listRef.current.children[selectedIndex] as HTMLElement;
      if (activeItem) {
        activeItem.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [selectedIndex, filteredCommands.length]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 font-mono" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      
      {/* TUI Container */}
      <div className="w-full max-w-2xl bg-[#000000] border-2 border-[#aaaaaa] shadow-[8px_8px_0px_rgba(50,50,50,1)] flex flex-col max-h-[80vh]">
        
        {/* Title Bar */}
        <div className="bg-[#aaaaaa] text-black px-2 py-1 flex justify-between items-center font-bold text-sm uppercase">
           <span>Command Palette</span>
           <span>[ESC] Close</span>
        </div>

        {/* Input Area */}
        <div className="p-2 border-b-2 border-[#333] flex items-center gap-2 bg-[#111]">
          <span className="text-green-500 font-bold">&gt;</span>
          <input
            ref={inputRef}
            type="text"
            className="flex-1 bg-transparent text-white placeholder-gray-600 outline-none uppercase text-sm"
            placeholder="TYPE TO FILTER..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            spellCheck={false}
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex bg-[#111] border-b border-[#333] px-2 pt-2 gap-1 overflow-x-auto">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 text-xs font-bold border-t border-l border-r 
                ${selectedCategory === cat 
                  ? 'bg-[#aaaaaa] text-black border-[#aaaaaa]' 
                  : 'bg-[#222] text-gray-400 border-[#333] hover:bg-[#333]'}
              `}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-1 bg-black custom-scrollbar min-h-[200px]" ref={listRef}>
          {filteredCommands.length === 0 ? (
            <div className="p-4 text-center text-gray-500 text-sm">NO COMMANDS FOUND</div>
          ) : (
            filteredCommands.map((cmd, index) => (
              <div
                key={cmd.command}
                onClick={() => {
                  cmd.action([]);
                  onClose();
                }}
                onMouseEnter={() => setSelectedIndex(index)}
                className={`flex items-center justify-between px-2 py-1 cursor-pointer text-sm
                  ${index === selectedIndex 
                    ? 'bg-[#aaaaaa] text-black' /* Inverted colors for selection */
                    : 'text-gray-300 hover:text-white'}
                `}
              >
                 <div className="flex flex-col">
                    <span className="font-bold">{cmd.command}</span>
                    <span className={`text-[10px] uppercase ${index === selectedIndex ? 'text-black/70' : 'text-gray-600'}`}>
                        {cmd.description}
                    </span>
                 </div>
                 
                 <div className="flex items-center gap-2">
                     <span className={`text-[10px] px-1 border ${index === selectedIndex ? 'border-black text-black' : 'border-gray-700 text-gray-500'}`}>
                        {cmd.category.toUpperCase()}
                     </span>
                 </div>
              </div>
            ))
          )}
        </div>
        
        {/* Status Bar */}
        <div className="bg-[#111] border-t border-[#333] px-2 py-1 text-[10px] text-gray-500 flex justify-between uppercase">
            <span>{filteredCommands.length} items</span>
            <span>Use Arrow Keys to Navigate</span>
        </div>

      </div>
    </div>
  );
};

export default CommandPalette;