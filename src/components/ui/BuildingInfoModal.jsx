import React from 'react';
import { X, Building2, MapPin, Layers, Info, Navigation, ArrowUpRight } from 'lucide-react';

export default function BuildingInfoModal({ selectedBuilding, onClose, onFocusBuilding }) {
  if (!selectedBuilding) return null;

  return (
    <div className="glass-panel" style={{
      position: 'absolute',
      top: '80px',
      right: '20px',
      width: '340px',
      zIndex: 100,
      padding: '20px',
      color: '#fff',
      animation: 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        justify: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '16px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        paddingBottom: '12px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.2), rgba(59, 130, 246, 0.2))',
            border: '1px solid rgba(56, 189, 248, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Building2 size={20} color="#38bdf8" />
          </div>
          <div>
            <h3 style={{
              margin: 0,
              fontSize: '16px',
              fontWeight: 700,
              fontFamily: 'Space Grotesk, sans-serif'
            }}>
              {selectedBuilding.name || 'Manhattan Building'}
            </h3>
            <span className="badge" style={{ fontSize: '10px', marginTop: '4px', display: 'inline-block' }}>
              {selectedBuilding.district || 'Midtown Manhattan'}
            </span>
          </div>
        </div>
        <button 
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            color: '#94a3b8',
            cursor: 'pointer',
            padding: '4px',
            borderRadius: '6px'
          }}
        >
          <X size={18} />
        </button>
      </div>

      {/* Building Details */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '10px',
          background: 'rgba(255, 255, 255, 0.03)',
          padding: '12px',
          borderRadius: '12px',
          border: '1px solid rgba(255, 255, 255, 0.06)'
        }}>
          <div>
            <span style={{ color: '#64748b', fontSize: '11px', display: 'block' }}>EST. HEIGHT</span>
            <strong style={{ color: '#38bdf8', fontSize: '15px' }}>{selectedBuilding.height || '285 m'}</strong>
          </div>
          <div>
            <span style={{ color: '#64748b', fontSize: '11px', display: 'block' }}>FLOORS</span>
            <strong style={{ color: '#e2e8f0', fontSize: '15px' }}>{selectedBuilding.floors || '68 Floors'}</strong>
          </div>
          <div>
            <span style={{ color: '#64748b', fontSize: '11px', display: 'block' }}>ARCHITECTURAL STYLE</span>
            <strong style={{ color: '#e2e8f0', fontSize: '12px' }}>{selectedBuilding.style || 'Modern / Art Deco'}</strong>
          </div>
          <div>
            <span style={{ color: '#64748b', fontSize: '11px', display: 'block' }}>STATUS</span>
            <strong style={{ color: '#10b981', fontSize: '12px' }}>Operational</strong>
          </div>
        </div>

        <div style={{ color: '#94a3b8', fontSize: '12px', lineHeight: '1.5' }}>
          {selectedBuilding.description || 'Part of Manhattan high-density commercial skyline. Optimized geometry mesh rendered with real-time PBR shaders and dynamic shadow mapping.'}
        </div>

        <button 
          className="btn-glass" 
          style={{ width: '100%', justifyContent: 'center', marginTop: '6px' }}
          onClick={() => onFocusBuilding(selectedBuilding)}
        >
          <Navigation size={14} color="#38bdf8" />
          <span>Focus Camera View</span>
        </button>
      </div>
    </div>
  );
}
