import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Info, Layers } from 'lucide-react';
import { projectCategories, projects } from '../data/projects';
import PageHeader from '../components/PageHeader';
import ProjectCard from '../components/ProjectCard';
import GlassCard from '../components/GlassCard';

export default function Projects({ onSound }) {
  const [category, setCategory] = useState('All');

  const visible = useMemo(
    () => (category === 'All' ? projects : projects.filter((p) => p.category === category)),
    [category]
  );

  return (
    <div className="container-lns section-pad">
      <PageHeader
        eyebrow="Projects"
        title="Practical software"
        highlight="solutions"
        subtitle="Two projects focused on organizing real-world records and simplifying everyday workflows. Project technologies, links, and feature confirmations are editable placeholders until verified against the actual implementation."
      />

      {/* Filters */}
      <div className="mt-10 flex flex-wrap justify-center gap-2.5">
        {projectCategories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => {
              onSound?.('click');
              setCategory(item);
            }}
            className={`rounded-xl px-4 py-2 text-sm font-medium transition-all ${
              category === item
                ? 'btn-primary border border-[var(--border-purple)]'
                : 'glass-soft text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <Layers size={14} /> {item}
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={category}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.28 }}
          className="mt-10 grid gap-7 lg:grid-cols-2"
        >
          {visible.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} onSound={onSound} />
          ))}
        </motion.div>
      </AnimatePresence>

      <GlassCard className="mt-12 flex items-start gap-3 p-5 sm:p-6" hover={false}>
        <Info size={19} className="mt-0.5 shrink-0 text-[var(--purple-accent)]" />
        <div className="text-sm leading-relaxed text-[var(--text-secondary)]">
          <strong className="text-[var(--text-primary)]">Editable project placeholders:</strong>{' '}
          Technology tags, suggested feature lists, GitHub repository URLs, and live demo URLs in{' '}
          <code className="font-mono-lns text-[var(--purple-accent)]">src/data/projects.js</code>{' '}
          are placeholders. Update them with your actual implementation details so nothing is
          overstated.
        </div>
      </GlassCard>
    </div>
  );
}
