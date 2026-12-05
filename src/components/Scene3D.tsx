import { Component, type ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Center, Text3D, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface Scene3DProps {
  paused: boolean;
}

class CanvasErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

function useScrollProgressRef() {
  const progressRef = useRef(0);

  useEffect(() => {
    const update = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      progressRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return progressRef;
}

function DustField({ active }: { active: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 260;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic golden-angle distribution for calm spatial balance
      const angle = i * 2.3999632;
      const radius = 5 + (i % 19) * 1.1;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = ((i / count) - 0.5) * 26;
      pos[i * 3 + 2] = Math.sin(angle) * 10 - 6;
    }
    return pos;
  }, []);

  useFrame((state, delta) => {
    if (!active || !pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.015;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.04;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.032}
        color="#d97736"
        transparent
        opacity={0.34}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function SculpturalD({
  active,
  scrollRef,
}: {
  active: boolean;
  scrollRef: React.RefObject<number>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const smoothedScroll = useRef(0);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const targetScroll = active ? scrollRef.current : 0;
    const damping = 1 - Math.exp(-4.5 * Math.min(delta, 0.05));
    smoothedScroll.current += (targetScroll - smoothedScroll.current) * damping;

    const p = smoothedScroll.current;
    const t = active ? state.clock.elapsedTime : 0;

    // Continuous scroll-world camera choreography:
    // Hero right-stage -> gentle orbital drift as visitor travels through chapters
    const targetX = 3.2 - p * 4.4;
    const targetY = Math.sin(p * Math.PI) * 0.75 + (active ? Math.sin(t * 0.45) * 0.14 : 0);
    const targetZ = -1.6 - p * 2.2;

    groupRef.current.position.set(targetX, targetY, targetZ);
    groupRef.current.rotation.y = -0.32 + p * 1.15 + (active ? Math.sin(t * 0.25) * 0.06 : 0);
    groupRef.current.rotation.x = 0.08 - p * 0.16;
  });

  return (
    <group ref={groupRef} position={[3.2, 0, -1.6]} rotation={[0.08, -0.32, 0]}>
      <Center>
        <Text3D
          font="https://threejs.org/examples/fonts/helvetiker_bold.typeface.json"
          size={3.6}
          height={1.0}
          bevelEnabled
          bevelThickness={0.12}
          bevelSize={0.06}
          bevelOffset={0}
          bevelSegments={6}
        >
          D
          <MeshTransmissionMaterial
            backside
            samples={6}
            thickness={0.65}
            chromaticAberration={0.08}
            anisotropy={0.25}
            distortion={0.08}
            distortionScale={0.2}
            temporalDistortion={0.04}
            ior={1.45}
            color="#d97736"
            transmission={0.86}
            roughness={0.18}
            metalness={0.14}
          />
        </Text3D>
      </Center>

      <pointLight
        position={[1.5, 1.5, 3.2]}
        color="#d97736"
        intensity={12}
        distance={22}
        decay={2}
      />
      <pointLight
        position={[-2.5, -1.5, 2.5]}
        color="#f4f2ed"
        intensity={4.5}
        distance={18}
        decay={2}
      />
    </group>
  );
}

function ArchitecturalRings({
  active,
  scrollRef,
}: {
  active: boolean;
  scrollRef: React.RefObject<number>;
}) {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!active || !ringRef.current) return;
    ringRef.current.rotation.z += delta * 0.04;
    ringRef.current.rotation.x = 1.15 + scrollRef.current * 0.45;
  });

  return (
    <mesh ref={ringRef} position={[2.4, -0.4, -4.5]} rotation={[1.15, 0.2, 0]}>
      <torusGeometry args={[4.4, 0.015, 12, 96]} />
      <meshStandardMaterial
        color="#f4f2ed"
        transparent
        opacity={0.16}
        roughness={0.4}
        metalness={0.6}
      />
    </mesh>
  );
}

export function Scene3D({ paused }: Scene3DProps) {
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [webglReady, setWebglReady] = useState(true);
  const scrollRef = useScrollProgressRef();

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener('change', onChange);

    try {
      const testCanvas = document.createElement('canvas');
      const gl =
        testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
      if (!gl) setWebglReady(false);
    } catch {
      setWebglReady(false);
    }

    return () => mq.removeEventListener('change', onChange);
  }, []);

  if (!webglReady) {
    return null;
  }

  const active = !paused && !prefersReduced;

  return (
    <CanvasErrorBoundary>
      <div
        className="fixed inset-0 z-0 pointer-events-none"
        aria-hidden="true"
      >
        <Canvas
          frameloop={active ? 'always' : 'demand'}
          camera={{ position: [0, 0, 10], fov: 46 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          dpr={[1, 1.5]}
        >
          <color attach="background" args={['#0e0e11']} />
          <fog attach="fog" args={['#0e0e11', 14, 30]} />

          <ambientLight intensity={0.22} color="#f4f2ed" />
          <directionalLight position={[6, 6, 6]} intensity={0.55} color="#f4f2ed" />
          <directionalLight position={[-6, -4, 3]} intensity={0.25} color="#d97736" />

          <SculpturalD active={active} scrollRef={scrollRef} />
          <ArchitecturalRings active={active} scrollRef={scrollRef} />
          <DustField active={active} />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
