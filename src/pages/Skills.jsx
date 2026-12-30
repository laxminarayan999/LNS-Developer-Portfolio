import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Layers, Sparkles } from 'lucide-react';
import { skillCategories } from '../data/skills';
import PageHeader from '../components/PageHeader';
import SkillCard from '../components/SkillCard';
import GlassCard from '../components/GlassCard';

export default function Skills({ onSound }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleCategories = useMemo(
    () =>
      activeCategory === 'all'
        ? skillCategories
        : skillCategories.filter((category) => category.id === activeCategory),
    [activeCategory]
  );

  const totalSkills = useMemo(
    () => skillCategories.reduce((sum, category) => sum + category.skills.length, 0),
    []
  );

  return (
    <div className="container-lns section-pad">
      <PageHeader
        eyebrow="Skills Dashboard"
        title="Learning, building,"
        highlight="evolving"
        subtitle="An interactive overview of my programming languages, database knowledge, Python data science libraries, and development tools. These represent my learning and working interests, not expert-level claims."
      />

      {/* Summary panels */}
      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        <GlassCard className="p-5">
          <p className="font-mono-lns text-xs tracking-wider text-[var(--purple-accent)]">
            CATEGORIES
          </p>
          <p className="mt-2 font-display text-3xl font-bold">{skillCategories.length}</p>
        </GlassCard>
        <GlassCard className="p-5">
          <p className="font-mono-lns text-xs tracking-wider text-[var(--purple-accent)]">
            SKILLS &amp; TOOLS
          </p>
          <p className="mt-2 font-display text-3xl font-bold">{totalSkills}</p>
        </GlassCard>
        <GlassCard className="p-5">
          <p className="font-mono-lns text-xs tracking-wider text-[var(--purple-accent)]">
            MINDSET
          </p>
          <p className="mt-2 font-display text-xl font-bold">Continuous Learner</p>
        </GlassCard>
      </div>

      {/* Category filters */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5" role="tablist" aria-label="Skill categories">
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === 'all'}
          onClick={() => {
            onSound?.('click');
            setActiveCategory('all');
          }}
          className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
            activeCategory === 'all'
              ? 'btn-primary border border-[var(--border-purple)]'
              : 'glass-soft text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <span className="inline-flex items-center gap-2">
            <Layers size={15} /> All Skills
          </span>
        </button>
        {skillCategories.map((category) => (
          <button
            key={category.id}
            type="button"
            role="tab"
            aria-selected={activeCategory === category.id}
            onClick={() => {
              onSound?.('click');
              setActiveCategory(category.id);
            }}
            className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
              activeCategory === category.id
                ? 'btn-primary border border-[var(--border-purple)]'
                : 'glass-soft text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {category.title}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
          className="mt-12 space-y-12"
        >
          {visibleCategories.map((category) => (
            <section key={category.id} aria-labelledby={`skills-${category.id}`}>
              <div className="flex flex-wrap items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--border-purple)] bg-[var(--purple-soft)] text-[var(--purple-accent)]">
                  <Sparkles size={18} />
                </span>
                <div>
                  <h2 id={`skills-${category.id}`} className="font-display text-2xl font-bold">
                    {category.title}
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)]">{category.subtitle}</p>
                </div>
                <span className="ml-auto font-mono-lns text-xs text-[var(--text-muted)]">
                  {category.skills.length} ITEMS
                </span>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {category.skills.map((skill, index) => (
                  <SkillCard key={skill.name} skill={skill} index={index} />
                ))}
              </div>
            </section>
          ))}
        </motion.div>
      </AnimatePresence>

      <p className="mt-12 text-center font-mono-lns text-xs text-[var(--text-muted)]">
        Edit src/data/skills.js to add, remove, or update skills at any time.
      </p>
    </div>
  );
}
