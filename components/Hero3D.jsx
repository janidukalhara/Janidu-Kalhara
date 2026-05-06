'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Stars } from '@react-three/drei';
import { Suspense, useRef } from 'react';
import * as THREE from 'three';

function DistortedSphere() {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const { x, y } = state.mouse;
    ref.current.rotation.y += 0.003;
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, y * 0.4, 0.05);
    ref.current.rotation.z = THREE.MathUtils.lerp(ref.current.rotation.z, x * 0.2, 0.05);
  });
  return (
    <Float speed={1.5} rotationIntensity={0.6} floatIntensity={1.2}>
      <Sphere ref={ref} args={[1.4, 96, 96]}>
        <MeshDistortMaterial
          color="#00f5ff"
          distort={0.45}
          speed={2.2}
          roughness={0.1}
          metalness={0.85}
          emissive="#00aaff"
          emissiveIntensity={0.35}
        />
      </Sphere>
    </Float>
  );
}

function Particles() {
  const ref = useRef();
  const count = 1500;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
  }
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y += 0.0006;
    ref.current.rotation.x += 0.0003;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.025} color="#00f5ff" transparent opacity={0.7} sizeAttenuation depthWrite={false} />
    </points>
  );
}

export default function Hero3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[3, 3, 3]} intensity={1.2} color="#00f5ff" />
        <pointLight position={[-3, -2, -2]} intensity={0.8} color="#aa00ff" />
        <Stars radius={50} depth={50} count={1200} factor={4} saturation={0} fade speed={1} />
        <Particles />
        <DistortedSphere />
      </Suspense>
    </Canvas>
  );
}
