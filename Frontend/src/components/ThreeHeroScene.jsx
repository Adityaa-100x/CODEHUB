import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, OrbitControls, Sphere } from '@react-three/drei';

function CentralCore() {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
      <Sphere ref={meshRef} args={[1.6, 64, 64]} scale={1.2}>
        <MeshDistortMaterial
          color="#6366f1"
          attach="material"
          distort={0.4}
          speed={3}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  );
}

function OrbitingRing() {
  const ringRef = useRef();

  useFrame((state, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.5;
      ringRef.current.rotation.x += delta * 0.2;
    }
  });

  return (
    <mesh ref={ringRef}>
      <torusGeometry args={[3, 0.04, 16, 100]} />
      <meshStandardMaterial color="#a855f7" wireframe emissive="#a855f7" emissiveIntensity={0.5} />
    </mesh>
  );
}

function FloatingTechCube({ position, color }) {
  const cubeRef = useRef();

  useFrame((state, delta) => {
    if (cubeRef.current) {
      cubeRef.current.rotation.x += delta * 0.5;
      cubeRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <Float speed={3} rotationIntensity={2} floatIntensity={3}>
      <mesh ref={cubeRef} position={position}>
        <boxGeometry args={[0.7, 0.7, 0.7]} />
        <meshStandardMaterial color={color} metalness={0.6} roughness={0.3} />
      </mesh>
    </Float>
  );
}

const ThreeHeroScene = () => {
  return (
    <div className="w-full h-[420px] sm:h-[500px] relative rounded-3xl overflow-hidden glass-card border border-indigo-500/20 shadow-2xl shadow-indigo-500/10">
      {/* Overlay Badge */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/70 backdrop-blur-md border border-slate-800 text-xs font-mono text-indigo-300">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        <span>Three.js Interactive Scene</span>
      </div>

      <div className="absolute bottom-4 right-4 z-10 text-xs text-slate-400 font-mono bg-slate-950/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-800">
        Drag to rotate 3D Space
      </div>

      <Canvas camera={{ position: [0, 0, 7], fov: 50 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#6366f1" />
        <pointLight position={[-10, -10, -5]} intensity={1} color="#ec4899" />
        
        <CentralCore />
        <OrbitingRing />
        
        <FloatingTechCube position={[-2.5, 1.8, 0]} color="#3b82f6" />
        <FloatingTechCube position={[2.8, -1.5, 0.5]} color="#ec4899" />
        <FloatingTechCube position={[-2.2, -1.8, -1]} color="#10b981" />
        <FloatingTechCube position={[2.4, 2, -0.5]} color="#f59e0b" />

        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.5} />
      </Canvas>
    </div>
  );
};

export default ThreeHeroScene;
