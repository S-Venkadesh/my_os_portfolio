import React, { useState } from 'react';
import { Filter } from 'lucide-react';
import { projectsData, type Project } from '../../data/projectsData';
import { ProjectCard } from './ProjectCard';
import { PageBuilderModal } from './PageBuilderModal';
import { CaseStudyModal } from './CaseStudyModal';
import { StatusBadge } from '../ui/StatusBadge';
import { TypewriterText } from '../ui/TypewriterText';
import { soundFx } from '../../utils/sound';

export const ProjectsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [isGridModalOpen, setIsGridModalOpen] = useState(false);
  const [caseStudy, setCaseStudy] = useState<Project | null>(null);

  const categories = ['ALL', ...new Set(projectsData.map((p) => p.category))];

  const filteredProjects = selectedCategory === 'ALL'
    ? projectsData
    : projectsData.filter(p => p.category === selectedCategory);

  return (
    <section id="projects" className="relative py-16 px-4 max-w-7xl mx-auto">
      {/* Section Header Telemetry */}
      <div className="flex flex-col items-start mb-8 font-mono">
        <div className="flex items-center gap-2 text-xs text-[#00F0FF]">
          <StatusBadge variant="cyan">[02 // MISSION_LOG]</StatusBadge>
          <span className="text-slate-500">//</span>
          <span className="text-slate-400 text-[11px]">CASE STUDIES & PERSONAL BUILDS</span>
        </div>

        <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-['Orbitron'] font-bold text-white tracking-wide">
          REAL SYSTEMS. REAL PROBLEMS. REAL IMPACT.
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
          <TypewriterText text="Production work and personal projects. Open a mission for the problem, approach and result, or launch a live project." speed={20} />
        </p>
      </div>

      {/* Filter Category Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-8 font-mono text-xs">
        <div className="flex items-center gap-1.5 text-slate-500 mr-2 text-[11px]">
          <Filter className="w-3.5 h-3.5 text-[#00F0FF]" />
          <span>FILTER:</span>
        </div>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              soundFx.playClick();
              setSelectedCategory(cat);
            }}
            className={`px-3 py-1.5 clip-chamfer border transition-all ${
              selectedCategory === cat
                ? 'bg-[#00F0FF]/20 border-[#00F0FF] text-[#00F0FF] font-bold shadow-[0_0_10px_rgba(0,240,255,0.4)]'
                : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            [{cat}]
          </button>
        ))}
      </div>

      {/* Projects Grid: 2 Columns on large screens */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onOpenCaseStudy={() => setCaseStudy(project)}
            onLaunchDemo={project.hasInteractiveDemo ? () => setIsGridModalOpen(true) : undefined}
          />
        ))}
      </div>

      <CaseStudyModal project={caseStudy} onClose={() => setCaseStudy(null)} />

      {/* Interactive Page Builder Demo Modal */}
      <PageBuilderModal
        isOpen={isGridModalOpen}
        onClose={() => setIsGridModalOpen(false)}
      />
    </section>
  );
};
