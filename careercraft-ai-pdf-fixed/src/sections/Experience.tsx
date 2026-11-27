import React, { useState } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Plus, Trash2, Copy, ChevronDown, ChevronUp } from 'lucide-react';
import { useResumeStore } from '../store/resumeStore';
import type { ExperienceItem } from '../types/resume';

const inputClass =
  'w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700';

const SortableExperienceCard: React.FC<{
  item: ExperienceItem;
  expanded: boolean;
  onToggleExpand: () => void;
}> = ({ item, expanded, onToggleExpand }) => {
  const updateExperience = useResumeStore((s) => s.updateExperience);
  const deleteExperience = useResumeStore((s) => s.deleteExperience);
  const duplicateExperience = useResumeStore((s) => s.duplicateExperience);

  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const handleBulletChange = (idx: number, val: string) => {
    const next = [...item.bullets];
    next[idx] = val;
    updateExperience(item.id, { bullets: next });
  };

  const addBullet = () => {
    updateExperience(item.id, { bullets: [...item.bullets, ''] });
  };

  const removeBullet = (idx: number) => {
    const next = item.bullets.filter((_, i) => i !== idx);
    updateExperience(item.id, { bullets: next.length > 0 ? next : [''] });
  };

  return (
    <div ref={setNodeRef} style={style} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-slate-50 border-b border-slate-200">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            {...attributes}
            {...listeners}
            aria-label="Drag to reorder experience"
            className="p-1 text-slate-400 hover:text-slate-700 cursor-grab active:cursor-grabbing"
          >
            <GripVertical className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onToggleExpand}
            className="text-left min-w-0 flex-1 cursor-pointer"
          >
            <div className="text-sm font-semibold text-slate-900 truncate">
              {item.jobTitle || 'Untitled Position'}
            </div>
            <div className="text-xs text-slate-500 truncate">
              {item.company || 'Company Name'}
              {item.startDate ? ` · ${item.startDate} – ${item.currentlyWorking ? 'Present' : item.endDate}` : ''}
            </div>
          </button>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => duplicateExperience(item.id)}
            title="Duplicate entry"
            aria-label="Duplicate experience entry"
            className="p-1.5 text-slate-500 hover:text-slate-900 rounded hover:bg-slate-200/60 cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => deleteExperience(item.id)}
            title="Delete entry"
            aria-label="Delete experience entry"
            className="p-1.5 text-slate-500 hover:text-red-600 rounded hover:bg-red-50 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onToggleExpand}
            aria-label={expanded ? 'Collapse entry' : 'Expand entry'}
            className="p-1.5 text-slate-500 hover:text-slate-900 rounded hover:bg-slate-200/60 cursor-pointer"
          >
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="p-4 space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Job Title</label>
              <input
                type="text"
                value={item.jobTitle}
                onChange={(e) => updateExperience(item.id, { jobTitle: e.target.value })}
                placeholder="e.g. Senior Product Manager"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Company Name</label>
              <input
                type="text"
                value={item.company}
                onChange={(e) => updateExperience(item.id, { company: e.target.value })}
                placeholder="e.g. Northstar Systems"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Location</label>
              <input
                type="text"
                value={item.location}
                onChange={(e) => updateExperience(item.id, { location: e.target.value })}
                placeholder="San Francisco, CA"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Employment Type</label>
              <select
                value={item.employmentType}
                onChange={(e) => updateExperience(item.id, { employmentType: e.target.value })}
                className={inputClass}
              >
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
                <option value="Freelance">Freelance</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Start Date</label>
              <input
                type="text"
                value={item.startDate}
                onChange={(e) => updateExperience(item.id, { startDate: e.target.value })}
                placeholder="e.g. Mar 2022"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">End Date</label>
              <input
                type="text"
                value={item.currentlyWorking ? 'Present' : item.endDate}
                disabled={item.currentlyWorking}
                onChange={(e) => updateExperience(item.id, { endDate: e.target.value })}
                placeholder="e.g. Feb 2024"
                className={`${inputClass} disabled:bg-slate-100 disabled:text-slate-500`}
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={item.currentlyWorking}
              onChange={(e) => updateExperience(item.id, { currentlyWorking: e.target.checked })}
              className="rounded border-slate-300 text-blue-700 focus:ring-blue-700"
            />
            <span>I currently work here</span>
          </label>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Job Responsibilities Overview (Optional)
            </label>
            <textarea
              rows={2}
              value={item.responsibilities}
              onChange={(e) => updateExperience(item.id, { responsibilities: e.target.value })}
              placeholder="Brief overview of your role scope..."
              className={inputClass}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-medium text-slate-700">
                Experience Bullet Points
              </label>
              <button
                type="button"
                onClick={addBullet}
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Bullet</span>
              </button>
            </div>
            <div className="space-y-2">
              {item.bullets.map((bullet, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <span className="mt-2.5 text-slate-400 text-xs">•</span>
                  <textarea
                    rows={2}
                    value={bullet}
                    onChange={(e) => handleBulletChange(idx, e.target.value)}
                    placeholder="Led cross-functional launch that improved conversion by 25%..."
                    className={inputClass}
                  />
                  <button
                    type="button"
                    onClick={() => removeBullet(idx)}
                    aria-label="Remove bullet"
                    className="mt-2 p-1 text-slate-400 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Key Achievements Highlight (Optional)
            </label>
            <input
              type="text"
              value={item.achievements}
              onChange={(e) => updateExperience(item.id, { achievements: e.target.value })}
              placeholder="e.g. Increased net retention from 108% to 121%"
              className={inputClass}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export const ExperienceSection: React.FC = () => {
  const resume = useResumeStore((s) => s.getActiveResume());
  const addExperience = useResumeStore((s) => s.addExperience);
  const reorderExperience = useResumeStore((s) => s.reorderExperience);
  const [expandedId, setExpandedId] = useState<string | null>(resume.experience[0]?.id ?? null);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = resume.experience.findIndex((i) => i.id === active.id);
    const newIndex = resume.experience.findIndex((i) => i.id === over.id);
    if (oldIndex !== -1 && newIndex !== -1) {
      reorderExperience(arrayMove(resume.experience, oldIndex, newIndex));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Work Experience</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            List roles in reverse chronological order. Drag handles to reorder entries.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            addExperience();
          }}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#163859] whitespace-nowrap cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Experience</span>
        </button>
      </div>

      {resume.experience.length === 0 ? (
        <div className="p-6 text-center rounded-xl border border-dashed border-slate-300 bg-slate-50">
          <p className="text-sm font-medium text-slate-700">No work experience added yet</p>
          <p className="text-xs text-slate-500 mt-1">
            Add internships, full-time roles, or contract work to build your timeline.
          </p>
          <button
            type="button"
            onClick={() => addExperience()}
            className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#163859] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add First Role</span>
          </button>
        </div>
      ) : (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext
            items={resume.experience.map((e) => e.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="space-y-3">
              {resume.experience.map((item) => (
                <SortableExperienceCard
                  key={item.id}
                  item={item}
                  expanded={expandedId === item.id}
                  onToggleExpand={() =>
                    setExpandedId((prev) => (prev === item.id ? null : item.id))
                  }
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}
    </div>
  );
};
