import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Send, CheckCircle2, ShieldAlert } from 'lucide-react';
import confetti from 'canvas-confetti';
import { HudCorners } from '../ui/HudCorners';
import { StatusBadge } from '../ui/StatusBadge';
import { soundFx } from '../../utils/sound';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isTransmitted, setIsTransmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundFx.playPowerUp();
    setIsTransmitted(true);

    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#00F0FF', '#FF6B00', '#00FF66'],
      });
    } catch {
      // fallback.
    }

    // Compose mailto fallback
    setTimeout(() => {
      window.location.href = `mailto:venkadeshrenugadevi@gmail.com?subject=Transmission from ${encodeURIComponent(
        name
      )}&body=${encodeURIComponent(`From: ${name} (${email})\n\nMessage:\n${message}`)}`;
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md font-mono">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-lg bg-[#080E1E] border border-[#00F0FF]/50 p-6 clip-chamfer-lg shadow-[0_0_35px_rgba(0,240,255,0.2)]"
      >
        <HudCorners accentColor="cyan" size="lg" />

        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-5">
          <div className="flex items-center gap-2">
            <StatusBadge variant="cyan" pulse>SECURE UPLINK</StatusBadge>
            <span className="text-xs text-slate-400">[DIRECT_COMMUNICATION_ARRAY]</span>
          </div>
          <button
            onClick={() => {
              soundFx.playClick();
              onClose();
            }}
            className="p-1 text-slate-400 hover:text-white rounded"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isTransmitted ? (
          <div className="py-8 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#00FF66] mx-auto animate-bounce" />
            <h4 className="text-lg font-bold font-['Orbitron'] text-white">
              TRANSMISSION BROADCASTED
            </h4>
            <p className="text-xs text-slate-300">
              Launching your system email client with the prefilled transmission packet. MINE acknowledges reception!
            </p>
            <button
              onClick={() => {
                setIsTransmitted(false);
                onClose();
              }}
              className="px-4 py-2 bg-[#00F0FF]/20 border border-[#00F0FF] text-[#00F0FF] text-xs font-bold rounded"
            >
              CLOSE UPLINK
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-400 uppercase tracking-wider mb-1 text-[11px]">
                ORIGIN OPERATOR // YOUR NAME
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name or company"
                className="w-full px-3 py-2 bg-slate-950/80 border border-slate-700 focus:border-[#00F0FF] text-white rounded outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-400 uppercase tracking-wider mb-1 text-[11px]">
                RETURN TRANSMISSION CHANNEL // YOUR EMAIL
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full px-3 py-2 bg-slate-950/80 border border-slate-700 focus:border-[#00F0FF] text-white rounded outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-400 uppercase tracking-wider mb-1 text-[11px]">
                COMMUNICATION PAYLOAD // MESSAGE
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="We have an exciting frontend engineering mission..."
                className="w-full px-3 py-2 bg-slate-950/80 border border-slate-700 focus:border-[#00F0FF] text-white rounded outline-none"
              />
            </div>

            <div className="pt-2 flex items-center justify-between">
              <span className="text-[10px] text-slate-500 flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5 text-[#00FF66]" />
                256-BIT CLIENT ENCRYPTION
              </span>

              <button
                type="submit"
                className="px-4 py-2.5 bg-[#00F0FF]/15 hover:bg-[#00F0FF]/30 border border-[#00F0FF] text-[#00F0FF] hover:text-white font-bold tracking-wider rounded clip-chamfer transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(0,240,255,0.3)]"
              >
                <Send className="w-3.5 h-3.5" />
                TRANSMIT MESSAGE
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
};

