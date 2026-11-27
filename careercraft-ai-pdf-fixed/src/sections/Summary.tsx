import React, { useRef } from 'react';
import { Trash2, List, Sparkles } from 'lucide-react';
import { useResumeStore } from '../store/resumeStore';

export const SummarySection: React.FC = () => {
  const resume = useResumeStore((s) => s.getActiveResume());
  const updateSummary = useResumeStore((s) => s.updateSummary);
  const updateObjective = useResumeStore((s) => s.updateObjective);
  const summaryRef = useRef<HTMLTextAreaElement>(null);

  const insertBullet = () => {
    const el = summaryRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const current = resume.summary;
    const prefix = start > 0 && current[start - 1] !== '\n' ? '\n• ' : '• ';
    const updated = current.slice(0, start) + prefix + current.slice(end);
    updateSummary(updated);
  };

  const normalizeWhitespace = () => {
    const cleaned = resume.summary
      .split('\n')
      .map((line) => line.trim())
      .join('\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
    updateSummary(cleaned);
  };

  const summaryCount = resume.summary.length;
  const objectiveCount = resume.objective.length;

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-base font-semibold text-slate-900">Professional Summary</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Summarize your core expertise, years of experience, and measurable impact in 2–4 crisp sentences.
        </p>
      </div>

      {/* Professional Summary */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="summary-input" className="text-xs font-medium text-slate-700">
            Professional Summary
          </label>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={insertBullet}
              title="Insert bullet line"
              className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded cursor-pointer"
            >
              <List className="w-3 h-3" />
              <span>Add Bullet</span>
            </button>
            <button
              type="button"
              onClick={normalizeWhitespace}
              title="Clean spacing"
              className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded cursor-pointer"
            >
              <Sparkles className="w-3 h-3" />
              <span>Clean Spacing</span>
            </button>
            {resume.summary && (
              <button
                type="button"
                onClick={() => updateSummary('')}
                className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50 rounded cursor-pointer"
              >
                <Trash2 className="w-3 h-3" />
                <span>Clear</span>
              </button>
            )}
          </div>
        </div>

        <textarea
          ref={summaryRef}
          id="summary-input"
          rows={5}
          value={resume.summary}
          onChange={(e) => updateSummary(e.target.value)}
          placeholder="Results-driven professional with X+ years of experience..."
          className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700 leading-relaxed"
        />

        <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
          <span>Recommended: 250–500 characters</span>
          <span className={summaryCount > 650 ? 'text-amber-600 font-medium' : ''}>
            {summaryCount} characters
          </span>
        </div>
      </div>

      {/* Career Objective */}
      <div className="space-y-2 pt-3 border-t border-slate-200">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="objective-input" className="text-xs font-medium text-slate-700">
            Career Objective (Optional — useful for graduates or career transitions)
          </label>
          {resume.objective && (
            <button
              type="button"
              onClick={() => updateObjective('')}
              className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50 rounded cursor-pointer"
            >
              <Trash2 className="w-3 h-3" />
              <span>Clear</span>
            </button>
          )}
        </div>
        <textarea
          id="objective-input"
          rows={3}
          value={resume.objective}
          onChange={(e) => updateObjective(e.target.value)}
          placeholder="Seeking a role where I can contribute my background in..."
          className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700 leading-relaxed"
        />
        <div className="text-right text-xs text-slate-500 tabular-nums">
          {objectiveCount} characters
        </div>
      </div>
    </div>
  );
};
