import { ProjectCard } from "@/components/cv/project-card";
import type { Project } from "@/lib/types/cv";

type ProjectsSectionProps = {
  projects: Project[];
};

export const ProjectsSection = ({ projects }: ProjectsSectionProps) => {
  return (
    <section id="projects" className="scroll-mt-24 space-y-8">
      <div className="flex items-center gap-4">
        <div className="h-px flex-1 bg-gray-200 dark:bg-[#2d372a]" />
        <h2 className="px-2 text-2xl font-bold">Featured Projects</h2>
        <div className="h-px flex-1 bg-gray-200 dark:bg-[#2d372a]" />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
};
