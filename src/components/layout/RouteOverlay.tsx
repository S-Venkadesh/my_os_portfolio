import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface RouteOverlayProps {
  route: { label: string; key: number } | null;
}

// Brief "SYSTEM ROUTING" readout shown while the page scrolls to a section.
export const RouteOverlay: React.FC<RouteOverlayProps> = ({ route }) => (
  <AnimatePresence>
    {route && (
      <motion.div
        key={route.key}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.2 }}
        className="fixed top-16 left-1/2 -translate-x-1/2 z-50 w-72 px-4 py-3 bg-[#030712]/95 border border-[#00F0FF]/50 font-mono text-[11px] shadow-[0_0_20px_rgba(0,240,255,0.2)] pointer-events-none"
        role="status"
      >
        <div className="flex justify-between text-slate-400 mb-1.5">
          <span>SYSTEM ROUTING...</span>
          <span className="text-[#00F0FF]">/{route.label}</span>
        </div>
        <div className="h-1.5 bg-slate-900 border border-slate-800 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-[#00F0FF] to-[#00FF66] animate-route-fill" />
        </div>
        <div className="mt-1.5 text-[#00FF66]">LOADING MODULE...</div>
      </motion.div>
    )}
  </AnimatePresence>
);
