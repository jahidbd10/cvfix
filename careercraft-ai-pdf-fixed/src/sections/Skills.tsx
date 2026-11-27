import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useResumeStore } from '../store/resumeStore';
import type { SkillDisplayMode, SkillLevel } from '../types/resume';

const LEVELS: SkillLevel[] = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

export const SkillsSection: React.FC = () => {
  const resume = useResumeStore((s) => s.getActiveResume());
  const addSkill = useResumeStore((s) => s.addSkill);
  const updateSkill = useResumeStore((s) => s.updateSkill);
  const deleteSkill = useResumeStore((s) => s.deleteSkill);
  const updateDesignSettings = useResumeStore((s) => s.updateDesignSettings);

  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState('Core Skills');
  const [newLevel, setNewLevel] = useState<SkillLevel>('Advanced');

  const handleQuickAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    addSkill({
      name: newName.trim(),
      category: newCategory.trim() || 'Core Skills',
      level: newLevel,
    });
    setNewName('');
  };

  const displayMode = resume.designSettings.skillDisplay;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Skills</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Group skills by category and choose how they render on your resume.
          </p>
        </div>

        {/* Display mode segmented control */}
        <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg">
          {(['list', 'bars', 'compact'] as SkillDisplayMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => updateDesignSettings({ skillDisplay: mode })}
              className={`px-2.5 py-1 text-xs font-medium rounded-md capitalize transition-colors cursor-pointer ${
                displayMode === mode
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {mode === 'list' ? 'Grouped List' : mode === 'bars' ? 'Progress Bars' : 'Compact Tags'}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Add Skill Form */}
      <form
        onSubmit={handleQuickAdd}
        className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 grid grid-cols-1 sm:grid-cols-[1fr_140px_130px_auto] gap-2.5 items-end"
      >
        <div>
          <label htmlFor="skill-name" className="block text-xs font-medium text-slate-700 mb-1">
            Skill Name
          </label>
          <input
            id="skill-name"
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="e.g. TypeScript, SQL, Roadmapping"
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700"
          />
        </div>
        <div>
          <label htmlFor="skill-cat" className="block text-xs font-medium text-slate-700 mb-1">
            Category
          </label>
          <input
            id="skill-cat"
            type="text"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            placeholder="Technical"
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700"
          />
        </div>
        <div>
          <label htmlFor="skill-lvl" className="block text-xs font-medium text-slate-700 mb-1">
            Proficiency
          </label>
          <select
            id="skill-lvl"
            value={newLevel}
            onChange={(e) => setNewLevel(e.target.value as SkillLevel)}
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700"
          >
            {LEVELS.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl}
              </option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#163859] whitespace-nowrap cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add</span>
        </button>
      </form>

      {/* Skills list */}
      {resume.skills.length === 0 ? (
        <div className="p-6 text-center rounded-xl border border-dashed border-slate-300 bg-slate-50">
          <p className="text-sm font-medium text-slate-700">No skills added yet</p>
          <p className="text-xs text-slate-500 mt-1">Use the form above to add technical and domain skills.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {resume.skills.map((skill) => (
            <div
              key={skill.id}
              className="grid grid-cols-1 sm:grid-cols-[1fr_130px_130px_auto] gap-2 items-center p-2.5 rounded-lg border border-slate-200 bg-white"
            >
              <input
                type="text"
                value={skill.name}
                onChange={(e) => updateSkill(skill.id, { name: e.target.value })}
                aria-label="Skill name"
                className="px-2.5 py-1.5 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-blue-700"
              />
              <input
                type="text"
                value={skill.category}
                onChange={(e) => updateSkill(skill.id, { category: e.target.value })}
                aria-label="Skill category"
                placeholder="Category"
                className="px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:border-blue-700"
              />
              <select
                value={skill.level}
                onChange={(e) => updateSkill(skill.id, { level: e.target.value as SkillLevel })}
                aria-label="Skill proficiency"
                className="px-2.5 py-1.5 text-xs border border-slate-200 rounded-md bg-white focus:outline-none focus:border-blue-700"
              >
                {LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => deleteSkill(skill.id)}
                aria-label="Delete skill"
                className="p-1.5 text-slate-400 hover:text-red-600 rounded hover:bg-red-50 justify-self-end cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
