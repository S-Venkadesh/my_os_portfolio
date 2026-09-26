import React, { useRef, useState } from 'react';
import { Terminal, Send, ChevronUp, ChevronDown, HelpCircle, X } from 'lucide-react';
import { soundFx } from '../../utils/sound';

export type CliTone = 'default' | 'accent' | 'success' | 'error' | 'muted';

export interface CliOutput {
  command: string;
  lines: { text: string; tone?: CliTone }[];
}

interface BottomCliBarProps {
  onExecuteCommand: (command: string) => void;
  onDismissOutput: () => void;
  statusMessage: string;
  output: CliOutput | null;
}

const toneClass: Record<CliTone, string> = {
  default: 'text-slate-300',
  accent: 'text-[#00F0FF]',
  success: 'text-[#00FF66]',
  error: 'text-[#FF6B00]',
  muted: 'text-slate-500',
};

const quickCommands = ['help', 'about', 'stack', 'projects', 'experience', 'engineering', 'contact', 'resume'];

export const BottomCliBar: React.FC<BottomCliBarProps> = ({
  onExecuteCommand,
  onDismissOutput,
  statusMessage,
  output,
}) => {
  const [inputVal, setInputVal] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const historyRef = useRef<string[]>([]);
  const historyIndexRef = useRef(-1);

  const run = (cmd: string) => {
    historyRef.current = [cmd, ...historyRef.current.filter((c) => c !== cmd)].slice(0, 20);
    historyIndexRef.current = -1;
    onExecuteCommand(cmd);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;
    soundFx.playBeep();
    run(cmd);
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const history = historyRef.current;
    if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault();
      historyIndexRef.current = Math.min(historyIndexRef.current + 1, history.length - 1);
      setInputVal(history[historyIndexRef.current]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      historyIndexRef.current = Math.max(historyIndexRef.current - 1, -1);
      setInputVal(historyIndexRef.current === -1 ? '' : history[historyIndexRef.current]);
    } else if (e.key === 'Escape') {
      onDismissOutput();
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#030712]/95 backdrop-blur-md border-t border-[#00F0FF]/30 font-mono text-xs select-none">
      {/* Command output panel */}
      {output && (
        <div className="relative max-h-[45vh] overflow-y-auto px-4 sm:px-6 py-3 bg-slate-950/95 border-b border-slate-800 select-text" aria-live="polite">
          <button
            onClick={onDismissOutput}
            aria-label="Close command output"
            className="absolute top-2 right-3 p-1 text-slate-500 hover:text-slate-200"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="text-slate-500 mb-1.5">
            <span className="text-[#00F0FF]">MINE&gt;</span> {output.command}
          </div>
          <div className="space-y-0.5 whitespace-pre-wrap">
            {output.lines.map((line, i) => (
              <div key={i} className={toneClass[line.tone ?? 'default']}>
                {line.text || ' '}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick command drawer */}
      {isExpanded && (
        <div className="px-4 py-2.5 bg-slate-950/90 border-b border-slate-800 flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
          <HelpCircle className="w-3.5 h-3.5 text-[#00F0FF]" />
          <span>COMMANDS:</span>
          <div className="flex flex-wrap gap-1.5">
            {quickCommands.map((cmd) => (
              <button
                key={cmd}
                onClick={() => {
                  soundFx.playClick();
                  run(cmd);
                }}
                className="px-2 py-0.5 bg-slate-900 hover:bg-[#00F0FF]/20 border border-slate-700 hover:border-[#00F0FF] text-[#00F0FF] rounded transition-all"
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main bar */}
      <div className="h-12 px-3 sm:px-6 flex items-center justify-between gap-3">
        <form onSubmit={handleSubmit} className="flex items-center gap-2 flex-1 max-w-2xl">
          <Terminal className="w-4 h-4 text-[#00F0FF] shrink-0" />
          <label htmlFor="jarvis-cli" className="text-[#00F0FF] font-bold text-xs shrink-0 tracking-wider">
            MINE&gt;
          </label>
          <input
            id="jarvis-cli"
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            spellCheck={false}
            placeholder="type a command, e.g. help, projects, experience..."
            className="w-full bg-transparent border-none text-slate-200 placeholder-slate-600 focus:outline-none text-xs caret-[#00F0FF]"
          />
          <button
            type="submit"
            className="p-1 text-slate-400 hover:text-[#00F0FF] transition-colors"
            title="Run command"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>

        <div className="hidden lg:flex items-center gap-2 text-[11px] truncate max-w-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00FF66]" />
          <span className="text-[#00FF66] font-semibold truncate">{statusMessage}</span>
        </div>

        <button
          onClick={() => {
            soundFx.playClick();
            setIsExpanded(!isExpanded);
          }}
          aria-expanded={isExpanded}
          className="px-2 py-1 bg-slate-900 border border-slate-700 hover:border-slate-500 rounded text-[10px] text-slate-300 flex items-center gap-1"
        >
          <span>COMMANDS</span>
          {isExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
        </button>
      </div>
    </div>
  );
};
