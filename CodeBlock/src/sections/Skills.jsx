import { skillsData } from '../data/skills';
import SkillCard from '../components/SkillCard';
import { Layers } from 'lucide-react';

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-background/30 border-b border-border">
      <div className="max-w-6xl mx-auto">
        {/* Ledger Kicker */}
        <div className="mb-4">
          <span className="text-xs font-mono uppercase tracking-[0.15em] text-secondary">
            02 — Technical Skills
          </span>
        </div>

        {/* Heading */}
        <div className="flex items-start gap-4 mb-12">
          <div className="p-2.5 bg-accent/10 rounded-lg flex-shrink-0">
            <Layers className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary tracking-tight mb-2">
              Technical Skills
            </h2>
            <p className="text-secondary text-base md:text-lg leading-relaxed">
              Technologies and tools I use to build practical software solutions.
            </p>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillsData.map((categoryData, index) => (
            <SkillCard 
              key={index} 
              category={categoryData.category} 
              skills={categoryData.skills} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}