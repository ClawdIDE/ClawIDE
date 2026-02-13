import React, { useEffect, useState } from 'react';
import { ArrowLeft, Terminal, Zap, Hash, Command, ChevronRight, Cpu, MousePointer2, Type, MoveRight, Layers, Box } from 'lucide-react';

interface PhilosophyPageProps {
  onBack: () => void;
  onEnter: () => void;
  onNavigate: (page: string) => void;
}

const PhilosophyPage: React.FC<PhilosophyPageProps> = ({ onBack, onEnter, onNavigate }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className={`min-h-screen bg-[#050505] text-slate-200 font-sans selection:bg-green-900 selection:text-green-50 flex flex-col relative z-[60] transition-opacity duration-700 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* Background Grid */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none fixed">
         <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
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
            <button className="text-white">Philosophy</button>
            <button onClick={() => onNavigate('features')} className="hover:text-white transition-colors">Features</button>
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
                <span className="text-green-500">01</span>
                <span className="w-px h-3 bg-[#333]"></span>
                <span>THE MANIFESTO</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-semibold tracking-tighter text-white mb-8 leading-[1.1]">
                Tools should accelerate thought,<br />
                <span className="text-slate-600">not impede it.</span>
            </h1>
            
            <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                We believe the modern development stack has lost its way. ClawdIDE is a return to first principles: speed, text, and determinism.
            </p>
        </div>
      </header>

      {/* The Problem Section */}
      <section className="py-24 px-6 border-t border-white/5 bg-[#080808] relative z-10">
          <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                  <div className="space-y-6">
                      <h2 className="text-3xl font-semibold text-white">The Friction of "Click-Ops"</h2>
                      <p className="text-slate-400 text-lg leading-relaxed">
                          Graphical User Interfaces (GUIs) were a breakthrough for accessibility, but for developers, they have become a tax on productivity. Every modal, every dropdown, and every loading spinner is a micro-interruption that breaks your flow state.
                      </p>
                      <ul className="space-y-3 mt-4">
                          <ListItem text="Context switching destroys deep work" />
                          <ListItem text="Hidden logic creates debugging nightmares" />
                          <ListItem text="Visual clutter reduces screen real estate" />
                      </ul>
                  </div>
                  
                  {/* Abstract Visual: GUI Bloat vs Clean Terminal */}
                  <div className="relative h-[400px] w-full bg-[#050505] border border-[#222] rounded-xl overflow-hidden group">
                      {/* Chaotic Layer (GUI) */}
                      <div className="absolute inset-0 p-8 opacity-20 group-hover:opacity-10 transition-opacity duration-700">
                           <div className="absolute top-10 left-10 w-40 h-32 bg-slate-800 rounded-lg border border-slate-700"></div>
                           <div className="absolute top-20 right-20 w-56 h-40 bg-slate-800 rounded-lg border border-slate-700 z-10"></div>
                           <div className="absolute bottom-10 left-32 w-64 h-24 bg-slate-800 rounded-lg border border-slate-700 z-20"></div>
                           <div className="absolute inset-0 flex items-center justify-center">
                               <MousePointer2 className="w-12 h-12 text-slate-600 animate-bounce" />
                           </div>
                      </div>

                      {/* Order Layer (Terminal) */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                          <div className="w-3/4 font-mono text-xs text-green-500">
                              <div className="mb-1">{'>'} optimization_protocol --init</div>
                              <div className="mb-1 text-slate-500">{'>'} analyzing workflow bottlenecks...</div>
                              <div className="mb-1 text-slate-500">{'>'} eliminating visual noise...</div>
                              <div className="mb-1 text-slate-300">{'>'} FLOW_STATE_ENGAGED</div>
                              <div className="w-2 h-4 bg-green-500 animate-pulse mt-2"></div>
                          </div>
                      </div>
                      
                      <div className="absolute bottom-4 right-4 text-[10px] uppercase text-slate-600 font-mono">
                          Hover to optimize
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* Core Principles Grid */}
      <section className="py-24 px-6 bg-[#050505] relative z-10">
          <div className="max-w-[1400px] mx-auto">
              <div className="mb-16">
                  <h2 className="text-3xl font-semibold text-white mb-4">Core Principles</h2>
                  <p className="text-slate-400">The axioms that drive every pixel of ClawdIDE.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <PrincipleCard 
                      icon={<Zap />}
                      title="Latency is a Feature"
                      desc="We measure performance in milliseconds. If an interaction isn't instant, it's a bug. The tool should move as fast as you think."
                      quote="Speed is the killer feature."
                  />
                  <PrincipleCard 
                      icon={<Type />}
                      title="Text is Universal"
                      desc="Language is the highest bandwidth interface. CLI tools are composable, scriptable, and understandable. We embrace text over buttons."
                      quote="If you can type it, you can automate it."
                  />
                  <PrincipleCard 
                      icon={<Box />}
                      title="Transparency"
                      desc="No hidden configurations. No magic wizards. Just raw access to your environment, your files, and your runtime."
                      quote="Determinism over magic."
                  />
              </div>
          </div>
      </section>

      {/* The Solution Narrative */}
      <section className="py-32 px-6 bg-[#0A0A0A] border-t border-white/5 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-12">
               <Cpu className="w-12 h-12 text-green-500 mx-auto" />
               
               <h2 className="text-4xl md:text-5xl font-semibold text-white">The Hybrid Model</h2>
               
               <p className="text-lg text-slate-400 leading-relaxed text-left md:text-center">
                   We aren't Luddites. We know modern tools like AI and rich visualization are powerful. 
                   <br/><br/>
                   ClawdIDE proposes a <strong>Hybrid Model</strong>: The speed and control of a terminal, augmented by the intelligence of LLMs and ephemeral UI components when—and only when—they add value.
               </p>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-8 text-left">
                    <div className="p-6 border border-white/5 bg-[#050505] rounded-xl">
                        <div className="text-green-500 font-mono text-sm mb-2">01. COMMAND</div>
                        <p className="text-slate-300 text-sm">You drive the system with natural language or precise commands. You are always in control.</p>
                    </div>
                    <div className="p-6 border border-white/5 bg-[#050505] rounded-xl">
                         <div className="text-cyan-500 font-mono text-sm mb-2">02. INTELLIGENCE</div>
                         <p className="text-slate-300 text-sm">The Neural Link (AI) acts as a force multiplier, writing code and analyzing data on demand.</p>
                    </div>
               </div>
          </div>
      </section>

      {/* Footer CTA */}
      <section className="py-32 px-6 bg-[#050505] relative z-10 flex flex-col items-center justify-center border-t border-white/5">
           <h2 className="text-3xl font-semibold text-white mb-8">Experience the difference</h2>
           <button 
                onClick={onEnter}
                className="group relative px-8 py-4 bg-white text-black font-medium rounded-full overflow-hidden transition-transform hover:scale-105"
            >
                <span className="relative z-10 flex items-center gap-2">
                    Enter Environment <MoveRight className="w-4 h-4" />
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

const ListItem = ({ text }: { text: string }) => (
    <div className="flex items-center gap-3 text-slate-300">
        <div className="w-1.5 h-1.5 rounded-full bg-red-500/50"></div>
        <span>{text}</span>
    </div>
);

const PrincipleCard = ({ icon, title, desc, quote }: { icon: React.ReactNode, title: string, desc: string, quote: string }) => (
    <div className="group p-8 rounded-2xl bg-[#080808] border border-white/5 hover:border-green-500/20 transition-all duration-500 hover:shadow-[0_0_40px_-10px_rgba(34,197,94,0.1)]">
        <div className="w-12 h-12 bg-[#111] rounded-lg flex items-center justify-center text-slate-400 mb-6 group-hover:text-green-500 transition-colors">
            {React.cloneElement(icon as React.ReactElement<any>, { className: "w-6 h-6" })}
        </div>
        <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
        <p className="text-slate-400 leading-relaxed mb-6 h-24">{desc}</p>
        <div className="pt-6 border-t border-[#222]">
            <p className="font-mono text-xs text-green-500/70 italic">"{quote}"</p>
        </div>
    </div>
);

export default PhilosophyPage;