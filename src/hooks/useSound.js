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
 * Robust UI sound effects using Web Audio API for reliable playback.
 * All Audio objects are created on the first user gesture so we never
 * violate autoplay policies. Volume is set high enough to be clearly
 * audible on laptop speakers and phone speakers.
 */
export function useSound() {
  const [enabled, setEnabledState] = useState(getInitialEnabled);
  const audioCache = useRef({});
  let userGestured = useRef(false);

  // --- ensure AudioContext / first user gesture unlocks audio ---
  useEffect(() => {
    const unlock = async () => {
      if (userGestured.current) return;
      try {
        // @ts-expect-error Web Audio API
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        // Immediately close – we only needed the 'unlock' promise.
        ctx.close();
      } catch { /* allowed on some environments */ }
      userGestured.current = true;
      // Re‑create audio objects now that the context is unlocked.
      for (const key of Object.keys(SOUND_FILES)) {
        const src = SOUND_FILES[key];
        const audio = new Audio(src);
        audio.volume = 0.5; // baseline, UI controls may adjust further
        audio.preload = 'auto';
        audioCache.current[key] = audio;
      }
    };
    // Touch / mouse / keyboard – any gesture unlocks audio on most browsers.
    const handle = () => {
      if (userGestured.current) return;
      userGestured.current = true;
      unlock();
      // remove listeners so they don’t accumulate
      document.removeEventListener('mousedown', handle);
      document.removeEventListener('touchstart', handle);
      document.removeEventListener('keydown', handle);
    };
    document.addEventListener('mousedown', handle, { once: true });
    document.addEventListener('touchstart', handle, { once: true });
    document.addEventListener('keydown', handle, { once: true });
    return () => {
      document.removeEventListener('mousedown', handle);
      document.removeEventListener('touchstart', handle);
      document.removeEventListener('keydown', handle);
    };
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
    if (next) {
      // mute confirmation – silent
    } else {
      // unmute – play a click to confirm
      const audio = audioCache.current.click;
      if (audio) {
        audio.currentTime = 0;
        audio.play().catch(() => {});
      }
    }
  }, [enabled, persist]);

  const play = useCallback(
    (type = 'click') => {
      if (!enabled || typeof window === 'undefined') return;
      const audio = audioCache.current[type];
      if (!audio) return;
      // Ensure we are unlocked after the user-gesture hook ran.
      audio.currentTime = 0;
      // Volume: theme is a little softer to avoid harshness;
      // others are clearly audible.
      audio.volume = type === 'theme' ? 0.4 : 0.6;
      const promise = audio.play();
      if (promise && typeof promise.catch === 'function') {
        promise.catch(() => {});
      }
    },
    [enabled]
  );

  return { enabled, play, toggleSound, setEnabled: persist };
}

export default useSound;
