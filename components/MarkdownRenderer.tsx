import React from 'react';
import ReactMarkdown from 'react-markdown';

interface MarkdownRendererProps {
  content: string;
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  return (
    <div className="markdown-body text-slate-300 font-sans text-sm md:text-base leading-relaxed break-words w-full max-w-none">
      <ReactMarkdown
        components={{
          code({ className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || '');
            const isInline = !match;
            
            if (isInline) {
              return (
                <code className="bg-slate-800 text-cyan-400 px-1 py-0.5 rounded text-xs md:text-sm font-mono" {...props}>
                  {children}
                </code>
              );
            }

            return (
              <div className="relative group my-4">
                 <div className="absolute -top-3 left-2 bg-slate-700 text-xs text-slate-300 px-2 py-0.5 rounded-t font-mono uppercase select-none">
                  {match?.[1] || 'code'}
                </div>
                <pre className="!bg-slate-900 !border !border-slate-700/50 !rounded-lg !p-4 overflow-x-auto shadow-sm">
                  <code className={`!bg-transparent text-slate-100 font-mono text-xs md:text-sm ${className}`} {...props}>
                    {children}
                  </code>
                </pre>
              </div>
            );
          },
          h1: ({children}) => <h1 className="text-xl md:text-2xl font-bold text-slate-100 mb-4 pb-2 border-b border-slate-700">{children}</h1>,
          h2: ({children}) => <h2 className="text-lg md:text-xl font-semibold text-slate-100 mb-3 mt-6">{children}</h2>,
          h3: ({children}) => <h3 className="text-base md:text-lg font-medium text-cyan-400 mb-2 mt-4">{children}</h3>,
          a: ({href, children}) => (
            <a href={href} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 hover:underline decoration-cyan-400/30">
              {children}
            </a>
          ),
          blockquote: ({children}) => (
            <blockquote className="border-l-4 border-slate-600 pl-4 py-1 my-4 text-slate-400 italic bg-slate-800/30 rounded-r">
              {children}
            </blockquote>
          ),
          ul: ({children}) => <ul className="list-disc list-outside ml-5 mb-4 space-y-1">{children}</ul>,
          ol: ({children}) => <ol className="list-decimal list-outside ml-5 mb-4 space-y-1">{children}</ol>,
          hr: () => <hr className="border-slate-700 my-6" />,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default React.memo(MarkdownRenderer);