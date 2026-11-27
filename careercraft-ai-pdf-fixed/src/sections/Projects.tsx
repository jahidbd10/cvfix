import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useResumeStore } from '../store/resumeStore';

const inputClass =
  'w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700';

export const ProjectsSection: React.FC = () => {
  const resume = useResumeStore((s) => s.getActiveResume());
  const addProject = useResumeStore((s) => s.addProject);
  const updateProject = useResumeStore((s) => s.updateProject);
  const deleteProject = useResumeStore((s) => s.deleteProject);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Projects</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Showcase portfolio projects, open-source work, or key deliverables.
          </p>
        </div>
        <button
          type="button"
          onClick={() => addProject()}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#163859] whitespace-nowrap cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Project</span>
        </button>
      </div>

      {resume.projects.length === 0 ? (
        <div className="p-6 text-center rounded-xl border border-dashed border-slate-300 bg-slate-50">
          <p className="text-sm font-medium text-slate-700">No projects added yet</p>
          <button
            type="button"
            onClick={() => addProject()}
            className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#163859] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add First Project</span>
          </button>
        </div>
      ) : (
        <div className="space-y-3.5">
          {resume.projects.map((proj) => (
            <div key={proj.id} className="p-4 bg-white border border-slate-200 rounded-xl space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-slate-900">
                  {proj.name || 'Untitled Project'}
                </span>
                <button
                  type="button"
                  onClick={() => deleteProject(proj.id)}
                  aria-label="Delete project"
                  className="p-1.5 text-slate-400 hover:text-red-600 rounded hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Project Name</label>
                  <input
                    type="text"
                    value={proj.name}
                    onChange={(e) => updateProject(proj.id, { name: e.target.value })}
                    placeholder="e.g. Analytics Dashboard Redesign"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Project URL</label>
                  <input
                    type="text"
                    value={proj.url}
                    onChange={(e) => updateProject(proj.id, { url: e.target.value })}
                    placeholder="github.com/user/project"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Technologies Used</label>
                  <input
                    type="text"
                    value={proj.technologies}
                    onChange={(e) => updateProject(proj.id, { technologies: e.target.value })}
                    placeholder="React, TypeScript, Tailwind CSS"
                    className={inputClass}
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Start Date</label>
                    <input
                      type="text"
                      value={proj.startDate}
                      onChange={(e) => updateProject(proj.id, { startDate: e.target.value })}
                      placeholder="Jan 2024"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">End Date</label>
                    <input
                      type="text"
                      value={proj.endDate}
                      onChange={(e) => updateProject(proj.id, { endDate: e.target.value })}
                      placeholder="Apr 2024"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Project Description</label>
                <textarea
                  rows={2}
                  value={proj.description}
                  onChange={(e) => updateProject(proj.id, { description: e.target.value })}
                  placeholder="Describe the goal, architecture, and measurable result..."
                  className={inputClass}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
