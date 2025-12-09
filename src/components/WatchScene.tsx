'use client';

import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import Watch3D from './Watch3D';
import { WatchConfig } from '@/types/watch';

interface WatchSceneProps {
  config: WatchConfig;
}

function LoadingFallback() {
  return (
    <mesh>
      <sphereGeometry args={[0.5, 32, 32]} />
      <meshStandardMaterial color="#666" wireframe />
    </mesh>
  );
}

export default function WatchScene({ config }: WatchSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 35 }}
      className="w-full h-full"
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
      style={{ background: 'transparent', overflow: 'visible' }}
    >

      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <spotLight
        position={[5, 5, 5]}
        angle={0.3}
        penumbra={1}
        intensity={1.5}
        castShadow
      />
      <spotLight
        position={[-5, 3, 5]}
        angle={0.4}
        penumbra={1}
        intensity={0.8}
        color="#fff5e6"
      />
      <pointLight position={[0, -3, 3]} intensity={0.4} color="#e6f0ff" />

      <Suspense fallback={<LoadingFallback />}>
        <group rotation={[0, 0.3, 0]}>
          <Watch3D config={config} />
        </group>

        <ContactShadows
          position={[0, -4.5, 0]}
          opacity={0.4}
          scale={10}
          blur={2.5}
          far={4.5}
        />

        <Environment preset="studio" />
      </Suspense>

      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={2}
        maxDistance={15}
        autoRotate={false}
      />
    </Canvas>
  );
}
