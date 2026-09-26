import React from 'react';
import { motion } from 'framer-motion';
import { Radio, ArrowUpRight } from 'lucide-react';
import { researchRadarItems } from '../../data/philosophyData';
import { HudCorners } from '../ui/HudCorners';
import { StatusBadge } from '../ui/StatusBadge';

export const ResearchRadar: React.FC = () => {
  return (
    <div className="mt-12 w-full">
      <div className="flex flex-wrap items-center justify-between mb-4 font-mono text-xs gap-2">
        <div className="flex items-center gap-2">
          <StatusBadge variant="orange" pulse>
            ACTIVE RESEARCH RADAR
          </StatusBadge>
          <span className="text-slate-400">// EXPERIMENTAL SECTORS & PROTOCOLS</span>
        </div>
        <span className="text-[10px] text-[#FF6B00] font-bold">NEXT-GEN EXPLORATION</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono">
        {researchRadarItems.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="relative bg-[#080E1E]/85 border border-slate-800 hover:border-[#FF6B00]/70 p-5 clip-chamfer group transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,107,0,0.2)]"
          >
            <HudCorners accentColor="orange" size="sm" showCrosshairs={false} />

            <div className="flex items-center justify-between border-b border-slate-800/80 pb-2 mb-3 text-xs">
              <span className="text-[#FF6B00] font-bold flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                [{item.sector}]
              </span>
              <span className="text-[10px] text-slate-400 bg-slate-900 px-2 py-0.5 border border-slate-700/60 rounded">
                {item.status}
              </span>
            </div>

            <h4 className="text-base font-bold text-white group-hover:text-[#FF6B00] transition-colors mb-2 flex items-center justify-between">
              <span>{item.topic}</span>
              <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-[#FF6B00] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </h4>

            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              {item.notes}
            </p>

          </motion.div>
        ))}
      </div>
    </div>
  );
};
