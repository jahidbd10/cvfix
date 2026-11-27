import React, { useMemo } from 'react';
import { X, ArrowRight, CheckCircle2 } from 'lucide-react';
import type { ResumeDocument, TemplateMetadata } from '../types/resume';
import { createSampleResume } from '../data/sampleResume';
import { ResumeTemplateRenderer } from '../templates/TemplateRegistry';

interface TemplatePreviewModalProps {
  template: TemplateMetadata | null;
  baseResume?: ResumeDocument;
  onClose: () => void;
  onUseTemplate: (templateId: TemplateMetadata['id']) => void;
}

export const TemplatePreviewModal: React.FC<TemplatePreviewModalProps> = ({
  template,
  baseResume,
  onClose,
  onUseTemplate,
}) => {
  const previewResume = useMemo<ResumeDocument | null>(() => {
    if (!template) return null;
    const source = baseResume ? { ...baseResume } : createSampleResume(template.id);
    return {
      ...source,
      selectedTemplate: template.id,
      designSettings: {
        ...source.designSettings,
        primaryColor: template.defaultPrimary,
        accentColor: template.defaultAccent,
        fontFamily: template.recommendedFont,
      },
    };
  }, [template, baseResume]);

  if (!template || !previewResume) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/75 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Preview ${template.name}`}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-5xl w-full max-h-[92vh] flex flex-col overflow-hidden border border-slate-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-slate-200 bg-white">
          <div>
            <div className="text-xs text-slate-500">
              {template.categories.join(' · ')}
              {template.atsFriendly && ' · ATS-Friendly'}
            </div>
            <h2 className="text-lg font-bold text-slate-900">{template.name}</h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onUseTemplate(template.id)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-[#0F2942] hover:bg-[#163859] transition-colors cursor-pointer"
            >
              <span>Use This Template</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-auto bg-slate-100 p-4 sm:p-8 flex flex-col items-center">
          <div className="mb-4 max-w-2xl text-center text-xs text-slate-600 flex items-center gap-2 justify-center">
            {template.atsFriendly && (
              <span className="inline-flex items-center gap-1 text-blue-700 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Single-column ATS-readable structure
              </span>
            )}
            <span>{template.description}</span>
          </div>

          <div className="w-full max-w-[794px] overflow-x-auto">
            <div
              className="resume-paper bg-white mx-auto"
              style={{ width: '794px', minHeight: '1123px' }}
            >
              <ResumeTemplateRenderer resume={previewResume} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
