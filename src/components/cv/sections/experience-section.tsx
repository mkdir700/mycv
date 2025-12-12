import { ExperienceCard } from "@/components/cv/experience-card";
import type { Experience } from "@/lib/types/cv";

type ExperienceSectionProps = {
  experiences: Experience[];
};

export const ExperienceSection = ({ experiences }: ExperienceSectionProps) => {
  return (
    <section id="experience" className="scroll-mt-24 space-y-8">
      <div className="flex items-center gap-4">
        <div className="h-px flex-1 bg-gray-200 dark:bg-[#2d372a]" />
        <h2 className="px-2 text-2xl font-bold">Work Experience</h2>
        <div className="h-px flex-1 bg-gray-200 dark:bg-[#2d372a]" />
      </div>
      <div className="relative space-y-8 pl-4 sm:pl-0">
        <div className="absolute top-2 bottom-2 left-4 hidden w-0.5 bg-gray-200 sm:block dark:bg-[#2d372a]" />
        {experiences.map((job, index) => (
          <ExperienceCard key={job.role} job={job} isFirst={index === 0} />
        ))}
      </div>
    </section>
  );
};
