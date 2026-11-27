import React from 'react';
import {
  User,
  FileText,
  Briefcase,
  GraduationCap,
  Wrench,
  FolderGit2,
  Award,
  Layers,
  ListOrdered,
  Palette,
} from 'lucide-react';
import { PersonalInfoSection } from '../sections/PersonalInfo';
import { SummarySection } from '../sections/Summary';
import { ExperienceSection } from '../sections/Experience';
import { EducationSection } from '../sections/Education';
import { SkillsSection } from '../sections/Skills';
import { ProjectsSection } from '../sections/Projects';
import { CertificationsSection } from '../sections/Certifications';
import { AdditionalSections } from '../sections/AdditionalSections';
import { SectionManager } from './SectionManager';
import { DesignCustomizer } from './DesignCustomizer';

export type EditorTabId =
  | 'personal'
  | 'summary'
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'additional'
  | 'sections'
  | 'design';

interface EditorSidebarProps {
  activeTab: EditorTabId;
  onSelectTab: (tab: EditorTabId) => void;
}

const EDITOR_TABS: Array<{ id: EditorTabId; label: string; icon: React.FC<{ className?: string }> }> = [
  { id: 'personal', label: 'Personal', icon: User },
  { id: 'summary', label: 'Summary', icon: FileText },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'skills', label: 'Skills', icon: Wrench },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'certifications', label: 'Certs', icon: Award },
  { id: 'additional', label: 'More', icon: Layers },
  { id: 'sections', label: 'Order', icon: ListOrdered },
  { id: 'design', label: 'Design', icon: Palette },
];

export const EditorSidebar: React.FC<EditorSidebarProps> = ({ activeTab, onSelectTab }) => {
  return (
    <div className="flex flex-col h-full bg-white border-r border-slate-200">
      {/* Horizontal scrollable tab strip */}
      <div className="border-b border-slate-200 bg-slate-50 px-3 py-2 overflow-x-auto">
        <div className="flex items-center gap-1 min-w-max">
          {EDITOR_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0F2942] text-white'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/70'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Form Panel */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5">
        {activeTab === 'personal' && <PersonalInfoSection />}
        {activeTab === 'summary' && <SummarySection />}
        {activeTab === 'experience' && <ExperienceSection />}
        {activeTab === 'education' && <EducationSection />}
        {activeTab === 'skills' && <SkillsSection />}
        {activeTab === 'projects' && <ProjectsSection />}
        {activeTab === 'certifications' && <CertificationsSection />}
        {activeTab === 'additional' && <AdditionalSections />}
        {activeTab === 'sections' && <SectionManager />}
        {activeTab === 'design' && <DesignCustomizer />}
      </div>
    </div>
  );
};
