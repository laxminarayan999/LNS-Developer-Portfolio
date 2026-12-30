import { motion } from 'framer-motion';

export default function PageHeader({ eyebrow, title, highlight, subtitle }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="page-top mx-auto max-w-3xl text-center"
    >
      <span className="section-eyebrow">{eyebrow}</span>
      <h1 className="section-title mt-5">
        {title} {highlight && <span className="gradient-text">{highlight}</span>}
      </h1>
      {subtitle && <p className="section-subtitle mx-auto mt-4">{subtitle}</p>}
      <div className="mx-auto mt-7 h-px w-24 bg-gradient-to-r from-transparent via-[var(--purple-neon)] to-transparent" />
    </motion.header>
  );
}
