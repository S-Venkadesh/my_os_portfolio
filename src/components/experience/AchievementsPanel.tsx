import React from 'react';
import { motion } from 'framer-motion';
import { achievementsData } from '../../data/experienceData';
import { HudCorners } from '../ui/HudCorners';
import { StatusBadge } from '../ui/StatusBadge';

export const AchievementsPanel: React.FC = () => {
  return (
    <div className="mt-12 w-full">
      <div className="flex items-center justify-between mb-4 font-mono text-xs">
        <div className="flex items-center gap-2">
          <StatusBadge variant="green">
            RECOGNITION
          </StatusBadge>
          <span className="text-slate-400">// AWARDS & DELIVERY</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono">
        {achievementsData.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="relative bg-[#080E1E]/80 border border-slate-800 hover:border-[#00FF66]/60 p-4 clip-chamfer group transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,255,102,0.2)]"
          >
            <HudCorners accentColor="green" size="sm" showCrosshairs={false} />

            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl">{item.icon}</span>
              <span className="text-[9px] text-[#00FF66] border border-[#00FF66]/30 px-1.5 py-0.5 rounded bg-[#00FF66]/10 font-bold">
                {item.metric}
              </span>
            </div>

            <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">
              {item.tag}
            </div>

            <h4 className="text-sm font-bold text-white group-hover:text-[#00FF66] transition-colors mb-1">
              {item.title}
            </h4>

            <div className="text-[10px] text-[#00F0FF] mb-2 font-semibold">
              ISSUER: {item.issuer}
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
