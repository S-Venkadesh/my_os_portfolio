import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Plus, Trash2, ArrowUp, ArrowDown, Monitor, Tablet, Smartphone, Code, Eye, Sparkles } from 'lucide-react';
import { HudCorners } from '../ui/HudCorners';
import { StatusBadge } from '../ui/StatusBadge';
import { soundFx } from '../../utils/sound';

interface GridBlock {
  id: string;
  type: 'HERO' | 'WIDGET' | 'TELEMETRY' | 'FORM' | 'STREAM';
  title: string;
  colSpan: number; // 1 to 12
  color: string;
}

interface PageBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PageBuilderModal: React.FC<PageBuilderModalProps> = ({ isOpen, onClose }) => {
  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [activeTab, setActiveTab] = useState<'canvas' | 'json'>('canvas');
  const [blocks, setBlocks] = useState<GridBlock[]>([
    { id: 'b-1', type: 'HERO', title: 'Tactical Command Header', colSpan: 12, color: '#00F0FF' },
    { id: 'b-2', type: 'WIDGET', title: 'Live Proactive Chatbot Node', colSpan: 8, color: '#00FF66' },
    { id: 'b-3', type: 'TELEMETRY', title: 'Telemetry Metrics Gauge', colSpan: 4, color: '#FF6B00' },
    { id: 'b-4', type: 'STREAM', title: 'Real-Time WebSocket Feed', colSpan: 6, color: '#00F0FF' },
    { id: 'b-5', type: 'FORM', title: 'Cryptographic JWT Auth Form', colSpan: 6, color: '#FF6B00' },
  ]);

  if (!isOpen) return null;

  const addBlock = (type: GridBlock['type']) => {
    soundFx.playBeep();
    const typeConfigs = {
      HERO: { title: 'Dynamic Hero Banner', colSpan: 12, color: '#00F0FF' },
      WIDGET: { title: 'Webchat Surface Node', colSpan: 6, color: '#00FF66' },
      TELEMETRY: { title: 'Core Vitals Telemetry', colSpan: 4, color: '#FF6B00' },
      FORM: { title: 'Interactive Input Surface', colSpan: 6, color: '#FF6B00' },
      STREAM: { title: 'Bidirectional SSE Channel', colSpan: 6, color: '#00F0FF' },
    }[type];

    const newBlock: GridBlock = {
      id: `b-${Date.now().toString().slice(-4)}`,
      type,
      title: `${typeConfigs.title} [${blocks.length + 1}]`,
      colSpan: typeConfigs.colSpan,
      color: typeConfigs.color,
    };
    setBlocks([...blocks, newBlock]);
  };

  const removeBlock = (id: string) => {
    soundFx.playClick();
    setBlocks(blocks.filter(b => b.id !== id));
  };

  const moveBlock = (index: number, direction: 'up' | 'down') => {
    soundFx.playClick();
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= blocks.length) return;
    const updated = [...blocks];
    const temp = updated[index];
    updated[index] = updated[newIndex];
    updated[newIndex] = temp;
    setBlocks(updated);
  };

  const changeSpan = (id: string, newSpan: number) => {
    soundFx.playClick();
    setBlocks(blocks.map(b => b.id === id ? { ...b, colSpan: newSpan } : b));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.94 }}
        transition={{ duration: 0.25 }}
        className="relative w-full max-w-5xl max-h-[92vh] flex flex-col bg-[#080E1E] border border-[#00F0FF]/50 clip-chamfer-lg shadow-[0_0_35px_rgba(0,240,255,0.25)] overflow-hidden font-mono"
      >
        <HudCorners accentColor="cyan" size="lg" />

        {/* Modal Header Bar */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-[#00F0FF]/30 bg-slate-950/80">
          <div className="flex items-center gap-3">
            <StatusBadge variant="cyan" pulse>
              INTERACTIVE GRID ENGINE DEMO
            </StatusBadge>
            <span className="text-xs text-slate-400 hidden sm:inline">
              [STARK_UI // LOW-CODE LAYOUT RUNTIME]
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                soundFx.playClick();
                onClose();
              }}
              className="p-1.5 text-slate-400 hover:text-[#00F0FF] hover:bg-[#00F0FF]/15 border border-transparent hover:border-[#00F0FF]/40 rounded transition-all"
              title="Close engine"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Toolbar: Controls, Viewport, Mode */}
        <div className="px-5 py-2.5 bg-slate-900/60 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          {/* Viewport switcher */}
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-slate-400 mr-1">VIEWPORT:</span>
            <button
              onClick={() => { soundFx.playClick(); setViewport('desktop'); }}
              className={`px-2 py-1 flex items-center gap-1 rounded border ${
                viewport === 'desktop'
                  ? 'bg-[#00F0FF]/20 border-[#00F0FF] text-[#00F0FF]'
                  : 'border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>12-COL DESK</span>
            </button>
            <button
              onClick={() => { soundFx.playClick(); setViewport('tablet'); }}
              className={`px-2 py-1 flex items-center gap-1 rounded border ${
                viewport === 'tablet'
                  ? 'bg-[#00F0FF]/20 border-[#00F0FF] text-[#00F0FF]'
                  : 'border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Tablet className="w-3.5 h-3.5" />
              <span>6-COL TAB</span>
            </button>
            <button
              onClick={() => { soundFx.playClick(); setViewport('mobile'); }}
              className={`px-2 py-1 flex items-center gap-1 rounded border ${
                viewport === 'mobile'
                  ? 'bg-[#00F0FF]/20 border-[#00F0FF] text-[#00F0FF]'
                  : 'border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>1-COL MOB</span>
            </button>
          </div>

          {/* Canvas vs JSON View */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => { soundFx.playClick(); setActiveTab('canvas'); }}
              className={`px-2.5 py-1 flex items-center gap-1 rounded border ${
                activeTab === 'canvas'
                  ? 'bg-[#00FF66]/20 border-[#00FF66] text-[#00FF66]'
                  : 'border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>CANVAS PREVIEW</span>
            </button>
            <button
              onClick={() => { soundFx.playClick(); setActiveTab('json'); }}
              className={`px-2.5 py-1 flex items-center gap-1 rounded border ${
                activeTab === 'json'
                  ? 'bg-[#FF6B00]/20 border-[#FF6B00] text-[#FF6B00]'
                  : 'border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Code className="w-3.5 h-3.5" />
              <span>LIVE SCHEMA (JSON)</span>
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4">
          {/* Add Block Shelf */}
          <div className="flex flex-wrap items-center gap-2 pb-2 border-b border-slate-800 text-xs">
            <span className="text-[10px] text-[#00F0FF] font-semibold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#00F0FF]" />
              INSERT ATOM:
            </span>
            <button
              onClick={() => addBlock('WIDGET')}
              className="px-2.5 py-1 bg-slate-900 hover:bg-[#00F0FF]/15 border border-slate-700 hover:border-[#00F0FF] text-slate-300 hover:text-[#00F0FF] rounded flex items-center gap-1"
            >
              <Plus className="w-3 h-3" /> + Chatbot Node
            </button>
            <button
              onClick={() => addBlock('TELEMETRY')}
              className="px-2.5 py-1 bg-slate-900 hover:bg-[#FF6B00]/15 border border-slate-700 hover:border-[#FF6B00] text-slate-300 hover:text-[#FF6B00] rounded flex items-center gap-1"
            >
              <Plus className="w-3 h-3" /> + Telemetry Card
            </button>
            <button
              onClick={() => addBlock('FORM')}
              className="px-2.5 py-1 bg-slate-900 hover:bg-[#00FF66]/15 border border-slate-700 hover:border-[#00FF66] text-slate-300 hover:text-[#00FF66] rounded flex items-center gap-1"
            >
              <Plus className="w-3 h-3" /> + Auth Form
            </button>
            <button
              onClick={() => addBlock('STREAM')}
              className="px-2.5 py-1 bg-slate-900 hover:bg-[#00F0FF]/15 border border-slate-700 hover:border-[#00F0FF] text-slate-300 hover:text-[#00F0FF] rounded flex items-center gap-1"
            >
              <Plus className="w-3 h-3" /> + Socket Stream
            </button>
          </div>

          {activeTab === 'canvas' ? (
            /* Live Dynamic Interactive Grid */
            <div
              className={`p-4 bg-slate-950/70 border border-slate-800 rounded min-h-[360px] transition-all duration-300 mx-auto ${
                viewport === 'desktop' ? 'w-full' : viewport === 'tablet' ? 'max-w-2xl' : 'max-w-md'
              }`}
            >
              <div className="text-[10px] text-slate-500 mb-3 flex items-center justify-between">
                <span>LAYOUT CANVAS // 12-COLUMN FLUID SYSTEM</span>
                <span>{blocks.length} ACTIVE ATOMS</span>
              </div>

              <div className="grid grid-cols-12 gap-3">
                {blocks.map((block, idx) => {
                  // Adjust span based on viewport
                  let effectiveSpan = block.colSpan;
                  if (viewport === 'mobile') effectiveSpan = 12;
                  else if (viewport === 'tablet') effectiveSpan = Math.min(12, block.colSpan > 6 ? 12 : 6);

                  const spanClass = {
                    12: 'col-span-12',
                    8: 'col-span-8',
                    6: 'col-span-6',
                    4: 'col-span-4',
                    3: 'col-span-3',
                  }[effectiveSpan] || 'col-span-12';

                  return (
                    <motion.div
                      layout
                      key={block.id}
                      className={`${spanClass} p-3.5 bg-slate-900/90 border border-slate-700 hover:border-[#00F0FF]/60 rounded relative group transition-all`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] text-slate-400 font-semibold" style={{ color: block.color }}>
                          [{block.type}]
                        </span>
                        <div className="flex items-center gap-1">
                          {/* Reorder Up/Down */}
                          <button
                            onClick={() => moveBlock(idx, 'up')}
                            disabled={idx === 0}
                            className="p-1 hover:text-[#00F0FF] disabled:opacity-20 text-slate-400"
                            title="Move Up"
                          >
                            <ArrowUp className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => moveBlock(idx, 'down')}
                            disabled={idx === blocks.length - 1}
                            className="p-1 hover:text-[#00F0FF] disabled:opacity-20 text-slate-400"
                            title="Move Down"
                          >
                            <ArrowDown className="w-3 h-3" />
                          </button>
                          {/* Delete */}
                          <button
                            onClick={() => removeBlock(block.id)}
                            className="p-1 hover:text-red-400 text-slate-500"
                            title="Remove Node"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      <div className="text-xs font-bold text-slate-200 mb-2 truncate">
                        {block.title}
                      </div>

                      {/* Resize controls */}
                      <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[9px] text-slate-400">
                        <span>GRID SPAN:</span>
                        <div className="flex items-center gap-1">
                          {[3, 4, 6, 8, 12].map((span) => (
                            <button
                              key={span}
                              onClick={() => changeSpan(block.id, span)}
                              className={`px-1.5 py-0.5 rounded border text-[9px] ${
                                block.colSpan === span
                                  ? 'bg-[#00F0FF]/20 border-[#00F0FF] text-[#00F0FF]'
                                  : 'border-slate-800 text-slate-500 hover:text-white'
                              }`}
                            >
                              {span}c
                            </button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* Live Generated JSON Schema */
            <div className="p-4 bg-slate-950/90 border border-slate-800 rounded font-mono text-xs overflow-x-auto">
              <div className="text-[#00FF66] mb-2 text-[11px]">// SERIALIZED PAGE BUILDER SCHEMA:</div>
              <pre className="text-slate-300 leading-relaxed text-[11px]">
                {JSON.stringify(
                  {
                    engineVersion: '4.2.0-stark-grid',
                    viewport,
                    nodeCount: blocks.length,
                    timestamp: new Date().toISOString(),
                    layoutTree: blocks.map((b, i) => ({
                      nodeIndex: i,
                      id: b.id,
                      type: b.type,
                      title: b.title,
                      gridProperties: {
                        colSpan: b.colSpan,
                        responsiveBreakpoints: {
                          desktop: b.colSpan,
                          tablet: Math.min(12, b.colSpan > 6 ? 12 : 6),
                          mobile: 12
                        }
                      }
                    }))
                  },
                  null,
                  2
                )}
              </pre>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3 border-t border-slate-800 bg-slate-950 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00FF66] animate-pulse" />
            <span>KISSFLOW PAGE BUILDER ARCHITECTURE REFACTORED FOR PRODUCTION</span>
          </div>
          <button
            onClick={() => {
              soundFx.playClick();
              onClose();
            }}
            className="px-4 py-1.5 bg-[#00F0FF]/15 hover:bg-[#00F0FF]/25 border border-[#00F0FF] text-[#00F0FF] text-xs font-semibold rounded transition-all"
          >
            DISMISS DEMO
          </button>
        </div>
      </motion.div>
    </div>
  );
};
