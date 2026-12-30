import { motion } from 'framer-motion';
import {
  BarChart3,
  Brain,
  BrainCircuit,
  Brush,
  Code,
  Code2,
  Coffee,
  Cpu,
  Database,
  GitBranch,
  Github,
  HardDrive,
  Library,
  LineChart,
  NotebookPen,
  PieChart,
  Search,
  SearchCheck,
  Sigma,
  SlidersHorizontal,
  Sparkles,
  Table,
  Table2,
  Terminal,
  Wrench,
} from 'lucide-react';
import { statusLabels } from '../data/skills';

const ICONS = {
  BarChart3,
  Brain,
  BrainCircuit,
  Brush,
  Code,
  Code2,
  Coffee,
  Cpu,
  Database,
  GitBranch,
  Github,
  HardDrive,
  Library,
  LineChart,
  NotebookPen,
  PieChart,
  Search,
  SearchCheck,
  Sigma,
  SlidersHorizontal,
  Sparkles,
  Table,
  Table2,
  Terminal,
  Wrench,
};

export default function SkillCard({ skill, index = 0 }) {
  const Icon = ICONS[skill.icon] || Sparkles;
  const label = statusLabels[skill.status] || 'Learning';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.35) }}
      whileHover={{ y: -5 }}
      data-cursor="hover"
      className="glass-card glass-soft group flex h-full flex-col p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--border-purple)] bg-[var(--purple-soft)] text-[var(--purple-accent)] shadow-[0_0_18px_rgba(139,92,246,0.16)] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
          <Icon size={21} />
        </span>
        <span className="rounded-full border border-[var(--border-glass)] bg-[var(--bg-glass)] px-2.5 py-0.5 font-mono-lns text-[10px] tracking-wider text-[var(--text-muted)]">
          {label}
        </span>
      </div>
      <h3 className="mt-4 font-display text-base font-semibold text-[var(--text-primary)]">
        {skill.name}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
        {skill.description}
      </p>
    </motion.div>
  );
}
