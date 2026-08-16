import React from 'react';
import { Box, Sparkles, Cpu, Layers, Zap } from 'lucide-react';

export default function LoadingScreen({ progress, error }) {
  const currentProgress = Math.min(100, Math.max(0, Math.round(progress || 0)));

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      zIndex: 9999,
      backgroundColor: '#05070c',
      backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.08) 0%, transparent 60%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      fontFamily: 'Outfit, sans-serif'
    }}>
      {/* Animated 3D Grid background effect */}
      <div style={{
        position: 'absolute',
        inset: 0,
        opacity: 0.15,
        backgroundImage: 'linear-gradient(to right, #38bdf8 1px, transparent 1px), linear-gradient(to bottom, #38bdf8 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        transform: 'perspective(500px) rotateX(60deg) translateY(50px) scale(2)',
        pointerEvents: 'none'
      }} />

      <div style={{
        position: 'relative',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        maxWidth: '480px',
        width: '90%',
        padding: '36px',
        borderRadius: '24px',
        background: 'rgba(13, 17, 26, 0.85)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(56, 189, 248, 0.25)',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6), 0 0 30px rgba(56, 189, 248, 0.15)'
      }}>
        {/* Logo / Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '20px'
        }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #38bdf8, #3b82f6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 20px rgba(56, 189, 248, 0.5)'
          }}>
            <Box size={24} color="#fff" />
          </div>
          <div>
            <h1 style={{
              fontSize: '22px',
              fontWeight: 700,
              fontFamily: 'Space Grotesk, sans-serif',
              letterSpacing: '-0.5px',
              margin: 0,
              background: 'linear-gradient(to right, #ffffff, #94a3b8)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              MANHATTAN 3D
            </h1>
            <p style={{ fontSize: '12px', color: '#38bdf8', margin: 0, fontWeight: 500 }}>
              Optimized Interactive Web Engine
            </p>
          </div>
        </div>

        {/* Status text */}
        <p style={{
          fontSize: '14px',
          color: error ? '#ef4444' : '#94a3b8',
          marginBottom: '24px',
          textAlign: 'center',
          minHeight: '20px'
        }}>
          {error ? `Loading Error: ${error}` : currentProgress < 100 ? 'Initializing 3D Manhattan assets & Draco decoders...' : 'Rendering 3D World...'}
        </p>

        {/* Progress Bar Container */}
        <div style={{
          width: '100%',
          height: '10px',
          background: 'rgba(255, 255, 255, 0.08)',
          borderRadius: '5px',
          overflow: 'hidden',
          position: 'relative',
          marginBottom: '16px',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <div style={{
            height: '100%',
            width: `${currentProgress}%`,
            background: 'linear-gradient(90deg, #38bdf8, #818cf8, #c084fc)',
            borderRadius: '5px',
            transition: 'width 0.3s ease',
            boxShadow: '0 0 15px rgba(56, 189, 248, 0.8)'
          }} />
        </div>

        {/* Progress Percentage */}
        <div style={{
          display: 'flex',
          justify: 'space-between',
          width: '100%',
          fontSize: '13px',
          color: '#cbd5e1',
          fontFamily: 'JetBrains Mono, monospace',
          marginBottom: '24px'
        }}>
          <span>LOAD STATUS</span>
          <span style={{ color: '#38bdf8', fontWeight: 600 }}>{currentProgress}%</span>
        </div>

        {/* Feature Badges */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '8px',
          width: '100%',
          fontSize: '11px',
          color: '#94a3b8'
        }}>
          <div style={{
            background: 'rgba(255, 255, 255, 0.04)',
            padding: '8px 10px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            border: '1px solid rgba(255, 255, 255, 0.06)'
          }}>
            <Zap size={13} color="#38bdf8" />
            <span>Draco Mesh</span>
          </div>

          <div style={{
            background: 'rgba(255, 255, 255, 0.04)',
            padding: '8px 10px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            border: '1px solid rgba(255, 255, 255, 0.06)'
          }}>
            <Cpu size={13} color="#10b981" />
            <span>WASM Decode</span>
          </div>

          <div style={{
            background: 'rgba(255, 255, 255, 0.04)',
            padding: '8px 10px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            border: '1px solid rgba(255, 255, 255, 0.06)'
          }}>
            <Sparkles size={13} color="#a855f7" />
            <span>WebP Textures</span>
          </div>
        </div>
      </div>
    </div>
  );
}
