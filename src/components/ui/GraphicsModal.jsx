import React from 'react';
import { X, Sliders, Zap, Shield, Cpu, Activity } from 'lucide-react';

export default function GraphicsModal({
  isOpen,
  onClose,
  quality,
  setQuality,
  enableBloom,
  setEnableBloom,
  enableShadows,
  setEnableShadows,
  showStats,
  setShowStats
}) {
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
        width: '440px',
        maxWidth: '100%',
        padding: '28px',
        color: '#fff',
        boxShadow: '0 25px 60px rgba(0, 0, 0, 0.8), 0 0 30px rgba(56, 189, 248, 0.2)'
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
            <Sliders size={20} color="#38bdf8" />
            <h2 style={{ margin: 0, fontSize: '18px', fontFamily: 'Space Grotesk, sans-serif' }}>
              Graphics & Performance
            </h2>
          </div>
          <button 
            onClick={onClose}
            style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Preset Quality Selector */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontSize: '12px', color: '#94a3b8', display: 'block', marginBottom: '8px' }}>
            GRAPHICS QUALITY PRESET
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
            {['low', 'medium', 'high', 'ultra'].map((lvl) => (
              <button
                key={lvl}
                className={`btn-glass ${quality === lvl ? 'active' : ''}`}
                style={{ textTransform: 'capitalize', justifyContent: 'center', fontSize: '12px' }}
                onClick={() => setQuality(lvl)}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* Individual Toggles */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
          {/* Shadows */}
          <div style={{
            display: 'flex',
            justify: 'space-between',
            alignItems: 'center',
            background: 'rgba(255, 255, 255, 0.03)',
            padding: '12px 14px',
            borderRadius: '10px',
            border: '1px solid rgba(255, 255, 255, 0.06)'
          }}>
            <div>
              <span style={{ fontSize: '13px', fontWeight: 600, display: 'block' }}>Directional Shadows</span>
              <span style={{ fontSize: '11px', color: '#64748b' }}>Real-time building & sun shadow cascades</span>
            </div>
            <input 
              type="checkbox"
              checked={enableShadows}
              onChange={(e) => setEnableShadows(e.target.checked)}
              style={{ width: '18px', height: '18px', accentColor: '#38bdf8', cursor: 'pointer' }}
            />
          </div>

          {/* Bloom Effect */}
          <div style={{
            display: 'flex',
            justify: 'space-between',
            alignItems: 'center',
            background: 'rgba(255, 255, 255, 0.03)',
            padding: '12px 14px',
            borderRadius: '10px',
            border: '1px solid rgba(255, 255, 255, 0.06)'
          }}>
            <div>
              <span style={{ fontSize: '13px', fontWeight: 600, display: 'block' }}>Cinematic Bloom & Glow</span>
              <span style={{ fontSize: '11px', color: '#64748b' }}>Post-processing light bloom & neon emissive rays</span>
            </div>
            <input 
              type="checkbox"
              checked={enableBloom}
              onChange={(e) => setEnableBloom(e.target.checked)}
              style={{ width: '18px', height: '18px', accentColor: '#38bdf8', cursor: 'pointer' }}
            />
          </div>

          {/* Performance HUD Stats */}
          <div style={{
            display: 'flex',
            justify: 'space-between',
            alignItems: 'center',
            background: 'rgba(255, 255, 255, 0.03)',
            padding: '12px 14px',
            borderRadius: '10px',
            border: '1px solid rgba(255, 255, 255, 0.06)'
          }}>
            <div>
              <span style={{ fontSize: '13px', fontWeight: 600, display: 'block' }}>FPS & Memory Monitor</span>
              <span style={{ fontSize: '11px', color: '#64748b' }}>Live WebGL frame rate & memory stats overlay</span>
            </div>
            <input 
              type="checkbox"
              checked={showStats}
              onChange={(e) => setShowStats(e.target.checked)}
              style={{ width: '18px', height: '18px', accentColor: '#38bdf8', cursor: 'pointer' }}
            />
          </div>
        </div>

        {/* Optimizations metrics badge */}
        <div style={{
          background: 'rgba(16, 185, 129, 0.1)',
          border: '1px solid rgba(16, 185, 129, 0.3)',
          borderRadius: '10px',
          padding: '12px',
          fontSize: '12px',
          color: '#10b981',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          <Zap size={20} />
          <div>
            <strong>Draco Asset Compression Active</strong>
            <div style={{ color: '#94a3b8', fontSize: '11px' }}>
              Model payload compressed by 96.7% (519.4 MB → 16.9 MB)
            </div>
          </div>
        </div>

        <button 
          className="btn-glass active"
          style={{ width: '100%', justifyContent: 'center', marginTop: '20px', padding: '10px' }}
          onClick={onClose}
        >
          Apply Settings
        </button>
      </div>
    </div>
  );
}
