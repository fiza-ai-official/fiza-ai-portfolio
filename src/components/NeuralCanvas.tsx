"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, MeshDistortMaterial, Float } from "@react-three/drei";
import * as THREE from "three";

function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, basePositions } = useMemo(() => {
    const count = 900;
    const pos = new Float32Array(count * 3);
    const base = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 2.4 + Math.random() * 1.1;

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      base[i * 3] = x;
      base[i * 3 + 1] = y;
      base[i * 3 + 2] = z;
    }
    return { positions: pos, basePositions: base };
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    const attr = pointsRef.current.geometry.attributes
      .position as THREE.BufferAttribute;

    for (let i = 0; i < attr.count; i++) {
      const bx = basePositions[i * 3];
      const by = basePositions[i * 3 + 1];
      const bz = basePositions[i * 3 + 2];

      const wave = Math.sin(bx * 1.6 + t * 1.3) * 0.12 + Math.cos(by * 1.6 + t) * 0.12;
      attr.setXYZ(i, bx + wave, by + wave * 0.6, bz + wave);
    }
    attr.needsUpdate = true;

    pointsRef.current.rotation.y = t * 0.08 + state.pointer.x * 0.35;
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      state.pointer.y * 0.25,
      0.06
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.032}
        color="#38BDF8"
        transparent
        opacity={0.85}
        sizeAttenuation
      />
    </points>
  );
}

function MorphingCore() {
  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.5}>
      <mesh>
        <icosahedronGeometry args={[1.35, 4]} />
        <MeshDistortMaterial
          color="#0284C7"
          emissive="#06B6D4"
          emissiveIntensity={0.28}
          roughness={0.2}
          metalness={0.85}
          distort={0.34}
          speed={2.2}
          wireframe
        />
      </mesh>
    </Float>
  );
}

export default function NeuralCanvas() {
  return (
    <div className="h-full w-full cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[4, 4, 4]} intensity={1.5} color="#38BDF8" />
        <MorphingCore />
        <ParticleField />
        <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.65} />
      </Canvas>
    </div>
  );
}
