import { GitHubRepo, RateLimitInfo, RepoCommit, RepoData } from '../types/github';
import { detectTechStack } from '../constants/languages';

const CACHE_DURATION_MS = 10 * 60 * 1000; // 10 minutes

export function parseRepoInput(input: string): { owner: string; repo: string } | null {
  if (!input) return null;
  let cleaned = input.trim();

  // Strip git clone url prefix if any
  cleaned = cleaned.replace(/^git@github\.com:/, '');
  cleaned = cleaned.replace(/^https?:\/\/github\.com\//, '');
  cleaned = cleaned.replace(/\.git$/, '');
  cleaned = cleaned.replace(/\/+$/, '');

  const parts = cleaned.split('/').filter(Boolean);
  if (parts.length >= 2) {
    return {
      owner: parts[0].trim(),
      repo: parts[1].trim(),
    };
  }

  return null;
}

let latestRateLimit: RateLimitInfo = {
  limit: 60,
  remaining: 60,
  reset: Math.floor(Date.now() / 1000) + 3600,
};

export function getLatestRateLimit(): RateLimitInfo {
  return latestRateLimit;
}

function updateRateLimitFromHeaders(headers: Headers) {
  const limitHeader = headers.get('x-ratelimit-limit');
  const remainingHeader = headers.get('x-ratelimit-remaining');
  const resetHeader = headers.get('x-ratelimit-reset');

  if (limitHeader && remainingHeader && resetHeader) {
    latestRateLimit = {
      limit: parseInt(limitHeader, 10),
      remaining: parseInt(remainingHeader, 10),
      reset: parseInt(resetHeader, 10),
    };
  }
}

export async function fetchGitHubRepoData(
  owner: string,
  repo: string,
  token?: string
): Promise<RepoData> {
  const cacheKey = `gitshowcase_v1_${owner.toLowerCase()}_${repo.toLowerCase()}`;

  // Check sessionStorage cache
  try {
    const cached = sessionStorage.getItem(cacheKey);
    if (cached) {
      const parsed: RepoData = JSON.parse(cached);
      if (Date.now() - parsed.fetchedAt < CACHE_DURATION_MS) {
        return parsed;
      }
    }
  } catch {
    // SessionStorage disabled or quota exceeded, proceed to network
  }

  const headers: Record<string, string> = {
    Accept: 'application/vnd.github.v3+json',
  };

  const trimmedToken = token?.trim();
  if (trimmedToken) {
    headers.Authorization = `Bearer ${trimmedToken}`;
  }

  // 1. Fetch main repo details
  const repoRes = await fetch(`https://api.github.com/repos/${owner}/${repo}`, { headers });
  updateRateLimitFromHeaders(repoRes.headers);

  if (!repoRes.ok) {
    if (repoRes.status === 404) {
      throw new Error(`Repository "${owner}/${repo}" was not found. Please verify the name and ensure it is public.`);
    }
    if (repoRes.status === 403) {
      const resetDate = new Date(latestRateLimit.reset * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      throw new Error(`GitHub API rate limit exceeded. Resets around ${resetDate}. Provide a GitHub Personal Access Token (PAT) below to increase your rate limit to 5,000 requests/hour.`);
    }
    throw new Error(`GitHub API error (${repoRes.status}): ${repoRes.statusText}`);
  }

  const repoData: GitHubRepo = await repoRes.json();

  // 2. Fetch languages and recent commits in parallel with graceful error tolerance
  const [languagesResult, commitsResult] = await Promise.allSettled([
    fetch(`https://api.github.com/repos/${owner}/${repo}/languages`, { headers }).then(async (r) => {
      updateRateLimitFromHeaders(r.headers);
      return r.ok ? ((await r.json()) as Record<string, number>) : {};
    }),
    fetch(`https://api.github.com/repos/${owner}/${repo}/commits?per_page=14`, { headers }).then(async (r) => {
      updateRateLimitFromHeaders(r.headers);
      return r.ok ? ((await r.json()) as RepoCommit[]) : [];
    }),
  ]);

  const languages: Record<string, number> = languagesResult.status === 'fulfilled' ? languagesResult.value : {};
  const commits: RepoCommit[] = commitsResult.status === 'fulfilled' ? commitsResult.value : [];

  const detectedStack = detectTechStack(repoData.topics || [], languages);

  const fullData: RepoData = {
    repo: repoData,
    languages,
    commits,
    detectedStack,
    fetchedAt: Date.now(),
  };

  // Cache in sessionStorage
  try {
    sessionStorage.setItem(cacheKey, JSON.stringify(fullData));
  } catch {
    // Ignore storage quota errors
  }

  return fullData;
}

// Utility: format counts with clean metric suffixes (k, M)
export function formatMetricNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
  }
  return num.toLocaleString();
}

// Utility: relative time format (e.g. "3 hours ago", "yesterday", "2 weeks ago")
export function formatRelativeDate(isoDateString: string): string {
  const date = new Date(isoDateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) return 'just now';
  const minutes = Math.floor(diffInSeconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return 'yesterday';
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  const years = Math.floor(days / 365);
  return `${years}y ago`;
}
