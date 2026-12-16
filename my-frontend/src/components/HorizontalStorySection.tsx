import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import {
  animate,
  motion,
  useInView,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Compass,
  Layers,
  MapPin,
  RotateCw,
} from 'lucide-react';
import type {
  MetricItem,
  ProjectShowcaseItem,
  ZoningParcel,
} from '../types/architecture';
import { DumpTruckCanvas } from './DumpTruckCanvas';

const METRICS: MetricItem[] = [
  {
    value: 24,
    suffix: '',
    label: 'Years Experience',
    sublabel: 'Continuous structural delivery since 2002',
  },
  {
    value: 850,
    suffix: 'k',
    label: 'Sq Ft Delivered',
    sublabel: 'High-density urban & industrial footprint',
  },
  {
    value: 65,
    suffix: '',
    label: 'Active Engineers',
    sublabel: 'Licensed structural, MEP & field leads',
  },
];

const ZONING_PARCELS: ZoningParcel[] = [
  {
    id: 'core',
    code: 'Z-01',
    name: 'Commercial Core Tower',
    useType: 'CLASS-A OFFICE // 38 FLOORS',
    areaSqFt: '420,000 SQ FT',
    far: '12.4 FAR',
    heightLimit: '162 M',
    footprint: [1.55, 1.55],
    height: 2.75,
    position: [-1.15, 0, -0.8],
    color: '#D95D39',
  },
  {
    id: 'meridian',
    code: 'Z-02',
    name: 'Meridian Residential Wing',
    useType: 'MIXED-USE HOUSING // 24 FLOORS',
    areaSqFt: '285,000 SQ FT',
    far: '8.1 FAR',
    heightLimit: '94 M',
    footprint: [1.45, 1.25],
    height: 1.85,
    position: [1.25, 0, -0.55],
    color: '#F4F1EA',
  },
  {
    id: 'atrium',
    code: 'Z-03',
    name: 'Transit Podium & Atrium',
    useType: 'CIVIC CONCOURSE // 4 FLOORS',
    areaSqFt: '68,000 SQ FT',
    far: '2.2 FAR',
    heightLimit: '22 M',
    footprint: [2.45, 1.15],
    height: 0.58,
    position: [-0.15, 0, 1.15],
    color: '#A8A095',
  },
  {
    id: 'bioswale',
    code: 'Z-04',
    name: 'Stormwater Bioswale Spine',
    useType: 'LANDSCAPE INFRASTRUCTURE // GRADE',
    areaSqFt: '78,400 SQ FT',
    far: 'OPEN SPACE',
    heightLimit: '0 M',
    footprint: [1.1, 1.1],
    height: 0.16,
    position: [1.5, 0, 1.25],
    color: '#5C7A67',
  },
];

const PROJECTS: ProjectShowcaseItem[] = [
  {
    id: 'commercial-tower',
    code: 'PRJ-01 // 2025',
    title: 'Commercial Tower',
    category: 'STEEL DIAGRID & SLIP CORE',
    location: 'Chicago, IL',
    area: '420,000 SQ FT',
    floors: '38 FLOORS',
    completion: 'DELIVERED ON SCHEDULE',
    highlight: 'Wind-tuned composite core with triple-glazed curtain wall',
    accentColor: '#D95D39',
  },
  {
    id: 'meridian-residences',
    code: 'PRJ-02 // 2025',
    title: 'Meridian Residences',
    category: 'POST-TENSIONED CONCRETE',
    location: 'Portland, OR',
    area: '285,000 SQ FT',
    floors: '24 FLOORS',
    completion: 'LEED PLATINUM CERTIFIED',
    highlight: 'Cantilevered terraced podium with geothermal hydronics',
    accentColor: '#141414',
  },
  {
    id: 'vanguard-logistics',
    code: 'PRJ-03 // 2026',
    title: 'Vanguard Logistics Hub',
    category: 'PRECAST TILT-UP & LONG-SPAN',
    location: 'Columbus, OH',
    area: '610,000 SQ FT',
    floors: '42 FT CLEAR',
    completion: 'COMMISSIONED & ACTIVE',
    highlight: 'Super-flat laser-screeded slab for automated AS/RS robotics',
    accentColor: '#3F3B37',
  },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.35,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

function WireframeTowerMesh({
  showSlabs,
  showCore,
}: {
  showSlabs: boolean;
  showCore: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);

  const tierGeometries = useMemo(() => {
    const tiers = [
      { w: 2.2, h: 0.9, d: 2.2, y: -1.1 },
      { w: 1.75, h: 1.25, d: 1.75, y: 0.0 },
      { w: 1.32, h: 1.35, d: 1.32, y: 1.32 },
      { w: 0.85, h: 0.75, d: 0.85, y: 2.38 },
    ];
    return tiers.map((t) => {
      const box = new THREE.BoxGeometry(t.w, t.h, t.d);
      const edges = new THREE.EdgesGeometry(box);
      box.dispose();
      return { ...t, edges };
    });
  }, []);

  useEffect(() => {
    return () => {
      tierGeometries.forEach((t) => t.edges.dispose());
    };
  }, [tierGeometries]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = -0.35 + Math.sin(state.clock.elapsedTime * 1.4) * 0.06;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.35, 0]}>
      <gridHelper args={[5.5, 11, '#141414', '#F4F1EA']} position={[0, -1.56, 0]} />

      {tierGeometries.map((tier, idx) => (
        <group key={idx} position={[0, tier.y, 0]}>
          <lineSegments geometry={tier.edges}>
            <lineBasicMaterial color="#F4F1EA" />
          </lineSegments>

          {showSlabs && (
            <mesh>
              <boxGeometry args={[tier.w - 0.04, 0.06, tier.d - 0.04]} />
              <meshStandardMaterial
                color="#141414"
                transparent
                opacity={0.28}
                roughness={0.4}
              />
            </mesh>
          )}
        </group>
      ))}

      {showCore && (
        <mesh position={[0, 0.48, 0]}>
          <boxGeometry args={[0.52, 4.1, 0.52]} />
          <meshStandardMaterial
            color="#141414"
            transparent
            opacity={0.78}
            roughness={0.35}
            metalness={0.4}
          />
        </mesh>
      )}
    </group>
  );
}

function CADSitePlanMesh({
  selectedId,
  hoveredId,
  onSelect,
  onHover,
}: {
  selectedId: string;
  hoveredId: string | null;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}) {
  const parcelEdges = useMemo(() => {
    return ZONING_PARCELS.map((p) => {
      const box = new THREE.BoxGeometry(p.footprint[0], p.height, p.footprint[1]);
      const edges = new THREE.EdgesGeometry(box);
      box.dispose();
      return edges;
    });
  }, []);

  useEffect(() => {
    return () => {
      parcelEdges.forEach((e) => e.dispose());
    };
  }, [parcelEdges]);

  return (
    <group position={[0, -0.5, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[6.4, 6.4]} />
        <meshStandardMaterial color="#1A1918" roughness={0.9} />
      </mesh>
      <gridHelper args={[6.2, 16, '#D95D39', '#2E2B28']} position={[0, 0.005, 0]} />

      {ZONING_PARCELS.map((parcel, idx) => {
        const isSelected = parcel.id === selectedId;
        const isHovered = parcel.id === hoveredId;
        const active = isSelected || isHovered;
        const elevationBoost = isSelected ? 0.22 : isHovered ? 0.12 : 0;

        return (
          <group
            key={parcel.id}
            position={[
              parcel.position[0],
              parcel.height / 2 + elevationBoost,
              parcel.position[2],
            ]}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(parcel.id);
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              onHover(parcel.id);
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              onHover(null);
              document.body.style.cursor = 'auto';
            }}
          >
            <mesh castShadow receiveShadow>
              <boxGeometry args={[parcel.footprint[0], parcel.height, parcel.footprint[1]]} />
              <meshStandardMaterial
                color={active ? '#D95D39' : parcel.color}
                transparent
                opacity={active ? 0.92 : 0.64}
                roughness={0.45}
                metalness={0.22}
              />
            </mesh>
            <lineSegments geometry={parcelEdges[idx]}>
              <lineBasicMaterial color={active ? '#FFFDF8' : '#D95D39'} />
            </lineSegments>
          </group>
        );
      })}
    </group>
  );
}

function ProjectElevationGraphic({ variant }: { variant: string }) {
  if (variant === 'commercial-tower') {
    return (
      <svg viewBox="0 0 320 124" style={{ width: '100%', height: '124px', display: 'block' }}>
        <rect x="0" y="0" width="320" height="124" fill="#141414" />
        <path d="M0 108 H320" stroke="#3F3B37" strokeWidth="1.5" />
        <path
          d="M24 16 V108 M296 16 V108"
          stroke="rgba(244,241,234,0.14)"
          strokeDasharray="3 3"
        />
        <rect x="112" y="16" width="96" height="92" fill="#2A2724" stroke="#F4F1EA" strokeWidth="1.2" />
        <path
          d="M112 16 L208 108 M208 16 L112 108 M112 48 L176 108 M144 16 L208 78"
          stroke="#D95D39"
          strokeWidth="1.2"
          opacity="0.85"
        />
        <rect x="74" y="58" width="38" height="50" fill="#1F1D1B" stroke="rgba(244,241,234,0.45)" />
        <rect x="208" y="44" width="42" height="64" fill="#1F1D1B" stroke="rgba(244,241,234,0.45)" />
        <rect x="140" y="7" width="40" height="9" fill="#D95D39" />
      </svg>
    );
  }
  if (variant === 'meridian-residences') {
    return (
      <svg viewBox="0 0 320 124" style={{ width: '100%', height: '124px', display: 'block' }}>
        <rect x="0" y="0" width="320" height="124" fill="#141414" />
        <path d="M0 108 H320" stroke="#3F3B37" strokeWidth="1.5" />
        <rect x="52" y="38" width="64" height="70" fill="#2A2724" stroke="#F4F1EA" strokeWidth="1.2" />
        <rect x="116" y="24" width="76" height="84" fill="#3F3B37" stroke="#F4F1EA" strokeWidth="1.2" />
        <rect x="192" y="52" width="76" height="56" fill="#262320" stroke="#F4F1EA" strokeWidth="1.2" />
        <path
          d="M52 56 H116 M52 74 H116 M52 92 H116 M116 42 H192 M116 62 H192 M116 82 H192"
          stroke="#D95D39"
          strokeWidth="1.4"
        />
        <rect x="192" y="48" width="76" height="4" fill="#D95D39" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 124" style={{ width: '100%', height: '124px', display: 'block' }}>
      <rect x="0" y="0" width="320" height="124" fill="#141414" />
      <path d="M0 108 H320" stroke="#3F3B37" strokeWidth="1.5" />
      <polygon
        points="36,108 36,56 110,44 110,56 184,44 184,56 284,44 284,108"
        fill="#2A2724"
        stroke="#F4F1EA"
        strokeWidth="1.3"
      />
      <rect x="58" y="76" width="32" height="32" fill="#D95D39" />
      <rect x="112" y="76" width="32" height="32" fill="#3F3B37" stroke="#F4F1EA" strokeWidth="1" />
      <rect x="166" y="76" width="32" height="32" fill="#3F3B37" stroke="#F4F1EA" strokeWidth="1" />
      <rect x="220" y="76" width="32" height="32" fill="#D95D39" />
    </svg>
  );
}

export function HorizontalStorySection({
  onStartProject,
}: {
  onStartProject?: () => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const truckXRef = useRef(-10.5);
  const bedTiltRef = useRef(0);

  const [activePanelIndex, setActivePanelIndex] = useState(0);
  const [showSlabs, setShowSlabs] = useState(true);
  const [showCore, setShowCore] = useState(true);
  const [autoSpin, setAutoSpin] = useState(true);
  const [selectedParcelId, setSelectedParcelId] = useState('core');
  const [hoveredParcelId, setHoveredParcelId] = useState<string | null>(null);

  const selectedParcel = useMemo(
    () =>
      ZONING_PARCELS.find((p) => p.id === (hoveredParcelId ?? selectedParcelId)) ??
      ZONING_PARCELS[0],
    [hoveredParcelId, selectedParcelId],
  );

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.0005,
  });

  const horizontalX = useTransform(smoothProgress, [0, 1], ['0vw', '-200vw']);
  const roadStripShift = useTransform(smoothProgress, [0, 1], ['0%', '-24%']);

  useMotionValueEvent(smoothProgress, 'change', (v) => {
    truckXRef.current = -10.5 + v * 21;
    bedTiltRef.current = 0;
    const idx = v < 0.34 ? 0 : v < 0.72 ? 1 : 2;
    if (idx !== activePanelIndex) {
      setActivePanelIndex(idx);
    }
  });

  const scrollToPanel = (panelIdx: number) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const topAbsolute = window.scrollY + rect.top;
    const scrollableDistance = trackRef.current.offsetHeight - window.innerHeight;
    const targetProgress = panelIdx === 0 ? 0.02 : panelIdx === 1 ? 0.5 : 0.98;
    window.scrollTo({
      top: topAbsolute + scrollableDistance * targetProgress,
      behavior: 'smooth',
    });
  };

  return (
    <section
      ref={trackRef}
      style={{
        position: 'relative',
        height: '400vh',
        backgroundColor: '#F4F1EA',
        borderTop: '1px solid rgba(20, 20, 20, 0.14)',
      }}
    >
      {/* Anchor Targets for Navbar */}
      <div id="blueprint" style={{ position: 'absolute', top: '44%', left: 0, height: '1px' }} />
      <div id="projects" style={{ position: 'absolute', top: '86%', left: 0, height: '1px' }} />

      <div
        style={{
          position: 'sticky',
          top: '72px',
          height: 'calc(100vh - 72px)',
          width: '100%',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Top Story Panel Stepper */}
        <div
          style={{
            position: 'absolute',
            top: '0.85rem',
            left: 0,
            right: 0,
            zIndex: 24,
            padding: '0 clamp(1rem, 3vw, 2.5rem)',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              maxWidth: '1400px',
              margin: '0 auto',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.75rem',
            }}
          >
            <div style={{ display: 'flex', gap: '0.45rem', pointerEvents: 'auto' }}>
              {[
                { idx: 0, label: '01 CONCEPT' },
                { idx: 1, label: '02 MASTERPLAN' },
                { idx: 2, label: '03 PROJECTS' },
              ].map((step) => {
                const active = activePanelIndex === step.idx;
                return (
                  <button
                    key={step.idx}
                    type="button"
                    onClick={() => scrollToPanel(step.idx)}
                    style={{
                      border: '1px solid rgba(20, 20, 20, 0.18)',
                      backgroundColor: active ? '#141414' : 'rgba(244, 241, 234, 0.92)',
                      color: active ? '#F4F1EA' : '#3F3B37',
                      padding: '0.32rem 0.72rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      letterSpacing: '0.12em',
                      cursor: 'pointer',
                    }}
                  >
                    {step.label}
                  </button>
                );
              })}
            </div>

            <span
              className="halden-hide-sm"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                letterSpacing: '0.15em',
                color: '#6E6861',
                backgroundColor: 'rgba(244, 241, 234, 0.9)',
                padding: '0.3rem 0.65rem',
                border: '1px solid rgba(20, 20, 20, 0.12)',
              }}
            >
              ARCHITECTURAL STORY // 300VW
            </span>
          </div>
        </div>

        {/* 300vw Translating Horizontal Track */}
        <motion.div
          style={{
            x: horizontalX,
            width: '300vw',
            flex: 1,
            display: 'flex',
            willChange: 'transform',
            minHeight: 0,
          }}
        >
          {/* PANEL 1: Concept & Metrics + 3D Isometric Building Wireframe */}
          <article
            className="arch-grid-bg"
            style={{
              width: '100vw',
              height: '100%',
              flexShrink: 0,
              padding: '3.4rem clamp(1rem, 3.5vw, 3rem) 1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflowY: 'auto',
            }}
          >
            <div
              className="halden-panel-grid-2"
              style={{
                maxWidth: '1360px',
                width: '100%',
                display: 'grid',
                gridTemplateColumns: '1.1fr 0.95fr',
                gap: 'clamp(1.25rem, 3vw, 2.75rem)',
                alignItems: 'center',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                <div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      letterSpacing: '0.18em',
                      color: '#D95D39',
                      textTransform: 'uppercase',
                    }}
                  >
                    PHASE 01 // ENGINEERING &amp; CAPACITY
                  </span>
                  <h2
                    style={{
                      margin: '0.4rem 0 0',
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(2.3rem, 4.8vw, 4.4rem)',
                      lineHeight: 0.94,
                      letterSpacing: '0.02em',
                      textTransform: 'uppercase',
                      color: '#141414',
                    }}
                  >
                    From concept to{' '}
                    <span style={{ color: '#D95D39' }}>construction</span>
                  </h2>
                </div>

                <p
                  style={{
                    margin: 0,
                    maxWidth: '550px',
                    fontSize: 'clamp(0.9rem, 1.15vw, 1.02rem)',
                    lineHeight: 1.58,
                    color: '#3F3B37',
                  }}
                >
                  Every HALDEN structure begins as a parametric structural twin — balancing
                  lateral wind loads, embodied carbon targets, and field constructability
                  before excavation starts.
                </p>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                    gap: '0.85rem',
                  }}
                >
                  {METRICS.map((m) => (
                    <div
                      key={m.label}
                      style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.62)',
                        border: '1px solid rgba(20, 20, 20, 0.14)',
                        padding: '0.9rem',
                        boxShadow: '4px 4px 0px rgba(20, 20, 20, 0.08)',
                      }}
                    >
                      <div
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: 'clamp(1.85rem, 3.2vw, 2.85rem)',
                          lineHeight: 1,
                          color: '#141414',
                        }}
                      >
                        <AnimatedCounter value={m.value} suffix={m.suffix} />
                      </div>
                      <div
                        style={{
                          marginTop: '0.35rem',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.7rem',
                          letterSpacing: '0.08em',
                          color: '#D95D39',
                          fontWeight: 600,
                          textTransform: 'uppercase',
                        }}
                      >
                        {m.label}
                      </div>
                      <div
                        className="halden-hide-sm"
                        style={{
                          marginTop: '0.25rem',
                          fontSize: '0.75rem',
                          lineHeight: 1.35,
                          color: '#6E6861',
                        }}
                      >
                        {m.sublabel}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Terracotta Card with Interactive 3D Isometric Wireframe */}
              <div
                style={{
                  backgroundColor: '#D95D39',
                  color: '#F4F1EA',
                  border: '2px solid #141414',
                  boxShadow: '10px 10px 0px #141414',
                  padding: '1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.7rem',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.5rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    <Layers size={15} />
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        letterSpacing: '0.13em',
                      }}
                    >
                      ISOMETRIC BUILDING WIREFRAME
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.66rem',
                      backgroundColor: 'rgba(20, 20, 20, 0.24)',
                      padding: '0.2rem 0.5rem',
                    }}
                  >
                    DRAG TO ORBIT
                  </span>
                </div>

                <div
                  style={{
                    height: 'clamp(195px, 31vh, 320px)',
                    width: '100%',
                    backgroundColor: 'rgba(20, 20, 20, 0.14)',
                    border: '1px solid rgba(244, 241, 234, 0.28)',
                    cursor: 'grab',
                  }}
                >
                  <Canvas
                    dpr={[1, 2]}
                    camera={{ position: [4.2, 3.6, 4.2], fov: 36 }}
                    gl={{ antialias: true, alpha: true }}
                  >
                    <ambientLight intensity={0.9} />
                    <directionalLight position={[5, 8, 5]} intensity={1.2} />
                    <WireframeTowerMesh showSlabs={showSlabs} showCore={showCore} />
                    <OrbitControls
                      enableZoom={false}
                      enablePan={false}
                      autoRotate={autoSpin}
                      autoRotateSpeed={1.35}
                    />
                  </Canvas>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.45rem',
                  }}
                >
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      onClick={() => setShowSlabs((s) => !s)}
                      style={{
                        border: '1px solid rgba(244, 241, 234, 0.55)',
                        backgroundColor: showSlabs ? '#141414' : 'transparent',
                        color: '#F4F1EA',
                        padding: '0.3rem 0.6rem',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.66rem',
                        letterSpacing: '0.1em',
                        cursor: 'pointer',
                      }}
                    >
                      SLABS: {showSlabs ? 'ON' : 'OFF'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowCore((s) => !s)}
                      style={{
                        border: '1px solid rgba(244, 241, 234, 0.55)',
                        backgroundColor: showCore ? '#141414' : 'transparent',
                        color: '#F4F1EA',
                        padding: '0.3rem 0.6rem',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.66rem',
                        letterSpacing: '0.1em',
                        cursor: 'pointer',
                      }}
                    >
                      CORE: {showCore ? 'ON' : 'OFF'}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setAutoSpin((s) => !s)}
                    style={{
                      border: '1px solid rgba(244, 241, 234, 0.55)',
                      backgroundColor: 'rgba(244, 241, 234, 0.14)',
                      color: '#F4F1EA',
                      padding: '0.3rem 0.6rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.66rem',
                      letterSpacing: '0.1em',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                    }}
                  >
                    <RotateCw size={12} />
                    <span>{autoSpin ? 'PAUSE' : 'ORBIT'}</span>
                  </button>
                </div>
              </div>
            </div>
          </article>

          {/* PANEL 2: Masterplanning & Interactive 3D CAD Site Plan */}
          <article
            className="arch-grid-bg"
            style={{
              width: '100vw',
              height: '100%',
              flexShrink: 0,
              padding: '3.4rem clamp(1rem, 3.5vw, 3rem) 1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderLeft: '1px solid rgba(20, 20, 20, 0.14)',
              overflowY: 'auto',
            }}
          >
            <div
              className="halden-panel-grid-2"
              style={{
                maxWidth: '1360px',
                width: '100%',
                display: 'grid',
                gridTemplateColumns: '0.92fr 1.15fr',
                gap: 'clamp(1.25rem, 3vw, 2.75rem)',
                alignItems: 'center',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      letterSpacing: '0.18em',
                      color: '#D95D39',
                      textTransform: 'uppercase',
                    }}
                  >
                    PHASE 02 // MASTERPLANNING &amp; ZONING
                  </span>
                  <h2
                    style={{
                      margin: '0.4rem 0 0',
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(2.3rem, 4.8vw, 4.4rem)',
                      lineHeight: 0.94,
                      letterSpacing: '0.02em',
                      textTransform: 'uppercase',
                      color: '#141414',
                    }}
                  >
                    From plan to <span style={{ color: '#D95D39' }}>handover</span>
                  </h2>
                </div>

                <p
                  style={{
                    margin: 0,
                    fontSize: 'clamp(0.9rem, 1.12vw, 1rem)',
                    lineHeight: 1.56,
                    color: '#3F3B37',
                  }}
                >
                  Inspect any massing parcel on the interactive 3D CAD floor-plate grid to
                  evaluate zoning envelopes, floor-area ratios, and structural bay allocation.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.45rem' }}>
                  {ZONING_PARCELS.map((parcel) => {
                    const isActive = selectedParcel.id === parcel.id;
                    return (
                      <button
                        key={parcel.id}
                        type="button"
                        onClick={() => setSelectedParcelId(parcel.id)}
                        style={{
                          textAlign: 'left',
                          padding: '0.55rem 0.7rem',
                          border: isActive
                            ? '1px solid #D95D39'
                            : '1px solid rgba(20, 20, 20, 0.14)',
                          backgroundColor: isActive ? '#141414' : 'rgba(255, 255, 255, 0.6)',
                          color: isActive ? '#F4F1EA' : '#141414',
                          cursor: 'pointer',
                        }}
                      >
                        <div
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.66rem',
                            color: '#D95D39',
                          }}
                        >
                          {parcel.code} // {parcel.heightLimit}
                        </div>
                        <div style={{ fontSize: '0.82rem', fontWeight: 600, marginTop: '0.15rem' }}>
                          {parcel.name}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div
                  style={{
                    backgroundColor: '#EAE4D8',
                    borderLeft: '4px solid #D95D39',
                    padding: '0.8rem 0.95rem',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      color: '#3F3B37',
                    }}
                  >
                    <span>{selectedParcel.useType}</span>
                    <span>
                      {selectedParcel.areaSqFt} • {selectedParcel.far}
                    </span>
                  </div>
                </div>
              </div>

              {/* Architectural CAD Site Plan Card */}
              <div
                className="arch-grid-dark"
                style={{
                  backgroundColor: '#141414',
                  color: '#F4F1EA',
                  border: '2px solid #141414',
                  boxShadow: '10px 10px 0px #D95D39',
                  padding: '1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.65rem',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderBottom: '1px solid rgba(244, 241, 234, 0.14)',
                    paddingBottom: '0.5rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    <Compass size={15} color="#D95D39" />
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        letterSpacing: '0.13em',
                      }}
                    >
                      CAD SITE PLAN // 3D FLOOR-PLATE ZONING
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.66rem',
                      color: '#D95D39',
                    }}
                  >
                    SCALE 1:500 • NORTH ↑
                  </span>
                </div>

                <div
                  style={{
                    height: 'clamp(195px, 32vh, 325px)',
                    width: '100%',
                    border: '1px solid rgba(244, 241, 234, 0.14)',
                  }}
                >
                  <Canvas
                    shadows
                    dpr={[1, 2]}
                    camera={{ position: [4.6, 4.3, 4.8], fov: 35 }}
                    gl={{ antialias: true }}
                  >
                    <color attach="background" args={['#141414']} />
                    <ambientLight intensity={0.65} />
                    <directionalLight position={[6, 10, 4]} intensity={1.5} castShadow />
                    <CADSitePlanMesh
                      selectedId={selectedParcelId}
                      hoveredId={hoveredParcelId}
                      onSelect={setSelectedParcelId}
                      onHover={setHoveredParcelId}
                    />
                    <OrbitControls
                      enableZoom={false}
                      enablePan={false}
                      maxPolarAngle={Math.PI / 2.2}
                      minPolarAngle={Math.PI / 6}
                    />
                  </Canvas>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.66rem',
                    color: 'rgba(244, 241, 234, 0.62)',
                  }}
                >
                  <span>
                    PARCEL: {selectedParcel.code} — {selectedParcel.name.toUpperCase()}
                  </span>
                  <span>CLICK MASSING OR DRAG VIEW</span>
                </div>
              </div>
            </div>
          </article>

          {/* PANEL 3: Recent Projects Showcase */}
          <article
            className="arch-grid-bg"
            style={{
              width: '100vw',
              height: '100%',
              flexShrink: 0,
              padding: '3.4rem clamp(1rem, 3.5vw, 3rem) 1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderLeft: '1px solid rgba(20, 20, 20, 0.14)',
              overflowY: 'auto',
            }}
          >
            <div
              style={{
                maxWidth: '1360px',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.15rem',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                  gap: '1rem',
                  borderBottom: '1px solid rgba(20, 20, 20, 0.14)',
                  paddingBottom: '0.85rem',
                }}
              >
                <div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      letterSpacing: '0.18em',
                      color: '#D95D39',
                      textTransform: 'uppercase',
                    }}
                  >
                    PHASE 03 // BUILT PORTFOLIO
                  </span>
                  <h2
                    style={{
                      margin: '0.3rem 0 0',
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(2.2rem, 4.6vw, 4.1rem)',
                      lineHeight: 0.94,
                      letterSpacing: '0.02em',
                      textTransform: 'uppercase',
                      color: '#141414',
                    }}
                  >
                    Our recent <span style={{ color: '#D95D39' }}>projects</span>
                  </h2>
                </div>

                {/* Completion Stats */}
                <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                  <div
                    style={{
                      backgroundColor: '#141414',
                      color: '#F4F1EA',
                      padding: '0.55rem 1rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                    }}
                  >
                    <Building2 size={17} color="#D95D39" />
                    <div>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', lineHeight: 1 }}>
                        28 COMPLETED
                      </div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'rgba(244, 241, 234, 0.65)' }}>
                        LANDMARK STRUCTURES
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: '#D95D39',
                      color: '#F4F1EA',
                      padding: '0.55rem 1rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                    }}
                  >
                    <CheckCircle2 size={17} color="#F4F1EA" />
                    <div>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', lineHeight: 1 }}>
                        100% ON-TIME
                      </div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'rgba(244, 241, 234, 0.88)' }}>
                        SCHEDULE PRECISION
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3-Column Architectural Project Grid */}
              <div
                className="halden-projects-grid"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '1.1rem',
                }}
              >
                {PROJECTS.map((project) => (
                  <motion.div
                    key={project.id}
                    whileHover={{ y: -8 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    onClick={onStartProject}
                    style={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid rgba(20, 20, 20, 0.18)',
                      boxShadow: '6px 6px 0px rgba(20, 20, 20, 0.12)',
                      display: 'flex',
                      flexDirection: 'column',
                      cursor: 'pointer',
                      overflow: 'hidden',
                    }}
                  >
                    <ProjectElevationGraphic variant={project.id} />

                    <div
                      style={{
                        padding: '0.95rem 1rem 1rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.55rem',
                        flex: 1,
                        justifyContent: 'space-between',
                      }}
                    >
                      <div>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.64rem',
                            letterSpacing: '0.1em',
                            color: '#D95D39',
                          }}
                        >
                          <span>{project.code}</span>
                          <span>{project.completion}</span>
                        </div>

                        <h3
                          style={{
                            margin: '0.3rem 0 0',
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(1.4rem, 2.1vw, 1.85rem)',
                            letterSpacing: '0.03em',
                            color: '#141414',
                            textTransform: 'uppercase',
                          }}
                        >
                          {project.title}
                        </h3>

                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                            marginTop: '0.2rem',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.66rem',
                            color: '#6E6861',
                          }}
                        >
                          <MapPin size={12} />
                          <span>{project.location}</span>
                          <span>•</span>
                          <span>{project.category}</span>
                        </div>

                        <p
                          className="halden-hide-sm"
                          style={{
                            margin: '0.45rem 0 0',
                            fontSize: '0.82rem',
                            lineHeight: 1.45,
                            color: '#3F3B37',
                          }}
                        >
                          {project.highlight}
                        </p>
                      </div>

                      <div
                        style={{
                          borderTop: '1px solid rgba(20, 20, 20, 0.12)',
                          paddingTop: '0.55rem',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <div
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.7rem',
                            fontWeight: 600,
                            color: '#141414',
                          }}
                        >
                          {project.area} <span style={{ color: '#D95D39' }}>/</span>{' '}
                          {project.floors}
                        </div>

                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.25rem',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.66rem',
                            color: '#D95D39',
                            fontWeight: 600,
                          }}
                        >
                          <span>INQUIRE</span>
                          <ArrowUpRight size={13} />
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </article>
        </motion.div>

        {/* Persistent Bottom Asphalt Road Track with Continuous 3D Dump Truck */}
        <div
          style={{
            position: 'relative',
            height: '88px',
            flexShrink: 0,
            width: '100%',
            backgroundColor: '#141414',
            borderTop: '4px solid #3F3B37',
            overflow: 'hidden',
          }}
        >
          <motion.div
            style={{
              x: roadStripShift,
              width: '140%',
              height: '4px',
              marginTop: '40px',
              backgroundImage:
                'repeating-linear-gradient(to right, rgba(217, 93, 57, 0.85) 0px, rgba(217, 93, 57, 0.85) 42px, transparent 42px, transparent 84px)',
            }}
          />

          <div
            style={{
              position: 'absolute',
              bottom: '8px',
              left: 'clamp(1rem, 3vw, 2.5rem)',
              right: 'clamp(1rem, 3vw, 2.5rem)',
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.66rem',
              letterSpacing: '0.16em',
              color: 'rgba(244, 241, 234, 0.5)',
            }}
          >
            <span>STA 0+00 // CONCEPT</span>
            <span>STA 1+50 // MASTERPLAN</span>
            <span>STA 3+00 // HANDOVER</span>
          </div>

          <DumpTruckCanvas
            truckXRef={truckXRef}
            bedTiltRef={bedTiltRef}
            height="140px"
            roadWidth={32}
            cameraDistance={10.5}
          />
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .halden-panel-grid-2 {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
          }
          .halden-projects-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }
        @media (max-width: 720px) {
          .halden-hide-sm {
            display: none !important;
          }
          .halden-projects-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
