import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const ThreeDScene = lazy(() => import('./ThreeDScene'));

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

const FALLBACK_PARTICLES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: `${(i * 43) % 100}%`,
  top: `${(i * 67) % 100}%`,
  size: 2 + (i % 3),
  duration: 5 + (i % 5),
  delay: (i % 7) * 0.4,
}));

/**
 * Ambient layered background: grid, glows, drifting purple particles and
 * (on the hero / when WebGL is available) a lazy-loaded interactive 3D scene.
 */
export default function AnimatedBackground({ with3D = false }) {
  const [webgl, setWebgl] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const parallaxRef = useRef(null);

  useEffect(() => {
    setWebgl(with3D && supportsWebGL());
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [with3D]);

  useEffect(() => {
    if (reducedMotion || !parallaxRef.current) return;
    const onMove = (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 22;
      const y = (event.clientY / window.innerHeight - 0.5) * 18;
      gsap.to(parallaxRef.current, {
        x,
        y,
        duration: 1.2,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      if (parallaxRef.current) gsap.killTweensOf(parallaxRef.current);
    };
  }, [reducedMotion]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="ambient-glow" />
      <div className="ambient-grid" />

      {/* Drifting purple particles — always available as lightweight ambience / fallback */}
      <div className="absolute inset-0">
        {FALLBACK_PARTICLES.map((p) => (
          <span
            key={p.id}
            className="absolute rounded-full bg-[#A855F7] opacity-40"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              boxShadow: '0 0 10px rgba(168,85,247,0.65)',
              animation: reducedMotion
                ? 'none'
                : `floatY ${p.duration}s ease-in-out ${p.delay}s infinite`,
            }}
          />
        ))}
      </div>

      {/* WebGL 3D scene, only in hero and on capable devices */}
      {webgl && !reducedMotion && (
        <div ref={parallaxRef} className="absolute inset-0 opacity-80 sm:opacity-95">
          <Suspense fallback={null}>
            <ThreeDScene className="h-full w-full" />
          </Suspense>
        </div>
      )}

      {/* Non-WebGL / reduced-motion fallback for hero depth */}
      {with3D && (!webgl || reducedMotion) && (
        <div className="absolute inset-0">
          <div className="animate-float-slow absolute right-[8%] top-[22%] h-72 w-72 rounded-full border border-[#A855F7]/25 bg-gradient-to-br from-[#8B5CF6]/20 to-transparent blur-[2px]" />
          <div className="absolute right-[14%] top-[28%] h-52 w-52 rounded-full bg-[#8B5CF6]/15 blur-3xl" />
        </div>
      )}
    </div>
  );
}
