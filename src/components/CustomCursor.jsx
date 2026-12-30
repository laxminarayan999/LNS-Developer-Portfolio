import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, [role="button"], [data-cursor="hover"]';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(useMotionValue(-100), { stiffness: 260, damping: 26, mass: 0.5 });
  const ringY = useSpring(useMotionValue(-100), { stiffness: 260, damping: 26, mass: 0.5 });

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setEnabled(finePointer.matches && !reducedMotion.matches);
    update();
    finePointer.addEventListener('change', update);
    reducedMotion.addEventListener('change', update);
    return () => {
      finePointer.removeEventListener('change', update);
      reducedMotion.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('custom-cursor-active');
      return;
    }
    document.body.classList.add('custom-cursor-active');

    const onMove = (event) => {
      dotX.set(event.clientX);
      dotY.set(event.clientY);
      ringX.set(event.clientX);
      ringY.set(event.clientY);
      setVisible(true);
      setHovering(Boolean(event.target?.closest?.(INTERACTIVE_SELECTOR)));
    };
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [enabled, dotX, dotY, ringX, ringY]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100]">
      {/* Small purple dot */}
      <motion.div
        style={{ x: dotX, y: dotY }}
        animate={{ opacity: visible ? 1 : 0, scale: hovering ? 0.5 : 1 }}
        transition={{ duration: 0.15 }}
        className="fixed -left-1 -top-1 h-2 w-2 rounded-full bg-[#C084FC] shadow-[0_0_10px_#A855F7]"
      />
      {/* Glowing trailing ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          width: hovering ? 52 : 30,
          height: hovering ? 52 : 30,
          borderColor: hovering ? 'rgba(192,132,252,0.95)' : 'rgba(168,85,247,0.65)',
          backgroundColor: hovering ? 'rgba(139,92,246,0.14)' : 'rgba(139,92,246,0)',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        className="fixed -left-[15px] -top-[15px] rounded-full border-2 shadow-[0_0_22px_rgba(168,85,247,0.45)]"
      />
    </div>
  );
}
