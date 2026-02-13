import React, { useState, useEffect } from 'react';
import { ArrowLeft, Book, Terminal, Cpu, Zap, Menu, ChevronRight, Layers, Wind, Anchor } from 'lucide-react';

interface DocsPageProps {
  onBack: () => void;
  onEnter: () => void;
  onNavigate: (page: string) => void;
}

const DocsPage: React.FC<DocsPageProps> = ({ onBack, onEnter, onNavigate }) => {
  const [mounted, setMounted] = useState(false);
  const [activeSection, setActiveSection] = useState('vision');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    setMounted(true);
    window.scrollTo(0, 0);
  }, []);

  // Handle responsive sidebar closing
  useEffect(() => {
    const handleResize = () => {
        if (window.innerWidth < 768) setIsSidebarOpen(false);
        else setIsSidebarOpen(true);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const renderContent = () => {
      switch(activeSection) {
          case 'vision': return <VisionContent />;
          case 'flow': return <FlowContent />;
          case 'control': return <ControlContent />;
          case 'workflows': return <WorkflowsContent />;
          case 'experience': return <ExperienceContent />;
          default: return <VisionContent />;
      }
  };

  return (
    <div className={`min-h-screen bg-[#050505] text-slate-200 font-sans selection:bg-green-900 selection:text-green-50 flex flex-col relative z-[60] transition-opacity duration-700 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* Navbar */}
      <nav className="w-full border-b border-white/5 bg-[#050505] sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-4 cursor-pointer group" onClick={onBack}>
                <ArrowLeft className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
                <img src="/logo.png" alt="ClawdIDE" className="w-8 h-8" />
                <span className="font-bold tracking-tight text-xl text-white">clawd_ide<span className="text-green-500">_</span></span>
             </div>
             <div className="h-6 w-px bg-[#222] mx-2 hidden md:block"></div>
             <span className="text-xs font-mono text-slate-500 hidden md:block">DOCUMENTATION v1.1.0</span>
          </div>
          
           <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <button onClick={() => onNavigate('philosophy')} className="hover:text-white transition-colors">Philosophy</button>
            <button onClick={() => onNavigate('features')} className="hover:text-white transition-colors">Features</button>
            <button className="text-white">Docs</button>
            <a href="#" className="hover:text-white transition-colors">Community</a>
          </div>

          <div className="flex items-center gap-4">
            <button 
                className="md:hidden text-slate-400 hover:text-white"
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            >
                <Menu className="w-5 h-5" />
            </button>
            <button 
                onClick={onEnter}
                className="bg-[#111] hover:bg-[#222] border border-[#333] text-green-500 px-4 py-2 rounded text-xs font-mono uppercase tracking-wider transition-colors"
            >
                Launch Terminal
            </button>
          </div>
        </div>
      </nav>

      <div className="flex flex-1 max-w-[1600px] mx-auto w-full relative">
          
          {/* Sidebar */}
          <aside className={`fixed md:sticky top-16 bottom-0 w-64 bg-[#050505] border-r border-white/5 overflow-y-auto transition-transform duration-300 z-40 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
              <div className="p-6 space-y-8">
                  <SidebarGroup title="The Concept">
                      <SidebarItem id="vision" icon={<Book />} label="Modern Utility" active={activeSection} onClick={setActiveSection} />
                      <SidebarItem id="flow" icon={<Layers />} label="Seamless Flow" active={activeSection} onClick={setActiveSection} />
                  </SidebarGroup>
                  
                  <SidebarGroup title="Design">
                      <SidebarItem id="control" icon={<Zap />} label="Speed & Control" active={activeSection} onClick={setActiveSection} />
                      <SidebarItem id="workflows" icon={<Cpu />} label="Flexible Workflows" active={activeSection} onClick={setActiveSection} />
                  </SidebarGroup>

                  <SidebarGroup title="Philosophy">
                      <SidebarItem id="experience" icon={<Anchor />} label="The Foundation" active={activeSection} onClick={setActiveSection} />
                  </SidebarGroup>
              </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0 bg-[#050505]">
              <div className="max-w-4xl mx-auto px-6 py-12 md:py-20 md:px-12">
                  {renderContent()}
              </div>
              
              {/* Footer */}
              <div className="border-t border-white/5 py-12 px-12 text-center text-slate-600 text-sm">
                  <p>Documentation built automatically by Clawd Core.</p>
                  <p className="mt-2">&copy; 2026 Clawd Technologies.</p>
              </div>
          </main>
      </div>

    </div>
  );
};

// --- Sub-components for Sidebar ---

const SidebarGroup = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <div>
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 px-2">{title}</h3>
        <div className="space-y-1">
            {children}
        </div>
    </div>
);

const SidebarItem = ({ id, icon, label, active, onClick }: { id: string, icon: React.ReactNode, label: string, active: string, onClick: (id: string) => void }) => (
    <button 
        onClick={() => onClick(id)}
        className={`w-full flex items-center gap-3 px-2 py-2 rounded-lg text-sm transition-all duration-200 group
            ${active === id 
                ? 'bg-green-500/10 text-green-400 font-medium' 
                : 'text-slate-400 hover:bg-[#111] hover:text-slate-200'}
        `}
    >
        {React.cloneElement(icon as React.ReactElement<any>, { className: `w-4 h-4 ${active === id ? 'text-green-500' : 'text-slate-600 group-hover:text-slate-400'}` })}
        {label}
        {active === id && <ChevronRight className="w-3 h-3 ml-auto text-green-500" />}
    </button>
);

// --- Content Components ---

const VisionContent = () => (
    <article className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div>
            <div className="flex items-center gap-2 text-green-500 mb-4 font-mono text-sm">
                <span>01</span>
                <span className="text-slate-700">/</span>
                <span>INTRODUCTION</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">A Modern Utility</h1>
            <p className="text-xl text-slate-400 leading-relaxed">
                ClawdIDE is a utility designed to deliver a terminal-like experience with a more modern and intuitive approach.
            </p>
        </div>

        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent my-8"></div>

        <div className="space-y-8 text-slate-300 leading-8 text-lg">
            <p>
                The traditional terminal has stood the test of time because of its raw efficiency. However, as software development evolves, so too must our tools. ClawdIDE bridges this gap. It respects the history of the command line while acknowledging that modern interfaces can offer better discoverability and feedback.
            </p>
            <p>
                It is built on a simple premise: <strong>ClawdIDE is not just a place to execute commands.</strong> It is a cohesive workspace where the act of typing a command and receiving a result is not a transaction, but a conversation with the machine.
            </p>
             <div className="p-6 bg-[#111] border-l-2 border-green-500 text-slate-400 italic">
                "It is a utility designed to deliver a terminal-like experience with a more modern and intuitive approach."
            </div>
        </div>
    </article>
);

const FlowContent = () => (
    <article className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div>
             <div className="flex items-center gap-2 text-green-500 mb-4 font-mono text-sm">
                <span>02</span>
                <span className="text-slate-700">/</span>
                <span>THE FLOW</span>
            </div>
            <h1 className="text-4xl font-bold text-white mb-6">Seamless Flow</h1>
            <p className="text-lg text-slate-400 leading-relaxed">
                A workspace where execution, exploration, and experimentation exist in a single seamless flow.
            </p>
        </div>

        <div className="space-y-8 text-slate-300 leading-8">
            <p>
                In many development environments, "exploration" (looking at files, checking documentation) is distinct from "execution" (running code) and "experimentation" (trying out new ideas). This separation creates mental friction.
            </p>
            <p>
                ClawdIDE collapses these modalities. When you are in the flow, you shouldn't have to switch contexts. You should be able to query the system, modify a file, and run a script without your hands leaving the keyboard or your eyes leaving the prompt.
            </p>
            <ul className="grid grid-cols-1 gap-4 mt-4">
                 <FlowItem title="Execution" desc="Immediate runtime feedback for scripts and commands." />
                 <FlowItem title="Exploration" desc="Navigating project structures naturally and intuitively." />
                 <FlowItem title="Experimentation" desc="Testing hypotheses rapidly in a safe, sandboxed environment." />
            </ul>
        </div>
    </article>
);

const ControlContent = () => (
    <article className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div>
             <div className="flex items-center gap-2 text-green-500 mb-4 font-mono text-sm">
                <span>03</span>
                <span className="text-slate-700">/</span>
                <span>DESIGN</span>
            </div>
            <h1 className="text-4xl font-bold text-white mb-6">Speed and Control</h1>
            <p className="text-lg text-slate-400 leading-relaxed">
                Built around speed and control, ClawdIDE allows users to interact directly with their environment without unnecessary interface friction.
            </p>
        </div>

        <div className="space-y-8 text-slate-300 leading-8">
            <p>
                Interface friction is the enemy of productivity. Every click, every drag, every wait for a UI element to render takes milliseconds away from your thought process.
            </p>
            <p>
                ClawdIDE eliminates this friction. By prioritizing text-based interaction, we ensure that the interface moves as fast as you can think. This direct interaction model fosters a deeper connection with the underlying system.
            </p>
             <p>
                Its philosophy is to bring back a <strong>hands-on experience</strong>, where each line of input delivers clear, fast, and reliable feedback.
            </p>
        </div>
    </article>
);

const WorkflowsContent = () => (
    <article className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div>
             <div className="flex items-center gap-2 text-green-500 mb-4 font-mono text-sm">
                <span>04</span>
                <span className="text-slate-700">/</span>
                <span>WORKFLOWS</span>
            </div>
            <h1 className="text-4xl font-bold text-white mb-6">Flexible Workflows</h1>
            <p className="text-lg text-slate-400 leading-relaxed">
                Behind its minimal appearance, ClawdIDE is built to support flexible workflows — from development and automation to real-time project exploration.
            </p>
        </div>

        <div className="space-y-8 text-slate-300 leading-8">
            <p>
                Minimalism does not mean lack of capability. ClawdIDE's clean surface hides a powerful engine capable of adapting to various tasks.
            </p>
            <p>
                <strong>Every command becomes part of the creative process rather than just a technical action.</strong>
            </p>
            <p>
                Whether you are automating a repetitive task, debugging a complex logic error, or simply exploring the structure of a new project, ClawdIDE adapts. It is a canvas for your technical creativity, unburdened by the rigid structures of traditional IDEs.
            </p>
        </div>
    </article>
);

const ExperienceContent = () => (
    <article className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div>
             <div className="flex items-center gap-2 text-green-500 mb-4 font-mono text-sm">
                <span>05</span>
                <span className="text-slate-700">/</span>
                <span>FOUNDATION</span>
            </div>
            <h1 className="text-4xl font-bold text-white mb-6">A Powerful Foundation</h1>
            <p className="text-lg text-slate-400 leading-relaxed">
                For builders who want to create, test, and iterate without distractions, ClawdIDE becomes a simple yet powerful foundation.
            </p>
        </div>

        <div className="space-y-8 text-slate-300 leading-8">
            <p>
                ClawdIDE stands as a differentiator in a landscape filled with complex and heavy tools. Where others add features, we add focus.
            </p>
            <p>
                It prioritizes <strong>efficiency and originality</strong>, offering the familiarity of a classic terminal while adapting to modern needs. It is designed for the builders, the tinkerers, and the architects who value clarity above all else.
            </p>
            <div className="mt-8 p-8 bg-[#080808] border border-white/5 rounded-xl text-center">
                <Terminal className="w-8 h-8 text-green-500 mx-auto mb-4" />
                <p className="text-white text-xl font-medium">"Create, test, and iterate without distractions."</p>
            </div>
        </div>
    </article>
);

// --- Utility Components ---

const FlowItem = ({ title, desc }: { title: string, desc: string }) => (
    <div className="p-6 bg-[#111] border border-[#222] rounded-lg group hover:border-green-900/50 transition-colors">
        <h3 className="text-white font-bold mb-2 group-hover:text-green-400 transition-colors">{title}</h3>
        <p className="text-sm text-slate-500">{desc}</p>
    </div>
);

export default DocsPage;