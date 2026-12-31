import React from 'react';
import { motion } from 'framer-motion';
import { Code2, FileText, Send, ShieldCheck, Zap, ChevronDown } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '../ui/Icons';
import { ArcReactor } from './ArcReactor';
import { HudCorners } from '../ui/HudCorners';
import { StatusBadge } from '../ui/StatusBadge';
import { TypewriterText } from '../ui/TypewriterText';
import { soundFx } from '../../utils/sound';

interface HeroSectionProps {
  onContactClick: () => void;
  onViewResume: () => void;
  onScrollNext: () => void;
}

// Only list signals that can be backed up in an interview (see the resume PDF).
const engineeringSignals = [
  { label: 'EXPERIENCE', value: '5+ YEARS' },
  { label: 'SPECIALIZATION', value: 'FRONTEND / REAL-TIME / A11Y' },
  { label: 'PRODUCTS', value: 'ENTERPRISE SAAS' },
  { label: 'RECOGNITION', value: '3 ENGINEERING AWARDS' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onContactClick, onViewResume, onScrollNext }) => {
  return (
    <section id="hero" className="relative min-h-screen pt-16 pb-14 px-4 max-w-7xl mx-auto flex flex-col items-center justify-center">
      {/* HUD System Identification Header */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 mb-3 font-mono text-[11px] sm:text-xs text-[#00F0FF]/80 text-center"
      >
        <span className="text-[#FF6B00]">[SYSTEM_BOOT: SUCCESS]</span>
        <span className="hidden sm:inline">//</span>
        <span>MINE PRESENTING: <span className="text-[#00FF66]">CAREER_PROFILE</span></span>
      </motion.div>

      {/* Main Glassmorphic HUD Hero Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="relative w-full bg-[#080E1E]/85 backdrop-blur-md border border-[#00F0FF]/30 p-6 md:p-8 clip-chamfer-lg shadow-[0_0_30px_rgba(0,240,255,0.08)]"
      >
        <HudCorners accentColor="cyan" size="lg" />

        {/* Top Telemetry Header Inside Card */}
        <div className="flex flex-wrap items-center justify-between border-b border-[#00F0FF]/20 pb-4 mb-6 gap-4 font-mono text-xs">
          <div className="flex items-center gap-3">
            <StatusBadge variant="cyan" pulse>
              IDENTITY MATRIX
            </StatusBadge>
            <span className="text-slate-400">NODE_REF: #VS-FE-5Y</span>
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <span className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-[#FF6B00]" />
              EXP: <strong className="text-slate-200">5+ YEARS</strong>
            </span>
            <span className="hidden sm:flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#00FF66]" />
              STATUS: <strong className="text-[#00FF66]">READY TO DEPLOY</strong>
            </span>
          </div>
        </div>

        {/* Grid Layout: Text / Bio on Left, Arc Reactor on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Technical Intro */}
          <div className="lg:col-span-7 flex flex-col text-left space-y-5">
            <div>
              <div className="text-[11px] md:text-xs font-mono text-[#FF6B00] tracking-widest uppercase mb-1 flex items-center gap-2">
                <span className="w-2 h-0.5 bg-[#FF6B00]" />
                <TypewriterText text="PERSONNEL PROTOCOL // IDENTIFIED" speed={30} />
              </div>

              {/* Main Name Header */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-black font-['Orbitron'] tracking-wide text-white leading-tight">
                VENKADESH S. <br />
                <span className="text-[#00F0FF] text-glow-cyan text-2xl sm:text-3xl md:text-4xl block mt-1">
                  SENIOR FRONTEND ENGINEER
                </span>
              </h1>
            </div>

            {/* Sub-headline */}
            <div className="font-mono text-base sm:text-lg text-[#FF6B00] font-semibold tracking-wide border-l-2 border-[#FF6B00] pl-3 py-0.5 bg-[#FF6B00]/5">
              I BUILD SCALABLE PRODUCT EXPERIENCES THAT ARE FAST, ACCESSIBLE & RELIABLE.
            </div>

            {/* Bio Summary */}
            <p className="font-mono text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl bg-slate-950/60 p-4 border border-slate-800 rounded">
              <span className="text-[#00F0FF] font-semibold">5+ years</span> building enterprise SaaS products with <span className="text-[#00F0FF]">React</span>, <span className="text-[#00F0FF]">TypeScript</span> and modern frontend architecture.
              <br />
              Focused on complex UI systems, <span className="text-[#00FF66]">real-time experiences</span>, accessibility and <span className="text-[#FF6B00]">AI-assisted engineering</span>.
            </p>

            {/* Quick Actions Buttons */}
            <div className="pt-3 flex flex-wrap gap-3 font-mono text-xs">
              {/* VIEW_CV */}
              <button
                onClick={() => {
                  soundFx.playClick();
                  onViewResume();
                }}
                className="group relative px-4 py-2.5 bg-[#00F0FF]/15 hover:bg-[#00F0FF]/25 border border-[#00F0FF] text-[#00F0FF] font-bold tracking-wider transition-all duration-200 clip-chamfer flex items-center gap-2 hover:shadow-[0_0_15px_rgba(0,240,255,0.4)]"
              >
                <FileText className="w-4 h-4 group-hover:scale-110 transition-transform" />
                [VIEW_CV]
              </button>

              {/* EXECUTE_CONTACT */}
              <button
                onClick={() => {
                  soundFx.playBeep();
                  onContactClick();
                }}
                className="group relative px-4 py-2.5 bg-[#FF6B00]/15 hover:bg-[#FF6B00]/25 border border-[#FF6B00] text-[#FF6B00] font-bold tracking-wider transition-all duration-200 clip-chamfer flex items-center gap-2 hover:shadow-[0_0_15px_rgba(255,107,0,0.4)]"
              >
                <Send className="w-4 h-4 group-hover:scale-110 transition-transform" />
                [EXECUTE_CONTACT]
              </button>

              {/* LINKEDIN */}
              <a
                href="https://www.linkedin.com/in/venkadesh-s-sakthivel/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundFx.playClick()}
                className="group px-3 py-2.5 bg-slate-900/80 hover:bg-slate-800 border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white transition-all clip-chamfer flex items-center gap-1.5"
              >
                <LinkedinIcon className="w-4 h-4 text-[#00F0FF]" />
                <span>[LINKEDIN]</span>
              </a>

              {/* GITHUB */}
              <a
                href="https://github.com/venkadesh"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundFx.playClick()}
                className="group px-3 py-2.5 bg-slate-900/80 hover:bg-slate-800 border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white transition-all clip-chamfer flex items-center gap-1.5"
              >
                <GithubIcon className="w-4 h-4 text-[#00FF66]" />
                <span>[GITHUB]</span>
              </a>

              {/* LEETCODE */}
              <a
                href="https://leetcode.com/u/Venkadesh_S/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundFx.playClick()}
                className="group px-3 py-2.5 bg-slate-900/80 hover:bg-slate-800 border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white transition-all clip-chamfer flex items-center gap-1.5"
              >
                <Code2 className="w-4 h-4 text-[#FF6B00]" />
                <span>[LEETCODE]</span>
              </a>
            </div>
          </div>

          {/* Right Column: 2D Arc Reactor Centerpiece */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative py-2">
            <div className="absolute -top-3 right-4 font-mono text-[10px] text-[#00F0FF]/50 uppercase tracking-wider">
              [SYSTEM_CORE]
            </div>

            <ArcReactor size={240} />
          </div>
        </div>

        {/* Engineering Signals */}
        <dl className="mt-6 pt-5 border-t border-[#00F0FF]/20 grid grid-cols-2 lg:grid-cols-4 gap-3 font-mono">
          {engineeringSignals.map((signal) => (
            <div key={signal.label} className="px-3 py-2.5 bg-slate-950/60 border border-slate-800 hover:border-[#00F0FF]/40 transition-colors rounded">
              <dt className="text-[10px] text-slate-500 tracking-widest">{signal.label}</dt>
              <dd className="mt-0.5 text-xs sm:text-sm font-bold text-slate-100 tracking-wide">{signal.value}</dd>
            </div>
          ))}
        </dl>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.button
        type="button"
        onClick={onScrollNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="mt-5 flex flex-col items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-[#00F0FF]/70 hover:text-[#00F0FF] transition-colors group"
      >
        <span>SCROLL TO INITIALIZE DIAGNOSTICS</span>
        <span className="relative w-5 h-8 border border-[#00F0FF]/50 rounded-full overflow-hidden">
          <span className="absolute left-1/2 -translate-x-1/2 w-1 h-2 bg-[#00F0FF] rounded-full animate-scroll-scan" />
        </span>
        <ChevronDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
      </motion.button>
    </section>
  );
};
