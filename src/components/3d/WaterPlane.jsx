import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function WaterPlane({ preset }) {
  const meshRef = useRef();

  // Animate water subtle wave movement
  useFrame(({ clock }) => {
    if (meshRef.current && meshRef.current.material) {
      meshRef.current.material.roughness = 0.15 + Math.sin(clock.getElapsedTime() * 0.5) * 0.05;
    }
  });

  const isNight = preset === 'night';
  const waterColor = isNight ? '#030712' : preset === 'sunset' ? '#1e1b4b' : '#0f172a';

  return (
    <mesh
      ref={meshRef}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -0.2, 0]}
      receiveShadow
    >
      <planeGeometry args={[1200, 1200, 32, 32]} />
      <meshStandardMaterial
        color={waterColor}
        roughness={0.15}
        metalness={0.8}
        envMapIntensity={1.2}
      />
    </mesh>
  );
}
