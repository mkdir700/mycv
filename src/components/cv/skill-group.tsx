import type { Skill } from "@/lib/types/cv";

type SkillGroupProps = {
  title: string;
  items: Skill[];
};

export const SkillGroup = ({ title, items }: SkillGroupProps) => (
  <div className="space-y-4">
    <h3 className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-[#a5b6a0]">
      {title}
    </h3>
    <div className="flex flex-wrap gap-3">
      {items.map((skill) => (
        <div
          key={skill.label}
          className="flex items-center gap-2 rounded-full border border-gray-100 bg-white px-4 py-2 text-sm font-medium shadow-sm transition-colors hover:border-[#53d22d]/40 dark:border-[#2d372a] dark:bg-[#1c2b18]"
        >
          {skill.icon}
          <span>{skill.label}</span>
        </div>
      ))}
    </div>
  </div>
);
