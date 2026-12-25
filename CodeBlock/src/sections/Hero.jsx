import { MapPin, ArrowRight, FileCode, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="grid md:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
        {/* Text Content */}
        <div className="space-y-6 md:space-y-8">
          {/* Location Badge - Updated to ledger style */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface border border-border text-secondary text-sm font-medium font-mono tracking-wide">
            <MapPin className="w-4 h-4 text-accent" />
            Nairobi, Kenya
          </div>
          
          {/* Headings */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary tracking-tight leading-[1.1]">
              Hi, I'm Samuel Kamawira.
            </h1>
            
            <h2 className="text-2xl md:text-3xl font-semibold text-accent">
              Junior Software Developer
            </h2>
          </div>
          
          {/* Description */}
          <p className="text-lg md:text-xl text-secondary leading-relaxed max-w-xl">
            I build practical software solutions through backend development, REST APIs, database-driven systems, and AI-powered applications.
          </p>
          
          {/* CTAs */}
          <div className="flex flex-wrap gap-4 pt-2">
            <a href="#projects" className="btn-primary inline-flex items-center gap-2">
              View Projects <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#contact" className="btn-secondary inline-flex items-center gap-2">
              Get In Touch
            </a>
          </div>
          
          {/* Social Links */}
          <div className="flex items-center gap-6 pt-2">
            <a 
              href="https://github.com/toxidity-18" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-secondary hover:text-accent transition-colors duration-200"
              aria-label="GitHub Profile"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
            </a>
            <a 
              href="https://linkedin.com/in/samuel-kamawira" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-secondary hover:text-accent transition-colors duration-200"
              aria-label="LinkedIn Profile"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Engineering Ledger / Code Window Visual */}
        <div className="hidden md:block relative">
          {/* Subtle glow effect that adapts to dark mode */}
          <div className="absolute -inset-4 bg-accent/5 dark:bg-accent/10 rounded-3xl blur-2xl transition-colors duration-300"></div>
          
          {/* Code Window */}
          <div className="relative bg-surface border border-border rounded-xl shadow-lg overflow-hidden font-mono text-sm">
            {/* Title Bar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-surface/50">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-400/80"></div>
              </div>
              <div className="flex items-center gap-2 text-secondary text-xs font-medium">
                <FileCode className="w-3.5 h-3.5" />
                <span>profile.py</span>
              </div>
              <div className="w-10"></div> {/* Spacer for centering */}
            </div>

            {/* Code Content with Line Numbers */}
            <div className="p-6 space-y-1 text-secondary bg-background/30">
              <div className="flex">
                <span className="w-8 text-right pr-4 text-[#A2A8B0] select-none">1</span>
                <span><span className="text-accent">class</span> <span className="text-primary font-semibold">Developer</span>:</span>
              </div>
              <div className="flex">
                <span className="w-8 text-right pr-4 text-[#A2A8B0] select-none">2</span>
                <span className="pl-4"><span className="text-accent">def</span> <span className="text-primary font-semibold">__init__</span>(<span className="text-accent">self</span>):</span>
              </div>
              <div className="flex">
                <span className="w-8 text-right pr-4 text-[#A2A8B0] select-none">3</span>
                <span className="pl-8">self.name = <span className="text-green-600 dark:text-green-400">"Samuel Kamawira"</span></span>
              </div>
              <div className="flex">
                <span className="w-8 text-right pr-4 text-[#A2A8B0] select-none">4</span>
                <span className="pl-8">self.role = <span className="text-green-600 dark:text-green-400">"Junior Software Developer"</span></span>
              </div>
              <div className="flex">
                <span className="w-8 text-right pr-4 text-[#A2A8B0] select-none">5</span>
                <span className="pl-8">self.location = <span className="text-green-600 dark:text-green-400">"Nairobi, Kenya"</span></span>
              </div>
              <div className="flex">
                <span className="w-8 text-right pr-4 text-[#A2A8B0] select-none">6</span>
                <span className="pl-8">self.stack = [</span>
              </div>
              <div className="flex">
                <span className="w-8 text-right pr-4 text-[#A2A8B0] select-none">7</span>
                <span className="pl-12"><span className="text-green-600 dark:text-green-400">"Python"</span>, <span className="text-green-600 dark:text-green-400">"FastAPI"</span>,</span>
              </div>
              <div className="flex">
                <span className="w-8 text-right pr-4 text-[#A2A8B0] select-none">8</span>
                <span className="pl-12"><span className="text-green-600 dark:text-green-400">"React"</span>, <span className="text-green-600 dark:text-green-400">"SQL"</span>,</span>
              </div>
              <div className="flex">
                <span className="w-8 text-right pr-4 text-[#A2A8B0] select-none">9</span>
                <span className="pl-12"><span className="text-green-600 dark:text-green-400">"LangChain"</span>, <span className="text-green-600 dark:text-green-400">"PostgreSQL"</span></span>
              </div>
              <div className="flex">
                <span className="w-8 text-right pr-4 text-[#A2A8B0] select-none">10</span>
                <span className="pl-8">]</span>
              </div>
              <div className="flex">
                <span className="w-8 text-right pr-4 text-[#A2A8B0] select-none">11</span>
                <span className="pl-8">self.available = <span className="text-accent font-semibold">True</span> <span className="animate-pulse">_</span></span>
              </div>
            </div>

            {/* Status Bar */}
            <div className="flex items-center justify-between px-4 py-2 border-t border-border bg-surface/50 text-xs text-secondary font-mono">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
                  Python 3.11
                </span>
                <span>UTF-8</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
                Available for hire
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}