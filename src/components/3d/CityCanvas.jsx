import React, { Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { useProgress, PerformanceMonitor, Stats } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';

import EnvironmentControls from './EnvironmentControls';
import CameraManager from './CameraManager';
import ManhattanModel from './ManhattanModel';
import TrafficSystem from './TrafficSystem';
import WaterPlane from './WaterPlane';

// Progress notifier for LoadingScreen
function ProgressNotifier({ onProgressChange }) {
  const { progress } = useProgress();
  useEffect(() => {
    if (onProgressChange) onProgressChange(progress);
  }, [progress, onProgressChange]);
  return null;
}

export default function CityCanvas({
  preset,
  cameraMode,
  setCameraPos,
  targetPosition,
  targetLookAt,
  showTraffic,
  quality,
  enableBloom,
  enableShadows,
  showStats,
  onSelectBuilding,
  onProgressChange
}) {
  // Device Pixel Ratio scaling based on quality preset
  const dpr = quality === 'low' ? 0.75 : quality === 'medium' ? 1 : quality === 'high' ? [1, 1.5] : [1, 2];

  return (
    <Canvas
      shadows={enableShadows}
      dpr={dpr}
      camera={{ position: [0, 90, 180], fov: 45, near: 1, far: 1000 }}
      gl={{
        antialias: quality !== 'low',
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: preset === 'night' ? 0.8 : preset === 'sunset' ? 1.2 : 1.0
      }}
      style={{ width: '100vw', height: '100vh', position: 'absolute', inset: 0 }}
    >
      <Suspense fallback={null}>
        <ProgressNotifier onProgressChange={onProgressChange} />
        
        {/* Dynamic Atmosphere Lighting */}
        <EnvironmentControls preset={preset} enableShadows={enableShadows} />

        {/* Camera Navigation Manager */}
        <CameraManager
          cameraMode={cameraMode}
          setCameraPos={setCameraPos}
          targetPosition={targetPosition}
          targetLookAt={targetLookAt}
        />

        {/* 3D Manhattan Draco Compressed City Model */}
        <ManhattanModel
          onSelectBuilding={onSelectBuilding}
          enableShadows={enableShadows}
        />

        {/* Traffic Light Particles */}
        <TrafficSystem showTraffic={showTraffic} />

        {/* Ocean Water Surface */}
        <WaterPlane preset={preset} />

        {/* Post-Processing Cinematic Shader Effects */}
        {enableBloom && (
          <EffectComposer disableNormalPass>
            <Bloom
              intensity={preset === 'night' ? 1.5 : 0.4}
              luminanceThreshold={preset === 'night' ? 0.2 : 0.8}
              luminanceSmoothing={0.9}
              mipmapBlur
            />
            <Vignette eskil={false} offset={0.1} darkness={0.6} />
          </EffectComposer>
        )}
      </Suspense>

      {/* Performance Stats FPS Monitor */}
      {showStats && <Stats />}
    </Canvas>
  );
}
