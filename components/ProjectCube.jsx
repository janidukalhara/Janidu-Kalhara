'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Edges } from '@react-three/drei';
import { Suspense, useRef, useState } from 'react';
import * as THREE from 'three';

const FACES = [
  { title: 'PharmaQuote', tag: 'MERN · Healthcare', color: '#00f5ff' },
  { title: 'Culinary AI', tag: 'Gemini · Vision', color: '#aa00ff' },
  { title: 'OEH Treads', tag: 'E-Commerce', color: '#ff00aa' },
  { title: 'MediLink AI', tag: 'SaaS · AI', color: '#00ff88' },
  { title: 'Eco Ride', tag: 'Java · MySQL', color: '#ffaa00' },
  { title: 'SwimPro', tag: 'C# · Business', color: '#0088ff' },
];

function Cube() {
  const ref = useRef();
  const [hover, setHover] = useState(false);
  useFrame((_, delta) => {
    if (!ref.current) return;
    const speed = hover ? 0.15 : 0.4;
    ref.current.rotation.x += delta * speed;
    ref.current.rotation.y += delta * speed * 1.2;
  });

  // 6 face transforms for size 2 cube
  const size = 2;
  const off = size / 2 + 0.001;
  const faces = [
    { pos: [0, 0, off], rot: [0, 0, 0] },
    { pos: [0, 0, -off], rot: [0, Math.PI, 0] },
    { pos: [off, 0, 0], rot: [0, Math.PI / 2, 0] },
    { pos: [-off, 0, 0], rot: [0, -Math.PI / 2, 0] },
    { pos: [0, off, 0], rot: [-Math.PI / 2, 0, 0] },
    { pos: [0, -off, 0], rot: [Math.PI / 2, 0, 0] },
  ];

  return (
    <group
      ref={ref}
      onPointerOver={() => setHover(true)}
      onPointerOut={() => setHover(false)}
    >
      <mesh>
        <boxGeometry args={[size, size, size]} />
        <meshStandardMaterial
          color="#0a0a0a"
          metalness={0.9}
          roughness={0.15}
          emissive="#001122"
          emissiveIntensity={0.3}
        />
        <Edges scale={1.001} threshold={15} color="#00f5ff" />
      </mesh>
      {faces.map((f, i) => (
        <group key={i} position={f.pos} rotation={f.rot}>
          <mesh>
            <planeGeometry args={[size * 0.92, size * 0.92]} />
            <meshBasicMaterial color={FACES[i].color} transparent opacity={0.08} />
          </mesh>
          <Text
            position={[0, 0.15, 0.01]}
            fontSize={0.22}
            color={FACES[i].color}
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.005}
            outlineColor="#000"
          >
            {FACES[i].title}
          </Text>
          <Text
            position={[0, -0.18, 0.01]}
            fontSize={0.11}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
          >
            {FACES[i].tag}
          </Text>
        </group>
      ))}
    </group>
  );
}

export default function ProjectCube() {
  return (
    <Canvas camera={{ position: [3, 2, 4], fov: 45 }} dpr={[1, 1.5]}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 5, 5]} intensity={1.2} color="#00f5ff" />
        <pointLight position={[-5, -3, -2]} intensity={0.8} color="#aa00ff" />
        <Cube />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      </Suspense>
    </Canvas>
  );
}
