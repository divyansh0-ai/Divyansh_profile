import React from 'react';
import { 
  FileText, 
  Mail, 
  Terminal, 
  Cpu, 
  Database, 
  Award, 
  Code2, 
  ExternalLink,
  ChevronRight,
  Globe
} from 'lucide-react';

const GithubIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.28 1.15-.28 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
);

const LinkedinIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

const App = () => {
  return (
    <div className="min-h-screen bg-background selection:bg-accent selection:text-background pb-20">
      {/* Header / Nav */}
      <nav className="border-b border-muted p-4 md:px-8 flex justify-between items-center bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent flex items-center justify-center">
            <span className="text-background font-bold font-mono">DC</span>
          </div>
          <span className="font-mono text-sm hidden sm:inline-block uppercase tracking-widest">divyansh_choubey.dev</span>
        </div>
        <div className="flex gap-6 font-mono text-[10px] uppercase tracking-[0.2em]">
          <a href="#projects" className="hover:text-accent transition-colors">Projects</a>
          <a href="#stack" className="hover:text-accent transition-colors">Stack</a>
          <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
        </div>
      </nav>

      <main className="max-w-[1400px] mx-auto">
        <div className="bento-grid">
          
          {/* Hero Section */}
          <section className="col-span-1 md:col-span-4 lg:col-span-4 bento-card border-l-4 border-l-accent">
            <div className="mono-tag w-fit mb-6">STATUS: ACTIVE_</div>
            <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight">
              Divyansh <br />
              <span className="text-accent italic">Choubey</span>
            </h1>
            <p className="text-xl text-foreground/70 max-w-2xl mb-8 leading-relaxed">
              1st-Year Computer Science Student @ MSU/PST. 
              Architecting <span className="text-foreground font-mono font-bold">AI/ML</span> solutions and 
              building <span className="text-foreground font-mono font-bold">Full-Stack</span> applications.
            </p>
            <div className="flex flex-wrap gap-4 mt-auto">
              <a href="#" className="brutalist-button flex items-center gap-2">
                <FileText size={16} /> Resume
              </a>
              <a href="#" className="brutalist-button flex items-center gap-2">
                <GithubIcon size={16} /> GitHub
              </a>
              <a href="#" className="brutalist-button flex items-center gap-2">
                <LinkedinIcon size={16} /> LinkedIn
              </a>
            </div>
          </section>

          {/* Education Card */}
          <section className="col-span-1 md:col-span-2 lg:col-span-2 bento-card justify-center">
            <div className="accent-line"></div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-accent mb-4">Education</h3>
            <div className="space-y-4">
              <div>
                <p className="font-bold text-lg">Medhavi Skills University</p>
                <p className="text-foreground/60 text-sm font-mono">B.Tech Computer Science</p>
              </div>
              <div className="pt-2 border-t border-muted/50">
                <p className="font-bold text-lg">Polaris School of Technology</p>
                <p className="text-foreground/60 text-sm font-mono">Industry Immersive Program</p>
              </div>
            </div>
          </section>

          {/* Tech Stack Section */}
          <section id="stack" className="col-span-1 md:col-span-4 lg:col-span-3 bento-card">
            <h3 className="font-mono text-xs uppercase tracking-widest text-accent mb-8 flex items-center gap-2">
              <Terminal size={14} /> Tech Stack
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <h4 className="text-[10px] uppercase tracking-widest text-foreground/40 mb-3">Languages</h4>
                <ul className="space-y-2 font-mono text-sm">
                  <li className="flex items-center gap-2"><ChevronRight size={14} className="text-accent" /> Python</li>
                  <li className="flex items-center gap-2"><ChevronRight size={14} className="text-accent" /> JavaScript (ES6+)</li>
                  <li className="flex items-center gap-2"><ChevronRight size={14} className="text-accent" /> SQL</li>
                </ul>
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-widest text-foreground/40 mb-3">Web Development</h4>
                <ul className="space-y-2 font-mono text-sm">
                  <li className="flex items-center gap-2"><ChevronRight size={14} className="text-accent" /> React / Next.js</li>
                  <li className="flex items-center gap-2"><ChevronRight size={14} className="text-accent" /> MERN Stack</li>
                  <li className="flex items-center gap-2"><ChevronRight size={14} className="text-accent" /> Tailwind / CSS3</li>
                </ul>
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-widest text-foreground/40 mb-3">AI & Data</h4>
                <ul className="space-y-2 font-mono text-sm">
                  <li className="flex items-center gap-2"><ChevronRight size={14} className="text-accent" /> LLMs & RAG Pipelines</li>
                  <li className="flex items-center gap-2"><ChevronRight size={14} className="text-accent" /> Scikit-learn / Pandas</li>
                  <li className="flex items-center gap-2"><ChevronRight size={14} className="text-accent" /> Generative AI</li>
                </ul>
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-widest text-foreground/40 mb-3">Environment</h4>
                <ul className="space-y-2 font-mono text-sm">
                  <li className="flex items-center gap-2"><ChevronRight size={14} className="text-accent" /> Ubuntu / Linux</li>
                  <li className="flex items-center gap-2"><ChevronRight size={14} className="text-accent" /> Git / GitHub</li>
                  <li className="flex items-center gap-2"><ChevronRight size={14} className="text-accent" /> GitHub Copilot</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Featured Project - Retail Insights */}
          <section id="projects" className="col-span-1 md:col-span-4 lg:col-span-3 bento-card group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
              <ExternalLink size={24} className="text-accent" />
            </div>
            <div className="mono-tag mb-4">Case Study</div>
            <h3 className="text-3xl font-bold mb-4 group-hover:text-accent transition-colors">Retail Insights Dashboard</h3>
            <p className="text-foreground/70 mb-6 leading-relaxed">
              Advanced analytics platform built with Python and Streamlit. Leverages Scikit-learn to visualize complex retail data and provide actionable business recommendations.
            </p>
            <div className="flex flex-wrap gap-2 mt-auto">
              <span className="text-[10px] font-mono border border-muted px-2 py-1">PYTHON</span>
              <span className="text-[10px] font-mono border border-muted px-2 py-1">STREAMLIT</span>
              <span className="text-[10px] font-mono border border-muted px-2 py-1">ML</span>
            </div>
          </section>

          {/* OpenQuant Project */}
          <section className="col-span-1 md:col-span-2 lg:col-span-2 bento-card group">
            <div className="mono-tag mb-4">FinTech</div>
            <h3 className="text-2xl font-bold mb-4 group-hover:text-accent transition-colors">OpenQuant</h3>
            <p className="text-foreground/70 text-sm mb-6 flex-grow">
              A personal quantitative finance exploration project focused on algorithmic trading logic and market data processing.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="text-[10px] font-mono border border-muted px-2 py-1">QUANT</span>
              <span className="text-[10px] font-mono border border-muted px-2 py-1">ALGO</span>
            </div>
          </section>

          {/* ReliefOS (AI Project) */}
          <section className="col-span-1 md:col-span-2 lg:col-span-2 bento-card group">
            <div className="mono-tag mb-4">GenAI</div>
            <h3 className="text-2xl font-bold mb-4 group-hover:text-accent transition-colors">ReliefOS</h3>
            <p className="text-foreground/70 text-sm mb-6 flex-grow">
              AI-driven NGO crisis management platform. Features a Triage System powered by Gemini 2.5 for rapid emergency response coordination.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="text-[10px] font-mono border border-muted px-2 py-1">GEMINI</span>
              <span className="text-[10px] font-mono border border-muted px-2 py-1">TRIAGE</span>
            </div>
          </section>

          {/* Open Source & Competitions */}
          <section className="col-span-1 md:col-span-2 lg:col-span-2 bento-card">
            <h3 className="font-mono text-xs uppercase tracking-widest text-accent mb-6 flex items-center gap-2">
              <Code2 size={14} /> Open Source
            </h3>
            <ul className="space-y-4">
              <li className="border-l-2 border-muted pl-4">
                <p className="font-bold">Contributor</p>
                <p className="text-xs font-mono text-foreground/50 italic">sktime, Liquid Galaxy, Catrobat</p>
              </li>
              <li className="border-l-2 border-muted pl-4">
                <p className="font-bold">GSoC / LFX</p>
                <p className="text-xs font-mono text-foreground/50 italic">Preparing for Mentorship '24</p>
              </li>
            </ul>
          </section>

          {/* Achievements Card */}
          <section className="col-span-1 md:col-span-2 lg:col-span-4 bento-card bg-accent/[0.02]">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-1">
                <h3 className="font-mono text-xs uppercase tracking-widest text-accent mb-6 flex items-center gap-2">
                  <Award size={14} /> Achievements
                </h3>
                <div className="space-y-6">
                  <div>
                    <p className="text-4xl font-bold text-accent">0.95</p>
                    <p className="text-xs font-mono mt-1 uppercase tracking-wider">Kaggle Score: Ex-Machina ML</p>
                  </div>
                  <div>
                    <p className="font-bold text-lg">India AI Impact Buildathon</p>
                    <p className="text-foreground/60 text-sm">National Participant & Developer</p>
                  </div>
                </div>
              </div>
              <div className="flex-1 border-t md:border-t-0 md:border-l border-muted/30 pt-8 md:pt-0 md:pl-8 flex flex-col justify-center">
                 <div className="p-4 border border-accent/10 bg-accent/[0.03]">
                    <p className="text-[10px] font-mono text-accent mb-2 uppercase italic tracking-widest opacity-50">Log_Output</p>
                    <div className="space-y-1">
                      <p className="text-xs font-mono flex justify-between"><span>UPTIME:</span> <span className="text-accent">CONNECTED</span></p>
                      <p className="text-xs font-mono flex justify-between"><span>LOCATION:</span> <span className="text-accent">IN/REMOTE</span></p>
                      <p className="text-xs font-mono flex justify-between"><span>MODUS:</span> <span className="text-accent">BUILDER</span></p>
                    </div>
                 </div>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="col-span-1 md:col-span-4 lg:col-span-6 bento-card items-center text-center py-20">
            <div className="accent-line mx-auto"></div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Let's build something <span className="text-accent italic">impactful.</span></h2>
            <p className="text-foreground/50 mb-12 font-mono text-xs tracking-[0.3em] uppercase">AVAILABLE FOR COLLABORATIONS</p>
            
            <div className="flex flex-col md:flex-row gap-10 items-center">
              <a href="mailto:choubeydivyansh@email.com" className="text-xl md:text-3xl font-bold hover:text-accent transition-colors underline decoration-muted hover:decoration-accent underline-offset-8">
                choubeydivyansh@email.com
              </a>
              <div className="flex gap-6">
                <a href="#" className="w-14 h-14 border border-muted flex items-center justify-center hover:border-accent hover:text-accent transition-all hover:-translate-y-1">
                  <GithubIcon size={24} />
                </a>
                <a href="#" className="w-14 h-14 border border-muted flex items-center justify-center hover:border-accent hover:text-accent transition-all hover:-translate-y-1">
                  <LinkedinIcon size={24} />
                </a>
                <a href="#" className="w-14 h-14 border border-muted flex items-center justify-center hover:border-accent hover:text-accent transition-all hover:-translate-y-1">
                  <Mail size={24} />
                </a>
              </div>
            </div>
          </section>

        </div>
      </main>

      <footer className="mt-10 border-t border-muted p-10 text-center text-foreground/30 font-mono text-[9px] tracking-[0.3em] uppercase">
        © 2024 Divyansh Choubey / Hand-coded with React + Tailwind v4
      </footer>
    </div>
  );
};

export default App;
