"use client";

import { AlertCircle, Loader2, Terminal } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import type { GithubStats, GithubStatsResponse } from "@/lib/types/github";

const numberFormatter = new Intl.NumberFormat("en-US");
const formatNumber = (value: number) => numberFormatter.format(value);

export const ContributionsSection = () => {
  const [stats, setStats] = useState<GithubStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const githubUsername = process.env.NEXT_PUBLIC_GITHUB_USERNAME;

  const statHighlights = useMemo(() => {
    if (!stats) return [];

    return [
      { label: "Contributions", value: stats.totalContributions },
      { label: "Commits", value: stats.totalCommits },
      { label: "Stars", value: stats.totalStars },
      { label: "Repositories", value: stats.repoCount },
    ];
  }, [stats]);

  useEffect(() => {
    const loadGithubStats = async () => {
      if (!githubUsername) {
        setError("GitHub username is not configured.");
        setIsLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `/api/github/stats?username=${encodeURIComponent(githubUsername)}`,
        );
        const payload = (await response.json()) as GithubStatsResponse;

        if (!response.ok || !payload.data) {
          throw new Error(payload.error || "Unable to load GitHub statistics.");
        }

        setStats(payload.data);
        setError(null);
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "Unable to load GitHub statistics.";
        setError(message);
      } finally {
        setIsLoading(false);
      }
    };

    loadGithubStats();
  }, [githubUsername]);

  return (
    <section className="w-full rounded-2xl border border-[#2d372a] bg-[#1c2b18] p-6 md:p-8">
      <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div className="flex items-center gap-3">
          <Terminal className="h-8 w-8 text-[#53d22d]" />
          <div>
            <h2 className="text-xl font-bold text-white">
              Open Source Contributions
            </h2>
            {stats?.name ? (
              <p className="text-sm text-[#a5b6a0]">
                {stats.name} · @{stats.username}
              </p>
            ) : githubUsername ? (
              <p className="text-sm text-[#a5b6a0]">@{githubUsername}</p>
            ) : null}
          </div>
        </div>
        <Link
          href={githubUsername ? `https://github.com/${githubUsername}` : "#"}
          className="text-sm font-medium text-[#53d22d] hover:underline"
          target="_blank"
          rel="noreferrer noopener"
        >
          View detailed activity →
        </Link>
      </div>

      {isLoading && (
        <div className="flex items-center justify-center gap-2 rounded-xl border border-[#2d372a] bg-[#0f160e] px-4 py-16 text-sm text-[#a5b6a0]">
          <Loader2 className="h-6 w-6 animate-spin text-[#53d22d]" />
          <span>Loading GitHub statistics...</span>
        </div>
      )}

      {error && (
        <div className="flex items-center justify-center gap-2 rounded-xl border border-red-900/50 bg-red-950/60 px-4 py-16 text-sm text-red-100">
          <AlertCircle className="h-6 w-6" />
          <span>{error}</span>
        </div>
      )}

      {!isLoading && !error && stats && (
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
          {statHighlights.map((stat) => (
            <div
              key={stat.label}
              className="group relative overflow-hidden rounded-2xl border border-[#2d372a] bg-gradient-to-br from-[#0f160e] to-[#1a2416] p-6 transition-all duration-300 hover:border-[#53d22d]/50 hover:shadow-lg hover:shadow-[#53d22d]/10 md:p-8"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#53d22d]/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative">
                <p className="mb-3 text-xs font-semibold tracking-wider text-[#8aa484] uppercase md:text-sm">
                  {stat.label}
                </p>
                <p className="text-4xl font-bold text-white transition-colors duration-300 group-hover:text-[#53d22d] md:text-5xl lg:text-6xl">
                  {formatNumber(stat.value)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
