'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Floating musical note
function MusicNote({ position, scale = 1, color = '#60a5fa' }: { position: [number, number, number]; scale?: number; color?: string }) {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <group ref={meshRef} position={position} scale={scale}>
        {/* Note head */}
        <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 6]}>
          <sphereGeometry args={[0.15, 32, 32]} />
          <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Note stem */}
        <mesh position={[0.12, 0.4, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.8, 16]} />
          <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Note flag */}
        <mesh position={[0.2, 0.7, 0]} rotation={[0, 0, -Math.PI / 4]}>
          <boxGeometry args={[0.2, 0.05, 0.02]} />
          <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
        </mesh>
      </group>
    </Float>
  );
}

// Treble clef stylized
function TrebleClef({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
      <mesh ref={meshRef} position={position}>
        <torusKnotGeometry args={[0.4, 0.08, 128, 16, 2, 3]} />
        <MeshDistortMaterial
          color="#818cf8"
          metalness={0.9}
          roughness={0.1}
          distort={0.2}
          speed={2}
        />
      </mesh>
    </Float>
  );
}

// Lute/violin stylized shape
function Instrument({ position, rotation = [0, 0, 0] }: { position: [number, number, number]; rotation?: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2 + rotation[1];
    }
  });

  return (
    <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
      <group ref={groupRef} position={position} rotation={rotation}>
        {/* Body */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.5, 32, 32]} />
          <meshStandardMaterial color="#92400e" metalness={0.3} roughness={0.7} />
        </mesh>
        {/* Neck */}
        <mesh position={[0, 0.8, 0]}>
          <cylinderGeometry args={[0.08, 0.1, 1, 16]} />
          <meshStandardMaterial color="#78350f" metalness={0.2} roughness={0.8} />
        </mesh>
        {/* Head */}
        <mesh position={[0, 1.4, 0]}>
          <boxGeometry args={[0.15, 0.25, 0.08]} />
          <meshStandardMaterial color="#78350f" metalness={0.2} roughness={0.8} />
        </mesh>
        {/* Strings */}
        {[-0.06, -0.02, 0.02, 0.06].map((x, i) => (
          <mesh key={i} position={[x, 0.4, 0.1]}>
            <cylinderGeometry args={[0.005, 0.005, 1.2, 8]} />
            <meshStandardMaterial color="#fbbf24" metalness={0.9} roughness={0.1} />
          </mesh>
        ))}
        {/* Sound hole */}
        <mesh position={[0, 0, 0.51]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.12, 0.02, 16, 32]} />
          <meshStandardMaterial color="#1c1917" metalness={0.1} roughness={0.9} />
        </mesh>
      </group>
    </Float>
  );
}

// Floating orbs representing sound waves
function SoundOrb({ position, color, size = 0.3 }: { position: [number, number, number]; color: string; size?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.scale.setScalar(size + Math.sin(state.clock.elapsedTime * 2) * 0.1);
    }
  });

  return (
    <Float speed={3} rotationIntensity={0} floatIntensity={2}>
      <mesh ref={meshRef} position={position}>
        <sphereGeometry args={[size, 32, 32]} />
        <MeshDistortMaterial
          color={color}
          metalness={0.2}
          roughness={0.1}
          transparent
          opacity={0.6}
          distort={0.4}
          speed={3}
        />
      </mesh>
    </Float>
  );
}

// Main scene content
function SceneContent() {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#60a5fa" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#818cf8" />
      <spotLight
        position={[0, 10, 5]}
        angle={0.3}
        penumbra={1}
        intensity={1}
        color="#fff"
      />

      {/* Stars background */}
      <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />

      {/* Musical elements */}
      <TrebleClef position={[2, 1, -2]} />

      <Instrument position={[-2, 0, -1]} rotation={[0, 0.5, 0.2]} />

      <MusicNote position={[3, 2, -3]} scale={0.8} color="#60a5fa" />
      <MusicNote position={[-3, 1, -2]} scale={0.6} color="#818cf8" />
      <MusicNote position={[1, -1, -2]} scale={0.5} color="#a78bfa" />
      <MusicNote position={[-1, 2, -4]} scale={0.7} color="#60a5fa" />
      <MusicNote position={[4, -1, -5]} scale={0.4} color="#c4b5fd" />

      {/* Sound orbs */}
      <SoundOrb position={[0, 0, -3]} color="#3b82f6" size={0.4} />
      <SoundOrb position={[2, -2, -4]} color="#6366f1" size={0.25} />
      <SoundOrb position={[-2, 2, -5]} color="#8b5cf6" size={0.35} />
      <SoundOrb position={[3, 1, -6]} color="#60a5fa" size={0.2} />
      <SoundOrb position={[-3, -1, -4]} color="#818cf8" size={0.3} />

      {/* Additional floating elements */}
      <Float speed={2} rotationIntensity={1} floatIntensity={1}>
        <mesh position={[-4, 0, -6]}>
          <octahedronGeometry args={[0.3]} />
          <meshStandardMaterial color="#60a5fa" metalness={0.9} roughness={0.1} transparent opacity={0.7} />
        </mesh>
      </Float>

      <Float speed={1.5} rotationIntensity={0.8} floatIntensity={1.2}>
        <mesh position={[4, 2, -5]}>
          <icosahedronGeometry args={[0.25]} />
          <meshStandardMaterial color="#818cf8" metalness={0.9} roughness={0.1} transparent opacity={0.7} />
        </mesh>
      </Float>

      <Float speed={1.8} rotationIntensity={0.6} floatIntensity={0.9}>
        <mesh position={[0, 3, -7]}>
          <dodecahedronGeometry args={[0.35]} />
          <meshStandardMaterial color="#a78bfa" metalness={0.9} roughness={0.1} transparent opacity={0.6} />
        </mesh>
      </Float>
    </>
  );
}

export default function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      className="w-full h-full"
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
    >
      <color attach="background" args={['#020617']} />
      <fog attach="fog" args={['#020617', 5, 20]} />
      <SceneContent />
    </Canvas>
  );
}
