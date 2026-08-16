import React from 'react';
import { Sky, Stars } from '@react-three/drei';
import * as THREE from 'three';

export default function EnvironmentControls({ preset, enableShadows }) {
  // Preset configs
  const isNight = preset === 'night';
  const isSunset = preset === 'sunset';
  const isFog = preset === 'fog';

  // Sunlight position & color settings
  let sunPosition = [100, 150, 100];
  let sunColor = '#ffffff';
  let ambientColor = '#88aaff';
  let ambientIntensity = 0.8;
  let dirIntensity = 2.0;
  let fogColor = '#0b0f19';
  let fogNear = 100;
  let fogFar = 800;

  if (isSunset) {
    sunPosition = [200, 30, -100];
    sunColor = '#ff8833';
    ambientColor = '#ffaa66';
    ambientIntensity = 1.0;
    dirIntensity = 2.5;
    fogColor = '#2d182e';
    fogNear = 80;
    fogFar = 700;
  } else if (isNight) {
    sunPosition = [0, -50, 0];
    ambientColor = '#1e1b4b';
    ambientIntensity = 0.4;
    dirIntensity = 0.1;
    fogColor = '#07090e';
    fogNear = 50;
    fogFar = 500;
  } else if (isFog) {
    sunPosition = [50, 60, 50];
    sunColor = '#ddddee';
    ambientColor = '#94a3b8';
    ambientIntensity = 0.9;
    dirIntensity = 1.2;
    fogColor = '#94a3b8';
    fogNear = 20;
    fogFar = 400;
  }

  return (
    <>
      {/* Background & Atmospheric Fog */}
      <color attach="background" args={[fogColor]} />
      <fog attach="fog" args={[fogColor, fogNear, fogFar]} />

      {/* Sky / Starry Night Shader */}
      {isNight ? (
        <Stars radius={300} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      ) : (
        <Sky
          distance={450000}
          sunPosition={sunPosition}
          inclination={isSunset ? 0.6 : 0}
          azimuth={0.25}
          turbidity={isSunset ? 8 : 2}
          rayleigh={isSunset ? 4 : 0.5}
        />
      )}

      {/* Ambient Fill Light */}
      <ambientLight color={ambientColor} intensity={ambientIntensity} />

      {/* Directional Sun / Moon Light */}
      <directionalLight
        position={sunPosition}
        color={sunColor}
        intensity={dirIntensity}
        castShadow={enableShadows}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={10}
        shadow-camera-far={600}
        shadow-camera-left={-250}
        shadow-camera-right={250}
        shadow-camera-top={250}
        shadow-camera-bottom={-250}
        shadow-bias={-0.0001}
      />

      {/* Cyberpunk Night Accent Spotlights */}
      {isNight && (
        <>
          <pointLight position={[0, 40, 0]} color="#38bdf8" intensity={4} distance={300} />
          <pointLight position={[-100, 50, -50]} color="#a855f7" intensity={4} distance={300} />
          <pointLight position={[100, 50, 50]} color="#f43f5e" intensity={4} distance={300} />
        </>
      )}
    </>
  );
}
