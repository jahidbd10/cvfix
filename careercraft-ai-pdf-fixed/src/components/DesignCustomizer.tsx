import React from 'react';
import { RotateCcw } from 'lucide-react';
import { useResumeStore } from '../store/resumeStore';
import type { PageLayoutPreference, ResumeFontFamily, SkillDisplayMode } from '../types/resume';

const FONT_OPTIONS: ResumeFontFamily[] = [
  'Plus Jakarta Sans',
  'DM Sans',
  'Source Serif 4',
  'Merriweather',
  'Lora',
  'JetBrains Mono',
  'Georgia',
  'Helvetica',
];

const COLOR_PRESETS = [
  { name: 'Navy Classic', primary: '#0F2942', accent: '#1D4ED8' },
  { name: 'Slate Indigo', primary: '#1E293B', accent: '#2563EB' },
  { name: 'Steel Teal', primary: '#0F3D3E', accent: '#0284C7' },
  { name: 'Charcoal Black', primary: '#111827', accent: '#374151' },
  { name: 'Burgundy Executive', primary: '#4C1D24', accent: '#9F1239' },
  { name: 'Forest Corporate', primary: '#143628', accent: '#15803D' },
];

export const DesignCustomizer: React.FC = () => {
  const resume = useResumeStore((s) => s.getActiveResume());
  const updateDesignSettings = useResumeStore((s) => s.updateDesignSettings);
  const resetDesignSettings = useResumeStore((s) => s.resetDesignSettings);
  const ds = resume.designSettings;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Design & Typography</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Fine-tune fonts, colors, spacing, and margins in real time.
          </p>
        </div>
        <button
          type="button"
          onClick={resetDesignSettings}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Color Presets */}
      <div>
        <div className="text-xs font-medium text-slate-700 mb-2">Color Palettes</div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {COLOR_PRESETS.map((preset) => (
            <button
              key={preset.name}
              type="button"
              onClick={() =>
                updateDesignSettings({
                  primaryColor: preset.primary,
                  accentColor: preset.accent,
                })
              }
              className={`flex items-center gap-2 p-2 rounded-lg border text-left text-xs transition-colors cursor-pointer ${
                ds.primaryColor === preset.primary && ds.accentColor === preset.accent
                  ? 'border-blue-700 bg-blue-50/50 text-slate-900 font-semibold'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
              }`}
            >
              <span className="flex items-center shrink-0">
                <span className="w-3.5 h-3.5 rounded-l" style={{ backgroundColor: preset.primary }} />
                <span className="w-3.5 h-3.5 rounded-r" style={{ backgroundColor: preset.accent }} />
              </span>
              <span className="truncate">{preset.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Custom Color Pickers */}
      <div className="grid grid-cols-3 gap-3">
        <div>
          <label htmlFor="ds-primary" className="block text-xs font-medium text-slate-700 mb-1">
            Primary Color
          </label>
          <div className="flex items-center gap-2 border border-slate-300 rounded-lg px-2 py-1.5 bg-white">
            <input
              id="ds-primary"
              type="color"
              value={ds.primaryColor}
              onChange={(e) => updateDesignSettings({ primaryColor: e.target.value })}
              className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent"
            />
            <span className="text-xs font-mono text-slate-600">{ds.primaryColor}</span>
          </div>
        </div>
        <div>
          <label htmlFor="ds-accent" className="block text-xs font-medium text-slate-700 mb-1">
            Accent Color
          </label>
          <div className="flex items-center gap-2 border border-slate-300 rounded-lg px-2 py-1.5 bg-white">
            <input
              id="ds-accent"
              type="color"
              value={ds.accentColor}
              onChange={(e) => updateDesignSettings({ accentColor: e.target.value })}
              className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent"
            />
            <span className="text-xs font-mono text-slate-600">{ds.accentColor}</span>
          </div>
        </div>
        <div>
          <label htmlFor="ds-text" className="block text-xs font-medium text-slate-700 mb-1">
            Text Color
          </label>
          <div className="flex items-center gap-2 border border-slate-300 rounded-lg px-2 py-1.5 bg-white">
            <input
              id="ds-text"
              type="color"
              value={ds.textColor}
              onChange={(e) => updateDesignSettings({ textColor: e.target.value })}
              className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent"
            />
            <span className="text-xs font-mono text-slate-600">{ds.textColor}</span>
          </div>
        </div>
      </div>

      {/* Typography & Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor="ds-font" className="block text-xs font-medium text-slate-700 mb-1">
            Font Family
          </label>
          <select
            id="ds-font"
            value={ds.fontFamily}
            onChange={(e) => updateDesignSettings({ fontFamily: e.target.value as ResumeFontFamily })}
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700"
          >
            {FONT_OPTIONS.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="ds-layout" className="block text-xs font-medium text-slate-700 mb-1">
            Page Layout
          </label>
          <select
            id="ds-layout"
            value={ds.pageLayout}
            onChange={(e) =>
              updateDesignSettings({ pageLayout: e.target.value as PageLayoutPreference })
            }
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700"
          >
            <option value="auto">Template Default</option>
            <option value="single-column">Force Single Column</option>
            <option value="two-column">Two Column (when supported)</option>
          </select>
        </div>

        <div>
          <label htmlFor="ds-skills" className="block text-xs font-medium text-slate-700 mb-1">
            Skill Display Style
          </label>
          <select
            id="ds-skills"
            value={ds.skillDisplay}
            onChange={(e) =>
              updateDesignSettings({ skillDisplay: e.target.value as SkillDisplayMode })
            }
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700"
          >
            <option value="list">Grouped Comma List (ATS Best)</option>
            <option value="bars">Visual Proficiency Bars</option>
            <option value="compact">Compact Boxes</option>
          </select>
        </div>

        <div className="flex items-end pb-2">
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={ds.showPageNumbers}
              onChange={(e) => updateDesignSettings({ showPageNumbers: e.target.checked })}
              className="rounded border-slate-300 text-blue-700 focus:ring-blue-700"
            />
            <span>Show Page Numbers (Page 1 of N)</span>
          </label>
        </div>
      </div>

      {/* Sliders */}
      <div className="space-y-3.5 pt-2 border-t border-slate-200">
        <div>
          <div className="flex justify-between text-xs font-medium text-slate-700 mb-1 tabular-nums">
            <span>Body Font Size</span>
            <span>{ds.fontSize} pt</span>
          </div>
          <input
            type="range"
            min={8.5}
            max={12}
            step={0.5}
            value={ds.fontSize}
            onChange={(e) => updateDesignSettings({ fontSize: parseFloat(e.target.value) })}
            className="w-full accent-[#0F2942]"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs font-medium text-slate-700 mb-1 tabular-nums">
            <span>Heading Size</span>
            <span>{ds.headingSize} pt</span>
          </div>
          <input
            type="range"
            min={10}
            max={16}
            step={0.5}
            value={ds.headingSize}
            onChange={(e) => updateDesignSettings({ headingSize: parseFloat(e.target.value) })}
            className="w-full accent-[#0F2942]"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs font-medium text-slate-700 mb-1 tabular-nums">
            <span>Line Height</span>
            <span>{ds.lineHeight.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min={1.2}
            max={1.75}
            step={0.05}
            value={ds.lineHeight}
            onChange={(e) => updateDesignSettings({ lineHeight: parseFloat(e.target.value) })}
            className="w-full accent-[#0F2942]"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs font-medium text-slate-700 mb-1 tabular-nums">
            <span>Section Spacing</span>
            <span>{ds.sectionSpacing} px</span>
          </div>
          <input
            type="range"
            min={8}
            max={28}
            step={2}
            value={ds.sectionSpacing}
            onChange={(e) => updateDesignSettings({ sectionSpacing: parseInt(e.target.value, 10) })}
            className="w-full accent-[#0F2942]"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs font-medium text-slate-700 mb-1 tabular-nums">
            <span>Document Margins</span>
            <span>{ds.pageMargin} mm</span>
          </div>
          <input
            type="range"
            min={10}
            max={24}
            step={1}
            value={ds.pageMargin}
            onChange={(e) => updateDesignSettings({ pageMargin: parseInt(e.target.value, 10) })}
            className="w-full accent-[#0F2942]"
          />
        </div>
      </div>
    </div>
  );
};
