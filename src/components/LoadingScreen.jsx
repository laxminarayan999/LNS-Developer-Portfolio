import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/personalInfo';

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 100}%`,
  size: 2 + (i % 3),
  delay: (i % 6) * 0.18,
}));

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setProgress(100);
      const timer = setTimeout(() => onComplete?.(), 180);
      return () => clearTimeout(timer);
    }

    let current = 0;
    const interval = setInterval(() => {
      current = Math.min(100, current + Math.max(5, Math.round((100 - current) * 0.18)));
      setProgress(current);
      if (current >= 100) {
        clearInterval(interval);
        setTimeout(() => onComplete?.(), 240);
      }
    }, 55);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label="Initializing portfolio"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(8px)' }}
      transition={{ duration: 0.55, ease: 'easeInOut' }}
      className="fixed inset-0 z-[120] grid place-items-center overflow-hidden bg-[#080810]"
    >
      {/* Subtle ambient particles */}
      <div className="absolute inset-0" aria-hidden="true">
        {PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full bg-[#A855F7]"
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
            animate={{ opacity: [0.15, 0.9, 0.15], y: [0, -18, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: p.delay }}
          />
        ))}
        <div className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8B5CF6]/20 blur-[90px]" />
      </div>

      <div className="relative z-10 flex w-[min(90vw,420px)] flex-col items-center">
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.45 }}
          className="animate-pulse-glow font-display text-6xl font-bold tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#C084FC] to-[#8B5CF6] sm:text-7xl"
        >
          {personalInfo.brandName}
        </motion.div>
        <p className="mt-5 font-mono-lns text-xs tracking-[0.26em] text-[#C084FC]">
          INITIALIZING PORTFOLIO...
        </p>

        <div className="mt-7 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#A855F7] to-[#C084FC] shadow-[0_0_16px_#A855F7]"
            animate={{ width: `${progress}%` }}
            transition={{ ease: 'easeOut', duration: 0.12 }}
          />
        </div>
        <div className="mt-3 flex w-full justify-between font-mono-lns text-[11px] text-[#A1A1AA]">
          <span>LOADING ASSETS</span>
          <span>{progress}%</span>
        </div>
      </div>
    </motion.div>
  );
}
