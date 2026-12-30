import { useCallback, useEffect, useRef, useState } from 'react';
import { assetPath } from '../utils/assetPath.js';

const STORAGE_KEY = 'lns-sound-enabled';
const EVENT_NAME = 'lns-sound-change';

const SOUND_FILES = {
  click: assetPath('sounds/click.wav'),
  nav: assetPath('sounds/nav.wav'),
  theme: assetPath('sounds/theme.wav'),
  terminal: assetPath('sounds/terminal.wav'),
};

function getInitialEnabled() {
  if (typeof window === 'undefined') return true;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'false') return false;
    if (saved === 'true') return true;
  } catch {
    // Storage unavailable.
  }
  return true;
}

/**
 * Subtle UI sound effects. Audio objects are created lazily on the first
 * user gesture, so there is never automatic audio playback.
 */
export function useSound() {
  const [enabled, setEnabledState] = useState(getInitialEnabled);
  const audioCache = useRef({});

  useEffect(() => {
    const handler = (event) => setEnabledState(event.detail);
    window.addEventListener(EVENT_NAME, handler);
    return () => window.removeEventListener(EVENT_NAME, handler);
  }, []);

  const persist = useCallback((value) => {
    setEnabledState(value);
    try {
      window.localStorage.setItem(STORAGE_KEY, String(value));
    } catch {
      // Ignore storage failures.
    }
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: value }));
  }, []);

  const toggleSound = useCallback(() => {
    const next = !enabled;
    persist(next);
    // Provide immediate non-audible confirmation when muting; play click when unmuting.
    if (next) {
      const audio = audioCache.current.click ?? new Audio(SOUND_FILES.click);
      audioCache.current.click = audio;
      audio.volume = 0.35;
      audio.currentTime = 0;
      audio.play().catch(() => {});
    }
  }, [enabled, persist]);

  const play = useCallback(
    (type = 'click') => {
      if (!enabled || typeof window === 'undefined') return;
      const src = SOUND_FILES[type] || SOUND_FILES.click;
      try {
        let audio = audioCache.current[type];
        if (!audio) {
          audio = new Audio(src);
          audio.preload = 'auto';
          audioCache.current[type] = audio;
        }
        audio.volume = type === 'theme' ? 0.3 : 0.25;
        audio.currentTime = 0;
        const result = audio.play();
        if (result && typeof result.catch === 'function') result.catch(() => {});
      } catch {
        // Sound is purely decorative; never block UI interactions.
      }
    },
    [enabled]
  );

  return { enabled, play, toggleSound, setEnabled: persist };
}

export default useSound;
