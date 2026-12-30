import { useCallback, useEffect, useState } from 'react';
import {
  computeLanguageStats,
  fetchGitHubProfile,
  fetchGitHubRepos,
  fetchPublicEvents,
  getRecentActivity,
} from '../services/githubService.js';

export function useGitHub() {
  const [state, setState] = useState({
    profile: null,
    repos: [],
    languages: [],
    activity: [],
    loading: true,
    error: null,
    rateLimitRemaining: null,
  });

  const load = useCallback(async (signal) => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const [profileResult, repoResult, events] = await Promise.all([
        fetchGitHubProfile(signal),
        fetchGitHubRepos(signal),
        fetchPublicEvents(signal),
      ]);
      if (signal?.aborted) return;
      setState({
        profile: profileResult.data,
        repos: repoResult.data,
        languages: computeLanguageStats(repoResult.data),
        activity: getRecentActivity(repoResult.data, events),
        loading: false,
        error: null,
        rateLimitRemaining: repoResult.rateLimitRemaining ?? profileResult.rateLimitRemaining,
      });
    } catch (error) {
      if (error.name === 'AbortError' || signal?.aborted) return;
      setState((prev) => ({
        ...prev,
        loading: false,
        error: error.message || 'Unable to load GitHub data.',
      }));
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load]);

  return { ...state, refetch: () => load() };
}

export default useGitHub;
