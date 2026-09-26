import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, ArrowRight, Bot, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { aiToolsData, aiWorkflowSteps, type WorkflowStep } from '../../data/aiMatrixData';
import { HudCorners } from '../ui/HudCorners';
import { StatusBadge } from '../ui/StatusBadge';
import { soundFx } from '../../utils/sound';

export const AiMatrixConsole: React.FC = () => {
  const [selectedStep, setSelectedStep] = useState<WorkflowStep>(aiWorkflowSteps[0]);
  const [selectedTool, setSelectedTool] = useState(aiToolsData[0]);

  return (
    <div className="mt-12 relative w-full bg-[#080E1E]/90 border border-[#00F0FF]/30 p-6 md:p-8 clip-chamfer-lg shadow-[0_0_25px_rgba(0,240,255,0.06)]">
      <HudCorners accentColor="orange" size="md" />

      {/* Header Matrix Telemetry */}
      <div className="flex flex-wrap items-center justify-between border-b border-slate-800 pb-4 mb-6 gap-4">
        <div className="flex items-center gap-3">
          <StatusBadge variant="orange" pulse>
            MATRIX SUB-SYSTEM
          </StatusBadge>
          <div className="font-mono text-xs text-slate-400">
            [SYS_INTELLIGENCE // AGENTIC_ACCELERATOR]
          </div>
        </div>

        <div className="font-mono text-xs text-slate-400 flex items-center gap-2">
          <Cpu className="w-4 h-4 text-[#FF6B00]" />
          <span>STATUS: ALL NEURAL CORES SYNCHRONIZED</span>
        </div>
      </div>

      {/* Title & Tagline */}
      <div className="mb-8 text-left">
        <h3 className="text-xl sm:text-2xl font-['Orbitron'] font-bold text-white tracking-wide flex items-center gap-2">
          <Bot className="w-6 h-6 text-[#00F0FF]" />
          AI-ASSISTED DEVELOPMENT MATRIX
        </h3>
        <p className="mt-1 text-sm font-mono text-[#FF6B00] font-semibold italic tracking-wide">
          "AI doesn't replace engineering judgment. It amplifies it."
        </p>
      </div>

      {/* 1. Tooling Array Badges */}
      <div className="mb-8">
        <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3 flex items-center justify-between">
          <span>// INTEGRATED AI REASONING ARRAYS:</span>
          <span className="text-[10px] text-[#00F0FF]">SELECT TO INSPECT RUNTIME SPEC</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {aiToolsData.map((tool) => {
            const isSelected = selectedTool.name === tool.name;
            return (
              <button
                key={tool.name}
                onClick={() => {
                  soundFx.playClick();
                  setSelectedTool(tool);
                }}
                className={`relative p-3 text-left transition-all font-mono clip-chamfer border ${
                  isSelected
                    ? 'bg-[#00F0FF]/15 border-[#00F0FF] shadow-[0_0_12px_rgba(0,240,255,0.35)]'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-600 hover:bg-slate-900/60'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-[10px] px-1 py-0.2 border rounded ${
                    isSelected ? 'border-[#00F0FF] text-[#00F0FF]' : 'border-slate-700 text-slate-500'
                  }`}>
                    {tool.iconTag}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00FF66] animate-pulse" />
                </div>
                <div className={`text-xs font-bold truncate ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                  {tool.name}
                </div>
                <div className="text-[9px] text-slate-400 truncate mt-0.5">{tool.role}</div>
              </button>
            );
          })}
        </div>

        {/* Selected Tool Details Inspector */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedTool.name}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
            className="mt-3 p-3 bg-slate-950/80 border border-[#00F0FF]/30 rounded text-left font-mono text-xs flex flex-wrap items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <span className="text-[#00F0FF] font-bold">[{selectedTool.codename}]</span>
              <span className="text-slate-300">{selectedTool.specialty}</span>
            </div>
            <div className="text-[10px] text-[#00FF66] font-semibold border border-[#00FF66]/30 px-2 py-0.5 rounded">
              STATE: {selectedTool.status}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 2. Interactive Workflow Steps (Horizontal Flow) */}
      <div>
        <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3 flex items-center justify-between">
          <span>// 7-PHASE AMPLIFIED ENGINEERING PIPELINE:</span>
          <span className="text-[10px] text-[#FF6B00]">CLICK STEP TO AUDIT PROTOCOL</span>
        </div>

        {/* Step Buttons (Horizontal Flow) */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-3 pt-1 scrollbar-thin">
          {aiWorkflowSteps.map((step, idx) => {
            const isSelected = selectedStep.step === step.step;
            return (
              <React.Fragment key={step.step}>
                <button
                  onClick={() => {
                    soundFx.playBeep();
                    setSelectedStep(step);
                  }}
                  className={`shrink-0 px-3 py-2 font-mono text-xs transition-all clip-chamfer border flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-[#FF6B00]/20 border-[#FF6B00] text-[#FF6B00] font-bold shadow-[0_0_12px_rgba(255,107,0,0.35)]'
                      : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                  }`}
                >
                  <span className={`text-[10px] ${isSelected ? 'text-[#FF6B00]' : 'text-slate-600'}`}>
                    {step.step}.
                  </span>
                  <span>{step.name}</span>
                </button>
                {idx < aiWorkflowSteps.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 shrink-0 text-slate-600" />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Active Step Deep Diagnostic View */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedStep.step}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="mt-4 p-5 bg-slate-950/90 border border-slate-800 rounded text-left font-mono"
          >
            <div className="flex flex-wrap items-center justify-between border-b border-slate-800 pb-3 mb-4 gap-2">
              <div className="flex items-center gap-2">
                <span className="text-[#FF6B00] font-bold text-sm sm:text-base">
                  PHASE [{selectedStep.step}] // {selectedStep.name}
                </span>
                <span className="text-slate-400 text-xs hidden sm:inline">— {selectedStep.description}</span>
              </div>
              <div className="text-[10px] text-[#00F0FF] bg-[#00F0FF]/10 px-2 py-0.5 border border-[#00F0FF]/30 rounded">
                PIPELINE STEP
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {/* AI Vector */}
              <div className="p-3 bg-slate-900/60 border border-slate-800/80 rounded">
                <div className="flex items-center gap-2 text-[#00F0FF] font-semibold mb-1">
                  <Bot className="w-4 h-4" />
                  <span>AI AMPLIFICATION VECTOR</span>
                </div>
                <p className="text-slate-300 leading-relaxed">{selectedStep.aiApplication}</p>
              </div>

              {/* Engineering Judgment Vector */}
              <div className="p-3 bg-slate-900/60 border border-[#FF6B00]/30 rounded">
                <div className="flex items-center gap-2 text-[#FF6B00] font-semibold mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>HUMAN ENGINEERING JUDGMENT (CRITICAL)</span>
                </div>
                <p className="text-slate-300 leading-relaxed">{selectedStep.engineeringJudgment}</p>
              </div>
            </div>

            {/* Deliverable Bar */}
            <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#00FF66]" />
                <span>MEASURABLE ARTIFACT:</span>
                <strong className="text-slate-200">{selectedStep.deliverable}</strong>
              </div>
              <div className="hidden sm:block text-[10px] text-slate-500">
                AUDIT_HASH: SHA256_VERIFIED
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
