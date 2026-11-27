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
import { GripVertical, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import { useResumeStore } from '../store/resumeStore';
import type { SectionConfig } from '../types/resume';

const SortableSectionRow: React.FC<{ section: SectionConfig }> = ({ section }) => {
  const toggleSectionVisibility = useResumeStore((s) => s.toggleSectionVisibility);
  const renameSection = useResumeStore((s) => s.renameSection);
  const removeCustomSection = useResumeStore((s) => s.removeCustomSection);

  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: section.id,
  });

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`flex items-center gap-2.5 p-2.5 rounded-lg border transition-colors ${
        section.visible ? 'bg-white border-slate-200' : 'bg-slate-50 border-slate-200/70 opacity-75'
      }`}
    >
      <button
        type="button"
        {...attributes}
        {...listeners}
        aria-label={`Reorder ${section.title}`}
        className="p-1 text-slate-400 hover:text-slate-700 cursor-grab active:cursor-grabbing"
      >
        <GripVertical className="w-4 h-4" />
      </button>

      <input
        type="text"
        value={section.title}
        onChange={(e) => renameSection(section.id, e.target.value)}
        aria-label={`Rename ${section.title} section`}
        className="flex-1 min-w-0 px-2 py-1 text-sm font-medium text-slate-900 bg-transparent border border-transparent hover:border-slate-200 focus:border-blue-700 focus:bg-white rounded focus:outline-none"
      />

      <button
        type="button"
        onClick={() => toggleSectionVisibility(section.id)}
        aria-label={section.visible ? `Hide ${section.title}` : `Show ${section.title}`}
        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium cursor-pointer ${
          section.visible
            ? 'text-slate-700 bg-slate-100 hover:bg-slate-200'
            : 'text-slate-500 bg-white border border-slate-200 hover:text-slate-800'
        }`}
      >
        {section.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
        <span>{section.visible ? 'Shown' : 'Hidden'}</span>
      </button>

      {section.isCustom && (
        <button
          type="button"
          onClick={() => removeCustomSection(section.id)}
          aria-label={`Delete ${section.title}`}
          className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

export const SectionManager: React.FC = () => {
  const resume = useResumeStore((s) => s.getActiveResume());
  const reorderSections = useResumeStore((s) => s.reorderSections);
  const addCustomSection = useResumeStore((s) => s.addCustomSection);
  const [newTitle, setNewTitle] = useState('');

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = resume.sectionOrder.findIndex((s) => s.id === active.id);
    const newIndex = resume.sectionOrder.findIndex((s) => s.id === over.id);
    if (oldIndex !== -1 && newIndex !== -1) {
      reorderSections(arrayMove(resume.sectionOrder, oldIndex, newIndex));
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-base font-semibold text-slate-900">Sections & Ordering</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Drag to reorder sections, click a title to rename it, or toggle visibility without losing your data.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!newTitle.trim()) return;
          addCustomSection(newTitle);
          setNewTitle('');
        }}
        className="flex gap-2"
      >
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Add custom section (e.g. Patents, Speaking)"
          className="flex-1 px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#163859] whitespace-nowrap cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Section</span>
        </button>
      </form>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext
          items={resume.sectionOrder.map((s) => s.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-2">
            {resume.sectionOrder.map((sec) => (
              <SortableSectionRow key={sec.id} section={sec} />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
};
