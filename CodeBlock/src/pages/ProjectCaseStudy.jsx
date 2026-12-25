import { useParams, Link } from 'react-router-dom';
import { caseStudiesData } from '../data/caseStudies';
import { ArrowLeft, ExternalLink, CheckCircle2, AlertCircle, Clock } from 'lucide-react';
import DevelopmentJournal from '../components/DevelopmentJournal';

export default function ProjectCaseStudy() {
  const { projectId } = useParams();
  const caseStudy = caseStudiesData[projectId];

  if (!caseStudy) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-primary mb-4">Case Study Not Found</h2>
          <p className="text-secondary mb-6">The project you're looking for doesn't exist.</p>
          <Link to="/" className="btn-primary inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const statusIcon = caseStudy.status === "Completed" 
    ? <CheckCircle2 className="w-4 h-4 text-green-500" />
    : <Clock className="w-4 h-4 text-yellow-500" />;

  const statusColor = caseStudy.status === "Completed"
    ? "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/30"
    : "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/30";

  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      {/* Back Button */}
      <Link 
        to="/#projects" 
        className="inline-flex items-center gap-2 text-secondary hover:text-accent transition-colors mb-8 text-sm font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Projects
      </Link>

      {/* Header */}
      <div className="mb-12 pb-8 border-b border-border">
        <div className="flex items-center gap-3 mb-4">
          <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold border ${statusColor}`}>
            {statusIcon}
            {caseStudy.status}
          </span>
        </div>
        <h1 className="text-3xl md:text-5xl font-bold text-primary mb-3 tracking-tight">
          {caseStudy.title}
        </h1>
        <p className="text-xl text-accent font-medium mb-6">
          {caseStudy.subtitle}
        </p>

        {/* Resources */}
        <div className="flex flex-wrap gap-3">
          {caseStudy.resources.github && (
            <a 
              href={caseStudy.resources.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center gap-2 text-sm"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
              GitHub Repository
            </a>
          )}
          {caseStudy.resources.liveDemo && (
            <a 
              href={caseStudy.resources.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2 text-sm"
            >
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </a>
          )}
        </div>
      </div>

      {/* Content Sections */}
      <div className="space-y-16">
        {/* Project Overview */}
        <section>
          <div className="mb-4"><span className="text-xs font-mono uppercase tracking-[0.15em] text-secondary">01 — Overview</span></div>
          <h2 className="text-2xl font-bold text-primary mb-4">Project Overview</h2>
          <div className="space-y-3 text-secondary leading-[1.75]">
            <p><span className="font-semibold text-primary">What it is:</span> {caseStudy.overview.what}</p>
            <p><span className="font-semibold text-primary">What it does:</span> {caseStudy.overview.does}</p>
            <p><span className="font-semibold text-primary">Why it was developed:</span> {caseStudy.overview.why}</p>
            <p><span className="font-semibold text-primary">Status:</span> {caseStudy.overview.status}</p>
          </div>
        </section>

        {/* Problem Statement */}
        <section>
          <div className="mb-4"><span className="text-xs font-mono uppercase tracking-[0.15em] text-secondary">02 — Problem</span></div>
          <h2 className="text-2xl font-bold text-primary mb-4">Problem Statement</h2>
          <div className="space-y-3 text-secondary leading-[1.75]">
            <p><span className="font-semibold text-primary">The problem:</span> {caseStudy.problem.statement}</p>
            <p><span className="font-semibold text-primary">Who experiences it:</span> {caseStudy.problem.who}</p>
            <p><span className="font-semibold text-primary">Why it matters:</span> {caseStudy.problem.why}</p>
          </div>
        </section>

        {/* Project Objectives */}
        <section>
          <div className="mb-4"><span className="text-xs font-mono uppercase tracking-[0.15em] text-secondary">03 — Objectives</span></div>
          <h2 className="text-2xl font-bold text-primary mb-4">Project Objectives</h2>
          <ul className="space-y-2">
            {caseStudy.objectives.map((objective, index) => (
              <li key={index} className="flex items-start gap-3 text-secondary">
                <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                <span>{objective}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* My Role and Contributions */}
        <section>
          <div className="mb-4"><span className="text-xs font-mono uppercase tracking-[0.15em] text-secondary">04 — Role</span></div>
          <h2 className="text-2xl font-bold text-primary mb-4">My Role and Contributions</h2>
          <div className="space-y-5">
            <div>
              <h3 className="font-semibold text-primary mb-2">What I implemented:</h3>
              <ul className="space-y-1.5 text-secondary">
                {caseStudy.role.implemented.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-accent mt-1.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-primary mb-2">Technologies used:</h3>
              <div className="flex flex-wrap gap-2">
                {caseStudy.role.technologies.map((tech, index) => (
                  <span key={index} className="px-2.5 py-1 bg-background text-secondary text-xs font-mono rounded-md border border-border">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            {caseStudy.role.aiAssisted && (
              <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
                <p className="text-xs font-mono uppercase tracking-wide text-accent font-semibold mb-1">AI-Assisted Development</p>
                <p className="text-sm text-secondary">{caseStudy.role.aiAssisted}</p>
              </div>
            )}
            {caseStudy.role.ongoing && (
              <div>
                <h3 className="font-semibold text-primary mb-2">Currently working on:</h3>
                <ul className="space-y-1.5 text-secondary">
                  {caseStudy.role.ongoing.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Clock className="w-4 h-4 text-yellow-500 flex-shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* Technical Architecture */}
        <section>
          <div className="mb-4"><span className="text-xs font-mono uppercase tracking-[0.15em] text-secondary">05 — Architecture</span></div>
          <h2 className="text-2xl font-bold text-primary mb-4">Technical Architecture</h2>
          <div className="space-y-3 text-secondary leading-[1.75]">
            <p><span className="font-semibold text-primary">Frontend:</span> {caseStudy.architecture.frontend}</p>
            <p><span className="font-semibold text-primary">Backend:</span> {caseStudy.architecture.backend}</p>
            <p><span className="font-semibold text-primary">Database:</span> {caseStudy.architecture.database}</p>
            <p><span className="font-semibold text-primary">API:</span> {caseStudy.architecture.api}</p>
            <p><span className="font-semibold text-primary">Workflow:</span> {caseStudy.architecture.workflow}</p>
          </div>
        </section>

        {/* Implementation */}
        <section>
          <div className="mb-4"><span className="text-xs font-mono uppercase tracking-[0.15em] text-secondary">06 — Implementation</span></div>
          <h2 className="text-2xl font-bold text-primary mb-4">Implementation</h2>
          <ul className="space-y-3 text-secondary">
            {caseStudy.implementation.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/10 text-accent text-xs font-mono font-bold flex items-center justify-center mt-0.5">
                  {index + 1}
                </span>
                <span className="pt-0.5">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Challenges and Solutions */}
        <section>
          <div className="mb-4"><span className="text-xs font-mono uppercase tracking-[0.15em] text-secondary">07 — Challenges</span></div>
          <h2 className="text-2xl font-bold text-primary mb-4">Challenges and Solutions</h2>
          <div className="space-y-6">
            {caseStudy.challenges.map((item, index) => (
              <div key={index} className="bg-surface border border-border rounded-lg p-5 hover:border-accent/30 transition-colors duration-300">
                <div className="flex items-start gap-3 mb-3">
                  <AlertCircle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-primary mb-1">Challenge</p>
                    <p className="text-secondary text-sm leading-relaxed">{item.challenge}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pl-8">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-primary mb-1">Solution</p>
                    <p className="text-secondary text-sm leading-relaxed">{item.solution}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Testing and Validation */}
        <section>
          <div className="mb-4"><span className="text-xs font-mono uppercase tracking-[0.15em] text-secondary">08 — Testing</span></div>
          <h2 className="text-2xl font-bold text-primary mb-4">Testing and Validation</h2>
          <ul className="space-y-2">
            {caseStudy.testing.map((item, index) => (
              <li key={index} className="flex items-start gap-3 text-secondary">
                <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Results and Limitations */}
        <section>
          <div className="mb-4"><span className="text-xs font-mono uppercase tracking-[0.15em] text-secondary">09 — Results</span></div>
          <h2 className="text-2xl font-bold text-primary mb-4">Results and Limitations</h2>
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-primary mb-2">What was implemented:</h3>
              <ul className="space-y-1.5 text-secondary">
                {(caseStudy.results.implemented || caseStudy.results.planned || []).map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-primary mb-2">Limitations:</h3>
              <ul className="space-y-1.5 text-secondary">
                {caseStudy.results.limitations.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-yellow-500 flex-shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Lessons Learned */}
        <section>
          <div className="mb-4"><span className="text-xs font-mono uppercase tracking-[0.15em] text-secondary">10 — Learnings</span></div>
          <h2 className="text-2xl font-bold text-primary mb-4">Lessons Learned</h2>
          <ul className="space-y-3">
            {caseStudy.lessons.map((lesson, index) => (
              <li key={index} className="flex items-start gap-3 text-secondary">
                <span className="text-accent font-bold mt-1">→</span>
                <span>{lesson}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Development Journal - Only show for CodeKids */}
        {caseStudy.id === "codekids" && caseStudy.resources.developmentJournal && (
          <section className="pt-8 border-t border-border">
            <DevelopmentJournal />
          </section>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="mt-20 pt-8 border-t border-border">
        <Link to="/#projects" className="btn-secondary inline-flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          View All Projects
        </Link>
      </div>
    </div>
  );
}