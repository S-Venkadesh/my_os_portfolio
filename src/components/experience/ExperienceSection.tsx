import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, CheckCircle2, ChevronDown, ChevronRight } from 'lucide-react';
import { missionsData } from '../../data/experienceData';
import { AchievementsPanel } from './AchievementsPanel';
import { HudCorners } from '../ui/HudCorners';
import { StatusBadge } from '../ui/StatusBadge';
import { TypewriterText } from '../ui/TypewriterText';
import { soundFx } from '../../utils/sound';

export const ExperienceSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(missionsData[0]?.id ?? null);
  const hoverTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  // Hover opens a card after a short delay (so passing over it doesn't trigger it).
  // Cards stay open on mouse leave; hovering or clicking another card switches.
  const handleHoverStart = (id: string, e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setExpandedId(id), 200);
  };

  const handleHoverEnd = () => window.clearTimeout(hoverTimer.current);

  return (
    <section id="experience" className="relative py-16 px-4 max-w-7xl mx-auto font-mono">
      {/* Section Header */}
      <div className="flex flex-col items-start mb-10">
        <div className="flex items-center gap-2 text-xs text-[#00F0FF]">
          <StatusBadge variant="cyan">[03 // CAREER_PROTOCOL]</StatusBadge>
          <span className="text-slate-500">//</span>
          <span className="text-slate-400 text-[11px]">TIMELINE</span>
        </div>

        <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-['Orbitron'] font-bold text-white tracking-wide">
          CAREER TIMELINE
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl font-mono">
          <TypewriterText text="From feature engineering to owning layout engines and customer-facing real-time systems. Hover or select a node to expand the log." speed={20} />
        </p>
      </div>

      {/* Timeline */}
      <ol className="relative border-l-2 border-[#00F0FF]/30 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-8">
        {missionsData.map((mission, idx) => {
          const isActive = mission.status === 'ACTIVE_DEPLOYMENT';
          const isExpanded = expandedId === mission.id;
          const panelId = `${mission.id}-details`;

          return (
            <motion.li
              key={mission.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative group"
              onPointerEnter={(e) => handleHoverStart(mission.id, e)}
              onPointerLeave={handleHoverEnd}
            >
              {/* Node marker */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-6 flex items-center justify-center">
                <div className={`w-4 h-4 rounded-full border-2 bg-[#030712] transition-transform duration-300 group-hover:scale-125 ${
                  isActive ? 'border-[#00FF66] shadow-[0_0_10px_#00FF66]' : 'border-[#00F0FF] shadow-[0_0_10px_#00F0FF]'
                }`} />
              </div>

              <div className={`relative bg-[#080E1E]/85 border p-6 clip-chamfer transition-all duration-300 ${
                isExpanded ? 'border-[#00F0FF]/70 shadow-[0_0_25px_rgba(0,240,255,0.12)]' : 'border-slate-800 hover:border-[#00F0FF]/50'
              }`}>
                <HudCorners accentColor="cyan" size="md" />

                {/* Summary row: always visible */}
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    setExpandedId(isExpanded ? null : mission.id);
                  }}
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  className="w-full text-left cursor-pointer"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs mb-3">
                    <span className="text-slate-400 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#00F0FF]" />
                      {mission.period}
                    </span>
                    <StatusBadge variant={isActive ? 'green' : 'slate'} size="sm" pulse={isActive}>
                      {isActive ? 'CURRENT' : 'COMPLETED'}
                    </StatusBadge>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-[#00F0FF] font-bold text-lg sm:text-xl font-['Orbitron'] tracking-wide uppercase">
                        {mission.company}
                      </div>
                      <h3 className="text-sm sm:text-base font-semibold text-white mt-0.5">{mission.role}</h3>
                    </div>
                    <span className={`flex items-center gap-1.5 shrink-0 mt-1 text-[10px] tracking-wider transition-colors ${
                      isExpanded ? 'text-[#00F0FF]' : 'text-slate-400 group-hover:text-[#00F0FF]'
                    }`}>
                      <span className="hidden sm:inline">{isExpanded ? '[- COLLAPSE_LOG]' : '[+ EXPAND_LOG]'}</span>
                      <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
                    </span>
                  </div>

                  {/* Tree of focus areas */}
                  <ul className="mt-3 text-xs text-slate-300 space-y-0.5">
                    {mission.highlights.map((h, i) => (
                      <li key={h} className="flex items-center gap-2">
                        <span className="text-[#00F0FF]/60 select-none">{i === mission.highlights.length - 1 ? '└─' : '├─'}</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </button>

                {/* Expanded details */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      id={panelId}
                      key="details"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div className="pt-5 mt-5 border-t border-slate-800/80">
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-950/60 p-3.5 border border-slate-800/70 rounded mb-5">
                          <strong className="text-[#00F0FF]">{mission.department}:</strong> {mission.focusSummary}
                        </p>

                        <div className="mb-5 space-y-2 text-xs">
                          <div className="text-[11px] text-[#FF6B00] font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                            <ChevronRight className="w-3.5 h-3.5 text-[#FF6B00]" />
                            <span>RESPONSIBILITIES</span>
                          </div>
                          {mission.responsibilities.map((resp, i) => (
                            <div key={i} className="flex items-start gap-2 text-slate-300">
                              <span className="text-[#00FF66] font-bold select-none shrink-0 mt-0.5">›</span>
                              <span className="leading-relaxed">{resp}</span>
                            </div>
                          ))}
                        </div>

                        <div className="mb-5 pt-3 border-t border-slate-800/80 space-y-2 text-xs">
                          <div className="text-[11px] text-[#00FF66] font-bold uppercase tracking-wider flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#00FF66]" />
                            <span>KEY WINS</span>
                          </div>
                          {mission.keyWins.map((win, i) => (
                            <div key={i} className="flex items-start gap-2 text-slate-300">
                              <span className="text-[#00F0FF] font-bold select-none shrink-0 mt-0.5">★</span>
                              <span className="leading-relaxed">{win}</span>
                            </div>
                          ))}
                        </div>

                        <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-1.5 text-[11px]">
                          <span className="text-slate-500 text-[10px] mr-1">STACK:</span>
                          {mission.techStack.map((tech) => (
                            <span key={tech} className="px-2 py-0.5 bg-slate-900 border border-slate-700/70 text-slate-300 rounded">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.li>
          );
        })}
      </ol>

      <AchievementsPanel />
    </section>
  );
};
