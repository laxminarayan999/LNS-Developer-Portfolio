import { Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';
import { useThemeSync } from '../hooks/useTheme';

export default function ThemeToggle({ onToggle }) {
  const theme = useThemeSync();
  const isDark = theme === 'dark';

  const handleClick = () => {
    // Play sound first (when enabled) before state change switches theme.
    onToggle?.();
  };

  return (
    <motion.button
      type="button"
      className="btn-icon"
      onClick={handleClick}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <motion.span
        key={theme}
        initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
      >
        {isDark ? <Sun size={18} className="text-[var(--purple-accent)]" /> : <Moon size={18} className="text-[var(--purple-primary)]" />}
      </motion.span>
    </motion.button>
  );
}
