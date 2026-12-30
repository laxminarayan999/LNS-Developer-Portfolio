import { personalInfo } from '../data/personalInfo.js';

const API_BASE = 'https://api.github.com';
const username = import.meta.env.VITE_GITHUB_USERNAME || personalInfo.github.username;
const token = import.meta.env.VITE_GITHUB_TOKEN || '';

async function githubFetch(path, signal) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_BASE}${path}`, { headers, signal });
  const remaining = Number(response.headers.get('X-RateLimit-Remaining') ?? 'NaN');

  if (response.status === 403 && remaining === 0) {
    const reset = response.headers.get('X-RateLimit-Reset');
    const resetText = reset
      ? ` Try again after ${new Date(Number(reset) * 1000).toLocaleTimeString()}.`
      : ' Please try again later.';
    throw new Error(`GitHub API rate limit reached.${resetText}`);
  }

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(`GitHub user "${username}" was not found. Check personalInfo.js.`);
    }
    throw new Error(`GitHub API returned HTTP ${response.status}.`);
  }

  return { data: await response.json(), rateLimitRemaining: Number.isNaN(remaining) ? null : remaining };
}

export async function fetchGitHubProfile(signal) {
  return githubFetch(`/users/${encodeURIComponent(username)}`, signal);
}

export async function fetchGitHubRepos(signal) {
  const result = await githubFetch(
    `/users/${encodeURIComponent(username)}/repos?type=owner&sort=updated&per_page=100`,
    signal
  );
  // Exclude forks from language distribution so it reflects original work, but keep all public repos visible.
  return { ...result, data: Array.isArray(result.data) ? result.data : [] };
}

export async function fetchPublicEvents(signal) {
  try {
    const result = await githubFetch(
      `/users/${encodeURIComponent(username)}/events/public?per_page=30`,
      signal
    );
    return Array.isArray(result.data) ? result.data : [];
  } catch {
    // Events are optional enrichment; never fail the whole dashboard.
    return [];
  }
}

export function computeLanguageStats(repos) {
  const ownRepos = Array.isArray(repos) ? repos.filter((repo) => !repo.fork) : [];
  const counts = {};
  for (const repo of ownRepos) {
    if (repo.language) counts[repo.language] = (counts[repo.language] || 0) + 1;
  }
  const total = Object.values(counts).reduce((sum, n) => sum + n, 0);
  return Object.entries(counts)
    .map(([name, count]) => ({
      name,
      count,
      percentage: total ? Math.round((count / total) * 100) : 0,
    }))
    .sort((a, b) => b.count - a.count);
}

export function getRecentActivity(repos, events) {
  const items = [];
  for (const repo of (Array.isArray(repos) ? repos : []).slice(0, 8)) {
    if (repo.pushed_at || repo.updated_at) {
      items.push({
        id: `repo-${repo.id}`,
        type: 'repository',
        title: repo.name,
        detail: 'Repository updated',
        date: repo.pushed_at || repo.updated_at,
        url: repo.html_url,
      });
    }
  }
  for (const event of (Array.isArray(events) ? events : []).slice(0, 10)) {
    items.push({
      id: `event-${event.id}`,
      type: 'event',
      title: event.repo?.name || username,
      detail: describeEvent(event),
      date: event.created_at,
      url: event.repo?.name
        ? `https://github.com/${event.repo.name}`
        : personalInfo.github.url,
    });
  }
  return items
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 10);
}

function describeEvent(event) {
  switch (event.type) {
    case 'PushEvent':
      return `Pushed ${event.payload?.commits?.length || 0} commit(s)`;
    case 'CreateEvent':
      return `Created ${event.payload?.ref_type || 'repository'}`;
    case 'WatchEvent':
      return 'Starred a repository';
    case 'ForkEvent':
      return 'Forked a repository';
    case 'IssuesEvent':
      return `${event.payload?.action || 'Updated'} an issue`;
    case 'PullRequestEvent':
      return `${event.payload?.action || 'Updated'} a pull request`;
    default:
      return event.type.replace(/Event$/, ' activity');
  }
}

export const githubUsername = username;
