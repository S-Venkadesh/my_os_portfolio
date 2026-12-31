import { RESUME_PDF_FILENAME, RESUME_PDF_URL } from '../data/resumeData';

export const downloadResume = () => {
  const link = document.createElement('a');
  link.href = RESUME_PDF_URL;
  link.download = RESUME_PDF_FILENAME;
  document.body.appendChild(link);
  link.click();
  link.remove();
};
