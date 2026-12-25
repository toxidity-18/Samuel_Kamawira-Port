import { Link } from 'react-router-dom';
import { ExternalLink, ArrowRight, Database, BarChart3, TableProperties, Layers, CheckCircle2, Clock } from 'lucide-react';

export default function ProjectCard({ project }) {
  const {
    id,
    title,
    status,
    description,
    technologies,
    github,
    liveDemo,
    caseStudyRoute
  } = project;

  // Status badge styling based on design system
  const isDevelopment = status === "In Development";
  const statusBadgeClass = isDevelopment
    ? "border-accent text-accent bg-accent/5"
    : "border-border text-secondary bg-surface";

  const StatusIcon = isDevelopment ? Clock : CheckCircle2;

  // Inline Schematic Renderer based on project ID
  const renderSchematic = () => {
    switch (id) {
      case 'smartsacco-ai':
        return (
          <div className="flex flex-col items-center gap-3 p-4">
            <div className="flex items-center gap-4 text-secondary">
              <div className="flex flex-col items-center gap-1 p-3 bg-surface border border-border rounded-md">
                <Database className="w-6 h-6 text-accent" />
                <span className="text-[10px] font-mono uppercase tracking-wider">SQLite</span>
              </div>
              <ArrowRight className="w-4 h-4 text-muted" />
              <div className="flex flex-col items-center gap-1 p-3 bg-surface border border-border rounded-md">
                <Layers className="w-6 h-6 text-accent" />
                <span className="text-[10px] font-mono uppercase tracking-wider">RAG</span>
              </div>
              <ArrowRight className="w-4 h-4 text-muted" />
              <div className="flex flex-col items-center gap-1 p-3 bg-surface border border-border rounded-md">
                <span className="text-xl font-bold text-primary">AI</span>
                <span className="text-[10px] font-mono uppercase tracking-wider">Gemini</span>
              </div>
            </div>
          </div>
        );
      case 'credit-risk-analysis':
        return (
          <div className="flex items-end justify-center gap-2 h-24 p-4">
            <div className="w-8 bg-accent/20 border border-accent/30 rounded-t-sm h-[40%]"></div>
            <div className="w-8 bg-accent/40 border border-accent/50 rounded-t-sm h-[70%]"></div>
            <div className="w-8 bg-accent/60 border border-accent/70 rounded-t-sm h-[50%]"></div>
            <div className="w-8 bg-accent border border-accent rounded-t-sm h-[90%]"></div>
            <div className="w-8 bg-accent/30 border border-accent/40 rounded-t-sm h-[30%]"></div>
          </div>
        );
      case 'internship-logbook':
        return (
          <div className="p-4 flex flex-col gap-2">
            <div className="flex gap-2 border-b border-border pb-2 mb-1">
              <div className="w-1/3 h-2 bg-secondary/20 rounded"></div>
              <div className="w-1/3 h-2 bg-secondary/20 rounded"></div>
              <div className="w-1/3 h-2 bg-secondary/20 rounded"></div>
            </div>
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex gap-2 items-center">
                <div className="w-8 h-8 bg-surface border border-border rounded flex items-center justify-center">
                  <TableProperties className="w-4 h-4 text-secondary" />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="w-3/4 h-2 bg-secondary/20 rounded"></div>
                  <div className="w-1/2 h-2 bg-secondary/10 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        );
      case 'codekids':
        return (
          <div className="p-6 flex flex-col items-center justify-center h-full">
            <div className="border-2 border-dashed border-border rounded-lg p-6 w-full text-center">
              <Layers className="w-8 h-8 text-secondary/50 mx-auto mb-2" />
              <p className="text-xs font-mono uppercase tracking-widest text-secondary/70">Architecture Draft</p>
              <p className="text-[10px] text-secondary/50 mt-1">React + FastAPI + PostgreSQL</p>
            </div>
          </div>
        );
      default:
        return <div className="h-48 flex items-center justify-center text-secondary">Project Visual</div>;
    }
  };

  return (
    <div className="group bg-surface border border-border rounded-xl overflow-hidden hover:-translate-y-1.5 hover:border-accent hover:shadow-lg transition-all duration-300 flex flex-col h-full">
      {/* Schematic Visual Area */}
      <div className="relative h-48 bg-background/50 border-b border-border flex items-center justify-center">
        {renderSchematic()}
        
        {/* Status Badge */}
        <div className={`absolute top-4 right-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-medium border ${statusBadgeClass}`}>
          <StatusIcon className="w-3 h-3" />
          {status}
        </div>
      </div>

      {/* Content Area */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-accent transition-colors duration-200">
          {title}
        </h3>
        
        <p className="text-secondary text-sm leading-relaxed mb-5 flex-grow">
          {description}
        </p>

        {/* Technology Stack Chips */}
        <div className="flex flex-wrap gap-2 mb-6">
          {technologies.slice(0, 4).map((tech, index) => (
            <span 
              key={index}
              className="px-2 py-1 bg-background border border-border text-secondary text-xs font-mono rounded-md"
            >
              {tech}
            </span>
          ))}
          {technologies.length > 4 && (
            <span className="px-2 py-1 bg-background border border-border text-secondary text-xs font-mono rounded-md">
              +{technologies.length - 4}
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border mt-auto">
          {liveDemo && (
            <a 
              href={liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs px-4 py-2 flex items-center gap-2"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live Demo
            </a>
          )}
          
          {github && (
            <a 
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-xs px-4 py-2 flex items-center gap-2"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
              GitHub
            </a>
          )}
          
          <Link 
            to={caseStudyRoute}
            className="text-accent hover:text-accent-hover text-xs font-semibold font-mono uppercase tracking-wide flex items-center gap-1 transition-colors ml-auto group/link"
          >
            Case Study <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
      </div>
    </div>
  );
}