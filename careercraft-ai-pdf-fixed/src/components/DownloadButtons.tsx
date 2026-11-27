import React, { useState } from 'react';
import { Download, FileText, Check, AlertCircle } from 'lucide-react';
import type { ResumeDocument } from '../types/resume';
import { exportResumeToPdf } from '../utils/pdfExport';
import { exportResumeToDocx } from '../utils/docxExport';

interface DownloadButtonsProps {
  resume: ResumeDocument;
  compact?: boolean;
}

export const DownloadButtons: React.FC<DownloadButtonsProps> = ({ resume, compact = false }) => {
  const [pdfLoading, setPdfLoading] = useState(false);
  const [docxLoading, setDocxLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handlePdfDownload = async () => {
    setPdfLoading(true);
    setFeedback(null);
    try {
      await exportResumeToPdf(resume);
      setFeedback({ type: 'success', text: 'PDF downloaded.' });
      setTimeout(() => setFeedback(null), 3000);
    } catch {
      setFeedback({ type: 'error', text: 'PDF generation failed. Please try again.' });
    } finally {
      setPdfLoading(false);
    }
  };

  const handleDocxDownload = async () => {
    setDocxLoading(true);
    setFeedback(null);
    try {
      await exportResumeToDocx(resume);
      setFeedback({ type: 'success', text: 'DOCX downloaded.' });
      setTimeout(() => setFeedback(null), 3000);
    } catch {
      setFeedback({ type: 'error', text: 'DOCX generation failed. Please try again.' });
    } finally {
      setDocxLoading(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={handlePdfDownload}
        disabled={pdfLoading}
        className={`inline-flex items-center justify-center gap-1.5 rounded-lg font-semibold text-white bg-[#0F2942] hover:bg-[#163859] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          compact ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'
        }`}
      >
        <Download className="w-4 h-4" />
        <span>{pdfLoading ? 'Generating PDF...' : 'Download PDF'}</span>
      </button>

      <button
        type="button"
        onClick={handleDocxDownload}
        disabled={docxLoading}
        className={`inline-flex items-center justify-center gap-1.5 rounded-lg font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          compact ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'
        }`}
      >
        <FileText className="w-4 h-4 text-blue-700" />
        <span>{docxLoading ? 'Generating DOCX...' : 'Download DOCX'}</span>
      </button>

      {feedback && (
        <span
          role="status"
          className={`inline-flex items-center gap-1 text-xs font-medium ${
            feedback.type === 'success' ? 'text-emerald-700' : 'text-red-600'
          }`}
        >
          {feedback.type === 'success' ? (
            <Check className="w-3.5 h-3.5" />
          ) : (
            <AlertCircle className="w-3.5 h-3.5" />
          )}
          {feedback.text}
        </span>
      )}
    </div>
  );
};
