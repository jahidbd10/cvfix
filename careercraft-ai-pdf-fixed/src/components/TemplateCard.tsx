import React, { useMemo } from 'react';
import { Eye, ArrowRight } from 'lucide-react';
import type { ResumeDocument, TemplateMetadata } from '../types/resume';
import { createSampleResume } from '../data/sampleResume';
import { ResumeTemplateRenderer } from '../templates/TemplateRegistry';

interface TemplateCardProps {
  template: TemplateMetadata;
  baseResume?: ResumeDocument;
  isSelected?: boolean;
  onSelect: (templateId: TemplateMetadata['id']) => void;
  onPreview: (template: TemplateMetadata) => void;
}

export const TemplateCard: React.FC<TemplateCardProps> = ({
  template,
  baseResume,
  isSelected = false,
  onSelect,
  onPreview,
}) => {
  const previewResume = useMemo<ResumeDocument>(() => {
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
  }, [baseResume, template]);

  return (
    <article
      className={`group flex flex-col bg-white rounded-xl border transition-colors ${
        isSelected ? 'border-blue-700 ring-2 ring-blue-700/15' : 'border-slate-200 hover:border-slate-300'
      }`}
    >
      {/* Scaled real A4 live template thumbnail */}
      <div
        onClick={() => onPreview(template)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onPreview(template);
          }
        }}
        aria-label={`Preview ${template.name} template`}
        className="relative bg-slate-100 rounded-t-xl overflow-hidden border-b border-slate-200 cursor-pointer"
        style={{ aspectRatio: '210 / 260' }}
      >
        <div
          className="origin-top-left pointer-events-none select-none bg-white"
          style={{
            width: '794px',
            minHeight: '1123px',
            transform: 'scale(0.36)',
            transformOrigin: 'top left',
          }}
        >
          <ResumeTemplateRenderer resume={previewResume} />
        </div>

        {/* Hover preview overlay */}
        <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/15 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white text-slate-900 text-xs font-semibold shadow-sm border border-slate-200">
            <Eye className="w-3.5 h-3.5" />
            Preview Template
          </span>
        </div>
      </div>

      {/* Metadata & Actions */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="text-xs text-slate-500 mb-1">
            {template.categories[0]}
            <span aria-hidden="true"> · </span>
            <span className="capitalize">{template.layoutType.replace('-', ' ')}</span>
            {template.atsFriendly && (
              <>
                <span aria-hidden="true"> · </span>
                <span className="font-medium text-blue-700">ATS-Friendly</span>
              </>
            )}
          </div>
          <h3 className="text-base font-semibold text-slate-900">{template.name}</h3>
          <p className="mt-1 text-xs text-slate-600 leading-relaxed line-clamp-2">
            {template.description}
          </p>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => onSelect(template.id)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-[#0F2942] text-white hover:bg-[#163859] transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>{isSelected ? 'Selected' : 'Use Template'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onPreview(template)}
            className="inline-flex items-center justify-center px-3 py-2 rounded-lg text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
          >
            Preview
          </button>
        </div>
      </div>
    </article>
  );
};
