import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  Copy,
  Trash2,
  Download,
  Upload,
  FileEdit,
  AlertTriangle,
  Sparkles,
} from 'lucide-react';
import { useResumeStore } from '../store/resumeStore';
import { getTemplateMetadata, ResumeTemplateRenderer } from '../templates/TemplateRegistry';
import { exportResumeToPdf } from '../utils/pdfExport';
import { exportResumeToDocx } from '../utils/docxExport';

export const MyResumesPage: React.FC = () => {
  const navigate = useNavigate();
  const resumes = useResumeStore((s) => s.resumes);
  const activeResumeId = useResumeStore((s) => s.activeResumeId);
  const setActiveResume = useResumeStore((s) => s.setActiveResume);
  const createResume = useResumeStore((s) => s.createResume);
  const duplicateResume = useResumeStore((s) => s.duplicateResume);
  const deleteResume = useResumeStore((s) => s.deleteResume);
  const renameResume = useResumeStore((s) => s.renameResume);
  const exportResumeJson = useResumeStore((s) => s.exportResumeJson);
  const importResumeJson = useResumeStore((s) => s.importResumeJson);
  const clearAllData = useResumeStore((s) => s.clearAllData);

  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const showToast = (type: 'success' | 'error', text: string) => {
    setFeedback({ type, text });
    setTimeout(() => setFeedback(null), 3500);
  };

  const handleOpen = (id: string) => {
    setActiveResume(id);
    navigate(`/builder/${id}`);
  };

  const handleCreateBlank = () => {
    const newId = createResume({ title: 'Untitled Resume', useSampleData: false });
    navigate(`/builder/${newId}`);
  };

  const handleCreateSample = () => {
    const newId = createResume({ title: 'Sample Product Manager Resume', useSampleData: true });
    navigate(`/builder/${newId}`);
  };

  const handleExportJson = (id: string, title: string) => {
    const json = exportResumeJson(id);
    if (!json) return;
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(title || 'resume').replace(/[^a-zA-Z0-9-_]+/g, '_')}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('success', 'JSON backup downloaded.');
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const res = importResumeJson(reader.result);
        if (res.ok) {
          showToast('success', 'Resume imported successfully.');
        } else {
          showToast('error', res.error || 'Import failed.');
        }
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <main className="min-h-screen bg-slate-50 py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#0F2942] tracking-tight">My Resumes</h1>
            <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
              Your documents are saved locally in this browser. Create tailored versions for
              different roles, export JSON backups, or clear your local storage anytime.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCreateBlank}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-[#0F2942] hover:bg-[#163859] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Resume</span>
            </button>
            <button
              type="button"
              onClick={handleCreateSample}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-blue-700" />
              <span>New From Sample</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <span>Import JSON</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportJson}
              className="sr-only"
            />
          </div>
        </div>

        {feedback && (
          <div
            role="status"
            className={`px-4 py-3 rounded-lg border text-sm font-medium ${
              feedback.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-red-50 border-red-200 text-red-700'
            }`}
          >
            {feedback.text}
          </div>
        )}

        {/* Resume Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resumes.map((res) => {
            const meta = getTemplateMetadata(res.selectedTemplate);
            const isActive = res.id === activeResumeId;
            return (
              <article
                key={res.id}
                className={`bg-white rounded-xl border flex flex-col overflow-hidden ${
                  isActive ? 'border-blue-700 ring-2 ring-blue-700/15' : 'border-slate-200'
                }`}
              >
                {/* Live scaled preview */}
                <div
                  onClick={() => handleOpen(res.id)}
                  className="relative bg-slate-100 border-b border-slate-200 overflow-hidden cursor-pointer"
                  style={{ height: '220px' }}
                >
                  <div
                    className="origin-top-left pointer-events-none select-none bg-white"
                    style={{
                      width: '794px',
                      minHeight: '1123px',
                      transform: 'scale(0.42)',
                      transformOrigin: 'top left',
                    }}
                  >
                    <ResumeTemplateRenderer resume={res} />
                  </div>
                </div>

                {/* Info & Actions */}
                <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="text-xs text-slate-500 tabular-nums">
                      {meta.name} · Updated {new Date(res.updatedAt).toLocaleDateString()}
                    </div>
                    <input
                      type="text"
                      value={res.title}
                      onChange={(e) => renameResume(res.id, e.target.value)}
                      aria-label="Rename resume"
                      className="w-full text-base font-semibold text-slate-900 bg-transparent border border-transparent hover:border-slate-300 focus:border-blue-700 focus:bg-white rounded px-1.5 py-0.5 -ml-1.5 focus:outline-none"
                    />
                    <p className="text-xs text-slate-600 truncate">
                      {res.personalInfo.fullName || 'No name entered yet'}
                      {res.personalInfo.jobTitle ? ` · ${res.personalInfo.jobTitle}` : ''}
                    </p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleOpen(res.id)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-[#0F2942] text-white hover:bg-[#163859] cursor-pointer"
                      >
                        <FileEdit className="w-3.5 h-3.5" />
                        <span>Edit Resume</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => exportResumeToPdf(res)}
                        className="px-2.5 py-2 rounded-lg text-xs font-medium text-slate-700 border border-slate-200 hover:bg-slate-50 cursor-pointer"
                        title="Download PDF"
                      >
                        PDF
                      </button>
                      <button
                        type="button"
                        onClick={() => exportResumeToDocx(res)}
                        className="px-2.5 py-2 rounded-lg text-xs font-medium text-slate-700 border border-slate-200 hover:bg-slate-50 cursor-pointer"
                        title="Download DOCX"
                      >
                        DOCX
                      </button>
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            duplicateResume(res.id);
                            showToast('success', 'Resume duplicated.');
                          }}
                          className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          <span>Duplicate</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleExportJson(res.id, res.title)}
                          className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>JSON</span>
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(res.id)}
                        className="inline-flex items-center gap-1 text-red-600 hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Danger Zone: Clear All Local Data */}
        <div className="p-5 bg-white border border-slate-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Local Browser Storage</h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Remove all locally saved resumes and reset CareerCraft AI on this browser.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setConfirmClearAll(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 cursor-pointer whitespace-nowrap"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear All Data</span>
          </button>
        </div>
      </div>

      {/* Delete Resume Confirmation Dialog */}
      {confirmDeleteId && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-xl max-w-md w-full p-6 border border-slate-200 shadow-xl space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Delete this resume?</h3>
                <p className="text-sm text-slate-600 mt-1">
                  This removes the document from your browser&apos;s local storage and cannot be
                  undone unless you exported a JSON backup.
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmDeleteId(null)}
                className="px-4 py-2 rounded-lg text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteResume(confirmDeleteId);
                  setConfirmDeleteId(null);
                  showToast('success', 'Resume deleted.');
                }}
                className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-red-600 hover:bg-red-700 cursor-pointer"
              >
                Delete Resume
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Clear All Confirmation Dialog */}
      {confirmClearAll && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-xl max-w-md w-full p-6 border border-slate-200 shadow-xl space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Clear all saved data?</h3>
                <p className="text-sm text-slate-600 mt-1">
                  Every resume stored in this browser will be erased and replaced with a clean blank
                  draft.
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmClearAll(false)}
                className="px-4 py-2 rounded-lg text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  clearAllData();
                  setConfirmClearAll(false);
                  showToast('success', 'All local resume data cleared.');
                }}
                className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-red-600 hover:bg-red-700 cursor-pointer"
              >
                Clear Everything
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
