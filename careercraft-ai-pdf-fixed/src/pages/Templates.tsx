import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { TEMPLATE_REGISTRY } from '../templates/TemplateRegistry';
import { TemplateCard } from '../components/TemplateCard';
import { TemplatePreviewModal } from '../components/TemplatePreviewModal';
import { useResumeStore } from '../store/resumeStore';
import type { TemplateCategory, TemplateId, TemplateMetadata } from '../types/resume';

const CATEGORIES: TemplateCategory[] = [
  'All',
  'ATS-Friendly',
  'Modern',
  'Classic',
  'Minimal',
  'Professional',
  'Executive',
  'Student',
  'Fresh Graduate',
  'Creative',
  'Business',
  'Marketing',
  'Finance',
  'Technology',
];

export const TemplatesPage: React.FC = () => {
  const navigate = useNavigate();
  const activeResume = useResumeStore((s) => s.getActiveResume());
  const selectTemplate = useResumeStore((s) => s.selectTemplate);

  const [selectedCategory, setSelectedCategory] = useState<TemplateCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [useUserContent, setUseUserContent] = useState(false);
  const [previewTemplate, setPreviewTemplate] = useState<TemplateMetadata | null>(null);

  const filteredTemplates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TEMPLATE_REGISTRY.filter((tpl) => {
      const matchesCat =
        selectedCategory === 'All' || tpl.categories.includes(selectedCategory);
      const matchesSearch =
        !q ||
        tpl.name.toLowerCase().includes(q) ||
        tpl.description.toLowerCase().includes(q) ||
        tpl.categories.some((c) => c.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleSelectTemplate = (templateId: TemplateId) => {
    selectTemplate(templateId);
    navigate('/builder');
  };

  return (
    <main className="min-h-screen bg-slate-50 py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#0F2942] tracking-tight">
              Resume Template Library
            </h1>
            <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
              Explore 20 distinct layouts built with real typography and A4 spacing. Switch
              templates anytime without losing your entered resume information.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={useUserContent}
                onChange={(e) => setUseUserContent(e.target.checked)}
                className="rounded border-slate-300 text-blue-700 focus:ring-blue-700"
              />
              <span>Preview with my active resume</span>
            </label>
          </div>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search templates (e.g. ATS, Executive, Developer)..."
                className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700"
              />
            </div>
            <div className="text-xs text-slate-500 tabular-nums">
              Showing {filteredTemplates.length} of {TEMPLATE_REGISTRY.length} templates
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#0F2942] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Template Grid */}
        {filteredTemplates.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-xl border border-slate-200">
            <p className="text-base font-semibold text-slate-900">
              No templates match your filter
            </p>
            <p className="text-sm text-slate-500 mt-1">
              Try clearing your search or selecting &ldquo;All&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 rounded-lg text-xs font-semibold bg-[#0F2942] text-white hover:bg-[#163859] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTemplates.map((tpl) => (
              <TemplateCard
                key={tpl.id}
                template={tpl}
                baseResume={useUserContent ? activeResume : undefined}
                isSelected={activeResume.selectedTemplate === tpl.id}
                onSelect={handleSelectTemplate}
                onPreview={setPreviewTemplate}
              />
            ))}
          </div>
        )}
      </div>

      <TemplatePreviewModal
        template={previewTemplate}
        baseResume={useUserContent ? activeResume : undefined}
        onClose={() => setPreviewTemplate(null)}
        onUseTemplate={handleSelectTemplate}
      />
    </main>
  );
};
