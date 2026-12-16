import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import {
  createBoardConcreteTexture,
  createBrickConcreteTextures,
} from '../utils/proceduralTextures';

interface SkylineModuleSpec {
  id: string;
  x: number;
  z: number;
  width: number;
  depth: number;
  height: number;
  delayStart: number;
  delayEnd: number;
  tone: 'concrete' | 'charcoal' | 'terracotta' | 'glass';
  hasCrown?: boolean;
}

const SKYLINE_MODULES: SkylineModuleSpec[] = [
  // Inner flanking towers
  { id: 't1', x: -5.2, z: -2.4, width: 1.7, depth: 1.7, height: 6.4, delayStart: 0.08, delayEnd: 0.42, tone: 'concrete', hasCrown: true },
  { id: 't2', x: 5.4, z: -2.2, width: 1.9, depth: 1.6, height: 7.2, delayStart: 0.1, delayEnd: 0.45, tone: 'charcoal', hasCrown: true },
  { id: 't3', x: -3.6, z: -4.8, width: 2.1, depth: 1.9, height: 8.8, delayStart: 0.14, delayEnd: 0.5, tone: 'glass', hasCrown: true },
  { id: 't4', x: 3.4, z: -5.1, width: 2.0, depth: 2.0, height: 9.6, delayStart: 0.16, delayEnd: 0.54, tone: 'concrete', hasCrown: true },
  // Center-back signature spires
  { id: 't5', x: -0.9, z: -6.2, width: 2.2, depth: 2.1, height: 11.4, delayStart: 0.2, delayEnd: 0.6, tone: 'charcoal', hasCrown: true },
  { id: 't6', x: 1.3, z: -5.8, width: 1.6, depth: 1.6, height: 9.2, delayStart: 0.22, delayEnd: 0.62, tone: 'terracotta' },
  // Mid-ground podium & cantilevered blocks
  { id: 't7', x: -6.8, z: 0.4, width: 1.8, depth: 2.4, height: 4.5, delayStart: 0.12, delayEnd: 0.44, tone: 'terracotta' },
  { id: 't8', x: 6.9, z: 0.5, width: 1.7, depth: 2.2, height: 4.8, delayStart: 0.14, delayEnd: 0.46, tone: 'concrete' },
  { id: 't9', x: -7.6, z: -3.8, width: 2.0, depth: 1.8, height: 6.8, delayStart: 0.24, delayEnd: 0.58, tone: 'charcoal' },
  { id: 't10', x: 7.7, z: -3.5, width: 2.0, depth: 1.9, height: 6.2, delayStart: 0.25, delayEnd: 0.6, tone: 'glass' },
  // Outer perimeter skyline silhouette
  { id: 't11', x: -5.4, z: -8.0, width: 2.4, depth: 2.2, height: 10.2, delayStart: 0.28, delayEnd: 0.68, tone: 'concrete', hasCrown: true },
  { id: 't12', x: 5.5, z: -7.8, width: 2.3, depth: 2.2, height: 10.8, delayStart: 0.3, delayEnd: 0.7, tone: 'charcoal', hasCrown: true },
  { id: 't13', x: -2.4, z: -9.2, width: 2.5, depth: 2.4, height: 12.6, delayStart: 0.32, delayEnd: 0.74, tone: 'glass', hasCrown: true },
  { id: 't14', x: 2.2, z: -9.5, width: 2.4, depth: 2.3, height: 13.4, delayStart: 0.34, delayEnd: 0.76, tone: 'concrete', hasCrown: true },
  { id: 't15', x: -9.4, z: -1.6, width: 1.9, depth: 2.3, height: 5.4, delayStart: 0.26, delayEnd: 0.64, tone: 'concrete' },
  { id: 't16', x: 9.4, z: -1.5, width: 1.9, depth: 2.2, height: 5.8, delayStart: 0.28, delayEnd: 0.66, tone: 'terracotta' },
  { id: 't17', x: -9.2, z: -6.2, width: 2.2, depth: 2.2, height: 8.2, delayStart: 0.36, delayEnd: 0.76, tone: 'glass' },
  { id: 't18', x: 9.2, z: -6.0, width: 2.2, depth: 2.1, height: 8.6, delayStart: 0.38, delayEnd: 0.78, tone: 'charcoal' },
  // Low foreground architectural plinths
  { id: 't19', x: -4.2, z: 2.4, width: 1.5, depth: 1.4, height: 2.2, delayStart: 0.16, delayEnd: 0.45, tone: 'concrete' },
  { id: 't20', x: 4.3, z: 2.3, width: 1.5, depth: 1.4, height: 2.5, delayStart: 0.18, delayEnd: 0.48, tone: 'charcoal' },
  { id: 't21', x: 0.0, z: -11.2, width: 2.8, depth: 2.4, height: 14.5, delayStart: 0.38, delayEnd: 0.8, tone: 'terracotta', hasCrown: true },
  { id: 't22', x: -6.8, z: -10.8, width: 2.3, depth: 2.2, height: 9.4, delayStart: 0.4, delayEnd: 0.8, tone: 'concrete' },
  { id: 't23', x: 7.0, z: -10.6, width: 2.2, depth: 2.2, height: 9.9, delayStart: 0.42, delayEnd: 0.82, tone: 'glass' },
];

type LetterKey = 'H' | 'A' | 'L' | 'D' | 'E' | 'N';

/**
 * Creates crisp architectural block-letter Shapes for extruded 3D HALDEN monument.
 * Dimensions: width = 1.0, height = 1.45 in local XY.
 */
function createLetterShape(letter: LetterKey): THREE.Shape {
  const s = new THREE.Shape();
  const w = 1.0;
  const h = 1.45;
  const t = 0.27; // stroke thickness

  switch (letter) {
    case 'H': {
      s.moveTo(0, 0);
      s.lineTo(t, 0);
      s.lineTo(t, h * 0.42);
      s.lineTo(w - t, h * 0.42);
      s.lineTo(w - t, 0);
      s.lineTo(w, 0);
      s.lineTo(w, h);
      s.lineTo(w - t, h);
      s.lineTo(w - t, h * 0.61);
      s.lineTo(t, h * 0.61);
      s.lineTo(t, h);
      s.lineTo(0, h);
      s.closePath();
      break;
    }
    case 'A': {
      s.moveTo(0, 0);
      s.lineTo(t, 0);
      s.lineTo(t + 0.08, h * 0.34);
      s.lineTo(w - t - 0.08, h * 0.34);
      s.lineTo(w - t, 0);
      s.lineTo(w, 0);
      s.lineTo(w * 0.66, h);
      s.lineTo(w * 0.34, h);
      s.closePath();

      const hole = new THREE.Path();
      hole.moveTo(w * 0.36, h * 0.52);
      hole.lineTo(w * 0.64, h * 0.52);
      hole.lineTo(w * 0.54, h * 0.82);
      hole.lineTo(w * 0.46, h * 0.82);
      hole.closePath();
      s.holes.push(hole);
      break;
    }
    case 'L': {
      s.moveTo(0, 0);
      s.lineTo(w * 0.9, 0);
      s.lineTo(w * 0.9, t);
      s.lineTo(t, t);
      s.lineTo(t, h);
      s.lineTo(0, h);
      s.closePath();
      break;
    }
    case 'D': {
      s.moveTo(0, 0);
      s.lineTo(w * 0.72, 0);
      s.lineTo(w, h * 0.22);
      s.lineTo(w, h * 0.78);
      s.lineTo(w * 0.72, h);
      s.lineTo(0, h);
      s.closePath();

      const hole = new THREE.Path();
      hole.moveTo(t, t * 0.95);
      hole.lineTo(t, h - t * 0.95);
      hole.lineTo(w * 0.62, h - t * 0.95);
      hole.lineTo(w - t, h * 0.72);
      hole.lineTo(w - t, h * 0.28);
      hole.lineTo(w * 0.62, t * 0.95);
      hole.closePath();
      s.holes.push(hole);
      break;
    }
    case 'E': {
      s.moveTo(0, 0);
      s.lineTo(w * 0.94, 0);
      s.lineTo(w * 0.94, t);
      s.lineTo(t, t);
      s.lineTo(t, h * 0.42);
      s.lineTo(w * 0.78, h * 0.42);
      s.lineTo(w * 0.78, h * 0.6);
      s.lineTo(t, h * 0.6);
      s.lineTo(t, h - t);
      s.lineTo(w * 0.94, h - t);
      s.lineTo(w * 0.94, h);
      s.lineTo(0, h);
      s.closePath();
      break;
    }
    case 'N': {
      s.moveTo(0, 0);
      s.lineTo(t, 0);
      s.lineTo(t, h * 0.62);
      s.lineTo(w - t, 0);
      s.lineTo(w, 0);
      s.lineTo(w, h);
      s.lineTo(w - t, h);
      s.lineTo(w - t, h * 0.38);
      s.lineTo(t, h);
      s.lineTo(0, h);
      s.closePath();
      break;
    }
  }

  return s;
}

function HaldenMonument({ progressRef }: { progressRef: { current: number } }) {
  const groupRef = useRef<THREE.Group>(null);
  const textures = useMemo(() => createBrickConcreteTextures('#d4cdc0', '#8f877b', 0.36, 0.36), []);

  useEffect(() => {
    return () => {
      textures.map.dispose();
      textures.bumpMap.dispose();
    };
  }, [textures]);

  const letters = useMemo(() => {
    const chars: LetterKey[] = ['H', 'A', 'L', 'D', 'E', 'N'];
    const spacing = 1.2;
    const totalWidth = (chars.length - 1) * spacing + 1.0;

    return chars.map((char, index) => {
      const shape = createLetterShape(char);
      const geometry = new THREE.ExtrudeGeometry(shape, {
        depth: 0.74,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.03,
        bevelSegments: 2,
      });
      geometry.computeVertexNormals();
      const xOffset = index * spacing - totalWidth / 2;
      return { char, geometry, xOffset };
    });
  }, []);

  useEffect(() => {
    return () => {
      letters.forEach((l) => l.geometry.dispose());
    };
  }, [letters]);

  useFrame(() => {
    if (!groupRef.current) return;
    const p = progressRef.current;
    // Slight subtle settle upward as skyline builds around it
    groupRef.current.position.y = THREE.MathUtils.lerp(0, 0.25, Math.min(1, p * 1.4));
  });

  return (
    <group ref={groupRef} position={[0, 0, 0.6]}>
      {/* Stepped Concrete & Terracotta Architectural Plinth */}
      <mesh position={[0, 0.2, 0.35]} receiveShadow castShadow>
        <boxGeometry args={[8.4, 0.4, 2.3]} />
        <meshStandardMaterial color="#3F3B37" roughness={0.85} metalness={0.08} />
      </mesh>
      <mesh position={[0, 0.47, 0.35]} receiveShadow castShadow>
        <boxGeometry args={[7.8, 0.14, 1.85]} />
        <meshStandardMaterial color="#D95D39" roughness={0.62} metalness={0.1} />
      </mesh>
      <mesh position={[0, 0.66, 0.35]} receiveShadow castShadow>
        <boxGeometry args={[7.5, 0.24, 1.65]} />
        <meshStandardMaterial color="#141414" roughness={0.75} metalness={0.18} />
      </mesh>

      {/* Extruded 3D Brick/Concrete HALDEN Block Letters */}
      <group position={[0, 0.79, -0.02]}>
        {letters.map(({ char, geometry, xOffset }) => (
          <mesh key={char} geometry={geometry} position={[xOffset, 0, 0]} castShadow receiveShadow>
            <meshStandardMaterial
              map={textures.map}
              bumpMap={textures.bumpMap}
              bumpScale={0.045}
              roughness={0.82}
              metalness={0.05}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function SkylineBlocks({ progressRef }: { progressRef: { current: number } }) {
  const meshRefs = useRef<(THREE.Group | null)[]>([]);
  const concreteTexture = useMemo(() => createBoardConcreteTexture(), []);

  useEffect(() => {
    return () => {
      concreteTexture.dispose();
    };
  }, [concreteTexture]);

  useFrame(() => {
    const p = progressRef.current;
    SKYLINE_MODULES.forEach((mod, idx) => {
      const group = meshRefs.current[idx];
      if (!group) return;

      const rawT = THREE.MathUtils.clamp(
        (p - mod.delayStart) / Math.max(0.01, mod.delayEnd - mod.delayStart),
        0,
        1
      );
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - rawT, 3);
      const scaleY = Math.max(0.001, eased);
      group.scale.y = scaleY;
      group.position.y = (mod.height * scaleY) / 2 - (1 - eased) * 0.4;
      group.visible = rawT > 0.005;
    });
  });

  const getMaterialProps = (tone: SkylineModuleSpec['tone']) => {
    switch (tone) {
      case 'concrete':
        return { map: concreteTexture, color: '#ddd7ca', roughness: 0.78, metalness: 0.08 };
      case 'charcoal':
        return { color: '#1b1a19', roughness: 0.55, metalness: 0.25 };
      case 'terracotta':
        return { color: '#D95D39', roughness: 0.6, metalness: 0.12 };
      case 'glass':
        return { color: '#454a4d', roughness: 0.22, metalness: 0.65 };
    }
  };

  return (
    <group>
      {SKYLINE_MODULES.map((mod, idx) => {
        const matProps = getMaterialProps(mod.tone);
        return (
          <group
            key={mod.id}
            ref={(el) => {
              meshRefs.current[idx] = el;
            }}
            position={[mod.x, 0, mod.z]}
          >
            <mesh castShadow receiveShadow>
              <boxGeometry args={[mod.width, mod.height, mod.depth]} />
              <meshStandardMaterial {...matProps} />
            </mesh>

            {/* Architectural Terracotta Crown / Mechanical Pent */}
            {mod.hasCrown && (
              <mesh position={[0, mod.height * 0.5 + 0.22, 0]} castShadow>
                <boxGeometry args={[mod.width * 0.68, 0.44, mod.depth * 0.68]} />
                <meshStandardMaterial
                  color={mod.tone === 'charcoal' ? '#D95D39' : '#2a2826'}
                  roughness={0.5}
                  metalness={0.2}
                />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

function HeroCameraRig({ progressRef }: { progressRef: { current: number } }) {
  const targetVec = useMemo(() => new THREE.Vector3(0, 1.4, 0), []);

  useFrame((state, delta) => {
    const p = progressRef.current;

    // Smooth camera orbit + pullback as the skyline rises
    const angle = THREE.MathUtils.lerp(0.16, -0.46, p) + state.pointer.x * 0.08 * (1 - p * 0.5);
    const radius = THREE.MathUtils.lerp(9.2, 16.5, p);
    const camY = THREE.MathUtils.lerp(2.5, 7.6, p) + state.pointer.y * 0.28 * (1 - p * 0.5);

    const desiredX = Math.sin(angle) * radius;
    const desiredZ = Math.cos(angle) * radius;

    const damp = 1 - Math.exp(-delta * 6);
    const nextX = THREE.MathUtils.lerp(state.camera.position.x, desiredX, damp);
    const nextY = THREE.MathUtils.lerp(state.camera.position.y, camY, damp);
    const nextZ = THREE.MathUtils.lerp(state.camera.position.z, desiredZ, damp);
    state.camera.position.set(nextX, nextY, nextZ);

    const lookY = THREE.MathUtils.lerp(1.4, 3.8, p);
    targetVec.set(0, lookY, THREE.MathUtils.lerp(0.2, -3.5, p));
    state.camera.lookAt(targetVec);
  });

  return null;
}

function HeroWorld({ progressRef }: { progressRef: { current: number } }) {
  return (
    <>
      <color attach="background" args={['#F4F1EA']} />
      <fog attach="fog" args={['#F4F1EA', 16, 40]} />

      <ambientLight intensity={0.75} color="#fff9f0" />
      <hemisphereLight args={['#fffdf8', '#8d857b', 0.55]} />
      <directionalLight
        position={[11, 18, 12]}
        intensity={2.1}
        color="#fff6ea"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={2}
        shadow-camera-far={48}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={15}
        shadow-camera-bottom={-15}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-10, 8, -8]} intensity={0.65} color="#d95d39" />

      <HeroCameraRig progressRef={progressRef} />
      <HaldenMonument progressRef={progressRef} />
      <SkylineBlocks progressRef={progressRef} />

      {/* Architectural Ground Datum & Grid */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, -3]} receiveShadow>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color="#EFEAE0" roughness={0.95} metalness={0} />
      </mesh>
      <gridHelper args={[46, 46, '#c8bfb2', '#ded8cc']} position={[0, 0.005, -3]} />

      <ContactShadows
        position={[0, 0.01, 0]}
        opacity={0.35}
        scale={28}
        blur={2.2}
        far={12}
        color="#141414"
      />
    </>
  );
}

interface Hero3DSceneProps {
  onStartProject: () => void;
}

export function Hero3DScene({ onStartProject }: Hero3DSceneProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress: MotionValue<number> = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    restDelta: 0.0005,
  });

  useEffect(() => {
    return smoothProgress.on('change', (latest) => {
      progressRef.current = latest;
    });
  }, [smoothProgress]);

  // Overlay transitions synced to scroll
  const introHintOpacity = useTransform(smoothProgress, [0, 0.18], [1, 0]);
  const revealScrimOpacity = useTransform(smoothProgress, [0.56, 0.86], [0, 0.82]);
  const headlineOpacity = useTransform(smoothProgress, [0.62, 0.86], [0, 1]);
  const headlineY = useTransform(smoothProgress, [0.62, 0.9], [48, 0]);
  const skylineLabelOpacity = useTransform(smoothProgress, [0.16, 0.35, 0.58], [0, 1, 0]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      style={{
        position: 'relative',
        height: '300vh',
        backgroundColor: '#F4F1EA',
      }}
    >
      <div
        style={{
          position: 'sticky',
          top: '72px',
          height: 'calc(100vh - 72px)',
          width: '100%',
          overflow: 'hidden',
        }}
      >
        {/* Full-Viewport Sticky 3D Canvas */}
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [1.5, 2.5, 9.2], fov: 42, near: 0.1, far: 100 }}
          style={{ position: 'absolute', inset: 0 }}
        >
          <HeroWorld progressRef={progressRef} />
        </Canvas>

        {/* Architectural Corner Coordinates HUD */}
        <div
          style={{
            position: 'absolute',
            top: '1.5rem',
            left: 'clamp(1.25rem, 4vw, 3rem)',
            right: 'clamp(1.25rem, 4vw, 3rem)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            pointerEvents: 'none',
            zIndex: 4,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              letterSpacing: '0.14em',
              color: '#3F3B37',
              backgroundColor: 'rgba(244, 241, 234, 0.82)',
              padding: '0.45rem 0.75rem',
              border: '1px solid rgba(20, 20, 20, 0.12)',
            }}
          >
            40.7128° N // STRUCTURAL MONOLITH &amp; TOWER ASSEMBLY
          </div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              letterSpacing: '0.14em',
              color: '#3F3B37',
              backgroundColor: 'rgba(244, 241, 234, 0.82)',
              padding: '0.45rem 0.75rem',
              border: '1px solid rgba(20, 20, 20, 0.12)',
            }}
          >
            SEC 01 — SKYLINE SEQUENCE
          </div>
        </div>

        {/* Initial Scroll Cue */}
        <motion.div
          style={{
            opacity: introHintOpacity,
            position: 'absolute',
            bottom: '2.25rem',
            left: '50%',
            x: '-50%',
            zIndex: 5,
            pointerEvents: 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.55rem',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#141414',
              backgroundColor: 'rgba(244, 241, 234, 0.88)',
              padding: '0.4rem 0.9rem',
              border: '1px solid rgba(20,20,20,0.16)',
            }}
          >
            Scroll to Erect Skyline
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: '#D95D39',
              color: '#F4F1EA',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <ArrowDown size={15} />
          </motion.div>
        </motion.div>

        {/* Mid-Scroll Skyline Assembly Telemetry */}
        <motion.div
          style={{
            opacity: skylineLabelOpacity,
            position: 'absolute',
            bottom: '2.25rem',
            left: 'clamp(1.25rem, 4vw, 3rem)',
            zIndex: 5,
            pointerEvents: 'none',
            borderLeft: '3px solid #D95D39',
            paddingLeft: '0.9rem',
            backgroundColor: 'rgba(244, 241, 234, 0.85)',
            padding: '0.65rem 1rem',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              letterSpacing: '0.14em',
              color: '#D95D39',
            }}
          >
            PHASE 02 // MODULAR CORE RISING
          </div>
          <div
            style={{
              fontFamily: 'var(--font-condensed)',
              fontSize: '1.35rem',
              letterSpacing: '0.06em',
              color: '#141414',
            }}
          >
            23 STRUCTURAL TOWERS ASSEMBLING
          </div>
        </motion.div>

        {/* Full-Bleed Architectural Hero Reveal Scrim */}
        <motion.div
          style={{
            opacity: revealScrimOpacity,
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(20,20,20,0.35) 0%, rgba(20,20,20,0.78) 60%, rgba(20,20,20,0.94) 100%)',
            pointerEvents: 'none',
            zIndex: 6,
          }}
        />

        {/* Final Reveal Headline: SHAPING MODERN SKYLINES */}
        <motion.div
          style={{
            opacity: headlineOpacity,
            y: headlineY,
            position: 'absolute',
            inset: 0,
            zIndex: 7,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            padding: 'clamp(1.5rem, 5vw, 4rem)',
            maxWidth: '1440px',
            margin: '0 auto',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              letterSpacing: '0.2em',
              color: '#D95D39',
              textTransform: 'uppercase',
              marginBottom: '0.85rem',
            }}
          >
            HALDEN CONSTRUCTION &amp; DEVELOPMENT
          </div>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3.2rem, 9.2vw, 7.8rem)',
              lineHeight: 0.9,
              letterSpacing: '0.025em',
              color: '#F4F1EA',
              margin: '0 0 1.25rem',
              maxWidth: '14ch',
            }}
          >
            SHAPING MODERN SKYLINES
          </h1>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.25rem',
              borderTop: '1px solid rgba(244, 241, 234, 0.22)',
              paddingTop: '1.25rem',
              pointerEvents: 'auto',
            }}
          >
            <p
              style={{
                margin: 0,
                maxWidth: '520px',
                color: '#EAE4D8',
                fontSize: 'clamp(0.95rem, 1.35vw, 1.1rem)',
                lineHeight: 1.55,
              }}
            >
              Precision structural engineering, monolithic concrete craft, and full-cycle
              urban development engineered for generational permanence.
            </p>
            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={onStartProject}
                style={{
                  backgroundColor: '#D95D39',
                  color: '#F4F1EA',
                  border: 'none',
                  padding: '0.85rem 1.5rem',
                  fontFamily: 'var(--font-condensed)',
                  fontSize: '1.15rem',
                  letterSpacing: '0.09em',
                  cursor: 'pointer',
                }}
              >
                COMMISSION A BUILD
              </button>
              <a
                href="#services"
                style={{
                  backgroundColor: 'transparent',
                  color: '#F4F1EA',
                  border: '1px solid rgba(244, 241, 234, 0.4)',
                  padding: '0.85rem 1.4rem',
                  fontFamily: 'var(--font-condensed)',
                  fontSize: '1.15rem',
                  letterSpacing: '0.09em',
                  textDecoration: 'none',
                }}
              >
                EXPLORE CAPABILITIES
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
