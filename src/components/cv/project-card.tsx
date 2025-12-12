import { Code2, ExternalLink } from "lucide-react";
import Link from "next/link";

import type { Project } from "@/lib/types/cv";

type ProjectCardProps = {
  project: Project;
};

export const ProjectCard = ({ project }: ProjectCardProps) => (
  <div className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all hover:-translate-y-1 hover:shadow-xl dark:border-[#2d372a] dark:bg-[#1c2b18]">
    <div className="relative h-48 overflow-hidden bg-gray-200 dark:bg-[#2d372a]">
      <div
        className={`absolute inset-0 bg-gradient-to-br ${project.imageGradient} opacity-80 transition-transform duration-500 group-hover:scale-110 group-hover:opacity-100`}
      />
      <div className="absolute top-4 right-4 flex gap-2">
        {project.links.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="rounded-full bg-black/50 p-2 text-white backdrop-blur-sm transition hover:bg-black/80"
          >
            {link.label === "Code" ? (
              <Code2 className="h-4 w-4" />
            ) : (
              <ExternalLink className="h-4 w-4" />
            )}
          </Link>
        ))}
      </div>
    </div>
    <div className="flex flex-1 flex-col p-6">
      <h3 className="mb-2 text-xl font-bold transition-colors group-hover:text-[#53d22d]">
        {project.title}
      </h3>
      <p className="mb-4 flex-1 text-sm text-slate-600 dark:text-gray-400">
        {project.description}
      </p>
      <div className="mt-auto flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-[#53d22d]/30 bg-[#53d22d]/10 px-3 py-1 text-xs font-semibold text-[#2d372a] dark:text-[#53d22d]"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  </div>
);
