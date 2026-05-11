'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Billboard, Html, OrbitControls, Torus } from '@react-three/drei';
import { Suspense, useRef, useState, useMemo } from 'react';
import * as THREE from 'three';

// Real brand logos from simpleicons.org CDN — colored SVG, served correctly with CORS
// slug:  https://cdn.simpleicons.org/{slug}/{hex}
const SKILLS = [
  { name: 'React',      slug: 'react',         color: '#61dafb', pos: [-3.4,  1.6,  0.2] },
  { name: 'Next.js',    slug: 'nextdotjs',     color: '#ffffff', pos: [ 3.8,  1.8, -0.4] },
  { name: 'Node.js',    slug: 'nodedotjs',     color: '#8cc84b', pos: [-4.2, -1.4, -0.6] },
  { name: 'MongoDB',    slug: 'mongodb',       color: '#47a248', pos: [ 3.6, -1.6,  0.0] },
  { name: 'Python',     slug: 'python',        color: '#ffd64f', pos: [-1.6,  2.4,  1.2] },
  { name: 'TypeScript', slug: 'typescript',    color: '#3178c6', pos: [ 1.4,  2.6, -1.2] },
  { name: 'Gemini',     slug: 'googlegemini',  color: '#ff6ad5', pos: [ 0.0,  0.0,  0.0] },
  { name: 'Tailwind',   slug: 'tailwindcss',   color: '#38bdf8', pos: [-0.4, -2.2,  0.8] },
  { name: 'PostgreSQL', slug: 'postgresql',    color: '#4f8fc6', pos: [ 1.8, -2.4, -1.0] },
  { name: 'Laravel',    slug: 'laravel',       color: '#ff2d20', pos: [-2.0,  0.2,  1.6] },
  { name: 'FastAPI',    slug: 'fastapi',       color: '#05998b', pos: [ 2.2,  0.4,  1.4] },
  { name: 'Figma',      slug: 'figma',         color: '#a259ff', pos: [-0.6,  2.0, -2.0] },
  { name: 'JS',         slug: 'javascript',    color: '#f89820', pos: [ 4.4,  0.4, -1.0] },
  { name: 'HTML5',      slug: 'html5',         color: '#e34c26', pos: [-1.8, -2.2,  2.0] },
  { name: 'VUE.js',     slug: 'vuedotjs',      color: '#42b883', pos: [0.6,  -1.6, -2.0] },
];

const hexToColor = (hex) => hex.replace('#', '');
const iconUrl = (slug, hex) => `https://cdn.simpleicons.org/${slug}/${hexToColor(hex)}`;

function FloatingIcon({ skill }) {
  const groupRef = useRef();
  const ringRef = useRef();
  const lightRef = useRef();
  const [hover, setHover] = useState(false);
  const isHero = !!skill.hero;
  const baseSize = isHero ? 1.0 : 0.65;

  useFrame((_, delta) => {
    if (groupRef.current) {
      const target = hover ? 1.18 : 1;
      groupRef.current.scale.x = THREE.MathUtils.lerp(groupRef.current.scale.x, target, 0.12);
      groupRef.current.scale.y = THREE.MathUtils.lerp(groupRef.current.scale.y, target, 0.12);
      groupRef.current.scale.z = THREE.MathUtils.lerp(groupRef.current.scale.z, target, 0.12);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * (hover ? 1.1 : 0.5);
    }
    if (lightRef.current) {
      lightRef.current.intensity = THREE.MathUtils.lerp(lightRef.current.intensity, hover ? 1.6 : 0.7, 0.1);
    }
  });

  return (
    <Float
      speed={1 + Math.random() * 0.8}
      rotationIntensity={0.15}
      floatIntensity={isHero ? 0.4 : 1.1}
      position={skill.pos}
    >
      <group ref={groupRef}>
        <Billboard follow={true} lockX={false} lockY={false} lockZ={false}>
          {/* Outer glow ring */}
          <mesh ref={ringRef}>
            <torusGeometry args={[baseSize * 1.05, baseSize * 0.045, 16, 64]} />
            <meshStandardMaterial
              color={skill.color}
              emissive={skill.color}
              emissiveIntensity={1.2}
              metalness={0.6}
              roughness={0.25}
            />
          </mesh>

          {/* Glass disc back */}
          <mesh position={[0, 0, -0.02]}>
            <circleGeometry args={[baseSize * 0.95, 64]} />
            <meshStandardMaterial
              color="#0a0a0a"
              metalness={0.6}
              roughness={0.15}
              emissive={skill.color}
              emissiveIntensity={hover ? 0.18 : 0.08}
              transparent
              opacity={0.85}
            />
          </mesh>

          {/* Real brand icon as DOM via <Html transform> */}
          <Html
            transform
            center
            distanceFactor={6}
            position={[0, 0.05, 0.01]}
            style={{ pointerEvents: 'none', userSelect: 'none' }}
          >
            <div
              style={{
                width: isHero ? 130 : 92,
                height: isHero ? 130 : 92,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                filter: `drop-shadow(0 0 14px ${skill.color}99) drop-shadow(0 0 4px ${skill.color})`,
              }}
            >
              <img
                src={iconUrl(skill.slug, skill.color)}
                alt={skill.name}
                width={isHero ? 96 : 64}
                height={isHero ? 96 : 64}
                draggable={false}
                style={{ pointerEvents: 'none' }}
              />
            </div>
          </Html>

          {/* Hit area for hover (transparent, picks up pointer events) */}
          <mesh
            onPointerOver={(e) => { e.stopPropagation(); setHover(true); document.body.style.cursor = 'pointer'; }}
            onPointerOut={() => { setHover(false); document.body.style.cursor = 'auto'; }}
            position={[0, 0, 0.05]}
          >
            <circleGeometry args={[baseSize * 1.1, 32]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>

          {/* Skill name label */}
          <Html center distanceFactor={8} position={[0, -baseSize - 0.2, 0]} style={{ pointerEvents: 'none' }}>
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: isHero ? 16 : 12,
                fontWeight: 600,
                color: '#fff',
                whiteSpace: 'nowrap',
                textShadow: `0 0 8px ${skill.color}`,
                opacity: hover ? 1 : 0.8,
                transition: 'opacity 0.2s ease',
                letterSpacing: '0.02em',
              }}
            >
              {skill.name}
            </div>
          </Html>

          <pointLight ref={lightRef} color={skill.color} intensity={0.7} distance={3} />
        </Billboard>
      </group>
    </Float>
  );
}

function Particles() {
  const ref = useRef();
  const count = 350;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return arr;
  }, []);
  useFrame((_, d) => { if (ref.current) ref.current.rotation.y += d * 0.04; });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.025} color="#00f5ff" transparent opacity={0.45} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function Scene() {
  const groupRef = useRef();
  useFrame((state) => {
    if (!groupRef.current) return;
    const { x, y } = state.mouse;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, x * 0.22, 0.05);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -y * 0.12, 0.05);
  });
  return (
    <group ref={groupRef}>
      {SKILLS.map((s) => <FloatingIcon key={s.name} skill={s} />)}
    </group>
  );
}

export default function Skills3D() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 50 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.55} />
        <directionalLight position={[5, 5, 5]} intensity={0.9} color="#00f5ff" />
        <pointLight position={[-5, -3, -2]} intensity={0.6} color="#aa00ff" />
        <Particles />
        <Scene />
      </Suspense>
    </Canvas>
  );
}
