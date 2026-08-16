import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const CAR_COUNT = 600;

export default function TrafficSystem({ showTraffic }) {
  const meshRef = useRef();

  // Create instanced particle data representing vehicles along 4 main Manhattan avenues
  const particles = useMemo(() => {
    const data = [];
    for (let i = 0; i < CAR_COUNT; i++) {
      // Pick avenue lane (-120, -40, 40, 120)
      const avenue = [-110, -40, 30, 100][i % 4];
      const zPos = (Math.random() - 0.5) * 400;
      const speed = (0.5 + Math.random() * 0.8) * (i % 2 === 0 ? 1 : -1);
      const isHeadlight = i % 2 === 0;

      data.push({
        x: avenue + (Math.random() - 0.5) * 3,
        y: 1.5,
        z: zPos,
        speed,
        isHeadlight
      });
    }
    return data;
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const whiteColor = useMemo(() => new THREE.Color('#38bdf8'), []);
  const redColor = useMemo(() => new THREE.Color('#ef4444'), []);

  // Update particle positions every frame
  useFrame((_, delta) => {
    if (!meshRef.current || !showTraffic) return;

    particles.forEach((p, i) => {
      p.z += p.speed * delta * 50;
      if (p.z > 200) p.z = -200;
      if (p.z < -200) p.z = 200;

      dummy.position.set(p.x, p.y, p.z);
      dummy.scale.set(0.6, 0.4, 1.8);
      dummy.updateMatrix();

      meshRef.current.setMatrixAt(i, dummy.matrix);
      meshRef.current.setColorAt(i, p.isHeadlight ? whiteColor : redColor);
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor) meshRef.current.instanceColor.needsUpdate = true;
  });

  if (!showTraffic) return null;

  return (
    <instancedMesh ref={meshRef} args={[null, null, CAR_COUNT]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  );
}
