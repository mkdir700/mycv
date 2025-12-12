import type { Experience } from "@/lib/types/cv";

type ExperienceCardProps = {
  job: Experience;
  isFirst: boolean;
};

export const ExperienceCard = ({ job, isFirst }: ExperienceCardProps) => (
  <div className="group relative pl-0 sm:pl-12">
    <div
      className={`absolute top-6 left-[10px] hidden h-3 w-3 rounded-full border-4 ${
        job.featured ? "bg-[#53d22d]" : "bg-gray-400 dark:bg-[#2d372a]"
      } border-[#f6f8f6] shadow-[0_0_0_1px_rgba(83,210,45,0.2)] sm:block dark:border-[#152012]`}
    />
    <div
      className={`rounded-xl border p-6 transition-colors ${
        job.featured
          ? "border-gray-100 bg-white hover:border-[#53d22d]/50 dark:border-[#2d372a] dark:bg-[#1c2b18]"
          : "border-gray-100 bg-white hover:border-gray-300 dark:border-[#2d372a] dark:bg-[#1c2b18] dark:hover:border-[#3d4b3a]"
      }`}
    >
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-xl font-bold">{job.role}</h3>
          <p
            className={
              job.featured
                ? "font-medium text-[#53d22d]"
                : "font-medium text-slate-600 dark:text-[#a5b6a0]"
            }
          >
            {job.company}
          </p>
        </div>
        <div className="w-fit rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-slate-500 dark:bg-[#2d372a] dark:text-[#a5b6a0]">
          {job.period}
        </div>
      </div>
      <ul className="list-disc space-y-2 text-sm leading-relaxed text-slate-600 marker:text-[#53d22d] dark:text-gray-300">
        {job.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-2">
        {job.tech.map((tech) => (
          <span
            key={tech}
            className="rounded bg-gray-100 px-2 py-1 text-xs font-semibold text-slate-500 dark:bg-[#2d372a]/60 dark:text-[#a5b6a0]"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
    {isFirst && (
      <div className="absolute inset-y-0 left-4 hidden w-px bg-transparent sm:block" />
    )}
  </div>
);
