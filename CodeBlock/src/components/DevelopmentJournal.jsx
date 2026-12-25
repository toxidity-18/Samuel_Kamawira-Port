import { codekidsJournalData } from '../data/codekidsJournal';
import { Calendar, Lightbulb, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function DevelopmentJournal() {
  return (
    <div className="mt-16">
      {/* Ledger Kicker */}
      <div className="mb-4">
        <span className="text-xs font-mono uppercase tracking-[0.15em] text-secondary">
          Development Log
        </span>
      </div>
      
      <h3 className="text-2xl md:text-3xl font-bold text-primary mb-8 flex items-center gap-3">
        <Calendar className="w-6 h-6 text-accent" />
        Working Journal
      </h3>

      <div className="relative border-l border-border ml-3 md:ml-4 space-y-8">
        {codekidsJournalData.map((entry, index) => (
          <div key={entry.id} className="relative pl-8 md:pl-10">
            {/* Timeline Dot */}
            <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 bg-accent rounded-full border-2 border-background"></div>

            {/* Entry Card */}
            <div className="bg-surface border border-border rounded-xl p-6 hover:border-accent/50 hover:shadow-sm transition-all duration-300">
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-2">
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-accent font-semibold">
                    {entry.phase}
                  </span>
                  <h4 className="text-xl font-bold text-primary mt-1">
                    {entry.title}
                  </h4>
                </div>
                <span className="text-sm font-mono text-secondary flex items-center gap-1.5 bg-background px-3 py-1 rounded-md border border-border w-fit">
                  <Calendar className="w-3.5 h-3.5" />
                  {new Date(entry.date).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </span>
              </div>

              {/* Summary */}
              <p className="text-secondary mb-5 leading-relaxed">
                {entry.summary}
              </p>

              {/* Details */}
              <div className="mb-5">
                <p className="text-xs font-mono uppercase tracking-wide text-secondary mb-2">What was done:</p>
                <ul className="space-y-1.5">
                  {entry.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-secondary">
                      <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="mb-5">
                <p className="text-xs font-mono uppercase tracking-wide text-secondary mb-2">Technologies:</p>
                <div className="flex flex-wrap gap-2">
                  {entry.technologies.map((tech, idx) => (
                    <span 
                      key={idx}
                      className="px-2.5 py-1 bg-background text-secondary text-xs font-mono rounded-md border border-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Challenge and Solution - Dark Mode Safe */}
              <div className="grid md:grid-cols-2 gap-4 mb-5">
                <div className="bg-background border border-yellow-500/30 rounded-lg p-4">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-yellow-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wide text-yellow-600 dark:text-yellow-400 font-semibold mb-1">Challenge</p>
                      <p className="text-sm text-secondary leading-relaxed">{entry.challenges}</p>
                    </div>
                  </div>
                </div>
                <div className="bg-background border border-green-500/30 rounded-lg p-4">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wide text-green-600 dark:text-green-400 font-semibold mb-1">Solution</p>
                      <p className="text-sm text-secondary leading-relaxed">{entry.solution}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Learnings */}
              <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
                <div className="flex items-start gap-2.5">
                  <Lightbulb className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wide text-accent font-semibold mb-1">Key Learning</p>
                    <p className="text-sm text-secondary leading-relaxed">{entry.learnings}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}