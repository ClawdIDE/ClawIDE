import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Cpu, HardDrive, Zap, ChevronRight, Activity, Code, Layers, Globe, ArrowRight, Command, Layout, Database, Shield, Box, Wind, Sparkles, Workflow } from 'lucide-react';

interface LandingPageProps {
  onEnter: () => void;
  onNavigate: (page: string) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onEnter, onNavigate }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Hack to hide scanlines on landing page without changing global index.html structure excessively
    const scanlines = document.querySelector('.scanlines') as HTMLElement;
    if (scanlines) scanlines.style.display = 'none';

    return () => {
        if (scanlines) scanlines.style.display = 'block';
    }
  }, []);

  return (
    <div className={`min-h-screen bg-[#050505] text-slate-200 font-sans selection:bg-green-900 selection:text-green-50 flex flex-col relative z-[60] transition-opacity duration-700 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
         {/* Matrix Rain Animation */}
         <MatrixBackground />

         {/* Grid Pattern Overlay */}
         <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      </div>

      {/* Navbar */}
      <nav className="w-full border-b border-white/5 bg-[#050505]/80 backdrop-blur-md fixed top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="ClawdIDE" className="w-8 h-8" />
            <span className="font-bold tracking-tight text-xl text-white">clawd_ide<span className="text-green-500">_</span></span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <button onClick={() => onNavigate('philosophy')} className="hover:text-white transition-colors">Philosophy</button>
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

      {/* Hero Section */}
      <header className="pt-32 pb-20 px-6 border-b border-white/5 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-green-900/10 via-transparent to-transparent relative z-10">
        <div className="max-w-[1400px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-8">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111] border border-[#222] text-xs text-slate-400 hover:border-green-500/50 transition-colors cursor-pointer group">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        <span className="group-hover:text-white transition-colors">ClawdIDE v1.0 is now available</span>
                        <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>

                    <h1 className="text-6xl md:text-7xl font-semibold tracking-tighter text-white leading-[1.1]">
                        Execution,<br />
                        exploration,<br />
                        <span className="text-slate-500">experimentation.</span>
                    </h1>

                    <p className="text-xl text-slate-400 max-w-lg leading-relaxed">
                        ClawdIDE is a utility designed to deliver a terminal-like experience with a more modern and intuitive approach. Not just a place to execute commands, but a workspace where everything flows seamlessly.
                    </p>
                    
                    <div className="flex items-center gap-4 pt-4">
                         <button onClick={onEnter} className="text-sm font-medium text-slate-300 hover:text-green-400 flex items-center gap-2 transition-colors group">
                            Start building without distractions <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>

                {/* Hero Visual */}
                <div className="relative group perspective-1000">
                     <div className="absolute -inset-1 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                     <div className="relative bg-[#0A0A0A] border border-[#222] rounded-xl overflow-hidden shadow-2xl transform transition-transform duration-500 hover:scale-[1.01]">
                        
                        {/* Window Header */}
                        <div className="h-9 bg-[#111] border-b border-[#222] flex items-center px-4 gap-2 justify-between">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-[#FF5F56]/80"></div>
                                <div className="w-3 h-3 rounded-full bg-[#FFBD2E]/80"></div>
                                <div className="w-3 h-3 rounded-full bg-[#27C93F]/80"></div>
                            </div>
                            <div className="px-3 py-0.5 bg-[#000] border border-[#222] rounded text-[10px] text-slate-500 font-mono flex items-center gap-2">
                                <Command className="w-3 h-3" />
                                <span>workflow.tsx</span>
                            </div>
                            <div className="w-10"></div> {/* Spacer for centering */}
                        </div>

                        {/* Animated Code Content */}
                        <div className="p-6 font-mono text-xs md:text-sm text-slate-300 leading-6 min-h-[300px]">
                            <div className="flex gap-4">
                                <div className="text-slate-700 select-none text-right font-mono text-xs pt-[2px]">
                                    {Array.from({length: 12}).map((_, i) => <div key={i}>{i+1}</div>)}
                                </div>
                                <CodeTyper />
                            </div>
                            
                            {/* Floating Card Overlay - Animated Float */}
                            <div className="absolute bottom-6 right-6 bg-[#111]/90 backdrop-blur-sm border border-[#333] p-4 rounded-lg shadow-2xl max-w-[240px] animate-[float_6s_ease-in-out_infinite]">
                                <div className="text-[10px] uppercase text-slate-500 font-bold mb-2 flex items-center gap-2">
                                    <Zap className="w-3 h-3 text-green-500" />
                                    Velocity
                                </div>
                                <div className="flex items-end gap-2 mb-1">
                                    <span className="text-2xl font-bold text-white tracking-tight">0.02ms</span>
                                    <span className="text-xs text-green-500 mb-1 font-medium bg-green-500/10 px-1.5 py-0.5 rounded">LATENCY</span>
                                </div>
                                <div className="text-xs text-slate-400 leading-tight">Instant feedback loop active. System optimized for speed.</div>
                            </div>
                        </div>
                     </div>
                </div>
            </div>
        </div>
      </header>

      {/* Trusted By */}
      <section className="py-12 border-b border-white/5 bg-[#050505] relative z-10">
          <div className="max-w-[1400px] mx-auto px-6 text-center">
              <p className="text-sm text-slate-500 mb-8 font-medium">Built for builders at</p>
              <div className="flex flex-wrap justify-center items-center gap-12 grayscale opacity-40 hover:opacity-60 transition-opacity duration-500">
                  <span className="text-xl font-bold text-white">ACME Corp</span>
                  <span className="text-xl font-bold text-white">Vercel</span>
                  <span className="text-xl font-bold text-white">Stripe</span>
                  <span className="text-xl font-bold text-white">Linear</span>
                  <span className="text-xl font-bold text-white">Raycast</span>
                  <span className="text-xl font-bold text-white">OpenAI</span>
              </div>
          </div>
      </section>

      {/* Platform Section */}
      <section className="py-24 px-6 bg-[#050505] relative z-10">
        <div className="max-w-[1400px] mx-auto">
            <h2 className="text-3xl md:text-5xl font-semibold text-white mb-4">Speed and control</h2>
            <p className="text-slate-400 max-w-2xl text-lg mb-16">
                Behind its minimal appearance, ClawdIDE is built to support flexible workflows — from development and automation to real-time project exploration.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <PlatformCard 
                    step="01"
                    icon={<Wind />}
                    title="Seamless Flow"
                    desc="Not just a place to execute commands, but a workspace where execution, exploration, and experimentation exist in a single seamless flow."
                />
                <PlatformCard 
                    step="02"
                    icon={<Workflow />}
                    title="Flexible Workflows"
                    desc="Built to support flexible workflows. Every command becomes part of the creative process rather than just a technical action."
                />
                 <PlatformCard 
                    step="03"
                    icon={<Terminal />}
                    title="Hands-on Experience"
                    desc="Bring back a hands-on experience, where each line of input delivers clear, fast, and reliable feedback."
                />
            </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6 bg-[#050505] border-t border-white/5 relative z-10">
        <div className="max-w-[1400px] mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-semibold text-white mb-4">Efficiency and Originality</h2>
                <p className="text-slate-400">For builders who want to create, test, and iterate without distractions.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <FeatureCard 
                    category="INTERFACE"
                    title="Modern & Intuitive"
                    desc="Offering the familiarity of a classic terminal while adapting to modern needs."
                    visual="code"
                />
                <FeatureCard 
                    category="CONTROL"
                    title="Direct Interaction"
                    desc="Interact directly with your environment without unnecessary interface friction."
                    visual="list"
                />
                 <FeatureCard 
                    category="SPEED"
                    title="Fast Feedback"
                    desc="Prioritizes efficiency, offering clear, fast, and reliable feedback for every input."
                    visual="chart"
                />
                <FeatureCard 
                    category="WORKFLOW"
                    title="Distraction Free"
                    desc="ClawdIDE becomes a simple yet powerful foundation for builders."
                    visual="list"
                />
                 <FeatureCard 
                    category="CREATIVE"
                    title="Experimental"
                    desc="A differentiator in a landscape filled with complex and heavy tools."
                    visual="code"
                />
                <FeatureCard 
                    category="CORE"
                    title="Solid Foundation"
                    desc="Built around speed and control, giving you the power to create without limits."
                    visual="code"
                />
            </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-[#080808] border-t border-white/5 relative z-10">
         <div className="max-w-[1400px] mx-auto">
             <h2 className="text-3xl md:text-4xl font-semibold text-white mb-16 text-center">Hear from our builders</h2>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                 <TestimonialCard 
                    quote="ClawdIDE brings back the joy of coding. It's minimal, fast, and gets out of my way."
                    author="Alex Chen"
                    role="Frontend Architect"
                 />
                 <TestimonialCard 
                    quote="The seamless flow between execution and exploration changes how I approach debugging entirely."
                    author="Sarah Miller"
                    role="Systems Engineer"
                 />
                 <TestimonialCard 
                    quote="Finally, a tool that respects my screen real estate and my time. It's the utility I didn't know I needed."
                    author="David Park"
                    role="Full Stack Dev"
                 />
             </div>
         </div>
      </section>

       {/* CTA Section */}
       <section className="py-32 px-6 bg-[#050505] flex items-center justify-center relative z-10">
            <div className="text-center space-y-8">
                <h2 className="text-4xl md:text-5xl font-semibold text-white">Ready to flow?</h2>
                <div className="flex flex-col md:flex-row gap-4 justify-center">
                    <button onClick={onEnter} className="bg-[#111] hover:bg-[#222] border border-[#333] text-white px-8 py-4 rounded text-sm font-medium transition-colors flex items-center gap-2 justify-center">
                        <Terminal className="w-4 h-4" /> Start Terminal
                    </button>
                    <button onClick={() => onNavigate('docs')} className="bg-[#111] hover:bg-[#222] border border-[#333] text-white px-8 py-4 rounded text-sm font-medium transition-colors flex items-center gap-2 justify-center">
                         <Layout className="w-4 h-4" /> View Documentation
                    </button>
                    <button onClick={() => window.location.href = 'mailto:contact@clawdide.com'} className="bg-[#111] hover:bg-[#222] border border-[#333] text-white px-8 py-4 rounded text-sm font-medium transition-colors flex items-center gap-2 justify-center">
                         <Box className="w-4 h-4" /> Contact Us
                    </button>
                </div>
            </div>
       </section>

       {/* Footer */}
       <footer className="border-t border-white/5 bg-[#050505] py-20 px-6 relative z-10">
            <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-5 gap-12 text-sm">
                <div>
                    <div className="flex items-center gap-2 mb-6">
                      <img src="/logo.png" alt="ClawdIDE" className="w-8 h-8" />
                      <span className="font-bold text-white">clawd_ide_</span>
                    </div>
                </div>
                <div>
                    <h4 className="font-bold text-white mb-6">Company</h4>
                    <ul className="space-y-4 text-slate-500">
                        <li><button onClick={() => onNavigate('philosophy')} className="hover:text-white transition-colors">Philosophy</button></li>
                        <li><a href="#" className="hover:text-white">Careers <span className="text-green-500 text-[10px] ml-1">We're hiring!</span></a></li>
                        <li><a href="#" className="hover:text-white">Customers</a></li>
                        <li><a href="#" className="hover:text-white">Contact</a></li>
                    </ul>
                </div>
                 <div>
                    <h4 className="font-bold text-white mb-6">Product</h4>
                    <ul className="space-y-4 text-slate-500">
                        <li><a href="#" className="hover:text-white">Terminal</a></li>
                        <li><a href="#" className="hover:text-white">Workflows</a></li>
                        <li><a href="#" className="hover:text-white">Integrations</a></li>
                        <li><a href="#" className="hover:text-white">Changelog</a></li>
                    </ul>
                </div>
                 <div>
                    <h4 className="font-bold text-white mb-6">Resources</h4>
                    <ul className="space-y-4 text-slate-500">
                        <li><button onClick={() => onNavigate('docs')} className="hover:text-white transition-colors">Documentation</button></li>
                        <li><a href="#" className="hover:text-white">API Reference</a></li>
                        <li><a href="#" className="hover:text-white">Community</a></li>
                    </ul>
                </div>
                 <div>
                    <h4 className="font-bold text-white mb-6">Socials</h4>
                    <ul className="space-y-4 text-slate-500">
                        <li><a href="https://x.com/clawdide" target="_blank" rel="noopener noreferrer" className="hover:text-white">X</a></li>
                        <li><a href="#" className="hover:text-white">Discord</a></li>
                        <li><a href="#" className="hover:text-white">GitHub</a></li>
                    </ul>
                </div>
            </div>
            <div className="max-w-[1400px] mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between text-xs text-slate-600">
                <p>&copy; 2026 Clawd Technologies. All rights reserved.</p>
                <div className="flex gap-4 mt-4 md:mt-0">
                    <span>Privacy policy</span>
                    <span>Terms</span>
                </div>
            </div>
       </footer>

       <style>{`
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
            100% { transform: translateY(0px); }
          }
       `}</style>

    </div>
  );
};

// Component to handle typing effect of code
const CodeTyper = () => {
  const [lines, setLines] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setLines(prev => {
        if (prev < 9) return prev + 1;
        return prev;
      });
    }, 400);
    return () => clearInterval(interval);
  }, []);

  const allLines = [
    <> <span className="text-purple-400">import</span> React <span className="text-purple-400">from</span> <span className="text-green-400">'react'</span>;</>,
    <><br/></>,
    <> <span className="text-purple-400">const</span> <span className="text-blue-400">WorkflowEngine</span> = () ={'>'} {'{'}</>,
    <> &nbsp;&nbsp;<span className="text-purple-400">const</span> [state, setState] = <span className="text-yellow-400">useFlow</span>(<span className="text-green-400">'optimized'</span>);</>,
    <><br/></>,
    <> &nbsp;&nbsp;<span className="text-purple-400">return</span> (</>,
    <> &nbsp;&nbsp;&nbsp;&nbsp;{'<'}<span className="text-red-400">Terminal</span> mode=<span className="text-green-400">"focus"</span> /{'>'}</>,
    <> &nbsp;&nbsp;);</>,
    <> {'}'};</>
  ];

  return (
    <div>
      {allLines.map((line, i) => (
        <div key={i} className={`${i > lines ? 'opacity-0 hidden' : 'opacity-100'} transition-opacity duration-300`}>
          {line}
          {i === lines && <span className="inline-block w-2 h-4 bg-green-500 ml-1 animate-pulse align-middle"></span>}
        </div>
      ))}
    </div>
  );
};

// Matrix Code Background Animation
const MatrixBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    let frameId = 0;

    const columns = Math.floor(width / 24); // Column width
    const drops: number[] = [];
    
    // Initialize drops
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100;
    }

    const chars = "010101010101 []{}<>/\\| !@#$%^&*()_+";
    
    const draw = () => {
      // Trail effect
      ctx.fillStyle = 'rgba(5, 5, 5, 0.05)'; 
      ctx.fillRect(0, 0, width, height);

      ctx.font = '14px "Fira Code", monospace';

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        
        // Random green varying slightly
        const isBright = Math.random() > 0.95;
        ctx.fillStyle = isBright ? '#4ade80' : '#15803d'; // bright green vs dark green
        
        ctx.fillText(text, i * 24, drops[i] * 24);

        if (drops[i] * 24 > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
      
      frameId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        // Re-init drops if width changes significantly to avoid gaps
        if (Math.floor(width / 24) !== columns) {
           const newCols = Math.floor(width / 24);
           // simple reset
           drops.length = 0;
           for(let i=0; i<newCols; i++) drops[i] = Math.random() * -100;
        }
    };
    window.addEventListener('resize', handleResize);

    return () => {
        cancelAnimationFrame(frameId);
        window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-[0.15] pointer-events-none" />;
};

const PlatformCard = ({ icon, title, desc, step }: { icon: React.ReactNode, title: string, desc: string, step: string }) => (
    <div className="relative group p-8 rounded-2xl border border-white/5 bg-[#0A0A0A] overflow-hidden hover:border-green-500/20 transition-all duration-500 hover:shadow-2xl hover:shadow-green-900/10 hover:bg-[#0c0c0c]">
        
        {/* Animated Gradient Blob */}
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-green-500/5 rounded-full blur-3xl group-hover:bg-green-500/10 transition-colors duration-500 pointer-events-none"></div>
        
        {/* Step Number Background */}
        <div className="absolute right-4 top-4 text-[80px] font-bold text-white/[0.02] group-hover:text-white/[0.04] transition-colors select-none pointer-events-none leading-none">
            {step}
        </div>

        <div className="relative z-10">
            <div className="w-14 h-14 bg-[#111] border border-[#222] rounded-xl flex items-center justify-center text-slate-400 mb-6 group-hover:scale-110 group-hover:border-green-500/30 group-hover:text-green-400 transition-all duration-300 shadow-sm group-hover:shadow-[0_0_20px_rgba(74,222,128,0.15)]">
                {React.cloneElement(icon as React.ReactElement<any>, { className: "w-6 h-6" })}
            </div>
            
            <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                {title}
                <ChevronRight className="w-4 h-4 text-green-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
            </h3>
            <p className="text-slate-500 leading-relaxed text-sm group-hover:text-slate-400 transition-colors">
                {desc}
            </p>
        </div>
    </div>
);

const FeatureCard = ({ category, title, desc, visual }: { category: string, title: string, desc: string, visual: 'chart' | 'code' | 'list' }) => {
    return (
        <div className="group relative bg-[#0A0A0A] border border-white/5 rounded-2xl p-6 md:p-8 overflow-hidden hover:border-green-500/30 transition-all duration-500 hover:shadow-[0_0_50px_-12px_rgba(34,197,94,0.1)]">
            
            {/* Background Grid - subtle */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:16px_16px] [mask-image:linear-gradient(to_bottom,transparent,black_80%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

            <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center gap-2 mb-4">
                     <div className="w-1.5 h-1.5 rounded-full bg-green-500/50 group-hover:bg-green-400 group-hover:shadow-[0_0_10px_rgba(74,222,128,0.5)] transition-all"></div>
                     <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 group-hover:text-slate-300 transition-colors">{category}</span>
                </div>

                <h3 className="text-xl font-semibold text-slate-100 mb-3 group-hover:text-white transition-colors">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-8">{desc}</p>

                {/* Animated Visual Container */}
                <div className="mt-auto h-32 w-full rounded-lg bg-[#050505] border border-white/5 relative overflow-hidden group-hover:border-white/10 transition-colors">
                     <div className="absolute inset-0 flex items-end justify-center px-6 pb-0 pt-8 gap-3 opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                        {visual === 'chart' && (
                            <>
                                <div className="w-full bg-slate-800/50 rounded-t-sm h-[30%] group-hover:h-[60%] group-hover:bg-green-500/80 transition-all duration-500 delay-0"></div>
                                <div className="w-full bg-slate-800/50 rounded-t-sm h-[50%] group-hover:h-[85%] group-hover:bg-green-500/60 transition-all duration-500 delay-75"></div>
                                <div className="w-full bg-slate-800/50 rounded-t-sm h-[25%] group-hover:h-[45%] group-hover:bg-green-500/90 transition-all duration-500 delay-150"></div>
                                <div className="w-full bg-slate-800/50 rounded-t-sm h-[60%] group-hover:h-[90%] group-hover:bg-green-500 transition-all duration-500 delay-100 shadow-[0_0_15px_rgba(34,197,94,0.2)]"></div>
                                <div className="w-full bg-slate-800/50 rounded-t-sm h-[40%] group-hover:h-[55%] group-hover:bg-green-500/70 transition-all duration-500 delay-200"></div>
                            </>
                        )}
                        {visual === 'list' && (
                            <div className="w-full flex flex-col gap-2 p-3">
                                <div className="h-2 w-3/4 bg-slate-800 rounded group-hover:bg-slate-700 group-hover:w-full transition-all duration-700"></div>
                                <div className="h-2 w-1/2 bg-slate-800 rounded group-hover:bg-green-500/50 group-hover:w-2/3 transition-all duration-500 delay-100"></div>
                                <div className="h-2 w-5/6 bg-slate-800 rounded group-hover:bg-slate-700 group-hover:w-3/4 transition-all duration-700 delay-75"></div>
                                <div className="h-2 w-2/3 bg-slate-800 rounded group-hover:bg-slate-700 group-hover:w-1/2 transition-all duration-500 delay-150"></div>
                            </div>
                        )}
                         {visual === 'code' && (
                            <div className="w-full font-mono text-[8px] text-slate-700 p-2 flex flex-col gap-1">
                                <div className="group-hover:text-green-500 transition-colors duration-300">{'>'} SELECT * FROM logs</div>
                                <div className="pl-2 group-hover:text-slate-400 transition-colors duration-500 delay-75">WHERE status = 'active'</div>
                                <div className="pl-2 group-hover:text-slate-400 transition-colors duration-500 delay-150">ORDER BY time DESC</div>
                                <div className="group-hover:text-slate-500 transition-colors duration-500 delay-200 opacity-0 group-hover:opacity-100">...fetching results...</div>
                            </div>
                        )}
                     </div>
                </div>
            </div>
        </div>
    );
};

const TestimonialCard = ({ quote, author, role }: { quote: string, author: string, role: string }) => (
    <div className="bg-[#111] border border-[#222] rounded-xl p-8 hover:bg-[#151515] transition-colors">
        <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-400">
                {author.charAt(0)}
            </div>
            <div>
                <div className="text-sm font-bold text-white">{author}</div>
                <div className="text-xs text-slate-500">{role}</div>
            </div>
        </div>
        <p className="text-slate-400 text-sm leading-relaxed">"{quote}"</p>
    </div>
);

export default LandingPage;