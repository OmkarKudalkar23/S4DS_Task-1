import React from 'react';
import { X, Navigation, MousePointer, Camera, Move, Compass } from 'lucide-react';

export default function HelpModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      zIndex: 1000,
      backgroundColor: 'rgba(5, 7, 12, 0.75)',
      backdropFilter: 'blur(12px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div className="glass-panel" style={{
        width: '460px',
        maxWidth: '100%',
        padding: '28px',
        color: '#fff',
        boxShadow: '0 25px 60px rgba(0, 0, 0, 0.8)'
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
          paddingBottom: '12px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Navigation size={20} color="#38bdf8" />
            <h2 style={{ margin: 0, fontSize: '18px', fontFamily: 'Space Grotesk, sans-serif' }}>
              Navigation & Controls Guide
            </h2>
          </div>
          <button 
            onClick={onClose}
            style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Orbit Mode Instructions */}
        <div style={{ marginBottom: '18px' }}>
          <h4 style={{ color: '#38bdf8', fontSize: '13px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Camera size={14} /> Orbit Camera Mode
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '12px' }}>
            <div style={{ background: 'rgba(255, 255, 255, 0.04)', padding: '8px 10px', borderRadius: '8px' }}>
              <span className="key-hint">Left Drag</span> Rotate Camera View
            </div>
            <div style={{ background: 'rgba(255, 255, 255, 0.04)', padding: '8px 10px', borderRadius: '8px' }}>
              <span className="key-hint">Right Drag</span> Pan View Position
            </div>
            <div style={{ background: 'rgba(255, 255, 255, 0.04)', padding: '8px 10px', borderRadius: '8px' }}>
              <span className="key-hint">Scroll</span> Zoom In / Out
            </div>
            <div style={{ background: 'rgba(255, 255, 255, 0.04)', padding: '8px 10px', borderRadius: '8px' }}>
              <span className="key-hint">Click Building</span> Inspect Building Stats
            </div>
          </div>
        </div>

        {/* Drone Flight Instructions */}
        <div style={{ marginBottom: '18px' }}>
          <h4 style={{ color: '#10b981', fontSize: '13px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Move size={14} /> Drone WASD Flight Mode
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '12px' }}>
            <div style={{ background: 'rgba(255, 255, 255, 0.04)', padding: '8px 10px', borderRadius: '8px' }}>
              <span className="key-hint">W A S D</span> Fly Forward / Left / Back / Right
            </div>
            <div style={{ background: 'rgba(255, 255, 255, 0.04)', padding: '8px 10px', borderRadius: '8px' }}>
              <span className="key-hint">Q / E</span> Ascend / Descend Altitude
            </div>
            <div style={{ background: 'rgba(255, 255, 255, 0.04)', padding: '8px 10px', borderRadius: '8px' }}>
              <span className="key-hint">Mouse Look</span> Free Camera Pitch / Yaw
            </div>
            <div style={{ background: 'rgba(255, 255, 255, 0.04)', padding: '8px 10px', borderRadius: '8px' }}>
              <span className="key-hint">Shift</span> Boost Flight Speed
            </div>
          </div>
        </div>

        {/* Radar Teleport */}
        <div>
          <h4 style={{ color: '#a855f7', fontSize: '13px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Compass size={14} /> Mini-Map Teleport
          </h4>
          <p style={{ fontSize: '12px', color: '#94a3b8', margin: 0, lineHeight: '1.4' }}>
            Click any landmark button in the bottom-right mini-map radar panel to instantly warp the camera view to Midtown, Financial District, Central Park, or Hudson Yards.
          </p>
        </div>

        <button 
          className="btn-glass active"
          style={{ width: '100%', justifyContent: 'center', marginTop: '20px', padding: '10px' }}
          onClick={onClose}
        >
          Got it! Start Exploring
        </button>
      </div>
    </div>
  );
}
