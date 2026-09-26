import React, { useState } from 'react';
import { soundFx } from '../../utils/sound';

interface ArcReactorProps {
  size?: number;
}

const CORE_MODULES = ['UI_SYSTEMS', 'REAL_TIME', 'ACCESSIBILITY', 'AI_TOOLING'];

export const ArcReactor: React.FC<ArcReactorProps> = ({ size = 260 }) => {
  const [isOverclocked, setIsOverclocked] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const isActive = isOverclocked || isScanning;

  const handleSurge = () => {
    soundFx.playPowerUp();
    setIsOverclocked(true);
    setTimeout(() => setIsOverclocked(false), 2800);
  };

  return (
    <div 
      className="relative flex flex-col items-center justify-center cursor-pointer group select-none"
      onClick={handleSurge}
      onMouseEnter={() => setIsScanning(true)}
      onMouseLeave={() => setIsScanning(false)}
      onFocus={() => setIsScanning(true)}
      onBlur={() => setIsScanning(false)}
      tabIndex={0}
      role="button"
      aria-label="System core. Hover or focus to run a core scan."
    >
      {/* Outer Radiance Glow */}
      <div 
        className={`absolute rounded-full transition-all duration-700 pointer-events-none ${
          isOverclocked 
            ? 'w-72 h-72 bg-[#00F0FF]/30 blur-2xl animate-ping' 
            : 'w-60 h-60 bg-[#00F0FF]/15 blur-xl group-hover:bg-[#00F0FF]/25'
        }`} 
      />

      {/* 2D SVG Concentric Rotating Arc Rings */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 300 300"
        className="transform transition-transform duration-500 group-hover:scale-105"
      >
        <defs>
          <filter id="cyanGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="coreBurn" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <radialGradient id="reactorCoreGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="40%" stopColor="#00F0FF" />
            <stop offset="85%" stopColor="#082F49" />
            <stop offset="100%" stopColor="#030712" />
          </radialGradient>
        </defs>

        {/* Static Base Outer Housing Ring */}
        <circle
          cx="150"
          cy="150"
          r="140"
          fill="none"
          stroke="#00F0FF"
          strokeWidth="1.5"
          strokeOpacity="0.3"
        />

        {/* 10 Peripheral Energy Inductor Coils */}
        {Array.from({ length: 10 }).map((_, i) => {
          const angle = (i * 36) * (Math.PI / 180);
          const x1 = 150 + Math.cos(angle) * 122;
          const y1 = 150 + Math.sin(angle) * 122;
          const x2 = 150 + Math.cos(angle) * 138;
          const y2 = 150 + Math.sin(angle) * 138;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={isOverclocked ? '#FF6B00' : '#00F0FF'}
              strokeWidth="4"
              strokeLinecap="round"
              className="transition-colors duration-300"
            />
          );
        })}

        {/* Outer Telemetry Ring: Clockwise */}
        <g className={isActive ? 'animate-spin-cw-fast origin-center' : 'animate-spin-cw origin-center'}>
          <circle
            cx="150"
            cy="150"
            r="120"
            fill="none"
            stroke="#00F0FF"
            strokeWidth="2"
            strokeDasharray="18 12 3 6 42 12"
            strokeOpacity="0.7"
          />
          <circle
            cx="150"
            cy="150"
            r="112"
            fill="none"
            stroke="#FF6B00"
            strokeWidth="1"
            strokeDasharray="6 24 12 12"
            strokeOpacity="0.6"
          />
        </g>

        {/* Intermediate Ring: Counter-Clockwise */}
        <g className={isActive ? 'animate-spin-ccw-fast origin-center' : 'animate-spin-ccw origin-center'}>
          <circle
            cx="150"
            cy="150"
            r="96"
            fill="none"
            stroke="#00F0FF"
            strokeWidth="2.5"
            strokeDasharray="24 16 8 16"
            filter="url(#cyanGlow)"
          />
          <circle
            cx="150"
            cy="150"
            r="86"
            fill="none"
            stroke="#00FF66"
            strokeWidth="1"
            strokeDasharray="4 8"
            strokeOpacity="0.8"
          />
        </g>

        {/* Inner Segmented Housing */}
        <circle
          cx="150"
          cy="150"
          r="72"
          fill="none"
          stroke="#00F0FF"
          strokeWidth="1.5"
          strokeDasharray="8 6 16 6"
          strokeOpacity="0.5"
        />

        {/* Center Triangular/Circular Arc Containment Field */}
        <polygon
          points="150,90 198,175 102,175"
          fill="none"
          stroke="#00F0FF"
          strokeWidth="1.5"
          strokeOpacity="0.6"
          className={isActive ? 'animate-spin-cw-fast origin-center' : 'animate-spin-cw origin-center'}
        />
        <polygon
          points="150,210 102,125 198,125"
          fill="none"
          stroke="#FF6B00"
          strokeWidth="1"
          strokeOpacity="0.5"
          className={isActive ? 'animate-spin-ccw-fast origin-center' : 'animate-spin-ccw origin-center'}
        />

        {/* Center Palladium Core Reactor */}
        <circle
          cx="150"
          cy="150"
          r={isOverclocked ? '38' : isScanning ? '34' : '30'}
          fill="url(#reactorCoreGrad)"
          filter="url(#coreBurn)"
          className="transition-all duration-300 animate-pulse-glow"
        />

        {/* Central Core Pip */}
        <circle
          cx="150"
          cy="150"
          r="8"
          fill="#FFFFFF"
          className={isOverclocked ? 'animate-ping' : ''}
        />
      </svg>

      {/* Core Scan Readout: revealed on hover/focus */}
      <div className="mt-2 w-60 font-mono text-[10px] tracking-wider px-3 py-2 bg-slate-950/80 border border-[#00F0FF]/30 rounded">
        <div className="flex items-center justify-between text-slate-400">
          <span className="text-[#00F0FF]">&gt; CORE_SCAN</span>
          <span className={isActive ? 'text-[#00FF66]' : 'text-slate-500'}>
            {isOverclocked ? 'SURGE' : isScanning ? 'RUNNING' : 'HOVER_TO_SCAN'}
          </span>
        </div>
        {/* Space is always reserved so the scan doesn't shift the hero layout */}
        <div className="mt-1.5">
          <ul className="space-y-0.5">
            {CORE_MODULES.map((mod, i) => (
              <li
                key={mod}
                className="flex items-center justify-between transition-opacity duration-300"
                style={{ transitionDelay: isActive ? `${150 + i * 120}ms` : '0ms', opacity: isActive ? 1 : 0 }}
              >
                <span className="text-slate-300">{mod}</span>
                <span className="text-[#00FF66]">ONLINE</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

