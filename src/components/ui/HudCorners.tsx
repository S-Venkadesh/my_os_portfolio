import React from 'react';

interface HudCornersProps {
  accentColor?: 'cyan' | 'orange' | 'green';
  size?: 'sm' | 'md' | 'lg';
  showCrosshairs?: boolean;
}

export const HudCorners: React.FC<HudCornersProps> = ({
  accentColor = 'cyan',
  size = 'md',
  showCrosshairs = true
}) => {
  const colorMap = {
    cyan: 'border-[#00F0FF]/60 text-[#00F0FF]',
    orange: 'border-[#FF6B00]/70 text-[#FF6B00]',
    green: 'border-[#00FF66]/70 text-[#00FF66]',
  };

  const dimColorMap = {
    cyan: 'border-[#00F0FF]/30 text-[#00F0FF]/40',
    orange: 'border-[#FF6B00]/30 text-[#FF6B00]/40',
    green: 'border-[#00FF66]/30 text-[#00FF66]/40',
  };

  const sizeClass = {
    sm: 'w-2 h-2',
    md: 'w-3.5 h-3.5',
    lg: 'w-5 h-5',
  }[size];

  return (
    <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden" aria-hidden="true">
      {/* Top Left Bracket */}
      <div className={`absolute top-0 left-0 ${sizeClass} border-t-2 border-l-2 ${colorMap[accentColor]}`} />
      
      {/* Top Right Bracket */}
      <div className={`absolute top-0 right-0 ${sizeClass} border-t-2 border-r-2 ${colorMap[accentColor]}`} />
      
      {/* Bottom Left Bracket */}
      <div className={`absolute bottom-0 left-0 ${sizeClass} border-b-2 border-l-2 ${colorMap[accentColor]}`} />
      
      {/* Bottom Right Bracket */}
      <div className={`absolute bottom-0 right-0 ${sizeClass} border-b-2 border-r-2 ${colorMap[accentColor]}`} />

      {/* Optional Mid-edge crosshairs */}
      {showCrosshairs && (
        <>
          <div className={`absolute top-1/2 -translate-y-1/2 left-0.5 text-[8px] font-mono select-none ${dimColorMap[accentColor]}`}>
            +
          </div>
          <div className={`absolute top-1/2 -translate-y-1/2 right-0.5 text-[8px] font-mono select-none ${dimColorMap[accentColor]}`}>
            +
          </div>
        </>
      )}
    </div>
  );
};

