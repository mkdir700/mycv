import { SkillGroup } from "@/components/cv/skill-group";
import type { SkillGroup as SkillGroupType } from "@/lib/types/cv";

type SkillsSectionProps = {
  skills: SkillGroupType[];
};

export const SkillsSection = ({ skills }: SkillsSectionProps) => {
  return (
    <section id="skills" className="scroll-mt-24 space-y-8">
      <div className="flex items-center gap-4">
        <div className="h-px flex-1 bg-gray-200 dark:bg-[#2d372a]" />
        <h2 className="px-2 text-2xl font-bold">Technical Skills</h2>
        <div className="h-px flex-1 bg-gray-200 dark:bg-[#2d372a]" />
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        {skills.slice(0, 2).map((group) => (
          <SkillGroup
            key={group.title}
            title={group.title}
            items={group.items}
          />
        ))}
      </div>
      <SkillGroup title={skills[2].title} items={skills[2].items} />
    </section>
  );
};
