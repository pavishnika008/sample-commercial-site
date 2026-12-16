import { useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';

export interface DumpTruckCanvasProps {
  /** Ref holding world X position of the truck along the road (-11 to +11). */
  truckXRef: { current: number };
  /** Ref holding hydraulic dumper bed tilt angle in radians (0 to ~0.72). */
  bedTiltRef: { current: number };
  /** Optional height of canvas container. */
  height?: string;
  /** Optional horizontal span of the road strip in world units. */
  roadWidth?: number;
  /** Camera orthographic-like distance for framing. */
  cameraDistance?: number;
}

const WHEEL_RADIUS = 0.42;
const WHEEL_X_POSITIONS = [-1.45, -0.52, 1.38] as const;

function DumpTruckRig({
  truckXRef,
  bedTiltRef,
}: {
  truckXRef: { current: number };
  bedTiltRef: { current: number };
}) {
  const truckGroupRef = useRef<THREE.Group>(null);
  const bedPivotRef = useRef<THREE.Group>(null);
  const pistonRef = useRef<THREE.Mesh>(null);
  const cargoRef = useRef<THREE.Group>(null);
  const wheelRefs = useRef<(THREE.Group | null)[]>([]);

  useFrame(() => {
    const posX = truckXRef.current;
    const tilt = bedTiltRef.current;

    if (truckGroupRef.current) {
      truckGroupRef.current.position.x = posX;
    }

    // Rotate wheels proportionally to distance traveled
    const spinAngle = -posX / WHEEL_RADIUS;
    wheelRefs.current.forEach((wheel) => {
      if (wheel) {
        wheel.rotation.z = spinAngle;
      }
    });

    // Hydraulic dumper bed tilt (pivoted at rear hinge, lifting front)
    if (bedPivotRef.current) {
      bedPivotRef.current.rotation.z = tilt;
    }

    // Extending hydraulic ram cylinder
    if (pistonRef.current) {
      const ext = 0.72 + tilt * 1.45;
      pistonRef.current.scale.y = ext;
      pistonRef.current.position.y = 0.72 + tilt * 0.62;
      pistonRef.current.rotation.z = -0.35 + tilt * 0.42;
    }

    // Aggregate blocks shift slightly backward during unload
    if (cargoRef.current) {
      cargoRef.current.position.x = THREE.MathUtils.lerp(0.95, 0.55, tilt / 0.75);
    }
  });

  return (
    <group ref={truckGroupRef} position={[0, 0, 0]}>
      {/* Main Heavy Steel Chassis */}
      <mesh position={[0.05, 0.54, 0]} castShadow receiveShadow>
        <boxGeometry args={[4.1, 0.24, 1.15]} />
        <meshStandardMaterial color="#141414" roughness={0.6} metalness={0.45} />
      </mesh>

      {/* Rear Bumper & Mudflaps */}
      <mesh position={[-1.95, 0.46, 0]} castShadow>
        <boxGeometry args={[0.18, 0.3, 1.25]} />
        <meshStandardMaterial color="#2b2825" roughness={0.7} metalness={0.3} />
      </mesh>

      {/* Cab Assembly (facing +X) */}
      <group position={[1.45, 0.66, 0]}>
        {/* Lower Cab Body */}
        <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.38, 0.9, 1.28]} />
          <meshStandardMaterial color="#F4F1EA" roughness={0.5} metalness={0.12} />
        </mesh>
        {/* Upper Cab Roof */}
        <mesh position={[-0.1, 1.06, 0]} castShadow>
          <boxGeometry args={[1.12, 0.45, 1.24]} />
          <meshStandardMaterial color="#EAE4D8" roughness={0.55} metalness={0.1} />
        </mesh>
        {/* Sloped Windshield */}
        <mesh position={[0.42, 0.98, 0]} rotation={[0, 0, -0.32]}>
          <boxGeometry args={[0.12, 0.52, 1.12]} />
          <meshStandardMaterial color="#1e2226" roughness={0.15} metalness={0.8} />
        </mesh>
        {/* Side Windows */}
        <mesh position={[-0.08, 0.98, 0.63]}>
          <boxGeometry args={[0.72, 0.34, 0.04]} />
          <meshStandardMaterial color="#1e2226" roughness={0.15} metalness={0.8} />
        </mesh>
        <mesh position={[-0.08, 0.98, -0.63]}>
          <boxGeometry args={[0.72, 0.34, 0.04]} />
          <meshStandardMaterial color="#1e2226" roughness={0.15} metalness={0.8} />
        </mesh>
        {/* Front Grille & Terracotta Accent */}
        <mesh position={[0.7, 0.42, 0]}>
          <boxGeometry args={[0.06, 0.56, 0.92]} />
          <meshStandardMaterial color="#141414" roughness={0.4} metalness={0.5} />
        </mesh>
        <mesh position={[0.71, 0.72, 0]}>
          <boxGeometry args={[0.06, 0.1, 1.24]} />
          <meshStandardMaterial color="#D95D39" roughness={0.5} metalness={0.2} />
        </mesh>
        {/* Headlights */}
        <mesh position={[0.71, 0.25, 0.44]}>
          <boxGeometry args={[0.06, 0.14, 0.2]} />
          <meshStandardMaterial color="#fff3d1" emissive="#ffb84d" emissiveIntensity={1.6} />
        </mesh>
        <mesh position={[0.71, 0.25, -0.44]}>
          <boxGeometry args={[0.06, 0.14, 0.2]} />
          <meshStandardMaterial color="#fff3d1" emissive="#ffb84d" emissiveIntensity={1.6} />
        </mesh>
        {/* Vertical Exhaust Stack */}
        <mesh position={[-0.62, 0.92, -0.52]} castShadow>
          <cylinderGeometry args={[0.055, 0.065, 1.35, 12]} />
          <meshStandardMaterial color="#3F3B37" roughness={0.35} metalness={0.75} />
        </mesh>
        {/* Roof Safety Beacon */}
        <mesh position={[0.02, 1.35, 0]}>
          <cylinderGeometry args={[0.09, 0.11, 0.14, 14]} />
          <meshStandardMaterial color="#D95D39" emissive="#D95D39" emissiveIntensity={1.1} />
        </mesh>
      </group>

      {/* Hydraulic Cylinder Ram */}
      <mesh ref={pistonRef} position={[0.18, 0.72, 0]}>
        <cylinderGeometry args={[0.08, 0.1, 0.95, 12]} />
        <meshStandardMaterial color="#d4d0c8" roughness={0.25} metalness={0.85} />
      </mesh>

      {/* Articulated Dumper Bed (pivots from rear hinge at x = -1.68) */}
      <group ref={bedPivotRef} position={[-1.68, 0.68, 0]}>
        {/* Bed Floor */}
        <mesh position={[1.22, 0.1, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.56, 0.18, 1.36]} />
          <meshStandardMaterial color="#3F3B37" roughness={0.7} metalness={0.35} />
        </mesh>
        {/* Left & Right Terracotta Side Walls */}
        <mesh position={[1.22, 0.56, 0.63]} castShadow receiveShadow>
          <boxGeometry args={[2.56, 0.84, 0.1]} />
          <meshStandardMaterial color="#D95D39" roughness={0.55} metalness={0.18} />
        </mesh>
        <mesh position={[1.22, 0.56, -0.63]} castShadow receiveShadow>
          <boxGeometry args={[2.56, 0.84, 0.1]} />
          <meshStandardMaterial color="#D95D39" roughness={0.55} metalness={0.18} />
        </mesh>
        {/* Front Cab-Shield Lip */}
        <mesh position={[2.46, 0.66, 0]} castShadow>
          <boxGeometry args={[0.14, 1.04, 1.36]} />
          <meshStandardMaterial color="#D95D39" roughness={0.55} metalness={0.2} />
        </mesh>
        {/* Structural Charcoal Side Ribs */}
        {[0.3, 0.95, 1.6, 2.2].map((rx) => (
          <group key={rx}>
            <mesh position={[rx, 0.56, 0.69]} castShadow>
              <boxGeometry args={[0.12, 0.86, 0.05]} />
              <meshStandardMaterial color="#141414" roughness={0.6} metalness={0.35} />
            </mesh>
            <mesh position={[rx, 0.56, -0.69]} castShadow>
              <boxGeometry args={[0.12, 0.86, 0.05]} />
              <meshStandardMaterial color="#141414" roughness={0.6} metalness={0.35} />
            </mesh>
          </group>
        ))}

        {/* Architectural Concrete / Aggregate Cargo Blocks */}
        <group ref={cargoRef} position={[0.95, 0.48, 0]}>
          <mesh position={[0, 0.14, 0]} rotation={[0.05, 0.12, 0.08]} castShadow>
            <boxGeometry args={[0.85, 0.45, 0.9]} />
            <meshStandardMaterial color="#cbc3b6" roughness={0.88} />
          </mesh>
          <mesh position={[0.72, 0.08, -0.14]} rotation={[-0.08, 0.3, 0.04]} castShadow>
            <boxGeometry args={[0.72, 0.38, 0.78]} />
            <meshStandardMaterial color="#b5ac9d" roughness={0.9} />
          </mesh>
          <mesh position={[-0.58, 0.06, 0.12]} rotation={[0.04, -0.2, -0.06]} castShadow>
            <boxGeometry args={[0.64, 0.34, 0.76]} />
            <meshStandardMaterial color="#9e9588" roughness={0.9} />
          </mesh>
        </group>
      </group>

      {/* 3 Axles / 6 Heavy Tires */}
      {WHEEL_X_POSITIONS.map((wx, idx) => (
        <group key={wx} position={[wx, WHEEL_RADIUS, 0]}>
          {[-0.64, 0.64].map((wz, sideIdx) => (
            <group
              key={wz}
              position={[0, 0, wz]}
              ref={(el) => {
                wheelRefs.current[idx * 2 + sideIdx] = el;
              }}
            >
              {/* Tire */}
              <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[WHEEL_RADIUS, WHEEL_RADIUS, 0.28, 20]} />
                <meshStandardMaterial color="#161616" roughness={0.88} metalness={0.08} />
              </mesh>
              {/* Rim */}
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.23, 0.23, 0.3, 12]} />
                <meshStandardMaterial color="#6e6861" roughness={0.4} metalness={0.6} />
              </mesh>
              {/* Terracotta Hub */}
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.09, 0.09, 0.32, 6]} />
                <meshStandardMaterial color="#D95D39" roughness={0.45} metalness={0.3} />
              </mesh>
            </group>
          ))}
        </group>
      ))}
    </group>
  );
}

function AsphaltRoad({ roadWidth }: { roadWidth: number }) {
  const dashCount = Math.floor(roadWidth / 1.8);
  const dashes = Array.from({ length: dashCount }, (_, i) => -roadWidth / 2 + i * 1.8 + 0.9);

  return (
    <group position={[0, 0, 0]}>
      {/* Main Dark Asphalt Strip */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[roadWidth, 4.4]} />
        <meshStandardMaterial color="#1b1a19" roughness={0.92} metalness={0.05} />
      </mesh>
      {/* Front Concrete Curb */}
      <mesh position={[0, 0.06, 1.55]} receiveShadow>
        <boxGeometry args={[roadWidth, 0.12, 0.22]} />
        <meshStandardMaterial color="#3F3B37" roughness={0.8} />
      </mesh>
      {/* Back Safety Terracotta Curb Line */}
      <mesh position={[0, 0.02, -1.35]}>
        <boxGeometry args={[roadWidth, 0.04, 0.1]} />
        <meshStandardMaterial color="#D95D39" roughness={0.65} />
      </mesh>
      {/* Dashed Road Center Markings */}
      {dashes.map((dx) => (
        <mesh key={dx} rotation={[-Math.PI / 2, 0, 0]} position={[dx, 0.012, 0]}>
          <planeGeometry args={[0.92, 0.12]} />
          <meshStandardMaterial color="#F4F1EA" roughness={0.8} opacity={0.75} transparent />
        </mesh>
      ))}
    </group>
  );
}

export function DumpTruckCanvas({
  truckXRef,
  bedTiltRef,
  height = '185px',
  roadWidth = 44,
  cameraDistance = 11.5,
}: DumpTruckCanvasProps) {
  return (
    <div style={{ width: '100%', height, position: 'relative' }}>
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 2.35, cameraDistance], fov: 26, near: 0.1, far: 80 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.85} color="#fff9f0" />
        <hemisphereLight args={['#ffffff', '#2e2b28', 0.6]} />
        <directionalLight
          position={[8, 12, 10]}
          intensity={2.0}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-camera-left={-14}
          shadow-camera-right={14}
          shadow-camera-top={6}
          shadow-camera-bottom={-6}
        />
        <directionalLight position={[-6, 4, 6]} intensity={0.6} color="#D95D39" />

        <AsphaltRoad roadWidth={roadWidth} />
        <DumpTruckRig truckXRef={truckXRef} bedTiltRef={bedTiltRef} />
      </Canvas>
    </div>
  );
}
