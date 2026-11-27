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
import { GripVertical, Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { useResumeStore } from '../store/resumeStore';
import type { EducationItem } from '../types/resume';

const inputClass =
  'w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700';

const SortableEducationCard: React.FC<{
  item: EducationItem;
  expanded: boolean;
  onToggle: () => void;
}> = ({ item, expanded, onToggle }) => {
  const updateEducation = useResumeStore((s) => s.updateEducation);
  const deleteEducation = useResumeStore((s) => s.deleteEducation);
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: item.id });

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className="bg-white border border-slate-200 rounded-xl overflow-hidden"
    >
      <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-slate-50 border-b border-slate-200">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            {...attributes}
            {...listeners}
            aria-label="Drag to reorder education"
            className="p-1 text-slate-400 hover:text-slate-700 cursor-grab active:cursor-grabbing"
          >
            <GripVertical className="w-4 h-4" />
          </button>
          <button type="button" onClick={onToggle} className="text-left min-w-0 flex-1 cursor-pointer">
            <div className="text-sm font-semibold text-slate-900 truncate">
              {item.degree || 'Degree / Certificate'}
            </div>
            <div className="text-xs text-slate-500 truncate">
              {item.institution || 'Institution Name'}
            </div>
          </button>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => deleteEducation(item.id)}
            aria-label="Delete education entry"
            className="p-1.5 text-slate-500 hover:text-red-600 rounded hover:bg-red-50 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onToggle}
            aria-label={expanded ? 'Collapse entry' : 'Expand entry'}
            className="p-1.5 text-slate-500 hover:text-slate-900 rounded hover:bg-slate-200/60 cursor-pointer"
          >
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="p-4 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">Degree / Field of Study</label>
              <input
                type="text"
                value={item.degree}
                onChange={(e) => updateEducation(item.id, { degree: e.target.value })}
                placeholder="e.g. B.S. in Computer Science"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Institution</label>
              <input
                type="text"
                value={item.institution}
                onChange={(e) => updateEducation(item.id, { institution: e.target.value })}
                placeholder="e.g. University of California, Berkeley"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Location</label>
              <input
                type="text"
                value={item.location}
                onChange={(e) => updateEducation(item.id, { location: e.target.value })}
                placeholder="Berkeley, CA"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Start Date</label>
              <input
                type="text"
                value={item.startDate}
                onChange={(e) => updateEducation(item.id, { startDate: e.target.value })}
                placeholder="Aug 2018"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">End Date (or Expected)</label>
              <input
                type="text"
                value={item.endDate}
                onChange={(e) => updateEducation(item.id, { endDate: e.target.value })}
                placeholder="May 2022"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">GPA / Grade (Optional)</label>
              <input
                type="text"
                value={item.gpa}
                onChange={(e) => updateEducation(item.id, { gpa: e.target.value })}
                placeholder="3.85 / 4.0"
                className={inputClass}
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Description, Honors, or Relevant Coursework (Optional)
            </label>
            <textarea
              rows={2}
              value={item.description}
              onChange={(e) => updateEducation(item.id, { description: e.target.value })}
              placeholder="Magna Cum Laude, Dean's List..."
              className={inputClass}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export const EducationSection: React.FC = () => {
  const resume = useResumeStore((s) => s.getActiveResume());
  const addEducation = useResumeStore((s) => s.addEducation);
  const reorderEducation = useResumeStore((s) => s.reorderEducation);
  const [expandedId, setExpandedId] = useState<string | null>(resume.education[0]?.id ?? null);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = resume.education.findIndex((i) => i.id === active.id);
    const newIndex = resume.education.findIndex((i) => i.id === over.id);
    if (oldIndex !== -1 && newIndex !== -1) {
      reorderEducation(arrayMove(resume.education, oldIndex, newIndex));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Education</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Add university degrees, diplomas, bootcamps, or academic honors.
          </p>
        </div>
        <button
          type="button"
          onClick={() => addEducation()}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#163859] whitespace-nowrap cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Education</span>
        </button>
      </div>

      {resume.education.length === 0 ? (
        <div className="p-6 text-center rounded-xl border border-dashed border-slate-300 bg-slate-50">
          <p className="text-sm font-medium text-slate-700">No education entries added yet</p>
          <button
            type="button"
            onClick={() => addEducation()}
            className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#163859] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Education</span>
          </button>
        </div>
      ) : (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext
            items={resume.education.map((e) => e.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="space-y-3">
              {resume.education.map((item) => (
                <SortableEducationCard
                  key={item.id}
                  item={item}
                  expanded={expandedId === item.id}
                  onToggle={() => setExpandedId((prev) => (prev === item.id ? null : item.id))}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}
    </div>
  );
};
