import React from 'react';
import { motion } from 'framer-motion';
import { Play, Building2, ArrowRight, ExternalLink, Target } from 'lucide-react';
import type { Project } from '../../data/projectsData';
import { HudCorners } from '../ui/HudCorners';
import { StatusBadge } from '../ui/StatusBadge';
import { soundFx } from '../../utils/sound';

interface ProjectCardProps {
  project: Project;
  onOpenCaseStudy: () => void;
  onLaunchDemo?: () => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpenCaseStudy, onLaunchDemo }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4 }}
      className="relative bg-[#080E1E]/85 border border-slate-800 hover:border-[#00F0FF] p-6 clip-chamfer transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,240,255,0.25)] flex flex-col justify-between group overflow-hidden"
    >
      <HudCorners accentColor="cyan" size="md" />

      {/* Hover scan line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00F0FF] to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-y-[400px] transition-all duration-[1200ms] ease-out" />

      <div>
        {/* Mission header */}
        <div className="flex flex-wrap items-center justify-between border-b border-slate-800/80 pb-3 mb-4 gap-2 font-mono text-xs">
          <span className="text-[#FF6B00] font-bold tracking-wider">{project.mission}</span>
          <StatusBadge variant={project.hasInteractiveDemo ? 'orange' : 'cyan'} size="sm">
            {project.category}
          </StatusBadge>
        </div>

        <h3 className="text-xl sm:text-2xl font-['Orbitron'] font-bold text-white group-hover:text-[#00F0FF] transition-colors mb-2 uppercase">
          {project.title}
        </h3>

        <div className="flex items-center gap-1.5 font-mono text-xs text-slate-300 mb-4">
          <Building2 className="w-3.5 h-3.5 text-[#FF6B00]" />
          <strong className="text-[#00F0FF]">{project.org}</strong>
          <span className="text-slate-600">•</span>
          <span className="text-slate-400">{project.role}</span>
        </div>

        {/* Focus keywords */}
        <div className="font-mono text-[11px] text-slate-400 tracking-wider mb-4">
          {project.focus.join(' • ')}
        </div>

        <p className="font-mono text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
          {project.summary}
        </p>

        {/* Result */}
        <div className="flex items-start gap-2 font-mono text-xs mb-5 p-3 bg-[#00FF66]/5 border border-[#00FF66]/20 rounded">
          <Target className="w-3.5 h-3.5 text-[#00FF66] shrink-0 mt-0.5" />
          <span className="text-slate-200">{project.result}</span>
        </div>

        {/* Tech stack and project capabilities */}
        <div className="flex flex-wrap gap-1.5 mb-6 font-mono text-[11px]">
          <span className="sr-only">Technologies and capabilities:</span>
              {project.tech.map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 bg-slate-900 border border-slate-700/80 text-slate-300 rounded group-hover:border-[#00F0FF]/30 transition-colors"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="pt-4 border-t border-slate-800/90 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 font-mono text-xs">
        <button
          onClick={() => {
            soundFx.playClick();
            onOpenCaseStudy();
          }}
          className="px-3.5 py-2 bg-[#00F0FF]/10 hover:bg-[#00F0FF]/20 border border-[#00F0FF]/60 hover:border-[#00F0FF] text-[#00F0FF] font-bold tracking-wider clip-chamfer transition-all flex items-center justify-center gap-2"
        >
          <span>[VIEW CASE STUDY</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          <span>]</span>
        </button>

        {project.hasInteractiveDemo && onLaunchDemo && (
          <button
            onClick={() => {
              soundFx.playPowerUp();
              onLaunchDemo();
            }}
            className="px-3.5 py-2 bg-[#FF6B00]/15 hover:bg-[#FF6B00]/30 border border-[#FF6B00] text-[#FF6B00] hover:text-white font-bold tracking-wider clip-chamfer transition-all flex items-center justify-center gap-2"
          >
            <Play className="w-3.5 h-3.5 fill-[#FF6B00]" />
            <span>[LAUNCH_GRID_DEMO]</span>
          </button>
        )}

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundFx.playClick()}
            className="px-3.5 py-2 bg-[#00FF66]/10 hover:bg-[#00FF66]/20 border border-[#00FF66]/60 hover:border-[#00FF66] text-[#00FF66] font-bold tracking-wider clip-chamfer transition-all flex items-center justify-center gap-2"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>[OPEN LIVE PROJECT]</span>
          </a>
        )}
      </div>
    </motion.div>
  );
};
