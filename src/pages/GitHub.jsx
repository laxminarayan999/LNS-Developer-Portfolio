import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowUpRight,
  CalendarDays,
  Code2,
  ExternalLink,
  GitFork,
  RefreshCw,
  Star,
} from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { personalInfo } from '../data/personalInfo';
import PageHeader from '../components/PageHeader';
import GlassCard from '../components/GlassCard';
import GitHubStats from '../components/GitHubStats';
import useGitHub from '../hooks/useGitHub';

const CHART_COLORS = ['#8B5CF6', '#A855F7', '#C084FC', '#7C3AED', '#6D28D9', '#D8B4FE', '#9333EA'];

function relativeTime(dateString) {
  if (!dateString) return '';
  const diff = Date.now() - new Date(dateString).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(dateString).toLocaleDateString();
}

export default function GitHub({ onSound }) {
  const { profile, repos, languages, activity, loading, error, rateLimitRemaining, refetch } =
    useGitHub();
  const [showAllRepos, setShowAllRepos] = useState(false);

  const sortedRepos = useMemo(
    () =>
      [...repos].sort(
        (a, b) => new Date(b.pushed_at || b.updated_at) - new Date(a.pushed_at || a.updated_at)
      ),
    [repos]
  );
  const visibleRepos = showAllRepos ? sortedRepos : sortedRepos.slice(0, 6);

  return (
    <div className="container-lns section-pad">
      <PageHeader
        eyebrow="GitHub Dashboard"
        title="Live activity from"
        highlight={`@${personalInfo.github.username}`}
        subtitle="Real public data fetched directly from the GitHub REST API. No statistics are fabricated — loading, missing data, and rate limits are handled gracefully."
      />

      {/* Profile header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mt-12"
      >
        <GlassCard className="flex flex-col items-start gap-6 p-6 sm:flex-row sm:items-center sm:p-8" hover={false}>
          <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-[var(--border-purple)] bg-[var(--bg-secondary)] shadow-[0_0_28px_rgba(139,92,246,0.25)]">
            {profile?.avatar_url ? (
              <img
                src={profile.avatar_url}
                alt={`GitHub avatar for ${personalInfo.github.username}`}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="grid h-full w-full place-items-center font-display text-2xl font-bold text-[var(--purple-accent)]">
                {personalInfo.brandName}
              </div>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-mono-lns text-xs tracking-wider text-[var(--purple-accent)]">
              GITHUB PROFILE
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold">
              {profile?.name || personalInfo.fullName}
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {profile?.bio || `@${personalInfo.github.username}`}
            </p>
            <div className="mt-3 flex flex-wrap gap-4 font-mono-lns text-xs text-[var(--text-muted)]">
              {profile?.location && <span>📍 {profile.location}</span>}
              {profile?.public_repos != null && <span>{profile.public_repos} public repos</span>}
              {rateLimitRemaining != null && <span>API remaining: {rateLimitRemaining}</span>}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={personalInfo.github.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onSound?.('click')}
              className="btn-lns btn-primary text-sm"
            >
              View GitHub Profile <ArrowUpRight size={16} />
            </a>
            <button
              type="button"
              onClick={() => {
                onSound?.('click');
                refetch();
              }}
              className="btn-lns btn-ghost text-sm"
              aria-label="Refresh GitHub data"
            >
              <RefreshCw size={15} className={loading ? 'animate-spin' : ''} /> Refresh
            </button>
          </div>
        </GlassCard>
      </motion.div>

      {/* Error state */}
      {error && (
        <GlassCard className="mt-6 flex items-start gap-3 border-[#F87171]/40 p-5" hover={false}>
          <AlertTriangle size={20} className="mt-0.5 shrink-0 text-[#F87171]" />
          <div>
            <h3 className="font-semibold text-[var(--text-primary)]">Could not load GitHub data</h3>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">{error}</p>
            <p className="mt-2 text-xs text-[var(--text-muted)]">
              You can still visit the profile directly at {personalInfo.github.url}.
            </p>
          </div>
        </GlassCard>
      )}

      {/* Stats */}
      <div className="mt-8">
        <GitHubStats profile={profile} loading={loading} />
      </div>

      {/* Charts + activity */}
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <GlassCard className="p-6" hover={false}>
          <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
            <Code2 size={18} className="text-[var(--purple-accent)]" /> Language Distribution
          </h3>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Based on programming languages of public non-fork repositories.
          </p>
          {loading ? (
            <div className="grid h-[260px] place-items-center">
              <span className="h-40 w-40 animate-pulse rounded-full border-8 border-[var(--purple-soft)]" />
            </div>
          ) : languages.length > 0 ? (
            <div className="mt-4 grid items-center gap-4 sm:grid-cols-[1fr_1fr]">
              <div className="h-[220px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={languages}
                      dataKey="count"
                      nameKey="name"
                      innerRadius={52}
                      outerRadius={84}
                      paddingAngle={3}
                      stroke="none"
                    >
                      {languages.map((entry, index) => (
                        <Cell key={entry.name} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        background: 'var(--bg-glass-strong)',
                        border: '1px solid var(--border-purple)',
                        borderRadius: 12,
                        color: 'var(--text-primary)',
                        fontSize: 12,
                      }}
                      formatter={(value, name) => [`${value} repo(s)`, name]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <ul className="space-y-2">
                {languages.map((lang, index) => (
                  <li key={lang.name} className="flex items-center justify-between gap-2 text-sm">
                    <span className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ background: CHART_COLORS[index % CHART_COLORS.length] }}
                      />
                      {lang.name}
                    </span>
                    <span className="font-mono-lns text-xs text-[var(--text-muted)]">
                      {lang.count} · {lang.percentage}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="mt-8 text-sm text-[var(--text-muted)]">
              No language data available from public repositories yet.
            </p>
          )}
        </GlassCard>

        {/* Real public activity / contribution timeline */}
        <GlassCard className="p-6" hover={false}>
          <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
            <CalendarDays size={18} className="text-[var(--purple-accent)]" /> Contribution Activity
          </h3>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Real public events and recently updated repositories from the GitHub API.
          </p>
          {loading ? (
            <div className="mt-6 space-y-3">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="h-12 animate-pulse rounded-xl bg-[var(--purple-soft)]" />
              ))}
            </div>
          ) : activity.length > 0 ? (
            <ul className="mt-5 max-h-[260px] space-y-2.5 overflow-y-auto pr-1">
              {activity.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => onSound?.('click')}
                    className="glass-soft flex items-center justify-between gap-3 px-3.5 py-2.5 transition-colors hover:border-[var(--border-purple)]"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{item.title}</p>
                      <p className="truncate font-mono-lns text-[11px] text-[var(--text-muted)]">
                        {item.detail}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono-lns text-[10px] text-[var(--purple-accent)]">
                      {relativeTime(item.date)}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-8 text-sm text-[var(--text-muted)]">
              No recent public activity is available right now.
            </p>
          )}
        </GlassCard>
      </div>

      {/* Repository cards */}
      <section className="mt-12" aria-labelledby="repos-heading">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="repos-heading" className="font-display text-2xl font-bold">
              Public <span className="gradient-text">repositories</span>
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Sorted by most recently updated · {repos.length} total
            </p>
          </div>
          {sortedRepos.length > 6 && (
            <button
              type="button"
              onClick={() => {
                onSound?.('click');
                setShowAllRepos((prev) => !prev);
              }}
              className="btn-lns btn-ghost text-xs"
            >
              {showAllRepos ? 'Show fewer' : `Show all ${sortedRepos.length}`}
            </button>
          )}
        </div>

        {loading ? (
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="glass-card h-44 animate-pulse p-5" />
            ))}
          </div>
        ) : visibleRepos.length > 0 ? (
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visibleRepos.map((repo, index) => (
              <motion.a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onSound?.('click')}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
                whileHover={{ y: -4 }}
                className="glass-card flex h-full flex-col p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="flex items-center gap-1.5 font-display text-base font-semibold text-[var(--purple-accent)]">
                    <GitFork size={15} /> <span className="break-all">{repo.name}</span>
                  </h3>
                  <ExternalLink size={15} className="shrink-0 text-[var(--text-muted)]" />
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {repo.description || 'No description provided on GitHub.'}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3 font-mono-lns text-[11px] text-[var(--text-muted)]">
                  {repo.language && (
                    <span className="flex items-center gap-1.5 text-[var(--text-primary)]">
                      <span className="h-2 w-2 rounded-full bg-[var(--purple-neon)]" />
                      {repo.language}
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <Star size={12} /> {repo.stargazers_count}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork size={12} /> {repo.forks_count}
                  </span>
                  <span className="ml-auto">{relativeTime(repo.pushed_at || repo.updated_at)}</span>
                </div>
              </motion.a>
            ))}
          </div>
        ) : (
          !error && (
            <p className="glass-soft mt-6 p-6 text-sm text-[var(--text-secondary)]">
              No public repositories found for this account.
            </p>
          )
        )}
      </section>
    </div>
  );
}
