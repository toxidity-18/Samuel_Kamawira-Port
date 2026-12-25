import { User, Code, Database, Lightbulb } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-b border-border">
      <div className="max-w-3xl mx-auto">
        {/* Ledger Kicker */}
        <div className="mb-4">
          <span className="text-xs font-mono uppercase tracking-[0.15em] text-secondary">
            01 — About
          </span>
        </div>

        {/* Heading */}
        <div className="flex items-start gap-4 mb-10">
          <div className="p-2.5 bg-accent/10 rounded-lg flex-shrink-0">
            <User className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary tracking-tight mb-2">
              About Me
            </h2>
            <p className="text-secondary text-base md:text-lg leading-relaxed">
              A junior developer focused on building practical, backend-driven software solutions.
            </p>
          </div>
        </div>

        {/* Professional Summary */}
        <div className="space-y-6 text-base md:text-lg text-secondary leading-[1.75]">
          <p>
            I'm a junior software developer with practical experience building backend applications, 
            REST APIs, database-driven systems and AI-powered solutions.
          </p>
          
          <p>
            My development experience includes Python, JavaScript, SQL, relational databases and 
            backend frameworks such as FastAPI and Flask.
          </p>
          
          <p>
            Through personal projects, I've gained practical exposure to debugging, functional testing, 
            data validation, technical documentation and understanding how different parts of an 
            application work together.
          </p>
          
          {/* Highlighted Quote - Updated for dark mode */}
          <p className="text-primary font-medium border-l-4 border-accent pl-5 py-2 bg-background/50 rounded-r-md">
            I'm continuously improving my skills by building practical projects and exploring new technologies.
          </p>
        </div>

        {/* Quick Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-14">
          <div className="group flex flex-col items-start text-left p-5 bg-surface border border-border rounded-xl hover:border-accent/50 hover:shadow-sm transition-all duration-300">
            <Code className="w-7 h-7 text-accent mb-3" />
            <h3 className="font-semibold text-primary mb-1.5 text-base">Clean Code</h3>
            <p className="text-sm text-secondary leading-relaxed">Focus on readability and maintainability</p>
          </div>
          <div className="group flex flex-col items-start text-left p-5 bg-surface border border-border rounded-xl hover:border-accent/50 hover:shadow-sm transition-all duration-300">
            <Database className="w-7 h-7 text-accent mb-3" />
            <h3 className="font-semibold text-primary mb-1.5 text-base">Data-Driven</h3>
            <p className="text-sm text-secondary leading-relaxed">Structured databases and API design</p>
          </div>
          <div className="group flex flex-col items-start text-left p-5 bg-surface border border-border rounded-xl hover:border-accent/50 hover:shadow-sm transition-all duration-300">
            <Lightbulb className="w-7 h-7 text-accent mb-3" />
            <h3 className="font-semibold text-primary mb-1.5 text-base">Continuous Learning</h3>
            <p className="text-sm text-secondary leading-relaxed">Always exploring new tools and concepts</p>
          </div>
        </div>
      </div>
    </section>
  );
}