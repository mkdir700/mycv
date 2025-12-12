export type GithubRepository = {
  name: string;
  url: string;
  description: string | null;
  stars: number;
  forks: number;
  openIssues: number;
  primaryLanguage: string | null;
};

export type GithubStats = {
  username: string;
  name: string | null;
  totalContributions: number;
  totalCommits: number;
  pullRequests: number;
  issues: number;
  codeReviews: number;
  repoCount: number;
  totalStars: number;
  followers: number;
  following: number;
  topRepositories: GithubRepository[];
};

export type GithubStatsResponse =
  | {
      data: GithubStats;
      error?: undefined;
    }
  | {
      data?: undefined;
      error: string;
    };
