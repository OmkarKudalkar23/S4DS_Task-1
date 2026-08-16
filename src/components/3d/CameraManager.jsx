import React, { useRef, useEffect, useState } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';

// Smooth Cinematic Tour Spline Points around Manhattan Skyline
const TOUR_PATH = [
  new THREE.Vector3(0, 100, 220),
  new THREE.Vector3(140, 80, 140),
  new THREE.Vector3(180, 60, -50),
  new THREE.Vector3(60, 90, -180),
  new THREE.Vector3(-120, 70, -120),
  new THREE.Vector3(-160, 90, 80),
  new THREE.Vector3(0, 100, 220)
];
const tourCurve = new THREE.CatmullRomCurve3(TOUR_PATH, true);

export default function CameraManager({
  cameraMode,
  setCameraPos,
  targetPosition,
  targetLookAt
}) {
  const { camera, gl } = useThree();
  const orbitRef = useRef();
  
  // Drone fly mode keyboard state
  const keysPressed = useRef({});
  const isMouseDown = useRef(false);
  const mouseSensitivity = 0.002;
  const euler = useRef(new THREE.Euler(0, 0, 0, 'YXZ'));
  
  // Tour animation time counter
  const tourProgress = useRef(0);

  // Synchronize camera state with UI radar
  useFrame((state, delta) => {
    if (setCameraPos && camera) {
      setCameraPos({ x: camera.position.x, y: camera.position.y, z: camera.position.z });
    }

    // 1. Drone WASD Flight Mode Logic
    if (cameraMode === 'drone') {
      const speed = keysPressed.current['ShiftLeft'] || keysPressed.current['ShiftRight'] ? 80 : 35;
      const moveDistance = speed * delta;

      const forward = new THREE.Vector3(0, 0, -1).applyEuler(euler.current);
      const right = new THREE.Vector3(1, 0, 0).applyEuler(euler.current);
      const up = new THREE.Vector3(0, 1, 0);

      if (keysPressed.current['KeyW']) camera.position.addScaledVector(forward, moveDistance);
      if (keysPressed.current['KeyS']) camera.position.addScaledVector(forward, -moveDistance);
      if (keysPressed.current['KeyA']) camera.position.addScaledVector(right, -moveDistance);
      if (keysPressed.current['KeyD']) camera.position.addScaledVector(right, moveDistance);
      if (keysPressed.current['KeyE']) camera.position.addScaledVector(up, moveDistance);
      if (keysPressed.current['KeyQ']) camera.position.addScaledVector(up, -moveDistance);

      camera.quaternion.setFromEuler(euler.current);
    }

    // 2. Cinematic Skyline Tour Loop
    if (cameraMode === 'tour') {
      tourProgress.current = (tourProgress.current + delta * 0.04) % 1;
      const pt = tourCurve.getPointAt(tourProgress.current);
      const lookPt = tourCurve.getPointAt((tourProgress.current + 0.05) % 1);
      
      camera.position.lerp(pt, 0.05);
      camera.lookAt(0, 20, 0);
    }
  });

  // Handle Teleport Targets via GSAP smooth tween
  useEffect(() => {
    if (targetPosition) {
      gsap.to(camera.position, {
        x: targetPosition[0],
        y: targetPosition[1],
        z: targetPosition[2],
        duration: 1.5,
        ease: 'power2.inOut'
      });

      if (orbitRef.current && targetLookAt) {
        gsap.to(orbitRef.current.target, {
          x: targetLookAt[0],
          y: targetLookAt[1],
          z: targetLookAt[2],
          duration: 1.5,
          ease: 'power2.inOut'
        });
      }
    }
  }, [targetPosition, targetLookAt, camera]);

  // Setup Keyboard & Mouse Listener for Drone WASD Mode
  useEffect(() => {
    const handleKeyDown = (e) => { keysPressed.current[e.code] = true; };
    const handleKeyUp = (e) => { keysPressed.current[e.code] = false; };

    const handleMouseDown = (e) => {
      if (cameraMode === 'drone' && e.button === 0) {
        isMouseDown.current = true;
      }
    };
    const handleMouseUp = () => { isMouseDown.current = false; };

    const handleMouseMove = (e) => {
      if (cameraMode === 'drone' && isMouseDown.current) {
        euler.current.y -= e.movementX * mouseSensitivity;
        euler.current.x -= e.movementY * mouseSensitivity;
        euler.current.x = Math.max(-Math.PI / 2.2, Math.min(Math.PI / 2.2, euler.current.x));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [cameraMode]);

  return cameraMode === 'orbit' ? (
    <OrbitControls
      ref={orbitRef}
      enableDamping
      dampingFactor={0.05}
      maxPolarAngle={Math.PI / 2 - 0.02}
      minDistance={15}
      maxDistance={450}
    />
  ) : null;
}
