import { educationData } from '../data/education';
import { GraduationCap, Code, Brain } from 'lucide-react';

export default function Education() {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'code':
        return <Code className="w-6 h-6 text-accent" />;
      case 'brain':
        return <Brain className="w-6 h-6 text-accent" />;
      default:
        return <GraduationCap className="w-6 h-6 text-accent" />;
    }
  };

  return (
    <section id="education" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-background/30 border-b border-border">
      <div className="max-w-6xl mx-auto">
        {/* Ledger Kicker */}
        <div className="mb-4">
          <span className="text-xs font-mono uppercase tracking-[0.15em] text-secondary">
            03 — Education
          </span>
        </div>

        {/* Heading */}
        <div className="flex items-start gap-4 mb-12">
          <div className="p-2.5 bg-accent/10 rounded-lg flex-shrink-0">
            <GraduationCap className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary tracking-tight mb-2">
              Education
            </h2>
            <p className="text-secondary text-base md:text-lg leading-relaxed">
              Formal training and specialized programs that built my foundation.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {educationData.map((edu) => (
            <div 
              key={edu.id}
              className="bg-surface border border-border rounded-xl p-6 md:p-8 hover:border-accent/50 hover:shadow-sm transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-6">
                {/* Icon */}
                <div className="flex-shrink-0 w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  {getIcon(edu.icon)}
                </div>

                {/* Content */}
                <div className="flex-grow">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-primary mb-1">
                        {edu.institution}
                      </h3>
                      <p className="text-accent font-medium">
                        {edu.credential}
                      </p>
                    </div>
                    <span className="text-sm font-mono text-secondary mt-2 md:mt-0 bg-background px-3 py-1 rounded-md border border-border">
                      {edu.period}
                    </span>
                  </div>

                  {/* Key Areas */}
                  <div className="mt-4">
                    <p className="text-xs font-mono uppercase tracking-wide text-secondary mb-3">Key areas:</p>
                    <div className="flex flex-wrap gap-2">
                      {edu.keyAreas.map((area, index) => (
                        <span 
                          key={index}
                          className="px-2.5 py-1 bg-background text-secondary text-xs font-medium rounded-md border border-border hover:border-accent/30 hover:text-accent transition-colors duration-200"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}