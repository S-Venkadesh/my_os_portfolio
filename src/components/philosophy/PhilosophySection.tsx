import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Compass,
  Layers,
  Eye,
  Zap,
  Sparkles,
  Terminal,
  Radio,
  Cpu
} from 'lucide-react';
import { frameworkSteps, coreValues, type FrameworkStep } from '../../data/philosophyData';
import { ResearchRadar } from './ResearchRadar';
import { HudCorners } from '../ui/HudCorners';
import { StatusBadge } from '../ui/StatusBadge';
import { TypewriterText } from '../ui/TypewriterText';
import { soundFx } from '../../utils/sound';

export const PhilosophySection: React.FC = () => {
  const [selectedStep, setSelectedStep] = useState<FrameworkStep>(frameworkSteps[0]);

  const getValueIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layers': return <Layers className="w-4 h-4 text-[#00F0FF]" />;
      case 'Eye': return <Eye className="w-4 h-4 text-[#00FF66]" />;
      case 'Zap': return <Zap className="w-4 h-4 text-[#FF6B00]" />;
      case 'Sparkles': return <Sparkles className="w-4 h-4 text-[#00F0FF]" />;
      case 'Terminal': return <Terminal className="w-4 h-4 text-[#FF6B00]" />;
      case 'Radio': return <Radio className="w-4 h-4 text-[#00FF66]" />;
      case 'Cpu': return <Cpu className="w-4 h-4 text-[#00F0FF]" />;
      default: return <Compass className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <section id="philosophy" className="relative py-16 px-4 max-w-7xl mx-auto font-mono">
      {/* Section Header */}
      <div className="flex flex-col items-start mb-10">
        <div className="flex items-center gap-2 text-xs text-[#00F0FF]">
          <StatusBadge variant="cyan">[04 // ENGINEERING_CORE]</StatusBadge>
          <span className="text-slate-500">//</span>
          <span className="text-slate-400 text-[11px]">PRINCIPLES & PROCESS</span>
        </div>

        <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-['Orbitron'] font-bold text-white tracking-wide">
          HOW I ENGINEER
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl font-mono">
          <TypewriterText text="The principles I work by, and the process I follow from requirements to production." speed={20} />
        </p>
      </div>

      {/* 1. The 6-Step Development Framework */}
      <div className="relative bg-[#080E1E]/85 border border-[#00F0FF]/30 p-6 md:p-8 clip-chamfer-lg shadow-[0_0_25px_rgba(0,240,255,0.08)] mb-12">
        <HudCorners accentColor="cyan" size="md" />

        <div className="flex flex-wrap items-center justify-between border-b border-slate-800 pb-3 mb-6 gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-[#00F0FF] font-bold">[METHODOLOGY_06]</span>
            <span className="text-slate-400">// 6-STEP DELIVERY PROCESS</span>
          </div>
          <span className="text-[10px] text-slate-500">CONTINUOUS LOOP: V1 → V_PROD</span>
        </div>

        {/* Horizontal Process Track */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
          {frameworkSteps.map((step) => {
            const isSelected = selectedStep.number === step.number;
            return (
              <button
                key={step.number}
                onClick={() => {
                  soundFx.playClick();
                  setSelectedStep(step);
                }}
                className={`p-3 text-left clip-chamfer border transition-all ${
                  isSelected
                    ? 'bg-[#00F0FF]/20 border-[#00F0FF] shadow-[0_0_15px_rgba(0,240,255,0.4)]'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between mb-1 text-[10px]">
                  <span className={`font-bold ${isSelected ? 'text-[#00F0FF]' : 'text-slate-500'}`}>
                    {step.number}
                  </span>
                  <span className="text-slate-600 font-mono text-[9px]">{step.code}</span>
                </div>
                <div className={`text-xs font-bold font-['Orbitron'] ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                  {step.name}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Framework Step Inspector */}
        <motion.div
          key={selectedStep.number}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="p-5 bg-slate-950/80 border border-slate-800 rounded text-left text-xs"
        >
          <div className="flex flex-wrap items-center justify-between border-b border-slate-800/80 pb-3 mb-3 gap-2">
            <div className="flex items-center gap-2">
              <span className="text-[#00F0FF] font-bold text-sm">
                STEP {selectedStep.number}: {selectedStep.name}
              </span>
              <span className="text-slate-400 hidden sm:inline">— {selectedStep.description}</span>
            </div>
            <StatusBadge variant="cyan" size="sm">
              PHASE EXECUTION
            </StatusBadge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-3 bg-slate-900/60 border border-slate-800 rounded">
              <div className="text-[10px] text-[#FF6B00] font-bold mb-1 uppercase tracking-wider">
                KEY ACTIONS:
              </div>
              <p className="text-slate-300 leading-relaxed">{selectedStep.keyAction}</p>
            </div>

            <div className="p-3 bg-slate-900/60 border border-[#00FF66]/30 rounded">
              <div className="text-[10px] text-[#00FF66] font-bold mb-1 uppercase tracking-wider">
                DELIVERABLE:
              </div>
              <p className="text-slate-300 leading-relaxed">{selectedStep.tacticalOutput}</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 2. Core Values Hexagonal/Grid Matrix */}
      <div>
        <div className="flex items-center gap-2 text-xs mb-4 text-slate-400">
          <StatusBadge variant="cyan" size="sm">PRINCIPLES</StatusBadge>
          <span>// HOW I MAKE DECISIONS</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {coreValues.map((val) => (
            <motion.div
              key={val.codename}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-4 bg-[#080E1E]/80 border border-slate-800 hover:border-[#00F0FF]/60 clip-chamfer group transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,240,255,0.2)]"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="p-1.5 rounded bg-slate-900 border border-slate-700 group-hover:border-[#00F0FF]/50 transition-colors">
                  {getValueIcon(val.icon)}
                </div>
                <span className="text-lg font-bold text-[#00F0FF]/60 font-['Orbitron']">{val.codename}</span>
              </div>

              <h4 className="text-sm font-bold text-white group-hover:text-[#00F0FF] transition-colors mb-1.5 font-['Orbitron']">
                {val.title}
              </h4>

              <p className="text-xs text-slate-400 leading-relaxed">
                {val.summary}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 3. Currently Exploring: Active Research Radar */}
      <ResearchRadar />
    </section>
  );
};
