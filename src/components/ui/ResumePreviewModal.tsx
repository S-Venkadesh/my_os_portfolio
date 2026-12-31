import React from 'react';
import { motion } from 'framer-motion';
import { Download, X } from 'lucide-react';
import { RESUME_PDF_URL } from '../../data/resumeData';
import { downloadResume } from '../../utils/downloadResume';

interface ResumePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumePreviewModal: React.FC<ResumePreviewModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="nature-modal-backdrop" role="presentation">
      <motion.div
        className="parchment-card nature-modal resume-preview-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Resume PDF preview"
        initial={{ opacity: 0, y: 14, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.985 }}
      >
        <header className="resume-preview-heading">
          <div>
            <p className="eyebrow">A PAGE FROM MY PORTFOLIO</p>
            <h2>Resume</h2>
          </div>
          <div className="resume-preview-actions">
            <button className="nature-button wood-teal" type="button" onClick={downloadResume}>
              <Download size={16} /> DOWNLOAD PDF
            </button>
            <button className="nature-button wood-paper" type="button" aria-label="Close resume preview" onClick={onClose}>
              <X size={17} />
            </button>
          </div>
        </header>
        <iframe className="resume-preview-frame" title="Venkadesh FE resume PDF preview" src={`${RESUME_PDF_URL}#view=FitH`} />
      </motion.div>
    </div>
  );
};
