'use client';

import { useRef, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, AdaptiveDpr, PerformanceMonitor } from '@react-three/drei';
import * as THREE from 'three';

// Floating fitness equipment represented as stylized primitive shapes
function FloatingEquipment() {
  const group = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  useFrame((state, delta) => {
    if (!group.current) return;
    // Parallax reaction to mouse
    group.current.rotation.y += delta * 0.1;
    group.current.rotation.x += (mouse.current.y * 0.3 - group.current.rotation.x) * 0.05;
    group.current.position.x += (mouse.current.x * 0.5 - group.current.position.x) * 0.05;
  });

  return (
    <group ref={group}>
      {/* Dumbbell - represented by two spheres and a bar */}
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <mesh position={[-3, 1, -2]} castShadow>
          <capsuleGeometry args={[0.15, 1.6, 4, 8]} />
          <meshStandardMaterial color="#dc143c" metalness={0.9} roughness={0.2} emissive="#ff4500" emissiveIntensity={0.3} />
        </mesh>
        <mesh position={[-3.9, 1, -2]}>
          <sphereGeometry args={[0.5, 32, 32]} />
          <meshStandardMaterial color="#1a1a1a" metalness={1} roughness={0.3} />
        </mesh>
        <mesh position={[-2.1, 1, -2]}>
          <sphereGeometry args={[0.5, 32, 32]} />
          <meshStandardMaterial color="#1a1a1a" metalness={1} roughness={0.3} />
        </mesh>
      </Float>

      {/* Kettlebell */}
      <Float speed={1.5} rotationIntensity={2} floatIntensity={1.5}>
        <mesh position={[3, -1, -1]}>
          <sphereGeometry args={[0.7, 32, 32]} />
          <meshStandardMaterial color="#dc143c" metalness={0.8} roughness={0.3} emissive="#ff4500" emissiveIntensity={0.2} />
        </mesh>
        <mesh position={[3, 0.1, -1]}>
          <torusGeometry args={[0.35, 0.12, 16, 32]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.2} />
        </mesh>
      </Float>

      {/* Medicine ball */}
      <Float speed={2.5} rotationIntensity={1.5} floatIntensity={2.5}>
        <mesh position={[0, 2, -3]}>
          <icosahedronGeometry args={[0.6, 1]} />
          <MeshDistortMaterial color="#ff0000" distort={0.3} speed={2} metalness={0.6} roughness={0.2} />
        </mesh>
      </Float>

      {/* Barbell plate */}
      <Float speed={1.8} rotationIntensity={2} floatIntensity={1.8}>
        <mesh position={[-1, -2, -2]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.8, 0.25, 16, 48]} />
          <meshStandardMaterial color="#0a0a0a" metalness={1} roughness={0.4} emissive="#dc143c" emissiveIntensity={0.15} />
        </mesh>
      </Float>
    </group>
  );
}

// Interactive particle field reacting to mouse
function Particles({ count = 1500 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);
  const mouse = useRef(new THREE.Vector2(0, 0));

  const positions = new Float32Array(count * 3);
  const speeds = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
    speeds[i] = Math.random() * 0.02 + 0.005;
  }

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  useFrame((state, delta) => {
    if (!points.current) return;
    const pos = points.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] += speeds[i];
      if (pos[i * 3 + 1] > 10) pos[i * 3 + 1] = -10;
    }
    points.current.geometry.attributes.position.needsUpdate = true;
    // Drift toward mouse
    points.current.rotation.y += (mouse.current.x * 0.1 - points.current.rotation.y) * 0.02;
    points.current.rotation.x += (-mouse.current.y * 0.1 - points.current.rotation.x) * 0.02;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-speed" args={[speeds, 1]} />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#ff4500" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 60 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <PerformanceMonitor>
        <AdaptiveDpr pixelated />
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={2} color="#dc143c" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#ff4500" />
        <Suspense fallback={null}>
          <FloatingEquipment />
          <Particles />
        </Suspense>
      </PerformanceMonitor>
    </Canvas>
  );
}
