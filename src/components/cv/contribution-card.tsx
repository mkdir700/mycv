import { ArrowUpRight, FolderGit2, GitFork, Sparkles } from "lucide-react";
import Link from "next/link";

import type { GithubRepository } from "@/lib/types/github";

type ContributionCardProps = {
  repository: GithubRepository;
};

export const ContributionCard = ({ repository }: ContributionCardProps) => (
  <Link
    href={repository.url}
    rel="noopener noreferrer"
    target="_blank"
    className="group flex items-center justify-between rounded-xl border border-transparent bg-[#0f160e] px-4 py-4 transition hover:border-[#2d372a] hover:bg-[#0b130c]"
  >
    <div className="flex items-start gap-4">
      <FolderGit2 className="h-5 w-5 text-slate-500" />
      <div>
        <h4 className="font-bold text-white transition-colors group-hover:text-[#53d22d]">
          {repository.name}
        </h4>
        {repository.description && (
          <p className="text-sm text-[#a5b6a0]">{repository.description}</p>
        )}
        <div className="mt-2 flex items-center gap-4 text-xs font-medium text-[#a5b6a0]">
          <span className="flex items-center gap-1.5">
            <Sparkles className="h-4 w-4" />
            {repository.stars.toLocaleString()}
          </span>
          <span className="flex items-center gap-1.5">
            <GitFork className="h-4 w-4" />
            {repository.forks.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
    <ArrowUpRight className="h-5 w-5 text-slate-600 transition-transform group-hover:translate-x-1" />
  </Link>
);
