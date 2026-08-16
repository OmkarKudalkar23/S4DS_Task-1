import React from 'react';
import { 
  Camera, 
  Navigation, 
  Play, 
  Sun, 
  Moon, 
  Sunset, 
  CloudFog, 
  Settings, 
  HelpCircle,
  Eye,
  Sliders,
  Car,
  Volume2,
  VolumeX
} from 'lucide-react';

export default function ControlPanel({
  cameraMode,
  setCameraMode,
  preset,
  setPreset,
  showTraffic,
  setShowTraffic,
  graphicsOpen,
  setGraphicsOpen,
  helpOpen,
  setHelpOpen,
  isAudioMuted,
  setIsAudioMuted
}) {
  return (
    <>
      {/* Top Header / Bar */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        right: '20px',
        zIndex: 100,
        display: 'flex',
        justify: 'space-between',
        alignItems: 'center',
        pointerEvents: 'none'
      }}>
        {/* Brand / Logo */}
        <div className="glass-panel" style={{
          padding: '10px 18px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          pointerEvents: 'auto'
        }}>
          <div style={{
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            backgroundColor: '#10b981',
            boxShadow: '0 0 10px #10b981'
          }} />
          <span style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontWeight: 700,
            fontSize: '16px',
            letterSpacing: '-0.3px',
            color: '#fff'
          }}>
            MANHATTAN 3D
          </span>
          <span className="badge">WEB ENGINE v2.0</span>
        </div>

        {/* Top-Right Tools */}
        <div style={{
          display: 'flex',
          gap: '10px',
          pointerEvents: 'auto'
        }}>
          <button 
            className="btn-glass"
            onClick={() => setIsAudioMuted(!isAudioMuted)}
            title="Toggle Ambient Sound"
          >
            {isAudioMuted ? <VolumeX size={16} color="#ef4444" /> : <Volume2 size={16} color="#10b981" />}
            <span style={{ display: 'none' }}>Audio</span>
          </button>

          <button 
            className={`btn-glass ${showTraffic ? 'active' : ''}`}
            onClick={() => setShowTraffic(!showTraffic)}
            title="Toggle Live Traffic Stream"
          >
            <Car size={16} color={showTraffic ? '#38bdf8' : '#94a3b8'} />
            <span style={{ fontSize: '12px' }}>Traffic</span>
          </button>

          <button 
            className={`btn-glass ${helpOpen ? 'active' : ''}`}
            onClick={() => setHelpOpen(!helpOpen)}
            title="Controls & Short-cuts"
          >
            <HelpCircle size={16} />
            <span style={{ fontSize: '12px' }}>Controls</span>
          </button>

          <button 
            className={`btn-glass ${graphicsOpen ? 'active' : ''}`}
            onClick={() => setGraphicsOpen(!graphicsOpen)}
            title="Graphics & Performance"
          >
            <Settings size={16} />
            <span style={{ fontSize: '12px' }}>Graphics</span>
          </button>
        </div>
      </div>

      {/* Bottom Main Floating Toolbar */}
      <div style={{
        position: 'absolute',
        bottom: '24px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 100,
        display: 'flex',
        gap: '12px',
        alignItems: 'center'
      }}>
        {/* Camera Modes Group */}
        <div className="glass-panel" style={{
          padding: '6px',
          display: 'flex',
          gap: '4px'
        }}>
          <button 
            className={`btn-glass ${cameraMode === 'orbit' ? 'active' : ''}`}
            onClick={() => setCameraMode('orbit')}
            title="Orbit Inspection Mode"
          >
            <Camera size={15} />
            <span>Orbit</span>
          </button>

          <button 
            className={`btn-glass ${cameraMode === 'drone' ? 'active' : ''}`}
            onClick={() => setCameraMode('drone')}
            title="Free Drone Flight Mode (WASD)"
          >
            <Navigation size={15} />
            <span>Drone WASD</span>
          </button>

          <button 
            className={`btn-glass ${cameraMode === 'tour' ? 'active' : ''}`}
            onClick={() => setCameraMode('tour')}
            title="Cinematic Camera Tour"
          >
            <Play size={15} />
            <span>Skyline Tour</span>
          </button>
        </div>

        {/* Divider */}
        <div style={{ width: '1px', height: '30px', background: 'rgba(255, 255, 255, 0.15)' }} />

        {/* Environment Atmosphere Presets */}
        <div className="glass-panel" style={{
          padding: '6px',
          display: 'flex',
          gap: '4px'
        }}>
          <button 
            className={`btn-glass ${preset === 'day' ? 'active' : ''}`}
            onClick={() => setPreset('day')}
            title="Daylight Preset"
          >
            <Sun size={15} color="#f59e0b" />
            <span>Day</span>
          </button>

          <button 
            className={`btn-glass ${preset === 'sunset' ? 'active' : ''}`}
            onClick={() => setPreset('sunset')}
            title="Sunset Golden Hour Preset"
          >
            <Sunset size={15} color="#f97316" />
            <span>Sunset</span>
          </button>

          <button 
            className={`btn-glass ${preset === 'night' ? 'active' : ''}`}
            onClick={() => setPreset('night')}
            title="Cyberpunk Night Preset"
          >
            <Moon size={15} color="#a855f7" />
            <span>Cyberpunk</span>
          </button>

          <button 
            className={`btn-glass ${preset === 'fog' ? 'active' : ''}`}
            onClick={() => setPreset('fog')}
            title="Misty Morning Fog Preset"
          >
            <CloudFog size={15} color="#94a3b8" />
            <span>Misty</span>
          </button>
        </div>
      </div>
    </>
  );
}
