import React from 'react';

export const BackgroundGrid: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#030712]" aria-hidden="true">
      {/* 40px HUD Matrix Grid */}
      <div className="absolute inset-0 hud-grid-bg opacity-70" />

      {/* 16px Micro Detail Grid */}
      <div className="absolute inset-0 hud-grid-bg-dense opacity-25" />

      {/* Radial Ambient Arc Glow Center Top */}
      <div 
        className="absolute -top-[200px] left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full blur-[140px] opacity-25 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0, 240, 255, 0.4) 0%, rgba(255, 107, 0, 0.1) 60%, transparent 80%)'
        }}
      />

      {/* Scanline pattern overlay */}
      <div className="absolute inset-0 scanlines opacity-60" />

      {/* Animated Subtle Vertical Scan Beam */}
      <div 
        className="absolute left-0 right-0 h-[2px] opacity-20 bg-gradient-to-r from-transparent via-[#00F0FF] to-transparent animate-scan-beam" 
      />
    </div>
  );
};

