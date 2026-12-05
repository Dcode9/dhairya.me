import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text3D, Center, Float, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

function ParticleField({ reducedMotion }: { reducedMotion: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 480;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 38;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 38;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 18 - 5;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (reducedMotion || !pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.018;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.08;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.038}
        color="#7cc0ff"
        transparent
        opacity={0.45}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function VolumetricD({ reducedMotion }: { reducedMotion: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const lightRef = useRef<THREE.PointLight>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    const breathe = Math.sin(t * 0.45) * 0.25 + 0.75;

    if (lightRef.current) {
      lightRef.current.intensity = breathe * 12;
    }

    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(t * 0.18) * 0.06;
    }

    if (glowRef.current) {
      const scale = 1 + Math.sin(t * 0.45) * 0.04;
      glowRef.current.scale.set(scale, scale, scale);
      (glowRef.current.material as THREE.MeshBasicMaterial).opacity = breathe * 0.1;
    }
  });

  return (
    <group position={[-5.6, 0, -2]}>
      <Float
        speed={reducedMotion ? 0 : 0.9}
        rotationIntensity={reducedMotion ? 0 : 0.08}
        floatIntensity={reducedMotion ? 0 : 0.25}
      >
        <Center>
          <Text3D
            ref={meshRef}
            font="https://threejs.org/examples/fonts/helvetiker_bold.typeface.json"
            size={4}
            height={1.2}
            bevelEnabled
            bevelThickness={0.14}
            bevelSize={0.08}
            bevelOffset={0}
            bevelSegments={8}
          >
            D
            <MeshTransmissionMaterial
              backside
              samples={6}
              thickness={0.5}
              chromaticAberration={0.18}
              anisotropy={0.25}
              distortion={0.12}
              distortionScale={0.25}
              temporalDistortion={reducedMotion ? 0 : 0.06}
              ior={1.45}
              color="#7cc0ff"
              transmission={0.9}
              roughness={0.12}
              metalness={0.08}
            />
          </Text3D>
        </Center>
      </Float>

      <pointLight
        ref={lightRef}
        position={[0, 0, 2]}
        color="#7cc0ff"
        intensity={10}
        distance={30}
        decay={2}
      />
      <pointLight
        position={[1.5, 1.2, 3]}
        color="#dbeafe"
        intensity={4.5}
        distance={22}
        decay={2}
      />

      <mesh ref={glowRef} position={[0, 0, 0]}>
        <sphereGeometry args={[4.8, 32, 32]} />
        <meshBasicMaterial
          color="#7cc0ff"
          transparent
          opacity={0.07}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function FloatingOrbs({ reducedMotion }: { reducedMotion: boolean }) {
  const orbsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (reducedMotion || !orbsRef.current) return;
    orbsRef.current.children.forEach((child, i) => {
      const t = state.clock.elapsedTime + i * 2;
      child.position.y = Math.sin(t * 0.25) * 1.6 + (i - 2) * 3;
      child.position.x = Math.cos(t * 0.18) * 0.4 + 5;
      child.position.z = Math.sin(t * 0.14) * 1.8 - 3;
    });
  });

  return (
    <group ref={orbsRef}>
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh key={i} position={[5, i * 3 - 6, -3]}>
          <sphereGeometry args={[0.14 + i * 0.04, 16, 16]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? '#7cc0ff' : '#dbeafe'}
            emissive={i % 2 === 0 ? '#7cc0ff' : '#93c5fd'}
            emissiveIntensity={0.35}
            transparent
            opacity={0.45}
          />
        </mesh>
      ))}
    </group>
  );
}

export function Scene3D() {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ height: '100dvh' }}
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 10], fov: 50 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        dpr={[1, 1.5]}
      >
        <color attach="background" args={['#07080c']} />
        <fog attach="fog" args={['#07080c', 15, 35]} />

        <ambientLight intensity={0.1} />
        <directionalLight position={[5, 5, 5]} intensity={0.35} color="#ffffff" />

        <VolumetricD reducedMotion={reducedMotion} />
        <ParticleField reducedMotion={reducedMotion} />
        <FloatingOrbs reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
