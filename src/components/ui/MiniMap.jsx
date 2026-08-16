import React from 'react';
import { Compass, MapPin } from 'lucide-react';

const LANDMARKS = [
  { id: 'midtown', name: 'Midtown Skyline', pos: [0, 80, 150], target: [0, 20, 0] },
  { id: 'financial', name: 'Financial District', pos: [-120, 70, -100], target: [-100, 10, -80] },
  { id: 'hudson', name: 'Hudson Yards', pos: [120, 90, 80], target: [80, 15, 60] },
  { id: 'central', name: 'Central Park South', pos: [50, 100, -150], target: [0, 10, -100] },
  { id: 'bridge', name: 'Brooklyn View', pos: [-180, 60, -180], target: [-60, 20, -50] }
];

export default function MiniMap({ cameraPos, onTeleport }) {
  // Normalize camera X, Z coordinates for mini-map radar display (-200..200 -> 0..100%)
  const posX = Math.max(10, Math.min(90, 50 + ((cameraPos?.x || 0) / 400) * 80));
  const posZ = Math.max(10, Math.min(90, 50 + ((cameraPos?.z || 0) / 400) * 80));

  return (
    <div className="glass-panel" style={{
      position: 'absolute',
      bottom: '24px',
      right: '20px',
      width: '200px',
      zIndex: 100,
      padding: '12px',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px'
    }}>
      {/* Radar Map Frame */}
      <div style={{
        position: 'relative',
        width: '100%',
        height: '140px',
        borderRadius: '12px',
        background: 'radial-gradient(circle at 50% 50%, rgba(15, 23, 42, 0.9), rgba(7, 9, 14, 0.95))',
        border: '1px solid rgba(56, 189, 248, 0.25)',
        overflow: 'hidden'
      }}>
        {/* Radar Rings */}
        <div style={{
          position: 'absolute',
          inset: '15px',
          borderRadius: '50%',
          border: '1px dashed rgba(56, 189, 248, 0.2)',
          pointerEvents: 'none'
        }} />
        <div style={{
          position: 'absolute',
          inset: '40px',
          borderRadius: '50%',
          border: '1px dashed rgba(56, 189, 248, 0.15)',
          pointerEvents: 'none'
        }} />

        {/* Crosshair Lines */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: 0,
          right: 0,
          height: '1px',
          background: 'rgba(56, 189, 248, 0.15)'
        }} />
        <div style={{
          position: 'absolute',
          left: '50%',
          top: 0,
          bottom: 0,
          width: '1px',
          background: 'rgba(56, 189, 248, 0.15)'
        }} />

        {/* Manhattan Silhouette Stylized Outline */}
        <div style={{
          position: 'absolute',
          top: '15%',
          left: '25%',
          width: '50%',
          height: '70%',
          background: 'rgba(56, 189, 248, 0.06)',
          clipPath: 'polygon(30% 0%, 70% 0%, 90% 40%, 80% 100%, 20% 100%, 10% 40%)',
          border: '1px solid rgba(56, 189, 248, 0.3)',
          pointerEvents: 'none'
        }} />

        {/* Camera Indicator Blip */}
        <div style={{
          position: 'absolute',
          left: `${posX}%`,
          top: `${posZ}%`,
          width: '10px',
          height: '10px',
          borderRadius: '50%',
          backgroundColor: '#38bdf8',
          boxShadow: '0 0 12px #38bdf8, 0 0 20px #38bdf8',
          transform: 'translate(-50%, -50%)',
          zIndex: 5,
          transition: 'all 0.1s linear'
        }} />

        {/* Label */}
        <div style={{
          position: 'absolute',
          top: '6px',
          left: '8px',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          fontSize: '10px',
          fontFamily: 'JetBrains Mono, monospace',
          color: '#38bdf8'
        }}>
          <Compass size={11} />
          <span>RADAR NAV</span>
        </div>
      </div>

      {/* Teleport Quick Menu */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <span style={{ fontSize: '10px', color: '#64748b', fontWeight: 600, letterSpacing: '0.5px' }}>
          QUICK TELEPORT
        </span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', maxHeight: '110px', overflowY: 'auto' }}>
          {LANDMARKS.map((lm) => (
            <button
              key={lm.id}
              onClick={() => onTeleport(lm.pos, lm.target)}
              style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '6px',
                padding: '4px 8px',
                color: '#cbd5e1',
                fontSize: '11px',
                textAlign: 'left',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(56, 189, 248, 0.15)';
                e.currentTarget.style.borderColor = 'rgba(56, 189, 248, 0.4)';
                e.currentTarget.style.color = '#fff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.color = '#cbd5e1';
              }}
            >
              <span>{lm.name}</span>
              <MapPin size={10} color="#38bdf8" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
