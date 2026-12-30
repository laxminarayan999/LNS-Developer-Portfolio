import { Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Icosahedron, Octahedron, Sparkles, Torus } from '@react-three/drei';
import * as THREE from 'three';

function OrbitalObjects() {
  const groupRef = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });

  // The background canvas is pointer-events-none, so listen globally for mouse parallax.
  useEffect(() => {
    const onMove = (event) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useFrame((_state, delta) => {
    const group = groupRef.current;
    if (!group) return;
    // Smooth mouse-responsive parallax with subtle depth
    group.rotation.y = THREE.MathUtils.lerp(
      group.rotation.y,
      pointer.current.x * 0.32,
      Math.min(1, delta * 2)
    );
    group.rotation.x = THREE.MathUtils.lerp(
      group.rotation.x,
      -pointer.current.y * 0.22,
      Math.min(1, delta * 2)
    );
  });

  return (
    <group ref={groupRef}>
      {/* Floating 3D purple sphere */}
      <Float speed={1.6} rotationIntensity={0.5} floatIntensity={0.8}>
        <Icosahedron args={[1.55, 6]} position={[0.35, 0.05, 0]}>
          <meshStandardMaterial
            color="#6d28d9"
            emissive="#8B5CF6"
            emissiveIntensity={0.42}
            roughness={0.22}
            metalness={0.72}
          />
        </Icosahedron>
        <Icosahedron args={[1.68, 2]} position={[0.35, 0.05, 0]}>
          <meshBasicMaterial color="#C084FC" wireframe transparent opacity={0.24} />
        </Icosahedron>
      </Float>

      {/* Rotating geometric shapes */}
      <Float speed={2.2} rotationIntensity={1} floatIntensity={1.2}>
        <Torus args={[2.35, 0.035, 12, 96]} position={[0.35, 0.05, -0.35]} rotation={[1.1, 0.35, 0.2]}>
          <meshStandardMaterial color="#A855F7" emissive="#A855F7" emissiveIntensity={0.9} />
        </Torus>
      </Float>
      <Float speed={1.8} rotationIntensity={1.4} floatIntensity={1}>
        <Octahedron args={[0.42, 0]} position={[-2.1, 1.25, -0.6]}>
          <meshStandardMaterial
            color="#C084FC"
            emissive="#8B5CF6"
            emissiveIntensity={0.5}
            roughness={0.3}
            metalness={0.6}
          />
        </Octahedron>
      </Float>
      <Float speed={1.3} rotationIntensity={1.2} floatIntensity={1.4}>
        <Octahedron args={[0.28, 0]} position={[2.45, -1.45, -0.2]}>
          <meshStandardMaterial color="#A855F7" emissive="#A855F7" emissiveIntensity={0.7} />
        </Octahedron>
      </Float>
      <Float speed={2.6} rotationIntensity={1} floatIntensity={0.9}>
        <Icosahedron args={[0.2, 0]} position={[-1.85, -1.35, 0.3]}>
          <meshStandardMaterial color="#8B5CF6" emissive="#C084FC" emissiveIntensity={0.55} />
        </Icosahedron>
      </Float>

      {/* Purple animated particles */}
      <Sparkles count={70} scale={[9, 7, 4]} size={2.5} speed={0.35} color="#C084FC" opacity={0.75} />
    </group>
  );
}

export default function ThreeDScene({ className = '' }) {
  return (
    <div className={className} aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6.4], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
        style={{ background: 'transparent' }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        <ambientLight intensity={0.65} />
        <pointLight position={[4, 4, 5]} intensity={28} color="#C084FC" />
        <pointLight position={[-4, -3, 3]} intensity={18} color="#8B5CF6" />
        <Suspense fallback={null}>
          <OrbitalObjects />
        </Suspense>
      </Canvas>
    </div>
  );
}
