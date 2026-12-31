import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { Project } from '../../data/projectsData';
import { HudCorners } from '../ui/HudCorners';
import { StatusBadge } from '../ui/StatusBadge';
import { soundFx } from '../../utils/sound';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

const Panel: React.FC<{ label: string; accent: string; children: React.ReactNode }> = ({ label, accent, children }) => (
  <section className="border border-slate-800 rounded bg-slate-950/60">
    <h4 className={`px-3.5 py-2 border-b border-slate-800 text-[11px] font-bold tracking-widest ${accent}`}>
      ┌─ {label}
    </h4>
    <div className="p-3.5 text-xs sm:text-sm text-slate-300 leading-relaxed">{children}</div>
  </section>
);

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md font-mono"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`${project.mission} case study: ${project.title}`}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[92vh] flex flex-col bg-[#080E1E] border border-[#00F0FF]/50 clip-chamfer-lg shadow-[0_0_35px_rgba(0,240,255,0.2)] overflow-hidden"
      >
        <HudCorners accentColor="cyan" size="lg" />

        <div className="flex items-center justify-between px-6 py-3 border-b border-[#00F0FF]/30 bg-slate-950/80">
          <StatusBadge variant="cyan">
            {project.mission} // CASE_STUDY
          </StatusBadge>
          <button
            onClick={() => {
              soundFx.playClick();
              onClose();
            }}
            aria-label="Close case study"
            className="p-1.5 text-slate-400 hover:text-white rounded"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto space-y-4">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold font-['Orbitron'] text-white uppercase">{project.title}</h3>
            <p className="text-xs text-slate-400 mt-1">
              <span className="text-[#00F0FF]">{project.org}</span> • {project.role}
            </p>
          </div>

          <Panel label="PROBLEM" accent="text-[#FF6B00]">
            {project.problem}
          </Panel>

          <Panel label="APPROACH" accent="text-[#00F0FF]">
            <ul className="space-y-1.5">
              {project.approach.map((step) => (
                <li key={step} className="flex items-start gap-2">
                  <span className="text-[#00FF66] font-bold shrink-0">›</span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel label="TECH / CAPABILITIES" accent="text-slate-300">
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span key={t} className="px-2 py-0.5 bg-slate-900 border border-slate-700 text-slate-300 rounded text-[11px]">
                  {t}
                </span>
              ))}
            </div>
          </Panel>

          <Panel label="RESULT" accent="text-[#00FF66]">
            <p className="text-slate-100">{project.result}</p>
            {project.metrics.length > 0 && <div className="mt-3 flex flex-wrap gap-5">
              {project.metrics.map((m) => (
                <div key={m.label} className="flex flex-col">
                  <span className="text-[9px] text-slate-500 tracking-wider">{m.label}</span>
                  <span className="text-sm font-bold text-[#00FF66]">{m.value}</span>
                </div>
              ))}
            </div>}
          </Panel>
        </div>
      </motion.div>
    </div>
  );
};
