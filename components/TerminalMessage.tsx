import React from 'react';
import { Message, Role } from '../types';
import MarkdownRenderer from './MarkdownRenderer';

interface TerminalMessageProps {
  message: Message;
}

const TerminalMessage: React.FC<TerminalMessageProps> = ({ message }) => {
  const isUser = message.role === Role.User;
  const isSystem = message.role === Role.System;
  
  const timestamp = new Date(message.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });

  if (isSystem) {
     return (
        <div className="py-1 px-2 text-yellow-500/80 font-mono text-sm border-l-2 border-yellow-600/30 ml-1 pl-4 my-2">
            <span className="opacity-50">[{timestamp}]</span> <span className="font-bold">[SYSTEM]</span> {message.content}
        </div>
     )
  }

  return (
    <div className="group py-2 px-2 md:px-4 font-mono text-sm md:text-base hover:bg-white/[0.02] transition-colors w-full break-words">
      <div className="flex flex-col md:flex-row md:gap-3 items-start">
        {/* Meta Line */}
        <div className="flex-shrink-0 opacity-50 text-xs md:text-sm select-none pt-1 w-24">
            [{timestamp}]
        </div>

        {/* Content Container */}
        <div className="flex-1 min-w-0 w-full">
            {isUser ? (
                <div className="flex gap-2">
                    <span className="text-green-500 font-bold select-none whitespace-nowrap">user@clawd:~$</span>
                    <span className="text-white whitespace-pre-wrap">{message.content}</span>
                </div>
            ) : (
                <div className="flex flex-col gap-1">
                    <div className="text-cyan-500 font-bold select-none text-xs md:text-sm mb-1">
                        clawd-core &gt;&gt;
                    </div>
                    <div className={`text-slate-300 ${message.isStreaming ? 'typing-cursor' : ''}`}>
                         <MarkdownRenderer content={message.content} />
                    </div>
                    {message.isError && (
                        <div className="text-red-500 mt-1">
                            Process terminated with error code 1.
                        </div>
                    )}
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default TerminalMessage;