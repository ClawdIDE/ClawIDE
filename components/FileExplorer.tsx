import React, { useState, useEffect, useMemo, useRef } from 'react';
import { FileSystemNode, DirectoryNode, FileNode } from '../types';
import { Folder, FileText, CornerLeftUp, ChevronRight, Save, Edit2, Search, X, ArrowDown, ArrowUp, Replace } from 'lucide-react';
import MarkdownRenderer from './MarkdownRenderer';

interface FileExplorerProps {
  isOpen: boolean;
  onClose: () => void;
  fileSystem: FileSystemNode[];
  onSaveFile: (path: string[], content: string) => void;
}

const FileExplorer: React.FC<FileExplorerProps> = ({ isOpen, onClose, fileSystem, onSaveFile }) => {
  const [currentPath, setCurrentPath] = useState<string[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState('');
  
  // Find & Replace State
  const [showFind, setShowFind] = useState(false);
  const [findQuery, setFindQuery] = useState('');
  const [replaceQuery, setReplaceQuery] = useState('');

  const listRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<HTMLTextAreaElement>(null);
  const lineNumbersRef = useRef<HTMLDivElement>(null);
  const findInputRef = useRef<HTMLInputElement>(null);

  // Helper to find node at current path
  const currentNode = useMemo(() => {
    let current: DirectoryNode = { name: 'root', type: 'directory', children: fileSystem };
    
    for (const segment of currentPath) {
      const found = current.children.find(child => child.name === segment);
      if (found && found.type === 'directory') {
        current = found as DirectoryNode;
      } else {
        return current;
      }
    }
    return current;
  }, [fileSystem, currentPath]);

  const items = useMemo(() => {
    return [...currentNode.children].sort((a, b) => {
      if (a.type === b.type) return a.name.localeCompare(b.name);
      return a.type === 'directory' ? -1 : 1;
    });
  }, [currentNode]);

  const selectedItem = items[selectedIndex];

  // Reset selection when path changes
  useEffect(() => {
    setSelectedIndex(0);
    setIsEditing(false);
    setShowFind(false);
  }, [currentPath]);

  // Sync edit content when selection changes
  useEffect(() => {
      if (selectedItem && selectedItem.type === 'file') {
          setEditContent(selectedItem.content);
      }
  }, [selectedItem]);

  // Focus editor when entering edit mode
  useEffect(() => {
      if (isEditing && editorRef.current) {
          editorRef.current.focus();
      }
  }, [isEditing]);
  
  // Focus find input when opened
  useEffect(() => {
      if (showFind && findInputRef.current) {
          findInputRef.current.focus();
          // Select all text
          findInputRef.current.select();
      } else if (!showFind && isEditing && editorRef.current) {
          editorRef.current.focus();
      }
  }, [showFind, isEditing]);

  // Sync scrolling between editor and line numbers
  const handleEditorScroll = () => {
    if (editorRef.current && lineNumbersRef.current) {
        lineNumbersRef.current.scrollTop = editorRef.current.scrollTop;
    }
  };

  // Editor Auto-indent & Tab handling
  const handleEditorKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Tab') {
          e.preventDefault();
          const start = e.currentTarget.selectionStart;
          const end = e.currentTarget.selectionEnd;
          const spaces = '  '; // 2 spaces
          const newContent = editContent.substring(0, start) + spaces + editContent.substring(end);
          setEditContent(newContent);
          // Move cursor
          setTimeout(() => {
              if (editorRef.current) {
                  editorRef.current.selectionStart = editorRef.current.selectionEnd = start + 2;
              }
          }, 0);
      } else if (e.key === 'Enter') {
           e.preventDefault();
           const start = e.currentTarget.selectionStart;
           const end = e.currentTarget.selectionEnd;
           const currentLineStart = editContent.lastIndexOf('\n', start - 1) + 1;
           const currentLine = editContent.substring(currentLineStart, start);
           const match = currentLine.match(/^(\s*)/);
           const indent = match ? match[1] : '';
           
           const newContent = editContent.substring(0, start) + '\n' + indent + editContent.substring(end);
           setEditContent(newContent);
           
           setTimeout(() => {
              if (editorRef.current) {
                  editorRef.current.selectionStart = editorRef.current.selectionEnd = start + 1 + indent.length;
                  // Force scroll if near bottom
                  editorRef.current.blur();
                  editorRef.current.focus();
              }
           }, 0);
      }
  };

  // Find Logic
  const handleFindNext = (direction: 'next' | 'prev' = 'next') => {
      if (!findQuery || !editorRef.current) return;
      
      const content = editContent;
      // If we are currently selecting the found text, move start slightly to avoid finding same
      let currentPos = editorRef.current.selectionStart;
      
      let nextIndex = -1;
      
      if (direction === 'next') {
          // If we have a selection that matches query, start searching after it
          const selectedText = content.substring(editorRef.current.selectionStart, editorRef.current.selectionEnd);
          if (selectedText === findQuery) {
              currentPos = editorRef.current.selectionEnd;
          }

          nextIndex = content.indexOf(findQuery, currentPos);
          if (nextIndex === -1) nextIndex = content.indexOf(findQuery, 0); // Wrap around
      } else {
           nextIndex = content.lastIndexOf(findQuery, currentPos - 1);
           if (nextIndex === -1) nextIndex = content.lastIndexOf(findQuery); // Wrap around
      }

      if (nextIndex !== -1) {
          editorRef.current.focus();
          editorRef.current.setSelectionRange(nextIndex, nextIndex + findQuery.length);
      }
  };

  const handleReplace = () => {
       if (!findQuery || !editorRef.current) return;
       const start = editorRef.current.selectionStart;
       const end = editorRef.current.selectionEnd;
       const selectedText = editContent.substring(start, end);
       
       if (selectedText === findQuery) {
           const newContent = editContent.substring(0, start) + replaceQuery + editContent.substring(end);
           setEditContent(newContent);
           // Move cursor after replacement and find next
           setTimeout(() => {
               if (editorRef.current) {
                   editorRef.current.setSelectionRange(start, start + replaceQuery.length);
                   handleFindNext('next'); 
               }
           }, 0);
       } else {
           handleFindNext('next');
       }
  };
  
  const handleReplaceAll = () => {
      if (!findQuery) return;
      // Simple string replace all
      const regex = new RegExp(findQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
      const newContent = editContent.replace(regex, replaceQuery);
      setEditContent(newContent);
  };

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Global shortcuts
      if (e.key === 'Escape') {
          if (showFind) {
              setShowFind(false);
          } else if (isEditing) {
              setIsEditing(false);
              // Reset content to original if needed or keep it? 
              // Usually ESC in editors doesn't revert changes, just exits focus or mode.
              // We'll keep changes in memory but exit "Insert Mode".
          } else {
              onClose();
          }
          return;
      }

      // Save shortcut
      if ((e.metaKey || e.ctrlKey) && e.key === 's') {
          e.preventDefault();
          if (isEditing && selectedItem && selectedItem.type === 'file') {
              onSaveFile([...currentPath, selectedItem.name], editContent);
          }
          return;
      }

      // Find shortcut
      if ((e.metaKey || e.ctrlKey) && e.key === 'f') {
          e.preventDefault();
          if (isEditing) {
              setShowFind(prev => !prev);
          }
          return;
      }

      // If Editing or Find is open, trap keys
      if (isEditing || showFind) return;

      // Navigation Mode (only when not editing)
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => Math.min(prev + 1, items.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => Math.max(prev - 1, 0));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (!selectedItem) return;
        
        if (selectedItem.type === 'directory') {
          setCurrentPath(prev => [...prev, selectedItem.name]);
        } else {
           // Enter on file -> Toggle Edit
           setIsEditing(true);
        }
      } else if (e.key === 'Backspace' || e.key === 'ArrowLeft') {
        e.preventDefault();
        if (currentPath.length > 0) {
          setCurrentPath(prev => prev.slice(0, -1));
        }
      } else if (e.key.toLowerCase() === 'i') {
          if (selectedItem && selectedItem.type === 'file') {
              e.preventDefault();
              setIsEditing(true);
          }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, items, selectedItem, currentPath, onClose, isEditing, editContent, onSaveFile, showFind]);

  // Auto-scroll selection
  useEffect(() => {
    if (listRef.current && items.length > 0 && !isEditing) {
      const activeItem = listRef.current.children[selectedIndex] as HTMLElement;
      if (activeItem) {
        activeItem.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [selectedIndex, items, isEditing]);

  const handleSaveClick = () => {
      if (selectedItem && selectedItem.type === 'file') {
          onSaveFile([...currentPath, selectedItem.name], editContent);
          setIsEditing(false);
          setShowFind(false);
      }
  }

  // Generate line numbers
  const lineCount = useMemo(() => editContent.split('\n').length, [editContent]);
  const lineNumbers = useMemo(() => Array.from({ length: lineCount }, (_, i) => i + 1), [lineCount]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 font-mono" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      
      {/* Main Container */}
      <div className="w-full max-w-6xl h-[85vh] bg-[#000000] border-2 border-[#aaaaaa] shadow-[8px_8px_0px_rgba(50,50,50,1)] flex flex-col">
        
        {/* Header */}
        <div className={`px-2 py-1 flex justify-between items-center font-bold text-sm uppercase shrink-0 transition-colors ${isEditing ? 'bg-yellow-600 text-black' : 'bg-[#aaaaaa] text-black'}`}>
           <div className="flex items-center gap-2">
             <span>{isEditing ? 'INSERT MODE' : 'FILE EXPLORER'}</span>
             <span className="opacity-50">::</span>
             <span>/{currentPath.join('/')}{selectedItem ? `/${selectedItem.name}` : ''}</span>
             {isEditing && <span className="ml-4 text-[10px] bg-black text-yellow-500 px-2 py-0.5 rounded">UNSAVED CHANGES*</span>}
           </div>
           <button onClick={onClose} className="hover:bg-black/20 px-1">[ESC] Close</button>
        </div>

        {/* Body */}
        <div className="flex-1 flex min-h-0">
          
          {/* Left Pane: File List */}
          <div className="w-1/4 min-w-[200px] border-r border-[#333] flex flex-col bg-[#0c0c0c]">
            {/* Nav hint */}
            {currentPath.length > 0 && (
               <div 
                 className="px-2 py-1 text-gray-500 hover:text-white cursor-pointer border-b border-[#222] flex items-center gap-2 text-xs uppercase"
                 onClick={() => setCurrentPath(prev => prev.slice(0, -1))}
               >
                 <CornerLeftUp className="w-3 h-3" />
                 <span>.. [BACK]</span>
               </div>
            )}

            <div className="flex-1 overflow-y-auto p-2 custom-scrollbar" ref={listRef}>
              {items.length === 0 ? (
                <div className="text-gray-600 text-xs text-center py-4">EMPTY DIRECTORY</div>
              ) : (
                items.map((item, index) => (
                  <div
                    key={item.name}
                    onClick={() => {
                       setSelectedIndex(index);
                       if (item.type === 'directory') setCurrentPath(prev => [...prev, item.name]);
                    }}
                    className={`flex items-center gap-2 px-2 py-1.5 cursor-pointer text-sm mb-1 border
                      ${index === selectedIndex 
                        ? 'bg-[#222] border-[#555] text-white' 
                        : 'border-transparent text-gray-400 hover:text-gray-200'}
                    `}
                  >
                    {item.type === 'directory' ? (
                      <Folder className={`w-4 h-4 ${index === selectedIndex ? 'text-yellow-500' : 'text-gray-600'}`} />
                    ) : (
                      <FileText className={`w-4 h-4 ${index === selectedIndex ? 'text-cyan-500' : 'text-gray-600'}`} />
                    )}
                    <span className="truncate">{item.name}</span>
                    {index === selectedIndex && <ChevronRight className="w-3 h-3 ml-auto opacity-50" />}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right Pane: Preview / Edit */}
          <div className="flex-1 bg-[#101010] flex flex-col relative min-w-0">
            {selectedItem && selectedItem.type === 'file' ? (
              <>
                 {/* File Toolbar */}
                 <div className="px-4 py-2 border-b border-[#222] bg-[#0a0a0a] text-xs text-gray-400 flex flex-wrap justify-between items-center gap-2">
                    <div className="flex items-center gap-4">
                        <span className="text-gray-300 uppercase font-bold">{selectedItem.name}</span>
                        <span>{selectedItem.content.length} chars</span>
                        <span>{lineCount} lines</span>
                    </div>
                    
                    <div className="flex gap-4">
                        {isEditing ? (
                            <>
                                <button 
                                    onClick={() => setShowFind(!showFind)} 
                                    className={`flex items-center gap-1 transition-colors ${showFind ? 'text-white' : 'hover:text-white'}`}
                                >
                                    <Search className="w-3 h-3" /> FIND [CTRL+F]
                                </button>
                                <button onClick={handleSaveClick} className="flex items-center gap-1 hover:text-green-400 text-green-600 transition-colors">
                                    <Save className="w-3 h-3" /> SAVE [CTRL+S]
                                </button>
                            </>
                        ) : (
                            <button onClick={() => setIsEditing(true)} className="flex items-center gap-1 hover:text-cyan-400 transition-colors">
                                <Edit2 className="w-3 h-3" /> EDIT [i]
                            </button>
                        )}
                    </div>
                 </div>

                 {/* Find & Replace Bar */}
                 {showFind && (
                     <div className="border-b border-[#333] bg-[#1a1a1a] p-2 flex items-center gap-2 text-xs">
                        <div className="flex flex-col gap-1 flex-1">
                             <div className="flex items-center gap-2">
                                 <Search className="w-3 h-3 text-gray-500" />
                                 <input 
                                     ref={findInputRef}
                                     type="text" 
                                     value={findQuery} 
                                     onChange={(e) => setFindQuery(e.target.value)}
                                     onKeyDown={(e) => e.key === 'Enter' && handleFindNext('next')}
                                     placeholder="Find..."
                                     className="bg-[#0c0c0c] border border-[#333] text-white px-2 py-1 outline-none flex-1 focus:border-cyan-500"
                                 />
                                 <button onClick={() => handleFindNext('prev')} className="p-1 hover:bg-[#333] rounded"><ArrowUp className="w-3 h-3" /></button>
                                 <button onClick={() => handleFindNext('next')} className="p-1 hover:bg-[#333] rounded"><ArrowDown className="w-3 h-3" /></button>
                             </div>
                             <div className="flex items-center gap-2">
                                 <Replace className="w-3 h-3 text-gray-500" />
                                 <input 
                                     type="text" 
                                     value={replaceQuery} 
                                     onChange={(e) => setReplaceQuery(e.target.value)}
                                     placeholder="Replace..."
                                     className="bg-[#0c0c0c] border border-[#333] text-white px-2 py-1 outline-none flex-1 focus:border-yellow-500"
                                 />
                                 <button onClick={handleReplace} className="px-2 py-1 bg-[#333] hover:bg-[#444] text-gray-300 rounded">Replace</button>
                                 <button onClick={handleReplaceAll} className="px-2 py-1 bg-[#333] hover:bg-[#444] text-gray-300 rounded">All</button>
                             </div>
                        </div>
                        <button onClick={() => setShowFind(false)} className="self-start p-1 hover:text-white text-gray-500"><X className="w-4 h-4" /></button>
                     </div>
                 )}

                 {/* Editor / Viewer */}
                 <div className="flex-1 overflow-hidden relative flex">
                    {isEditing ? (
                        <>
                            {/* Line Numbers */}
                            <div 
                                ref={lineNumbersRef}
                                className="hidden md:block w-12 bg-[#0a0a0a] text-gray-600 text-right pr-2 pt-4 font-mono text-sm select-none border-r border-[#222] overflow-hidden"
                            >
                                {lineNumbers.map(n => <div key={n} className="h-6 leading-6">{n}</div>)}
                                <div className="h-[50vh]"></div> {/* Scroll Buffer */}
                            </div>

                            {/* Textarea */}
                            <textarea
                                ref={editorRef}
                                value={editContent}
                                onChange={(e) => setEditContent(e.target.value)}
                                onScroll={handleEditorScroll}
                                onKeyDown={handleEditorKeyDown}
                                className="flex-1 h-full bg-[#050505] text-gray-200 font-mono text-sm p-4 pt-4 outline-none resize-none whitespace-pre"
                                style={{ lineHeight: '1.5rem' }} // Match h-6 (24px)
                                spellCheck={false}
                            />
                        </>
                    ) : (
                        <div className="absolute inset-0 overflow-y-auto p-4 custom-scrollbar">
                             {selectedItem.name.endsWith('.md') ? (
                                <MarkdownRenderer content={selectedItem.content} />
                             ) : (
                                <pre className="font-mono text-xs md:text-sm text-gray-300 whitespace-pre-wrap leading-relaxed">{selectedItem.content}</pre>
                             )}
                        </div>
                    )}
                 </div>
              </>
            ) : selectedItem && selectedItem.type === 'directory' ? (
              <div className="flex-1 flex flex-col items-center justify-center text-gray-700 select-none">
                 <Folder className="w-16 h-16 mb-4 opacity-10" />
                 <span className="text-xs uppercase tracking-widest">[DIRECTORY]</span>
                 <span className="text-xs mt-2 text-gray-600">Press ENTER to open</span>
              </div>
            ) : (
               <div className="flex-1 flex items-center justify-center text-gray-800 select-none">
                  <span className="text-xs uppercase">Select a file to view or edit</span>
               </div>
            )}
          </div>

        </div>

        {/* Footer */}
        <div className="bg-[#111] border-t border-[#333] px-2 py-1 text-[10px] text-gray-500 flex justify-between uppercase shrink-0">
            <span>items: {items.length}</span>
            {isEditing ? (
                <span className="text-yellow-500 animate-pulse font-bold">EDITING -- SAVE: CTRL+S -- FIND: CTRL+F -- EXIT: ESC</span>
            ) : (
                <span>NAVIGATE [↑/↓] &nbsp; OPEN [ENTER] &nbsp; EDIT [i] &nbsp; BACK [BACKSPACE]</span>
            )}
        </div>

      </div>
    </div>
  );
};

export default FileExplorer;