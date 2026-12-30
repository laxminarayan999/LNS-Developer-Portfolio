import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';

const KEY = 'lns-sound-enabled';
const EVENT = 'lns-sound-change';

export default function SoundToggle({ onToggle }) {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(KEY);
      if (saved !== null) setEnabled(saved !== 'false');
    } catch {
      // ignore
    }
    const listener = (event) => setEnabled(event.detail);
    window.addEventListener(EVENT, listener);
    return () => window.removeEventListener(EVENT, listener);
  }, []);

  return (
    <motion.button
      type="button"
      className="btn-icon"
      onClick={() => onToggle?.()}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      aria-label={enabled ? 'Mute clicking sounds' : 'Unmute clicking sounds'}
      title={enabled ? 'Sound on — click to mute' : 'Sound muted — click to unmute'}
    >
      {enabled ? (
        <Volume2 size={18} className="text-[var(--purple-accent)]" />
      ) : (
        <VolumeX size={18} className="text-[var(--text-muted)]" />
      )}
    </motion.button>
  );
}
