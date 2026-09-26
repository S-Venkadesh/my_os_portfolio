import React from 'react';
import { motion } from 'framer-motion';
import { X, Download, Printer } from 'lucide-react';
import { HudCorners } from './HudCorners';
import { StatusBadge } from './StatusBadge';
import { soundFx } from '../../utils/sound';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}import React from 'react';
import { motion } from 'framer-motion';
import { X, Download, Printer } from 'lucide-react';
import { HudCorners } from './HudCorners';
import { StatusBadge } from './StatusBadge';
import { soundFx } from '../../utils/sound';
import { RESUME_PDF_URL, RESUME_PDF_FILENAME } from '../../data/resumeData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  // Both actions hand over the real resume PDF from /public, not a print of this page
  const handleDownload = () => {
    soundFx.playBeep();
    const link = document.createElement('a');
    link.href = RESUME_PDF_URL;
    link.download = RESUME_PDF_FILENAME;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md font-mono">
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.94 }}
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-[#080E1E] border border-[#00F0FF]/50 clip-chamfer-lg shadow-[0_0_35px_rgba(0,240,255,0.25)] overflow-hidden"
      >
        <HudCorners accentColor="cyan" size="lg" />

        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-3 border-b border-[#00F0FF]/30 bg-slate-950/80">
          <div className="flex items-center gap-3">
            <StatusBadge variant="cyan" pulse>
              PERSONNEL DOSSIER // CV
            </StatusBadge>
            <span className="text-xs text-slate-400 hidden sm:inline">
              VENKADESH S. — SENIOR FRONTEND ENGINEER
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              className="px-2.5 py-1 text-xs bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 rounded flex items-center gap-1.5 transition-all"
            >
              <Printer className="w-3.5 h-3.5 text-[#00F0FF]" />
              <span>PRINT / SAVE PDF</span>
            </button>
            <button
              onClick={() => {
                soundFx.playClick();
                onClose();
              }}
              className="p-1.5 text-slate-400 hover:text-white rounded"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Dossier Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-xs text-slate-300">
          {/* Header Dossier */}
          <div className="border-b border-slate-800 pb-4 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-bold font-['Orbitron'] text-white">VENKADESH S.</h3>
              <p className="text-[#00F0FF] font-semibold text-sm">Senior Frontend Engineer (5+ Years Experience)</p>
              <p className="text-slate-400 mt-1">Chennai, India • venkadeshrenugadevi@gmail.com • linkedin.com/in/venkadesh-s-sakthivel</p>
            </div>
            <div className="text-right">
              <span className="px-2 py-1 bg-[#00FF66]/10 border border-[#00FF66]/30 text-[#00FF66] font-bold rounded">
                DOSSIER // PUBLIC
              </span>
            </div>
          </div>

          {/* Executive Summary */}
          <div>
            <h4 className="text-xs text-[#FF6B00] font-bold uppercase tracking-wider mb-2">// PROFESSIONAL SUMMARY</h4>
            <p className="leading-relaxed bg-slate-950/60 p-3.5 border border-slate-800 rounded">
              Senior Frontend Engineer with 5+ years of experience engineering high-performance, accessible, and scalable React web applications. Proven track record at Freshworks and Kissflow leading major architecture refactors, proactive webchat campaign migrations, 12-column low-code page builder grid engines, and multi-product design systems. Proficient in modern AI-augmented frontend engineering workflows.
            </p>
          </div>

          {/* Core Competencies */}
          <div>
            <h4 className="text-xs text-[#00F0FF] font-bold uppercase tracking-wider mb-2">// TECHNICAL MATRIX</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              <div className="p-2.5 bg-slate-950/60 border border-slate-800 rounded">
                <strong className="text-white block mb-1">Frontend Core</strong>
                <span className="text-slate-400">React (17/18/19), TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS</span>
              </div>
              <div className="p-2.5 bg-slate-950/60 border border-slate-800 rounded">
                <strong className="text-white block mb-1">State & Real-Time</strong>
                <span className="text-slate-400">Redux Toolkit, Zustand, MobX, WebSocket, SSE, BroadcastChannel</span>
              </div>
              <div className="p-2.5 bg-slate-950/60 border border-slate-800 rounded">
                <strong className="text-white block mb-1">Architecture & a11y</strong>
                <span className="text-slate-400">Page Builder Grid Engine, WCAG 2.1 AA, Design Systems, Core Web Vitals</span>
              </div>
            </div>
          </div>

          {/* Experience History */}
          <div>
            <h4 className="text-xs text-[#FF6B00] font-bold uppercase tracking-wider mb-2">// EXPERIENCE LOGS</h4>
            
            <div className="space-y-4">
              <div className="p-3.5 bg-slate-950/60 border border-slate-800 rounded">
                <div className="flex justify-between font-bold text-white mb-1">
                  <span>Senior Frontend Engineer — Freshworks</span>
                  <span className="text-[#00F0FF]">2024 — PRESENT</span>
                </div>
                <p className="text-slate-400 mb-2">Customer Engagement Platform / Webchat & Messaging</p>
                <ul className="list-disc list-inside space-y-1 text-slate-300">
                  <li>Migrated proactive webchat campaign engine driving [METRIC] visitor conversion.</li>
                  <li>Engineered real-time socket lifecycle management, reconnect backoff, and multi-tab state deduplication.</li>
                  <li>Delivered full WCAG 2.1 AA keyboard focus trap and screen-reader accessibility across customer widgets.</li>
                </ul>
              </div>

              <div className="p-3.5 bg-slate-950/60 border border-slate-800 rounded">
                <div className="flex justify-between font-bold text-white mb-1">
                  <span>Frontend Engineer / Senior Software Engineer — Kissflow</span>
                  <span className="text-slate-400">4+ YEARS</span>
                </div>
                <p className="text-slate-400 mb-2">Digital Workplace & Low-Code Platform</p>
                <ul className="list-disc list-inside space-y-1 text-slate-300">
                  <li>Authored and optimized the 12-column responsive layout engine powering the low-code Page Builder.</li>
                  <li>Constructed [METRIC] enterprise React components with strict TypeScript types, adopted across product squads.</li>
                  <li>Conferred Rockstar Performer Award and Star Performer Award for architectural excellence.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Awards */}
          <div>
            <h4 className="text-xs text-[#00FF66] font-bold uppercase tracking-wider mb-2">// CITATIONS & HONORS</h4>
            <div className="flex flex-wrap gap-3">
              <span className="px-2.5 py-1 bg-slate-950 border border-slate-800 rounded text-slate-200">
                🏆 Rockstar Performer Award (Kissflow)
              </span>
              <span className="px-2.5 py-1 bg-slate-950 border border-slate-800 rounded text-slate-200">
                ⭐ Star Performer Award (Kissflow)
              </span>
              <span className="px-2.5 py-1 bg-slate-950 border border-slate-800 rounded text-slate-200">
                🥇 Best Performer of Quarter (2024)
              </span>
              <span className="px-2.5 py-1 bg-slate-950 border border-slate-800 rounded text-slate-200">
                ♿ Enterprise Accessibility Delivery Citation
              </span>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-slate-800 bg-slate-950 flex items-center justify-between text-xs text-slate-400">
          <span>CLASSIFICATION: UNRESTRICTED PUBLIC TRANSMISSION</span>
          <button
            onClick={handleDownload}
            className="px-4 py-1.5 bg-[#00F0FF]/20 hover:bg-[#00F0FF]/30 border border-[#00F0FF] text-[#00F0FF] font-bold rounded flex items-center gap-1.5 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            DOWNLOAD / PRINT DOSSIER
          </button>
        </div>
      </motion.div>
    </div>
  );
};


export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    soundFx.playBeep();
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md font-mono">
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.94 }}
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-[#080E1E] border border-[#00F0FF]/50 clip-chamfer-lg shadow-[0_0_35px_rgba(0,240,255,0.25)] overflow-hidden"
      >
        <HudCorners accentColor="cyan" size="lg" />

        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-3 border-b border-[#00F0FF]/30 bg-slate-950/80">
          <div className="flex items-center gap-3">
            <StatusBadge variant="cyan" pulse>
              PERSONNEL DOSSIER // CV
            </StatusBadge>
            <span className="text-xs text-slate-400 hidden sm:inline">
              VENKADESH S. — SENIOR FRONTEND ENGINEER
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-2.5 py-1 text-xs bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 rounded flex items-center gap-1.5 transition-all"
            >
              <Printer className="w-3.5 h-3.5 text-[#00F0FF]" />
              <span>PRINT / SAVE PDF</span>
            </button>
            <button
              onClick={() => {
                soundFx.playClick();
                onClose();
              }}
              className="p-1.5 text-slate-400 hover:text-white rounded"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Dossier Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-xs text-slate-300">
          {/* Header Dossier */}
          <div className="border-b border-slate-800 pb-4 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-bold font-['Orbitron'] text-white">VENKADESH S.</h3>
              <p className="text-[#00F0FF] font-semibold text-sm">Senior Frontend Engineer (5+ Years Experience)</p>
              <p className="text-slate-400 mt-1">Chennai, India • venkadeshrenugadevi@gmail.com • linkedin.com/in/venkadesh-s-sakthivel</p>
            </div>
            <div className="text-right">
              <span className="px-2 py-1 bg-[#00FF66]/10 border border-[#00FF66]/30 text-[#00FF66] font-bold rounded">
                DOSSIER // PUBLIC
              </span>
            </div>
          </div>

          {/* Executive Summary */}
          <div>
            <h4 className="text-xs text-[#FF6B00] font-bold uppercase tracking-wider mb-2">// PROFESSIONAL SUMMARY</h4>
            <p className="leading-relaxed bg-slate-950/60 p-3.5 border border-slate-800 rounded">
              Senior Frontend Engineer with 5+ years of experience engineering high-performance, accessible, and scalable React web applications. Proven track record at Freshworks and Kissflow leading major architecture refactors, proactive webchat campaign migrations, 12-column low-code page builder grid engines, and multi-product design systems. Proficient in modern AI-augmented frontend engineering workflows.
            </p>
          </div>

          {/* Core Competencies */}
          <div>
            <h4 className="text-xs text-[#00F0FF] font-bold uppercase tracking-wider mb-2">// TECHNICAL MATRIX</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              <div className="p-2.5 bg-slate-950/60 border border-slate-800 rounded">
                <strong className="text-white block mb-1">Frontend Core</strong>
                <span className="text-slate-400">React (17/18/19), TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS</span>
              </div>
              <div className="p-2.5 bg-slate-950/60 border border-slate-800 rounded">
                <strong className="text-white block mb-1">State & Real-Time</strong>
                <span className="text-slate-400">Redux Toolkit, Zustand, MobX, WebSocket, SSE, BroadcastChannel</span>
              </div>
              <div className="p-2.5 bg-slate-950/60 border border-slate-800 rounded">
                <strong className="text-white block mb-1">Architecture & a11y</strong>
                <span className="text-slate-400">Page Builder Grid Engine, WCAG 2.1 AA, Design Systems, Core Web Vitals</span>
              </div>
            </div>
          </div>

          {/* Experience History */}
          <div>
            <h4 className="text-xs text-[#FF6B00] font-bold uppercase tracking-wider mb-2">// EXPERIENCE LOGS</h4>
            
            <div className="space-y-4">
              <div className="p-3.5 bg-slate-950/60 border border-slate-800 rounded">
                <div className="flex justify-between font-bold text-white mb-1">
                  <span>Senior Frontend Engineer — Freshworks</span>
                  <span className="text-[#00F0FF]">2024 — PRESENT</span>
                </div>
                <p className="text-slate-400 mb-2">Customer Engagement Platform / Webchat & Messaging</p>
                <ul className="list-disc list-inside space-y-1 text-slate-300">
                  <li>Migrated proactive webchat campaign engine driving [METRIC] visitor conversion.</li>
                  <li>Engineered real-time socket lifecycle management, reconnect backoff, and multi-tab state deduplication.</li>
                  <li>Delivered full WCAG 2.1 AA keyboard focus trap and screen-reader accessibility across customer widgets.</li>
                </ul>
              </div>

              <div className="p-3.5 bg-slate-950/60 border border-slate-800 rounded">
                <div className="flex justify-between font-bold text-white mb-1">
                  <span>Frontend Engineer / Senior Software Engineer — Kissflow</span>
                  <span className="text-slate-400">4+ YEARS</span>
                </div>
                <p className="text-slate-400 mb-2">Digital Workplace & Low-Code Platform</p>
                <ul className="list-disc list-inside space-y-1 text-slate-300">
                  <li>Authored and optimized the 12-column responsive layout engine powering the low-code Page Builder.</li>
                  <li>Constructed [METRIC] enterprise React components with strict TypeScript types, adopted across product squads.</li>
                  <li>Conferred Rockstar Performer Award and Star Performer Award for architectural excellence.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Awards */}
          <div>
            <h4 className="text-xs text-[#00FF66] font-bold uppercase tracking-wider mb-2">// CITATIONS & HONORS</h4>
            <div className="flex flex-wrap gap-3">
              <span className="px-2.5 py-1 bg-slate-950 border border-slate-800 rounded text-slate-200">
                🏆 Rockstar Performer Award (Kissflow)
              </span>
              <span className="px-2.5 py-1 bg-slate-950 border border-slate-800 rounded text-slate-200">
                ⭐ Star Performer Award (Kissflow)
              </span>
              <span className="px-2.5 py-1 bg-slate-950 border border-slate-800 rounded text-slate-200">
                🥇 Best Performer of Quarter (2024)
              </span>
              <span className="px-2.5 py-1 bg-slate-950 border border-slate-800 rounded text-slate-200">
                ♿ Enterprise Accessibility Delivery Citation
              </span>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-slate-800 bg-slate-950 flex items-center justify-between text-xs text-slate-400">
          <span>CLASSIFICATION: UNRESTRICTED PUBLIC TRANSMISSION</span>
          <button
            onClick={handlePrint}
            className="px-4 py-1.5 bg-[#00F0FF]/20 hover:bg-[#00F0FF]/30 border border-[#00F0FF] text-[#00F0FF] font-bold rounded flex items-center gap-1.5 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            DOWNLOAD / PRINT DOSSIER
          </button>
        </div>
      </motion.div>
    </div>
  );
};
