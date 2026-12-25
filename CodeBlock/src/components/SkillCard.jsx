export default function SkillCard({ category, skills }) {
  return (
    <div className="bg-surface border border-border rounded-xl p-5 hover:border-accent/50 hover:shadow-sm transition-all duration-300">
      {/* Category Title with Ledger Style */}
      <h3 className="text-sm font-mono uppercase tracking-wide text-secondary font-semibold mb-4 pb-3 border-b border-border">
        {category}
      </h3>
      
      {/* Skills Tags */}
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => {
          // Special styling for "Learning" tags
          const isLearning = skill.includes('(Learning)');
          
          return (
            <span 
              key={index}
              className={`
                px-2.5 py-1 text-xs font-medium rounded-md border transition-colors duration-200 cursor-default
                ${isLearning 
                  ? 'bg-accent/5 border-accent/30 text-accent' 
                  : 'bg-background border-border text-secondary hover:bg-accent/5 hover:text-accent hover:border-accent/30'
                }
              `}
            >
              {skill}
            </span>
          );
        })}
      </div>
    </div>
  );
}