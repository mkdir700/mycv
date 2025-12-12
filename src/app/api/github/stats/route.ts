import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { env } from "@/env.mjs";
import type {
  GithubRepository,
  GithubStats,
  GithubStatsResponse,
} from "@/lib/types/github";

const querySchema = z.object({
  username: z.string().min(1, "GitHub username is required"),
});

type GithubGraphqlResponse = {
  data?: {
    user: {
      login: string;
      name: string | null;
      followers: { totalCount: number };
      following: { totalCount: number };
      contributionsCollection: {
        contributionCalendar: { totalContributions: number };
        commitContributionsByRepository: {
          contributions: { totalCount: number };
        }[];
        pullRequestContributions: { totalCount: number };
        issueContributions: { totalCount: number };
        pullRequestReviewContributions: { totalCount: number };
      };
      repositories: {
        totalCount: number;
      };
      pinnedItems: {
        nodes: {
          nameWithOwner: string;
          description: string | null;
          url: string;
          stargazerCount: number;
          forkCount: number;
          issues: { totalCount: number };
          primaryLanguage: { name: string } | null;
        }[];
      };
    } | null;
  };
  errors?: { message: string }[];
};

const GITHUB_GRAPHQL_ENDPOINT = "https://api.github.com/graphql";
const PINNED_ITEMS_LIMIT = 6;

const githubStatsQuery = `
  query UserGithubStats($login: String!, $pinnedLimit: Int!) {
    user(login: $login) {
      login
      name
      followers {
        totalCount
      }
      following {
        totalCount
      }
      contributionsCollection {
        contributionCalendar {
          totalContributions
        }
        commitContributionsByRepository(maxRepositories: 100) {
          contributions {
            totalCount
          }
        }
        pullRequestContributions {
          totalCount
        }
        issueContributions {
          totalCount
        }
        pullRequestReviewContributions {
          totalCount
        }
      }
      repositories(
        ownerAffiliations: OWNER
        isFork: false
        privacy: PUBLIC
      ) {
        totalCount
      }
      pinnedItems(first: $pinnedLimit, types: REPOSITORY) {
        nodes {
          ... on Repository {
            nameWithOwner
            description
            url
            stargazerCount
            forkCount
            issues(states: OPEN) {
              totalCount
            }
            primaryLanguage {
              name
            }
          }
        }
      }
    }
  }
`;

const buildGithubStats = (data: GithubGraphqlResponse["data"]): GithubStats => {
  const user = data?.user;

  if (!user) {
    throw new Error("GitHub user not found.");
  }

  const commitContributions =
    user.contributionsCollection.commitContributionsByRepository || [];

  const totalCommits = commitContributions
    .map((repo) => repo.contributions.totalCount)
    .reduce((total, count) => total + count, 0);

  const pinnedRepositories: GithubRepository[] = (
    user.pinnedItems.nodes || []
  ).map((repo) => ({
    name: repo.nameWithOwner,
    url: repo.url,
    description: repo.description,
    stars: repo.stargazerCount,
    forks: repo.forkCount,
    openIssues: repo.issues.totalCount,
    primaryLanguage: repo.primaryLanguage?.name ?? null,
  }));

  const totalStars = pinnedRepositories.reduce(
    (total, repo) => total + repo.stars,
    0,
  );

  return {
    username: user.login,
    name: user.name,
    totalContributions:
      user.contributionsCollection.contributionCalendar.totalContributions,
    totalCommits,
    pullRequests:
      user.contributionsCollection.pullRequestContributions.totalCount,
    issues: user.contributionsCollection.issueContributions.totalCount,
    codeReviews:
      user.contributionsCollection.pullRequestReviewContributions.totalCount,
    repoCount: user.repositories.totalCount,
    totalStars,
    followers: user.followers.totalCount,
    following: user.following.totalCount,
    topRepositories: pinnedRepositories,
  };
};

const responseWithError = (
  message: string,
  status = 500,
): NextResponse<GithubStatsResponse> =>
  NextResponse.json({ error: message }, { status });

export const GET = async (
  req: NextRequest,
): Promise<NextResponse<GithubStatsResponse>> => {
  const searchParams = Object.fromEntries(
    new URL(req.url).searchParams.entries(),
  );
  const parsedParams = querySchema.safeParse(searchParams);

  if (!parsedParams.success) {
    return responseWithError(parsedParams.error.issues[0].message, 400);
  }

  if (!env.GITHUB_ACCESS_TOKEN) {
    return responseWithError("GitHub access token is not configured.", 500);
  }

  try {
    const githubResponse = await fetch(GITHUB_GRAPHQL_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.GITHUB_ACCESS_TOKEN}`,
        "Content-Type": "application/json",
        "User-Agent": "mycv-github-stats",
      },
      body: JSON.stringify({
        query: githubStatsQuery,
        variables: {
          login: parsedParams.data.username,
          pinnedLimit: PINNED_ITEMS_LIMIT,
        },
      }),
      cache: "no-store",
    });

    if (!githubResponse.ok) {
      return responseWithError(
        "Failed to reach GitHub. Please try again later.",
        502,
      );
    }

    const payload = (await githubResponse.json()) as GithubGraphqlResponse;

    if (payload.errors?.length) {
      return responseWithError(
        payload.errors[0]?.message ?? "Unknown GitHub error",
        404,
      );
    }

    const stats = buildGithubStats(payload.data);

    return NextResponse.json({ data: stats });
  } catch (error) {
    console.error(error);
    return responseWithError(
      "Unexpected error while fetching GitHub data.",
      500,
    );
  }
};
