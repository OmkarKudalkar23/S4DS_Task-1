import React, { useState, useEffect, useRef } from 'react';
import CityCanvas from './components/3d/CityCanvas';
import LoadingScreen from './components/ui/LoadingScreen';
import ControlPanel from './components/ui/ControlPanel';
import BuildingInfoModal from './components/ui/BuildingInfoModal';
import MiniMap from './components/ui/MiniMap';
import GraphicsModal from './components/ui/GraphicsModal';
import HelpModal from './components/ui/HelpModal';
import './App.css';

export default function App() {
  // Loading State
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadError, setLoadError] = useState(null);

  // 3D Experience Controls
  const [cameraMode, setCameraMode] = useState('orbit'); // 'orbit' | 'drone' | 'tour'
  const [preset, setPreset] = useState('day'); // 'day' | 'sunset' | 'night' | 'fog'
  const [showTraffic, setShowTraffic] = useState(true);

  // Graphics Quality & Performance Options
  const [quality, setQuality] = useState('high'); // 'low' | 'medium' | 'high' | 'ultra'
  const [enableBloom, setEnableBloom] = useState(true);
  const [enableShadows, setEnableShadows] = useState(true);
  const [showStats, setShowStats] = useState(false);

  // Interaction Modals & Radar Teleportation State
  const [selectedBuilding, setSelectedBuilding] = useState(null);
  const [cameraPos, setCameraPos] = useState({ x: 0, y: 90, z: 180 });
  const [targetPosition, setTargetPosition] = useState(null);
  const [targetLookAt, setTargetLookAt] = useState(null);

  // UI Dialog States
  const [graphicsOpen, setGraphicsOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [isAudioMuted, setIsAudioMuted] = useState(true);

  // Ambient Audio Ref
  const audioRef = useRef(null);

  // Smooth loading completion handler
  const handleProgressChange = (prog) => {
    setLoadProgress(prog);
    if (prog >= 100) {
      setTimeout(() => setIsLoaded(true), 600);
    }
  };

  // Teleport handler triggered by MiniMap or Building focus button
  const handleTeleport = (pos, target = [0, 10, 0]) => {
    setTargetPosition(pos);
    setTargetLookAt(target);
    setCameraMode('orbit');
  };

  const handleFocusBuilding = (bld) => {
    if (bld && bld.meshPosition) {
      const p = bld.meshPosition;
      handleTeleport([p[0] + 50, p[1] + 60, p[2] + 80], p);
    }
  };

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      {/* 3D WebGL Canvas Engine */}
      <CityCanvas
        preset={preset}
        cameraMode={cameraMode}
        setCameraPos={setCameraPos}
        targetPosition={targetPosition}
        targetLookAt={targetLookAt}
        showTraffic={showTraffic}
        quality={quality}
        enableBloom={enableBloom}
        enableShadows={enableShadows}
        showStats={showStats}
        onSelectBuilding={setSelectedBuilding}
        onProgressChange={handleProgressChange}
      />

      {/* Loading Overlay */}
      {!isLoaded && <LoadingScreen progress={loadProgress} error={loadError} />}

      {/* Interactive Control Dashboard Overlay */}
      {isLoaded && (
        <>
          <ControlPanel
            cameraMode={cameraMode}
            setCameraMode={setCameraMode}
            preset={preset}
            setPreset={setPreset}
            showTraffic={showTraffic}
            setShowTraffic={setShowTraffic}
            graphicsOpen={graphicsOpen}
            setGraphicsOpen={setGraphicsOpen}
            helpOpen={helpOpen}
            setHelpOpen={setHelpOpen}
            isAudioMuted={isAudioMuted}
            setIsAudioMuted={setIsAudioMuted}
          />

          {/* Building Information Drawer */}
          <BuildingInfoModal
            selectedBuilding={selectedBuilding}
            onClose={() => setSelectedBuilding(null)}
            onFocusBuilding={handleFocusBuilding}
          />

          {/* Radar Mini-Map Component */}
          <MiniMap
            cameraPos={cameraPos}
            onTeleport={handleTeleport}
          />

          {/* Performance & Settings Modal */}
          <GraphicsModal
            isOpen={graphicsOpen}
            onClose={() => setGraphicsOpen(false)}
            quality={quality}
            setQuality={setQuality}
            enableBloom={enableBloom}
            setEnableBloom={setEnableBloom}
            enableShadows={enableShadows}
            setEnableShadows={setEnableShadows}
            showStats={showStats}
            setShowStats={setShowStats}
          />

          {/* Controls & Help Modal */}
          <HelpModal
            isOpen={helpOpen}
            onClose={() => setHelpOpen(false)}
          />
        </>
      )}
    </div>
  );
}
