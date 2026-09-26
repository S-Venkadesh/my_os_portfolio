import React, { useState } from 'react';
import { Shield, Volume2, VolumeX } from 'lucide-react';
import { soundFx } from '../../utils/sound';
import { navItems } from '../../data/navigation';

interface TopTelemetryBarProps {
  onNavClick: (sectionId: string) => void;
}

export const TopTelemetryBar: React.FC<TopTelemetryBarProps> = ({ onNavClick }) => {
  const [isAudioMuted, setIsAudioMuted] = useState(soundFx.getMuted());

  const handleAudioToggle = () => {
    const muted = soundFx.toggleMute();
    setIsAudioMuted(muted);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-12 bg-[#030712]/90 backdrop-blur-md border-b border-[#00F0FF]/25 px-3 md:px-6 flex items-center justify-between font-mono text-xs select-none">
      {/* Left: Brand */}
      <div className="flex items-center gap-3">
        <div
          onClick={() => {
            soundFx.playClick();
            onNavClick('hero');
          }}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="relative p-1 rounded border border-[#00F0FF]/40 bg-[#00F0FF]/10 group-hover:border-[#00F0FF] group-hover:shadow-[0_0_10px_#00F0FF] transition-all">
            <Shield className="w-4 h-4 text-[#00F0FF] group-hover:scale-110 transition-transform" />
            <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-[#00FF66] rounded-full" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5 text-slate-100 font-bold tracking-wider font-['Orbitron'] text-[11px] md:text-xs">
              <span className="text-[#00F0FF] text-glow-cyan">MY_OS</span>
              <span className="text-slate-500">//</span>
              <span className="text-slate-300">MINE</span>
              <span className="text-[#FF6B00] text-[10px]">v4.2</span>
            </div>
            <span className="hidden sm:block text-[9px] text-slate-400 tracking-widest">SENIOR_FRONTEND_ENGINEER</span>
          </div>
        </div>

        {/* Nav Links for desktop */}
        <nav className="hidden lg:flex items-center gap-1 ml-6 border-l border-slate-800 pl-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                soundFx.playClick();
                onNavClick(item.id);
              }}
              className="px-2.5 py-1 text-[11px] text-slate-400 hover:text-[#00F0FF] hover:bg-[#00F0FF]/10 rounded transition-all duration-150 border border-transparent hover:border-[#00F0FF]/30 tracking-wider"
            >
              /{item.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Right: Sound */}
      <div className="flex items-center gap-3 md:gap-4">
        <button
          onClick={handleAudioToggle}
          title={isAudioMuted ? 'Turn on interface sounds' : 'Mute interface sounds'}
          className={`flex items-center gap-1.5 px-2 py-1 border transition-all rounded ${
            isAudioMuted
              ? 'border-slate-700 bg-slate-900/80 text-slate-500 hover:text-slate-300'
              : 'border-[#00F0FF]/50 bg-[#00F0FF]/15 text-[#00F0FF] shadow-[0_0_8px_rgba(0,240,255,0.4)]'
          }`}
        >
          {isAudioMuted ? (
            <>
              <VolumeX className="w-3.5 h-3.5" />
              <span className="text-[9px] hidden sm:inline">MUTED</span>
            </>
          ) : (
            <>
              <Volume2 className="w-3.5 h-3.5 text-[#00F0FF]" />
              <span className="text-[9px] hidden sm:inline text-glow-cyan">AUDIO ON</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
};
