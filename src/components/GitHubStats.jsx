import { useEffect } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { GitFork, Star, Users } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

function AnimatedNumber({ value = 0 }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest).toLocaleString());

  // Animate from 0 to value smoothly
  useEffect(() => {
    const start = 0;
    const end = value ?? 0;
    const duration = 900;
    const startTime = performance.now();
    let frame;
    const tick = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      count.set(start + (end - start) * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [count, value]);

  return <motion.span>{rounded}</motion.span>;
}

const STAT_ITEMS = [
  { key: 'public_repos', label: 'Public Repositories', icon: GitFork },
  { key: 'followers', label: 'Followers', icon: Users },
  { key: 'following', label: 'Following', icon: Star },
];

export default function GitHubStats({ profile, loading = false, compact = false }) {
  return (
    <div className={`grid gap-4 ${compact ? 'sm:grid-cols-3' : 'sm:grid-cols-3'}`}>
      {STAT_ITEMS.map(({ key, label, icon: Icon }, index) => (
        <motion.div
          key={key}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.08 }}
          whileHover={{ y: -4 }}
          className="glass-card flex items-center gap-4 p-5"
        >
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[var(--border-purple)] bg-[var(--purple-soft)] text-[var(--purple-accent)]">
            <Icon size={21} />
          </span>
          <div>
            <div className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              {loading ? (
                <span className="inline-block h-7 w-12 animate-pulse rounded bg-[var(--purple-soft)]" />
              ) : profile ? (
                <AnimatedNumber value={profile[key] ?? 0} />
              ) : (
                '—'
              )}
            </div>
            <p className="text-xs text-[var(--text-secondary)]">{label}</p>
          </div>
        </motion.div>
      ))}
      {!compact && (
        <p className="col-span-full font-mono-lns text-[11px] text-[var(--text-muted)]">
          Live data from GitHub REST API · @{personalInfo.github.username}
        </p>
      )}
    </div>
  );
}
