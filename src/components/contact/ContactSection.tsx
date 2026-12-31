import React, { useState } from 'react';
import { Code2, Mail, FileText, MapPin, Terminal } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '../ui/Icons';
import { ContactModal } from './ContactModal';
import { HudCorners } from '../ui/HudCorners';
import { StatusBadge } from '../ui/StatusBadge';
import { soundFx } from '../../utils/sound';

interface ContactSectionProps {
  isContactModalOpen: boolean;
  setIsContactModalOpen: (open: boolean) => void;
  onViewResume: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  isContactModalOpen,
  setIsContactModalOpen,
  onViewResume,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    soundFx.playBeep();
    navigator.clipboard.writeText('venkadeshrenugadevi@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="contact" className="relative pt-16 pb-32 px-4 max-w-7xl mx-auto font-mono">
      {/* Section Header */}
      <div className="flex flex-col items-start mb-10">
        <div className="flex items-center gap-2 text-xs text-[#00F0FF]">
          <StatusBadge variant="cyan">[05 // TRANSMISSION]</StatusBadge>
          <span className="text-slate-500">//</span>
          <span className="text-slate-400 text-[11px]">TRANSMISSION ARRAY & CHANNELS</span>
        </div>

        <h2 className="mt-2 text-3xl sm:text-4xl md:text-5xl font-['Orbitron'] font-extrabold text-white tracking-wide">
          LET'S BUILD SOMETHING.
        </h2>
        <p className="text-xs sm:text-base text-slate-300 mt-2 max-w-2xl font-mono">
          Have an interesting frontend problem, product idea, or opportunity? I'd love to hear about it.
        </p>
      </div>

      {/* Main Holo Transmission Console */}
      <div className="relative bg-[#080E1E]/90 border border-[#00F0FF]/40 p-6 md:p-10 clip-chamfer-lg shadow-[0_0_30px_rgba(0,240,255,0.12)]">
        <HudCorners accentColor="cyan" size="lg" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Metadata & Credentials */}
          <div className="lg:col-span-6 space-y-4 text-left">
            <div className="space-y-2">
              <div className="text-xs text-slate-400">ENGINEER SPECIFICATION:</div>
              <div className="text-2xl font-['Orbitron'] font-bold text-white">
                VENKADESH S.
              </div>
              <div className="text-sm font-semibold text-[#00F0FF] text-glow-cyan">
                SENIOR FRONTEND ENGINEER
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-800/80 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#FF6B00]" />
                <span>LOCATION: <strong className="text-white">INDIA</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#00FF66]" />
                <span>AVAILABILITY: <strong className="text-[#00FF66]">AVAILABLE FOR NEW CHALLENGES</strong></span>
              </div>
            </div>

            {/* Direct Email Display with Copy */}
            <div className="pt-2">
              <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">
                DIRECT SECURE COMMS:
              </div>
              <div className="flex items-center gap-2">
                <code className="px-3 py-1.5 bg-slate-950 border border-slate-700 text-[#00F0FF] rounded text-xs">
                  venkadeshrenugadevi@gmail.com
                </code>
                <button
                  onClick={handleCopyEmail}
                  className="px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white rounded text-xs transition-all"
                >
                  {copiedEmail ? '✓ COPIED!' : 'COPY'}
                </button>
              </div>
            </div>
          </div>

          {/* Right: 4 Tactical Action Buttons */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {/* [EMAIL_VENKADESH] */}
            <button
              onClick={() => {
                soundFx.playBeep();
                setIsContactModalOpen(true);
              }}
              className="p-4 bg-[#00F0FF]/15 hover:bg-[#00F0FF]/25 border border-[#00F0FF] text-[#00F0FF] font-bold tracking-wider rounded clip-chamfer transition-all flex flex-col items-center justify-center gap-2 text-center group hover:shadow-[0_0_15px_rgba(0,240,255,0.4)]"
            >
              <Mail className="w-6 h-6 group-hover:scale-110 transition-transform" />
              <span>[EMAIL_VENKADESH]</span>
              <span className="text-[10px] font-normal text-slate-400">Launch direct transmission</span>
            </button>

            {/* [LINKEDIN_PROFILE] */}
            <a
              href="https://www.linkedin.com/in/venkadesh-s-sakthivel/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundFx.playClick()}
              className="p-4 bg-slate-900/90 hover:bg-slate-850 border border-slate-700 hover:border-[#00F0FF]/60 text-slate-200 font-bold tracking-wider rounded clip-chamfer transition-all flex flex-col items-center justify-center gap-2 text-center group"
            >
              <LinkedinIcon className="w-6 h-6 text-[#00F0FF] group-hover:scale-110 transition-transform" />
              <span>[LINKEDIN_PROFILE]</span>
              <span className="text-[10px] font-normal text-slate-400">Professional career matrix</span>
            </a>

            {/* [GITHUB_REPOS] */}
            <a
              href="https://github.com/S-Venkadesh"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundFx.playClick()}
              className="p-4 bg-slate-900/90 hover:bg-slate-850 border border-slate-700 hover:border-[#00FF66]/60 text-slate-200 font-bold tracking-wider rounded clip-chamfer transition-all flex flex-col items-center justify-center gap-2 text-center group"
            >
              <GithubIcon className="w-6 h-6 text-[#00FF66] group-hover:scale-110 transition-transform" />
              <span>[GITHUB_REPOS]</span>
              <span className="text-[10px] font-normal text-slate-400">Code repositories & experiments</span>
            </a>

            {/* [LEETCODE_PROFILE] */}
            <a
              href="https://leetcode.com/u/Venkadesh_S/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundFx.playClick()}
              className="p-4 bg-slate-900/90 hover:bg-slate-850 border border-slate-700 hover:border-[#FF6B00]/60 text-slate-200 font-bold tracking-wider rounded clip-chamfer transition-all flex flex-col items-center justify-center gap-2 text-center group"
            >
              <Code2 className="w-6 h-6 text-[#FF6B00] group-hover:scale-110 transition-transform" />
              <span>[LEETCODE_PROFILE]</span>
              <span className="text-[10px] font-normal text-slate-400">Problem-solving profile</span>
            </a>

            {/* [VIEW_CV] */}
            <button
              onClick={() => {
                soundFx.playClick();
                onViewResume();
              }}
              className="p-4 bg-[#FF6B00]/15 hover:bg-[#FF6B00]/25 border border-[#FF6B00] text-[#FF6B00] font-bold tracking-wider rounded clip-chamfer transition-all flex flex-col items-center justify-center gap-2 text-center group hover:shadow-[0_0_15px_rgba(255,107,0,0.4)]"
            >
              <FileText className="w-6 h-6 group-hover:scale-110 transition-transform" />
              <span>[VIEW_CV]</span>
              <span className="text-[10px] font-normal text-slate-400">PDF Dossier & resume</span>
            </button>
          </div>
        </div>

        {/* Footer Credits */}
        <div className="mt-8 pt-6 border-t border-slate-800 text-center font-mono text-xs text-slate-500">
          <p>
            Designed & engineered by <span className="text-[#00F0FF]">Venkadesh S.</span> | Built with React, TypeScript, Tailwind, AI, & too many tabs.
          </p>
          <p className="text-[10px] text-slate-600 mt-1">
            MY_OS // TRANSMISSION CHANNEL OPEN
          </p>
        </div>
      </div>

      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />
    </section>
  );
};
