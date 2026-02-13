import React, { useEffect, useState } from 'react';
import { ArrowLeft, Terminal, Cpu, Database, Command, Play, Keyboard, Shield, Zap, MoveRight, Code, FileText, Search } from 'lucide-react';

interface FeaturesPageProps {
  onBack: () => void;
  onEnter: () => void;
  onNavigate: (page: string) => void;
}

const FeaturesPage: React.FC<FeaturesPageProps> = ({ onBack, onEnter, onNavigate }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className={`min-h-screen bg-[#050505] text-slate-200 font-sans selection:bg-green-900 selection:text-green-50 flex flex-col relative z-[60] transition-opacity duration-700 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* Background Grid */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none fixed">
         <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      </div>

      {/* Navbar */}
      <nav className="w-full border-b border-white/5 bg-[#050505]/80 backdrop-blur-md fixed top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4 cursor-pointer group" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
            <img src="/logo.png" alt="ClawdIDE" className="w-8 h-8" />
            <span className="font-bold tracking-tight text-xl text-white">clawd_ide<span className="text-green-500">_</span></span>
          </div>
          
           <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <button onClick={() => onNavigate('philosophy')} className="hover:text-white transition-colors">Philosophy</button>
            <button className="text-white">Features</button>
            <button onClick={() => onNavigate('docs')} className="hover:text-white transition-colors">Docs</button>
            <a href="#" className="hover:text-white transition-colors">Community</a>
          </div>

          <button 
            onClick={onEnter}
            className="bg-[#111] hover:bg-[#222] border border-[#333] text-green-500 px-4 py-2 rounded text-xs font-mono uppercase tracking-wider transition-colors"
          >
            Launch Terminal
          </button>
        </div>
      </nav>

      {/* Hero Header */}
      <header className="pt-40 pb-20 px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111] border border-[#222] text-xs text-slate-500 font-mono mb-8">
                <span className="text-cyan-500">02</span>
                <span className="w-px h-3 bg-[#333]"></span>
                <span>SYSTEM CAPABILITIES</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-semibold tracking-tighter text-white mb-8 leading-[1.1]">
                A complete runtime<br />
                <span className="text-slate-600">in your browser.</span>
            </h1>
            
            <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                ClawdIDE isn't just a chat interface. It's a fully integrated development environment with a persistent file system, sandboxed execution, and intelligent tooling.
            </p>
        </div>
      </header>

      {/* Feature Showcase 1: The Terminal */}
      <section className="py-24 px-6 border-t border-white/5 bg-[#080808] relative z-10">
          <div className="max-w-[1200px] mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <div className="order-2 lg:order-1 relative">
                       {/* Terminal Visual */}
                       <div className="bg-[#0c0c0c] border border-[#333] rounded-xl overflow-hidden shadow-2xl font-mono text-xs md:text-sm">
                           <div className="bg-[#1a1a1a] px-4 py-2 border-b border-[#333] flex items-center gap-2">
                               <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                               <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                               <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                           </div>
                           <div className="p-6 space-y-4 min-h-[300px]">
                               <div>
                                   <span className="text-green-500 font-bold">user@clawd:~$</span> ls src/components
                               </div>
                               <div className="text-slate-400">
                                   App.tsx  Header.tsx  Terminal.tsx
                               </div>
                               <div>
                                   <span className="text-green-500 font-bold">user@clawd:~$</span> <span className="text-white">create a generic button component</span>
                               </div>
                               <div className="border-l-2 border-cyan-500/30 pl-4 py-2 text-slate-300">
                                   <div className="text-cyan-500 text-xs mb-2 font-bold">clawd-core &gt;&gt;</div>
                                   <p>Generating Button.tsx...</p>
                                   <div className="bg-[#111] p-3 rounded mt-2 border border-[#222]">
                                       <span className="text-purple-400">const</span> Button = ...
                                   </div>
                               </div>
                               <div className="animate-pulse">
                                   <span className="text-green-500 font-bold">user@clawd:~$</span> <span className="inline-block w-2 h-4 bg-green-500 align-middle"></span>
                               </div>
                           </div>
                       </div>
                  </div>
                  <div className="order-1 lg:order-2 space-y-6">
                      <div className="w-12 h-12 bg-[#111] rounded-lg flex items-center justify-center border border-[#222] mb-6">
                          <Terminal className="w-6 h-6 text-green-500" />
                      </div>
                      <h2 className="text-3xl font-semibold text-white">Hybrid Command Interface</h2>
                      <p className="text-slate-400 text-lg leading-relaxed">
                          Speak naturally or be precise. ClawdIDE understands both standard shell commands (LS, CAT, RUN) and natural language intent. It bridges the gap between CLI rigidity and LLM flexibility.
                      </p>
                      <ul className="space-y-4 pt-4">
                          <FeatureCheck text="Context-aware command history" />
                          <FeatureCheck text="Mixed-mode input (Text + Code)" />
                          <FeatureCheck text="Instant feedback loops" />
                      </ul>
                  </div>
              </div>
          </div>
      </section>

      {/* Feature Showcase 2: File System */}
      <section className="py-24 px-6 bg-[#050505] relative z-10 border-t border-white/5">
          <div className="max-w-[1200px] mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <div className="space-y-6">
                      <div className="w-12 h-12 bg-[#111] rounded-lg flex items-center justify-center border border-[#222] mb-6">
                          <Database className="w-6 h-6 text-cyan-500" />
                      </div>
                      <h2 className="text-3xl font-semibold text-white">Persistent Virtual File System</h2>
                      <p className="text-slate-400 text-lg leading-relaxed">
                          A fully functional, in-memory file system that mimics a Linux environment. Create files, organize directories, and write code that persists across sessions via local storage.
                      </p>
                      <ul className="space-y-4 pt-4">
                          <FeatureCheck text="Hierarchical structure (Files & Directories)" />
                          <FeatureCheck text="Integrated code editor (Vim-lite style)" />
                          <FeatureCheck text="Persists via LocalStorage" />
                      </ul>
                  </div>
                  <div className="relative">
                       {/* Editor Visual */}
                       <div className="bg-[#0c0c0c] border border-[#333] rounded-xl overflow-hidden shadow-2xl flex h-[350px]">
                           <div className="w-1/3 border-r border-[#333] bg-[#080808] p-4 flex flex-col gap-2">
                               <div className="text-xs uppercase text-slate-500 font-bold mb-2">Explorer</div>
                               <div className="flex items-center gap-2 text-sm text-cyan-400"><Database className="w-3 h-3" /> src</div>
                               <div className="flex items-center gap-2 text-sm text-slate-400 pl-4"><FileText className="w-3 h-3" /> utils.ts</div>
                               <div className="flex items-center gap-2 text-sm text-slate-400 pl-4"><FileText className="w-3 h-3" /> types.ts</div>
                           </div>
                           <div className="flex-1 p-4 font-mono text-xs text-slate-300">
                               <div className="text-slate-500 mb-4">// utils.ts</div>
                               <div><span className="text-purple-400">export const</span> sum = (a, b) ={'>'} {'{'}</div>
                               <div className="pl-4"><span className="text-purple-400">return</span> a + b;</div>
                               <div>{'}'}</div>
                           </div>
                       </div>
                       
                       {/* Floating Label */}
                       <div className="absolute -bottom-4 -right-4 bg-[#111] border border-[#333] px-4 py-2 rounded text-xs text-green-500 font-mono">
                           STATUS: MOUNTED
                       </div>
                  </div>
              </div>
          </div>
      </section>

      {/* Grid of Micro Features */}
      <section className="py-24 px-6 bg-[#080808] border-t border-white/5 relative z-10">
          <div className="max-w-[1400px] mx-auto">
              <div className="text-center mb-16">
                  <h2 className="text-3xl font-semibold text-white mb-4">Power meets Simplicity</h2>
                  <p className="text-slate-400">Designed for speed, built for control.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <MicroFeature 
                      icon={<Cpu />}
                      title="Sandboxed Runtime"
                      desc="Execute JavaScript directly in the browser safely. No backend required."
                  />
                   <MicroFeature 
                      icon={<Command />}
                      title="Command Palette"
                      desc="Access every function via keyboard shortcuts. Never touch the mouse."
                  />
                   <MicroFeature 
                      icon={<Code />}
                      title="Syntax Highlighting"
                      desc="Rich markdown rendering for code blocks, logs, and documentation."
                  />
                   <MicroFeature 
                      icon={<Search />}
                      title="Deep Search"
                      desc="Find and replace across files with regex support in the editor."
                  />
              </div>
          </div>
      </section>

      {/* Footer CTA */}
      <section className="py-32 px-6 bg-[#050505] relative z-10 flex flex-col items-center justify-center border-t border-white/5">
           <h2 className="text-3xl font-semibold text-white mb-8">Ready to explore?</h2>
           <button 
                onClick={onEnter}
                className="group relative px-8 py-4 bg-white text-black font-medium rounded-full overflow-hidden transition-transform hover:scale-105"
            >
                <span className="relative z-10 flex items-center gap-2">
                    Initialize Workspace <MoveRight className="w-4 h-4" />
                </span>
                <div className="absolute inset-0 bg-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
           </button>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-[#050505] py-12 px-6 relative z-10 text-center">
          <p className="text-slate-600 text-sm font-mono">&copy; 2026 Clawd Technologies. "Build quietly."</p>
      </footer>

    </div>
  );
};

const FeatureCheck = ({ text }: { text: string }) => (
    <div className="flex items-center gap-3 text-slate-300">
        <div className="w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
            <svg width="10" height="8" viewBox="0 0 10 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 4L3.5 6.5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
        </div>
        <span>{text}</span>
    </div>
);

const MicroFeature = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
    <div className="p-6 rounded-xl bg-[#0c0c0c] border border-white/5 hover:border-white/10 transition-colors">
        <div className="mb-4 text-slate-400">
            {React.cloneElement(icon as React.ReactElement<any>, { className: "w-6 h-6" })}
        </div>
        <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
        <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
    </div>
);

export default FeaturesPage;