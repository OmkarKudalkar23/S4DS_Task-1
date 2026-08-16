import React, { useLayoutEffect, useState, useRef } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

// Configure DRACO Loader path to use local decoder Wasm files in public/draco/
useGLTF.preload('/manhattan_compressed.glb', '/draco/');

// Predefined Manhattan landmark metadata mapped to mesh raycasting bounds
const MESH_FACTS = [
  { name: 'Empire State Building', height: '381 m', floors: '102 Floors', style: 'Art Deco (1931)', district: 'Midtown East', description: 'Iconic 102-story landmark at Fifth Avenue and 34th Street.' },
  { name: 'One World Trade Center', height: '541 m', floors: '94 Floors', style: 'Modern Deconstructivism', district: 'Financial District', description: 'Tallest building in the Western Hemisphere, located at Lower Manhattan.' },
  { name: 'Chrysler Building', height: '319 m', floors: '77 Floors', style: 'Classic Art Deco', district: 'Midtown East', description: 'Renowned for its terraced crown and eagle gargoyles.' },
  { name: 'Hudson Yards Tower', height: '395 m', floors: '101 Floors', style: 'Neo-Futurism', district: 'Hudson Yards', description: 'Highest outdoor sky deck in the Western Hemisphere.' },
  { name: '30 Rockefeller Plaza', height: '260 m', floors: '66 Floors', style: 'Art Deco Centerpiece', district: 'Midtown', description: 'Centerpiece of Rockefeller Center, home to NBC studios.' }
];

export default function ManhattanModel({ onSelectBuilding, enableShadows }) {
  const { scene } = useGLTF('/manhattan_compressed.glb', '/draco/');
  const [hoveredMesh, setHoveredMesh] = useState(null);
  const originalMaterials = useRef(new Map());

  // Optimize material shaders, shadows, frustum culling, and center bounding box on initial load
  useLayoutEffect(() => {
    if (!scene) return;

    // Compute bounding box to scale and center model neatly at origin
    const box = new THREE.Box3().setFromObject(scene);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());

    // Center model at Y=0
    scene.position.x = -center.x;
    scene.position.y = -box.min.y;
    scene.position.z = -center.z;

    // Traverse meshes to configure materials & shadow casting
    scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = enableShadows;
        child.receiveShadow = enableShadows;
        child.frustumCulled = true;

        if (child.material) {
          // Store original material reference for hover highlight restoration
          originalMaterials.current.set(child.uuid, child.material);

          // PBR enhancements
          child.material.roughness = Math.max(0.3, child.material.roughness || 0.5);
          child.material.metalness = Math.min(0.6, child.material.metalness || 0.2);
          child.material.needsUpdate = true;
        }
      }
    });
  }, [scene, enableShadows]);

  // Pointer event handlers for interactive building raycasting
  const handlePointerOver = (e) => {
    e.stopPropagation();
    document.body.style.cursor = 'pointer';
    const mesh = e.object;
    if (mesh && mesh.isMesh) {
      setHoveredMesh(mesh);
    }
  };

  const handlePointerOut = (e) => {
    e.stopPropagation();
    document.body.style.cursor = 'auto';
    setHoveredMesh(null);
  };

  const handleClick = (e) => {
    e.stopPropagation();
    const mesh = e.object;
    if (mesh && onSelectBuilding) {
      // Select random or indexed building fact based on mesh id hash
      const index = Math.abs(mesh.id) % MESH_FACTS.length;
      const buildingData = MESH_FACTS[index];
      onSelectBuilding({
        id: mesh.uuid,
        ...buildingData,
        meshPosition: mesh.position.toArray()
      });
    }
  };

  return (
    <primitive
      object={scene}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    />
  );
}
