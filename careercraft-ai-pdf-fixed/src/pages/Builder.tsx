import React, { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  Check,
  AlertCircle,
  LayoutTemplate,
  Download,
  Upload,
  Sparkles,
  X,
  FileEdit,
  Eye,
} from 'lucide-react';
import { useResumeStore } from '../store/resumeStore';
import { EditorSidebar, type EditorTabId } from '../components/EditorSidebar';
import { ResumePreview } from '../components/ResumePreview';
import { DownloadButtons } from '../components/DownloadButtons';
import { getTemplateMetadata, TEMPLATE_REGISTRY } from '../templates/TemplateRegistry';
import { TemplateCard } from '../components/TemplateCard';
import { TemplatePreviewModal } from '../components/TemplatePreviewModal';
import type { TemplateId, TemplateMetadata } from '../types/resume';

export const BuilderPage: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const resumes = useResumeStore((s) => s.resumes);
  const activeResumeId = useResumeStore((s) => s.activeResumeId);
  const setActiveResume = useResumeStore((s) => s.setActiveResume);
  const resume = useResumeStore((s) => s.getActiveResume());
  const renameResume = useResumeStore((s) => s.renameResume);
  const selectTemplate = useResumeStore((s) => s.selectTemplate);
  const loadSampleIntoActive = useResumeStore((s) => s.loadSampleIntoActive);
  const exportResumeJson = useResumeStore((s) => s.exportResumeJson);
  const importResumeJson = useResumeStore((s) => s.importResumeJson);
  const saveStatus = useResumeStore((s) => s.saveStatus);
  const saveError = useResumeStore((s) => s.saveError);

  const [activeTab, setActiveTab] = useState<EditorTabId>('personal');
  const [mobileView, setMobileView] = useState<'editor' | 'preview'>('editor');
  const [templateDrawerOpen, setTemplateDrawerOpen] = useState(false);
  const [previewModalTemplate, setPreviewModalTemplate] = useState<TemplateMetadata | null>(null);
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (id && id !== activeResumeId && resumes.some((r) => r.id === id)) {
      setActiveResume(id);
    }
  }, [id, activeResumeId, resumes, setActiveResume]);

  const templateMeta = getTemplateMetadata(resume.selectedTemplate);

  const handleExportJson = () => {
    const json = exportResumeJson(resume.id);
    if (!json) return;
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(resume.title || 'resume').replace(/[^a-zA-Z0-9-_]+/g, '_')}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setNotice({ type: 'success', text: 'JSON backup exported.' });
    setTimeout(() => setNotice(null), 3000);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const res = importResumeJson(reader.result);
        if (res.ok) {
          setNotice({ type: 'success', text: 'Resume backup imported.' });
        } else {
          setNotice({ type: 'error', text: res.error || 'Import failed.' });
        }
        setTimeout(() => setNotice(null), 3500);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleTemplateSwitch = (tplId: TemplateId) => {
    selectTemplate(tplId);
    setTemplateDrawerOpen(false);
    setPreviewModalTemplate(null);
    setNotice({ type: 'success', text: `Switched to ${getTemplateMetadata(tplId).name}.` });
    setTimeout(() => setNotice(null), 2500);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] bg-slate-100">
      {/* Contextual Workspace Bar */}
      <div className="bg-white border-b border-slate-200 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex flex-wrap items-center gap-3 min-w-0">
          <input
            type="text"
            value={resume.title}
            onChange={(e) => renameResume(resume.id, e.target.value)}
            aria-label="Resume document title"
            className="text-sm font-semibold text-slate-900 bg-transparent border border-transparent hover:border-slate-300 focus:border-blue-700 focus:bg-white rounded-md px-2 py-1 min-w-[160px] max-w-[260px] focus:outline-none"
          />

          <button
            type="button"
            onClick={() => setTemplateDrawerOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-800 whitespace-nowrap cursor-pointer"
          >
            <LayoutTemplate className="w-3.5 h-3.5 text-blue-700" />
            <span>Template: {templateMeta.name}</span>
          </button>

          {/* LocalStorage Save Status */}
          <div className="flex items-center gap-1.5 text-xs tabular-nums" role="status">
            {saveStatus === 'saving' && (
              <span className="text-slate-500">Saving...</span>
            )}
            {saveStatus === 'saved' && (
              <span className="inline-flex items-center gap-1 text-emerald-700">
                <Check className="w-3.5 h-3.5" />
                <span>Saved</span>
              </span>
            )}
            {saveStatus === 'error' && (
              <span className="inline-flex items-center gap-1 text-red-600" title={saveError || undefined}>
                <AlertCircle className="w-3.5 h-3.5" />
                <span>Save Failed</span>
              </span>
            )}
          </div>

          {notice && (
            <span
              className={`text-xs font-medium ${
                notice.type === 'success' ? 'text-blue-700' : 'text-red-600'
              }`}
            >
              {notice.text}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={loadSampleIntoActive}
            title="Fill active resume with realistic sample data"
            className="hidden xl:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Load Sample</span>
          </button>
          <button
            type="button"
            onClick={handleExportJson}
            title="Export JSON backup"
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>JSON</span>
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title="Import JSON backup"
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Import</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportJson}
            className="sr-only"
          />

          <DownloadButtons resume={resume} compact />
        </div>
      </div>

      {/* Mobile View Tabs (Editor vs Live Preview) */}
      <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-2 flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => setMobileView('editor')}
          className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
            mobileView === 'editor'
              ? 'bg-[#0F2942] text-white'
              : 'bg-slate-100 text-slate-700'
          }`}
        >
          <FileEdit className="w-3.5 h-3.5" />
          <span>Editor</span>
        </button>
        <button
          type="button"
          onClick={() => setMobileView('preview')}
          className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
            mobileView === 'preview'
              ? 'bg-[#0F2942] text-white'
              : 'bg-slate-100 text-slate-700'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Live Preview</span>
        </button>
      </div>

      {/* Split-Screen Desktop Layout / Single-Column Mobile Layout */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-[minmax(430px,46%)_1fr]">
        <div className={`min-h-0 ${mobileView === 'editor' ? 'block' : 'hidden lg:block'}`}>
          <EditorSidebar activeTab={activeTab} onSelectTab={setActiveTab} />
        </div>
        <div className={`min-h-0 ${mobileView === 'preview' ? 'block' : 'hidden lg:block'}`}>
          <ResumePreview resume={resume} />
        </div>
      </div>

      {/* Template Switcher Modal */}
      {templateDrawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/75 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Switch resume template"
          onClick={() => setTemplateDrawerOpen(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Switch Resume Template</h2>
                <p className="text-xs text-slate-500">
                  All of your entered information stays intact when switching templates.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTemplateDrawerOpen(false)}
                aria-label="Close template switcher"
                className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-auto p-6 bg-slate-50 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {TEMPLATE_REGISTRY.map((tpl) => (
                <TemplateCard
                  key={tpl.id}
                  template={tpl}
                  baseResume={resume}
                  isSelected={resume.selectedTemplate === tpl.id}
                  onSelect={handleTemplateSwitch}
                  onPreview={setPreviewModalTemplate}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      <TemplatePreviewModal
        template={previewModalTemplate}
        baseResume={resume}
        onClose={() => setPreviewModalTemplate(null)}
        onUseTemplate={handleTemplateSwitch}
      />
    </div>
  );
};
