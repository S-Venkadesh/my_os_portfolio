import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Cpu, Layers, Radio, Wrench, Shield } from 'lucide-react';
import { skillsData } from '../../data/skillsData';
import { AiMatrixConsole } from './AiMatrixConsole';
import { HudCorners } from '../ui/HudCorners';
import { StatusBadge } from '../ui/StatusBadge';
import { TypewriterText } from '../ui/TypewriterText';
import { soundFx } from '../../utils/sound';

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const filteredCategories = activeCategory === 'ALL'
    ? skillsData
    : skillsData.filter(cat => cat.id === activeCategory);

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'frontend': return <Layers className="w-4 h-4 text-[#00F0FF]" />;
      case 'state': return <Cpu className="w-4 h-4 text-[#FF6B00]" />;
      case 'realtime': return <Radio className="w-4 h-4 text-[#00FF66]" />;
      case 'architecture': return <Shield className="w-4 h-4 text-[#00F0FF]" />;
      case 'tooling': return <Wrench className="w-4 h-4 text-[#FF6B00]" />;
      default: return <Terminal className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <section id="skills" className="relative py-16 px-4 max-w-7xl mx-auto">
      {/* Section Header Telemetry */}
      <div className="flex flex-col items-start mb-8 font-mono">
        <div className="flex items-center gap-2 text-xs text-[#00F0FF]">
          <StatusBadge variant="cyan">[01 // SYSTEM_DIAGNOSTICS]</StatusBadge>
          <span className="text-slate-500">//</span>
          <span className="text-slate-400 text-[11px]">HARDWARE & KINEMATIC PROFICIENCY</span>
        </div>

        <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-['Orbitron'] font-bold text-white tracking-wide">
          SYSTEM DIAGNOSTICS & SKILLS
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
          <TypewriterText text="Full-spectrum frontend engineering stack optimized for zero latency, massive scale, and accessible user flows." speed={20} />
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-8 font-mono text-xs">
        <button
          onClick={() => {
            soundFx.playClick();
            setActiveCategory('ALL');
          }}
          className={`px-3 py-1.5 clip-chamfer border transition-all ${
            activeCategory === 'ALL'
              ? 'bg-[#00F0FF]/20 border-[#00F0FF] text-[#00F0FF] font-bold shadow-[0_0_10px_rgba(0,240,255,0.4)]'
              : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
          }`}
        >
          [ALL_DOMAINS (5)]
        </button>

        {skillsData.map((cat) => (
          <button
            key={cat.id}
            onClick={() => {
              soundFx.playClick();
              setActiveCategory(cat.id);
            }}
            className={`px-3 py-1.5 clip-chamfer border transition-all flex items-center gap-1.5 ${
              activeCategory === cat.id
                ? 'bg-[#00F0FF]/20 border-[#00F0FF] text-[#00F0FF] font-bold shadow-[0_0_10px_rgba(0,240,255,0.4)]'
                : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            {getCategoryIcon(cat.id)}
            <span>[{cat.code} // {cat.name}]</span>
          </button>
        ))}
      </div>

      {/* Diagnostic Category Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCategories.map((category, idx) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="relative bg-[#080E1E]/80 border border-slate-800 hover:border-[#00F0FF]/50 p-5 clip-chamfer transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,240,255,0.15)] group flex flex-col justify-between"
          >
            <HudCorners accentColor="cyan" size="sm" showCrosshairs={false} />

            <div>
              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 mb-3">
                <div className="flex items-center gap-2">
                  {getCategoryIcon(category.id)}
                  <span className="font-mono text-xs text-[#00F0FF] font-bold tracking-wider">
                    {category.name}
                  </span>
                </div>
                <span className="font-mono text-[10px] text-[#FF6B00] font-semibold">
                  [{category.code}]
                </span>
              </div>

              <p className="font-mono text-[11px] text-slate-400 mb-4 leading-relaxed">
                {category.description}
              </p>

              {/* Skills List */}
              <div className="space-y-2 mb-4">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center justify-between p-1.5 bg-slate-950/60 rounded border border-slate-800/60 text-xs font-mono group-hover:border-slate-700/80 transition-colors"
                  >
                    <div className="flex items-center gap-1.5 text-slate-200">
                      <span className="text-[#00F0FF] text-[10px] font-bold">›</span>
                      <span>{skill.name}</span>
                      {skill.featured && (
                        <span className="text-[9px] bg-[#FF6B00]/15 text-[#FF6B00] border border-[#FF6B00]/30 px-1 py-0.2 rounded">
                          ★ CORE
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-[#00FF66] font-semibold tracking-wider">
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Telemetry Progress Bar */}
            <div className="pt-3 border-t border-slate-800/80 font-mono text-[10px]">
              <div className="flex justify-between text-slate-400 mb-1">
                <span>SYSTEM INTEGRATION:</span>
                <span className="text-[#00F0FF] font-bold">{category.telemetryPercent}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-[#00F0FF] via-[#00FF66] to-[#00F0FF] transition-all duration-700"
                  style={{ width: `${category.telemetryPercent}%` }}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Embedded AI-Assisted Development Matrix */}
      <AiMatrixConsole />
    </section>
  );
};
