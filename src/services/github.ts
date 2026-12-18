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

