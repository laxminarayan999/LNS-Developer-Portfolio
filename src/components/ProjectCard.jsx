import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, Github, Info, Sparkles, X } from 'lucide-react';

export default function ProjectCard({ project, index = 0, onSound }) {
  const cardRef = useRef(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), { stiffness: 200, damping: 22 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-7, 7]), { stiffness: 200, damping: 22 });

  const handlePointerMove = (event) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((event.clientX - rect.left) / rect.width - 0.5);
    y.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetTilt = () => {
    x.set(0);
    y.set(0);
  };

  const handleAction = (sound = 'click') => onSound?.(sound);

  return (
    <>
      <motion.article
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="glass-card glass-sheen group flex h-full flex-col p-[var(--card-pad,1.25rem)]"
      >
        <div className="relative overflow-hidden rounded-2xl border border-[var(--border-glass)]">
          <img
            src={project.thumbnail}
            alt={`${project.name} visual preview`}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080810]/65 via-transparent to-transparent" />
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-[#C084FC]/40 bg-[#080810]/70 px-2.5 py-1 font-mono-lns text-[10px] tracking-wider text-[#C084FC] backdrop-blur-md">
            <Sparkles size={11} /> {project.category}
          </span>
        </div>

        <div className="mt-5 flex flex-1 flex-col">
          <h3 className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
            {project.name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-[var(--border-purple)] bg-[var(--purple-soft)] px-2.5 py-1 font-mono-lns text-[11px] text-[var(--purple-accent)]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap gap-2 pt-6">
            <a
              href={project.githubUrl || undefined}
              target={project.githubUrl ? '_blank' : undefined}
              rel={project.githubUrl ? 'noopener noreferrer' : undefined}
              onClick={(e) => {
                if (!project.githubUrl) {
                  e.preventDefault();
                  setDetailsOpen(true);
                } else handleAction('click');
              }}
              aria-label={`${project.name} GitHub repository${project.githubUrl ? '' : ' (URL not configured)'}`}
              className={`btn-lns flex-1 text-xs ${project.githubUrl ? 'btn-ghost' : 'opacity-70'}`}
            >
              <Github size={15} /> GitHub
            </a>
            <a
              href={project.liveUrl || undefined}
              target={project.liveUrl ? '_blank' : undefined}
              rel={project.liveUrl ? 'noopener noreferrer' : undefined}
              onClick={(e) => {
                if (!project.liveUrl) {
                  e.preventDefault();
                  setDetailsOpen(true);
                } else handleAction('click');
              }}
              aria-label={`${project.name} live demo${project.liveUrl ? '' : ' (URL not configured)'}`}
              className={`btn-lns flex-1 text-xs ${project.liveUrl ? 'btn-ghost' : 'opacity-70'}`}
            >
              <ExternalLink size={15} /> Live Demo
            </a>
            <button
              type="button"
              onClick={() => {
                handleAction('click');
                setDetailsOpen(true);
              }}
              className="btn-lns btn-primary px-3.5 text-xs"
              aria-label={`View details for ${project.name}`}
            >
              <Info size={15} /> Details
            </button>
          </div>
        </div>
      </motion.article>

      {/* Details modal */}
      <AnimatePresence>
        {detailsOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDetailsOpen(false)}
            className="fixed inset-0 z-[90] grid place-items-center bg-black/70 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={`${project.name} details`}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card max-h-[85vh] w-full max-w-2xl overflow-y-auto p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="section-eyebrow">{project.category}</span>
                  <h3 className="mt-3 font-display text-2xl font-bold">{project.name}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDetailsOpen(false)}
                  className="btn-icon shrink-0"
                  aria-label="Close details"
                >
                  <X size={18} />
                </button>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.description}
              </p>

              <h4 className="mt-6 font-mono-lns text-xs tracking-[0.18em] text-[var(--purple-accent)] uppercase">
                Suggested features (confirm against implementation)
              </h4>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="glass-soft flex items-center gap-2 px-3 py-2 text-sm text-[var(--text-primary)]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--purple-accent)]" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-[var(--border-purple)] bg-[var(--purple-soft)] px-2.5 py-1 font-mono-lns text-[11px] text-[var(--purple-accent)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {project.note && (
                <p className="mt-5 rounded-xl border border-[var(--border-glass)] bg-[var(--bg-glass)] p-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {project.note}
                </p>
              )}

              <div className="mt-6 flex flex-wrap gap-3">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-lns btn-primary text-sm"
                  >
                    <Github size={16} /> View Repository
                  </a>
                ) : (
                  <span className="glass-soft px-3 py-2 font-mono-lns text-xs text-[var(--text-muted)]">
                    GitHub URL: set in src/data/projects.js
                  </span>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-lns btn-ghost text-sm"
                  >
                    <ExternalLink size={16} /> Live Demo
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
