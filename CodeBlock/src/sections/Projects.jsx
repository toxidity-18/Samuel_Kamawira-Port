import { projectsData } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import { FolderKanban } from 'lucide-react';

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="flex items-center gap-3 mb-12">
        <div className="p-2 bg-accent/10 rounded-lg">
          <FolderKanban className="w-6 h-6 text-accent" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-primary tracking-tight">
          Projects
        </h2>
      </div>

      <p className="text-lg text-secondary mb-12 max-w-3xl">
        A selection of projects demonstrating practical experience in backend development, 
        AI applications, database systems, and full-stack development.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projectsData.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}