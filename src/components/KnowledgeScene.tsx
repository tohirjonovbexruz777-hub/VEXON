import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls } from '@react-three/drei';
import { useEffect, useRef, useState } from 'react';
import { Group } from 'three';

type Palette = { primary: string; cyan: string; warm: string; foreground: string };

function Helix({ palette, reduced }: { palette: Palette; reduced: boolean }) {
  const group = useRef<Group>(null);
  useFrame((_, rawDelta) => {
    if (group.current && !reduced) group.current.rotation.y += Math.min(rawDelta, 0.05) * 0.22;
  });
  return <group ref={group} rotation={[0, 0, -0.35]}>
    {Array.from({ length: 22 }, (_, i) => {
      const a = i * 0.42;
      const y = (i - 10.5) * 0.22;
      const x = Math.cos(a) * 0.85;
      const z = Math.sin(a) * 0.85;
      return <group key={i}>
        <mesh position={[x, y, z]}><icosahedronGeometry args={[0.14, 1]} /><meshStandardMaterial color={palette.cyan} metalness={0.5} roughness={0.24} /></mesh>
        <mesh position={[-x, y, -z]}><icosahedronGeometry args={[0.14, 1]} /><meshStandardMaterial color={i % 3 === 0 ? palette.warm : palette.primary} metalness={0.5} roughness={0.24} /></mesh>
        <mesh position={[0, y, 0]} rotation={[0, -a, Math.PI / 2]}><cylinderGeometry args={[0.025, 0.025, 1.7, 6]} /><meshStandardMaterial color={palette.foreground} transparent opacity={0.35} metalness={0.2} roughness={0.5} /></mesh>
      </group>;
    })}
  </group>;
}

export default function KnowledgeScene({ paused = false }: { paused?: boolean }) {
  const [palette, setPalette] = useState<Palette | null>(null);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 1;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const update = () => {
      const styles = getComputedStyle(document.documentElement);
      const color = (key: string) => {
        ctx.clearRect(0, 0, 1, 1);
        ctx.fillStyle = styles.getPropertyValue(`--${key}`).trim();
        ctx.fillRect(0, 0, 1, 1);
        const p = ctx.getImageData(0, 0, 1, 1).data;
        return `rgb(${p[0]},${p[1]},${p[2]})`;
      };
      setPalette({ primary: color('primary'), cyan: color('cyan'), warm: color('warm'), foreground: color('foreground') });
    };
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const motion = () => setReduced(mq.matches);
    motion(); mq.addEventListener('change', motion);
    return () => { observer.disconnect(); mq.removeEventListener('change', motion); };
  }, []);
  if (!palette) return null;
  return <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 7.8], fov: 42 }} gl={{ alpha: true, antialias: true }} frameloop={paused || reduced ? 'demand' : 'always'}>
    <ambientLight intensity={0.8} />
    <directionalLight position={[3, 5, 4]} intensity={2.5} />
    <Environment resolution={64}>
      <Lightformer intensity={3} position={[0, 4, 2]} scale={[6, 6, 1]} />
      <Lightformer intensity={2} color={palette.cyan} position={[-4, 0, 1]} rotation-y={Math.PI / 2} scale={[8, 2, 1]} />
    </Environment>
    <Helix palette={palette} reduced={reduced || paused} />
    <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI * 2 / 3} />
  </Canvas>;
}