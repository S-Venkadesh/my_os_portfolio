import React from 'react';
import { motion } from 'framer-motion';
import { Download, X } from 'lucide-react';
import { RESUME_PDF_URL } from '../../data/resumeData';
import { downloadResume } from '../../utils/downloadResume';
import { soundFx } from '../../utils/sound';

interface ResumePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumePreviewModal: React.FC<ResumePreviewModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md font-mono"
      role="dialog"
      aria-modal="true"
      aria-label="Resume PDF preview"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden border border-[#00F0FF]/50 bg-[#080E1E] shadow-[0_0_35px_rgba(0,240,255,0.25)]"
      >
        <header className="flex items-center justify-between gap-4 border-b border-[#00F0FF]/30 bg-slate-950/90 px-4 py-3 sm:px-6">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#00F0FF]">PERSONNEL DOSSIER // CV</p>
            <p className="mt-1 text-[10px] text-slate-400">VENKADESH-FE-RESUME.pdf</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                downloadResume();
              }}
              className="flex items-center gap-2 border border-[#00F0FF]/60 px-3 py-2 text-xs font-bold text-[#00F0FF] transition-colors hover:bg-[#00F0FF]/10"
            >
              <Download className="h-4 w-4" />
              DOWNLOAD PDF
            </button>
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                onClose();
              }}
              aria-label="Close resume preview"
              className="rounded p-2 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </header>

        <iframe
          title="Venkadesh FE resume PDF preview"
          src={`${RESUME_PDF_URL}#view=FitH`}
          className="min-h-[60vh] w-full flex-1 bg-white sm:min-h-[72vh]"
        />
      </motion.div>
    </div>
  );
};
