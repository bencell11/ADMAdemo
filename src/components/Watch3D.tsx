'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  WatchConfig,
  caseColors,
  dialColors,
  handsColors,
  strapColors,
} from '@/types/watch';

interface Watch3DProps {
  config: WatchConfig;
}

// Watch Case Component - ADMA style
function WatchCase({ color }: { color: string }) {
  return (
    <group>
      {/* Main case body */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.1, 1.15, 0.35, 64]} />
        <meshStandardMaterial
          color={color}
          metalness={0.9}
          roughness={0.15}
        />
      </mesh>

      {/* Case bezel */}
      <mesh position={[0, 0, 0.18]}>
        <torusGeometry args={[1.05, 0.06, 16, 64]} />
        <meshStandardMaterial
          color={color}
          metalness={0.95}
          roughness={0.1}
        />
      </mesh>

      {/* Case back - transparent for ADMA */}
      <mesh position={[0, 0, -0.17]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.05, 1.05, 0.02, 64]} />
        <meshPhysicalMaterial
          color="#ffffff"
          metalness={0}
          roughness={0}
          transmission={0.9}
          thickness={0.5}
          transparent
          opacity={0.3}
        />
      </mesh>
    </group>
  );
}

// Watch Crown Component
function WatchCrown({ color }: { color: string }) {
  return (
    <group position={[1.25, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
      <mesh>
        <cylinderGeometry args={[0.08, 0.1, 0.2, 32]} />
        <meshStandardMaterial
          color={color}
          metalness={0.9}
          roughness={0.15}
        />
      </mesh>
      {/* Crown ridges */}
      {[...Array(12)].map((_, i) => (
        <mesh
          key={i}
          position={[
            Math.cos(i * Math.PI / 6) * 0.085,
            0,
            Math.sin(i * Math.PI / 6) * 0.085
          ]}
        >
          <boxGeometry args={[0.015, 0.18, 0.015]} />
          <meshStandardMaterial
            color={color}
            metalness={0.9}
            roughness={0.15}
          />
        </mesh>
      ))}
    </group>
  );
}

// Dial Component - ADMA style minimalist
function WatchDial({
  dialColor,
  handColor,
  caseColor,
}: {
  dialColor: string;
  handColor: string;
  caseColor: string;
}) {
  const secondsRef = useRef<THREE.Group>(null);
  const minutesRef = useRef<THREE.Group>(null);
  const hoursRef = useRef<THREE.Group>(null);

  useFrame(() => {
    const now = new Date();
    const seconds = now.getSeconds() + now.getMilliseconds() / 1000;
    const minutes = now.getMinutes() + seconds / 60;
    const hours = (now.getHours() % 12) + minutes / 60;

    if (secondsRef.current) {
      secondsRef.current.rotation.z = -(seconds / 60) * Math.PI * 2;
    }
    if (minutesRef.current) {
      minutesRef.current.rotation.z = -(minutes / 60) * Math.PI * 2;
    }
    if (hoursRef.current) {
      hoursRef.current.rotation.z = -(hours / 12) * Math.PI * 2;
    }
  });

  // ADMA style hour markers - simple batons
  const hourMarkers = [];
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2;
    const isMainMarker = i % 3 === 0;
    const markerLength = isMainMarker ? 0.12 : 0.08;
    const markerRadius = 0.88 - markerLength / 2;

    hourMarkers.push(
      <mesh
        key={i}
        position={[Math.sin(angle) * markerRadius, Math.cos(angle) * markerRadius, 0.19]}
        rotation={[0, 0, -angle]}
      >
        <boxGeometry args={[isMainMarker ? 0.025 : 0.015, markerLength, 0.015]} />
        <meshStandardMaterial
          color={caseColor === '#1a1a1a' ? '#c0c0c0' : caseColor}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
    );
  }

  return (
    <group position={[0, 0, 0.01]}>
      {/* Dial face */}
      <mesh position={[0, 0, 0.17]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1, 1, 0.02, 64]} />
        <meshStandardMaterial
          color={dialColor}
          metalness={0.3}
          roughness={0.7}
        />
      </mesh>

      {/* Subtle sunburst texture on dial */}
      <mesh position={[0, 0, 0.181]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.98, 0.98, 0.001, 64]} />
        <meshStandardMaterial
          color={dialColor}
          metalness={0.5}
          roughness={0.4}
        />
      </mesh>

      {/* Hour markers */}
      {hourMarkers}

      {/* ADMA logo position - small circle */}
      <mesh position={[0, 0.5, 0.19]}>
        <cylinderGeometry args={[0.08, 0.08, 0.005, 32]} />
        <meshStandardMaterial
          color={caseColor === '#1a1a1a' ? '#c0c0c0' : caseColor}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Date window */}
      <mesh position={[0.55, 0, 0.185]}>
        <boxGeometry args={[0.18, 0.12, 0.01]} />
        <meshStandardMaterial color="#ffffff" metalness={0} roughness={0.9} />
      </mesh>

      {/* Hour hand - ADMA style baton */}
      <group ref={hoursRef} position={[0, 0, 0.21]}>
        <mesh position={[0, 0.28, 0]}>
          <boxGeometry args={[0.055, 0.56, 0.02]} />
          <meshStandardMaterial color={handColor} metalness={0.85} roughness={0.15} />
        </mesh>
      </group>

      {/* Minute hand - ADMA style baton */}
      <group ref={minutesRef} position={[0, 0, 0.23]}>
        <mesh position={[0, 0.38, 0]}>
          <boxGeometry args={[0.04, 0.76, 0.015]} />
          <meshStandardMaterial color={handColor} metalness={0.85} roughness={0.15} />
        </mesh>
      </group>

      {/* Second hand - thin with red tip */}
      <group ref={secondsRef} position={[0, 0, 0.25]}>
        <mesh position={[0, 0.3, 0]}>
          <boxGeometry args={[0.012, 0.7, 0.008]} />
          <meshStandardMaterial color={handColor} metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Red tip */}
        <mesh position={[0, 0.68, 0]}>
          <boxGeometry args={[0.012, 0.08, 0.008]} />
          <meshStandardMaterial color="#c41e3a" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Counterweight */}
        <mesh position={[0, -0.1, 0]}>
          <boxGeometry args={[0.025, 0.15, 0.008]} />
          <meshStandardMaterial color={handColor} metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      {/* Center cap */}
      <mesh position={[0, 0, 0.26]}>
        <cylinderGeometry args={[0.04, 0.04, 0.025, 32]} />
        <meshStandardMaterial color={handColor} metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Glass crystal - domed sapphire */}
      <mesh position={[0, 0, 0.23]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.02, 1.02, 0.1, 64]} />
        <meshPhysicalMaterial
          color="#ffffff"
          metalness={0}
          roughness={0}
          transmission={0.98}
          thickness={0.5}
          transparent
          opacity={0.1}
        />
      </mesh>
    </group>
  );
}

// Watch Band Component - ADMA style with curved wrist shape
function WatchBand({
  strapColor,
  stitchColor,
  caseColor,
  isRubber,
}: {
  strapColor: string;
  stitchColor: string;
  caseColor: string;
  isRubber: boolean;
}) {
  // Curved band segment following wrist shape
  const CurvedSegment = ({
    yStart,
    angle,
    isTop,
    showStitch
  }: {
    yStart: number;
    angle: number;
    isTop: boolean;
    showStitch: boolean;
  }) => {
    // Calculate position along curved path (like wrapping around a wrist)
    const radius = 2.8; // Wrist radius
    const x = 0;
    const y = isTop ? yStart : -yStart;
    const z = -radius * (1 - Math.cos(angle));
    const rotX = isTop ? -angle : angle;

    return (
      <group position={[x, y, z]} rotation={[rotX, 0, 0]}>
        {/* Main strap piece */}
        <mesh>
          <boxGeometry args={[0.72, 0.35, isRubber ? 0.1 : 0.07]} />
          <meshStandardMaterial
            color={strapColor}
            metalness={isRubber ? 0.1 : 0.15}
            roughness={isRubber ? 0.7 : 0.85}
          />
        </mesh>
        {/* Stitch lines for leather */}
        {showStitch && !isRubber && stitchColor !== strapColor && (
          <>
            <mesh position={[-0.30, 0, 0.04]}>
              <boxGeometry args={[0.015, 0.30, 0.008]} />
              <meshStandardMaterial color={stitchColor} metalness={0} roughness={0.9} />
            </mesh>
            <mesh position={[0.30, 0, 0.04]}>
              <boxGeometry args={[0.015, 0.30, 0.008]} />
              <meshStandardMaterial color={stitchColor} metalness={0} roughness={0.9} />
            </mesh>
          </>
        )}
        {/* Texture lines for rubber/croco */}
        {(isRubber || strapColor === stitchColor) && (
          <>
            {[...Array(5)].map((_, i) => (
              <mesh key={i} position={[0, -0.12 + i * 0.06, 0.055]}>
                <boxGeometry args={[0.65, 0.02, 0.005]} />
                <meshStandardMaterial
                  color={strapColor}
                  metalness={0.2}
                  roughness={0.6}
                />
              </mesh>
            ))}
          </>
        )}
      </group>
    );
  };

  const topBandSegments = [];
  const bottomBandSegments = [];
  const segmentCount = 7;

  // Top band - curves backward
  for (let i = 0; i < segmentCount; i++) {
    const yStart = 1.4 + i * 0.34;
    const angle = (i / segmentCount) * 0.9; // Curve angle
    topBandSegments.push(
      <CurvedSegment
        key={`top-${i}`}
        yStart={yStart}
        angle={angle}
        isTop={true}
        showStitch={true}
      />
    );
  }

  // Bottom band - curves backward
  for (let i = 0; i < segmentCount; i++) {
    const yStart = 1.4 + i * 0.34;
    const angle = (i / segmentCount) * 0.9;
    bottomBandSegments.push(
      <CurvedSegment
        key={`bottom-${i}`}
        yStart={yStart}
        angle={angle}
        isTop={false}
        showStitch={true}
      />
    );
  }

  return (
    <group>
      {/* Lugs */}
      <mesh position={[-0.55, 1.12, 0]}>
        <boxGeometry args={[0.12, 0.3, 0.2]} />
        <meshStandardMaterial color={caseColor} metalness={0.9} roughness={0.15} />
      </mesh>
      <mesh position={[0.55, 1.12, 0]}>
        <boxGeometry args={[0.12, 0.3, 0.2]} />
        <meshStandardMaterial color={caseColor} metalness={0.9} roughness={0.15} />
      </mesh>
      <mesh position={[-0.55, -1.12, 0]}>
        <boxGeometry args={[0.12, 0.3, 0.2]} />
        <meshStandardMaterial color={caseColor} metalness={0.9} roughness={0.15} />
      </mesh>
      <mesh position={[0.55, -1.12, 0]}>
        <boxGeometry args={[0.12, 0.3, 0.2]} />
        <meshStandardMaterial color={caseColor} metalness={0.9} roughness={0.15} />
      </mesh>

      {/* Spring bars */}
      <mesh position={[0, 1.18, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.03, 0.03, 0.95, 16]} />
        <meshStandardMaterial color={caseColor} metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0, -1.18, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.03, 0.03, 0.95, 16]} />
        <meshStandardMaterial color={caseColor} metalness={0.9} roughness={0.1} />
      </mesh>

      {topBandSegments}
      {bottomBandSegments}

      {/* Buckle - positioned on curved band */}
      <group position={[0, -3.5, -0.8]} rotation={[0.7, 0, 0]}>
        <mesh>
          <boxGeometry args={[0.8, 0.12, 0.06]} />
          <meshStandardMaterial color={caseColor} metalness={0.9} roughness={0.15} />
        </mesh>
        <mesh position={[0, 0.1, 0]}>
          <boxGeometry args={[0.65, 0.06, 0.05]} />
          <meshStandardMaterial color={caseColor} metalness={0.9} roughness={0.15} />
        </mesh>
        {/* Pin */}
        <mesh position={[0, 0.05, 0.035]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.012, 0.012, 0.6, 16]} />
          <meshStandardMaterial color={caseColor} metalness={0.9} roughness={0.1} />
        </mesh>
      </group>

      {/* Keeper loops on bottom strap */}
      <group position={[0, -2.2, -0.25]} rotation={[0.35, 0, 0]}>
        <mesh>
          <boxGeometry args={[0.78, 0.08, 0.12]} />
          <meshStandardMaterial color={strapColor} metalness={0.2} roughness={0.8} />
        </mesh>
      </group>
      <group position={[0, -2.7, -0.45]} rotation={[0.5, 0, 0]}>
        <mesh>
          <boxGeometry args={[0.78, 0.08, 0.12]} />
          <meshStandardMaterial color={strapColor} metalness={0.2} roughness={0.8} />
        </mesh>
      </group>
    </group>
  );
}

// Main Watch Component
export default function Watch3D({ config }: Watch3DProps) {
  const groupRef = useRef<THREE.Group>(null);

  const caseColor = caseColors[config.caseOption];
  const dialColor = dialColors[config.dialOption];
  const handColor = handsColors[config.handsOption];
  const strap = strapColors[config.strapOption];
  const isRubber = config.strapOption.startsWith('caoutchouc');

  return (
    <group ref={groupRef} rotation={[Math.PI / 8, 0, 0]}>
      <WatchCase color={caseColor} />
      <WatchCrown color={caseColor} />
      <WatchDial
        dialColor={dialColor}
        handColor={handColor}
        caseColor={caseColor}
      />
      <WatchBand
        strapColor={strap.main}
        stitchColor={strap.stitch}
        caseColor={caseColor}
        isRubber={isRubber}
      />
    </group>
  );
}
