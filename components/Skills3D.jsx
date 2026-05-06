'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Text, OrbitControls, MeshDistortMaterial, Icosahedron, Octahedron, Torus, TorusKnot, Dodecahedron } from '@react-three/drei';
import { Suspense, useRef, useState, useMemo } from 'react';
import * as THREE from 'three';

const SKILLS = [
  { name: 'React',    color: '#61dafb', shape: 'icos',   pos: [-3.2,  1.6,  0.2] },
  { name: 'Next.js',  color: '#ffffff', shape: 'octa',   pos: [ 3.0,  1.8, -0.4] },
  { name: 'Node.js',  color: '#8cc84b', shape: 'torus',  pos: [-3.6, -1.4, -0.6] },
  { name: 'MongoDB',  color: '#4db33d', shape: 'dodec',  pos: [ 3.4, -1.6,  0.0] },
  { name: 'Python',   color: '#ffd64f', shape: 'icos',   pos: [-1.6,  2.4,  1.2] },
  { name: 'TypeScript',color: '#3178c6', shape: 'octa',  pos: [ 1.4,  2.6, -1.2] },
  { name: 'Gemini AI',color: '#ff6ad5', shape: 'knot',   pos: [ 0.0,  0.0,  0.0] }, // center hero
  { name: 'Tailwind', color: '#38bdf8', shape: 'torus',  pos: [-0.4, -2.6,  1.0] },
  { name: 'PostgreSQL',color: '#336791', shape: 'dodec', pos: [ 1.8, -2.4, -1.0] },
  { name: 'Laravel',  color: '#ff2d20', shape: 'icos',   pos: [-2.2,  0.2,  1.6] },
  { name: 'FastAPI',  color: '#05998b', shape: 'octa',   pos: [ 2.4,  0.4,  1.4] },
  { name: 'Figma',    color: '#a259ff', shape: 'torus',  pos: [ 0.2,  1.0, -2.0] },
];

function Shape({ shape, color, scale = 0.5 }) {
  const args = [scale, 0];
  if (shape === 'icos')  return <Icosahedron args={[scale, 0]}><MeshDistortMaterial color={color} distort={0.25} speed={2} metalness={0.7} roughness={0.2} emissive={color} emissiveIntensity={0.4} /></Icosahedron>;
  if (shape === 'octa')  return <Octahedron args={[scale, 0]}><meshStandardMaterial color={color} metalness={0.85} roughness={0.15} emissive={color} emissiveIntensity={0.45} /></Octahedron>;
  if (shape === 'dodec') return <Dodecahedron args={[scale, 0]}><meshStandardMaterial color={color} metalness={0.8} roughness={0.2} emissive={color} emissiveIntensity={0.4} /></Dodecahedron>;
  if (shape === 'torus') return <Torus args={[scale * 0.7, scale * 0.25, 16, 48]}><meshStandardMaterial color={color} metalness={0.9} roughness={0.15} emissive={color} emissiveIntensity={0.45} /></Torus>;
  if (shape === 'knot')  return <TorusKnot args={[scale * 0.9, scale * 0.28, 128, 32]}><MeshDistortMaterial color={color} distort={0.3} speed={2.5} metalness={0.85} roughness={0.15} emissive={color} emissiveIntensity={0.55} /></TorusKnot>;
  return null;
}

function FloatingSkill({ skill }) {
  const ref = useRef();
  const [hover, setHover] = useState(false);
  const isHero = skill.shape === 'knot';
  const baseScale = isHero ? 1 : 0.55;

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * (hover ? 1.5 : 0.4);
    ref.current.rotation.x += delta * (hover ? 0.6 : 0.2);
    const target = hover ? baseScale * 1.25 : baseScale;
    ref.current.scale.x = THREE.MathUtils.lerp(ref.current.scale.x, target, 0.12);
    ref.current.scale.y = THREE.MathUtils.lerp(ref.current.scale.y, target, 0.12);
    ref.current.scale.z = THREE.MathUtils.lerp(ref.current.scale.z, target, 0.12);
  });

  return (
    <Float speed={1.2 + Math.random() * 0.8} rotationIntensity={0.4} floatIntensity={isHero ? 0.5 : 1.2}>
      <group position={skill.pos}>
        <group
          ref={ref}
          onPointerOver={(e) => { e.stopPropagation(); setHover(true); document.body.style.cursor = 'pointer'; }}
          onPointerOut={() => { setHover(false); document.body.style.cursor = 'auto'; }}
        >
          <Shape shape={skill.shape} color={skill.color} scale={baseScale} />
          <pointLight color={skill.color} intensity={hover ? 1.4 : 0.6} distance={3} />
        </group>
        <Text
          position={[0, -baseScale - 0.35, 0]}
          fontSize={isHero ? 0.32 : 0.22}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.008}
          outlineColor="#000000"
        >
          {skill.name}
        </Text>
      </group>
    </Float>
  );
}

function Particles() {
  const ref = useRef();
  const count = 400;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return arr;
  }, []);
  useFrame((_, d) => {
    if (ref.current) ref.current.rotation.y += d * 0.04;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#00f5ff" transparent opacity={0.5} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function Scene() {
  const groupRef = useRef();
  useFrame((state) => {
    if (!groupRef.current) return;
    const { x, y } = state.mouse;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, x * 0.25, 0.04);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -y * 0.15, 0.04);
  });
  return (
    <group ref={groupRef}>
      {SKILLS.map((s) => <FloatingSkill key={s.name} skill={s} />)}
    </group>
  );
}

export default function Skills3D() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 50 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.45} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} color="#00f5ff" />
        <pointLight position={[-5, -3, -2]} intensity={0.6} color="#aa00ff" />
        <Particles />
        <Scene />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.6} enableRotate={false} />
      </Suspense>
    </Canvas>
  );
}
