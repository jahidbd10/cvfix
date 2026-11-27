import { create } from 'zustand';
import type {
  AwardItem,
  CertificationItem,
  CourseItem,
  CustomSection,
  CustomSectionEntry,
  DesignSettings,
  EducationItem,
  ExperienceItem,
  InterestItem,
  LanguageItem,
  PersonalInfo,
  ProjectItem,
  PublicationItem,
  ReferenceItem,
  ResumeDocument,
  SectionConfig,
  SkillItem,
  TemplateId,
  VolunteerItem,
} from '../types/resume';
import {
  createBlankResume,
  createSampleResume,
  DEFAULT_DESIGN_SETTINGS,
} from '../data/sampleResume';
import {
  clearResumeStorage,
  normalizeResumeDocument,
  readResumesFromStorage,
  writeResumesToStorage,
} from '../utils/storage';

export type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';

interface ResumeStoreState {
  resumes: ResumeDocument[];
  activeResumeId: string;
  saveStatus: SaveStatus;
  saveError: string | null;
  lastSavedAt: string | null;

  // Derived helper
  getActiveResume: () => ResumeDocument;

  // Document-level actions
  setActiveResume: (id: string) => void;
  createResume: (options?: { title?: string; templateId?: TemplateId; useSampleData?: boolean }) => string;
  duplicateResume: (id: string) => string | null;
  deleteResume: (id: string) => void;
  renameResume: (id: string, title: string) => void;
  selectTemplate: (templateId: TemplateId) => void;
  loadSampleIntoActive: () => void;
  clearAllData: () => void;
  forceSaveNow: () => void;

  // Backup JSON
  exportResumeJson: (id: string) => string | null;
  importResumeJson: (rawJson: string) => { ok: boolean; id?: string; error?: string };

  // Personal & Summary
  updatePersonalInfo: (patch: Partial<PersonalInfo>) => void;
  updateSummary: (summary: string) => void;
  updateObjective: (objective: string) => void;

  // List CRUD helpers
  addExperience: (item?: Partial<ExperienceItem>) => void;
  updateExperience: (id: string, patch: Partial<ExperienceItem>) => void;
  deleteExperience: (id: string) => void;
  duplicateExperience: (id: string) => void;
  reorderExperience: (newList: ExperienceItem[]) => void;

  addEducation: (item?: Partial<EducationItem>) => void;
  updateEducation: (id: string, patch: Partial<EducationItem>) => void;
  deleteEducation: (id: string) => void;
  reorderEducation: (newList: EducationItem[]) => void;

  addSkill: (item?: Partial<SkillItem>) => void;
  updateSkill: (id: string, patch: Partial<SkillItem>) => void;
  deleteSkill: (id: string) => void;

  addProject: (item?: Partial<ProjectItem>) => void;
  updateProject: (id: string, patch: Partial<ProjectItem>) => void;
  deleteProject: (id: string) => void;

  addCertification: (item?: Partial<CertificationItem>) => void;
  updateCertification: (id: string, patch: Partial<CertificationItem>) => void;
  deleteCertification: (id: string) => void;

  addLanguage: (item?: Partial<LanguageItem>) => void;
  updateLanguage: (id: string, patch: Partial<LanguageItem>) => void;
  deleteLanguage: (id: string) => void;

  addAward: (item?: Partial<AwardItem>) => void;
  updateAward: (id: string, patch: Partial<AwardItem>) => void;
  deleteAward: (id: string) => void;

  addVolunteer: (item?: Partial<VolunteerItem>) => void;
  updateVolunteer: (id: string, patch: Partial<VolunteerItem>) => void;
  deleteVolunteer: (id: string) => void;

  addPublication: (item?: Partial<PublicationItem>) => void;
  updatePublication: (id: string, patch: Partial<PublicationItem>) => void;
  deletePublication: (id: string) => void;

  addCourse: (item?: Partial<CourseItem>) => void;
  updateCourse: (id: string, patch: Partial<CourseItem>) => void;
  deleteCourse: (id: string) => void;

  addInterest: (name: string) => void;
  deleteInterest: (id: string) => void;

  addReference: (item?: Partial<ReferenceItem>) => void;
  updateReference: (id: string, patch: Partial<ReferenceItem>) => void;
  deleteReference: (id: string) => void;

  // Custom sections & section ordering
  reorderSections: (newOrder: SectionConfig[]) => void;
  toggleSectionVisibility: (sectionId: string) => void;
  renameSection: (sectionId: string, title: string) => void;
  addCustomSection: (title: string) => void;
  removeCustomSection: (sectionId: string) => void;
  addCustomSectionEntry: (sectionId: string, entry?: Partial<CustomSectionEntry>) => void;
  updateCustomSectionEntry: (sectionId: string, entryId: string, patch: Partial<CustomSectionEntry>) => void;
  deleteCustomSectionEntry: (sectionId: string, entryId: string) => void;

  // Design customization
  updateDesignSettings: (patch: Partial<DesignSettings>) => void;
  resetDesignSettings: () => void;
}

const makeId = (prefix: string) => `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

let autosaveTimer: ReturnType<typeof setTimeout> | null = null;

function initStoreData(): { resumes: ResumeDocument[]; activeResumeId: string } {
  const { resumes, activeId } = readResumesFromStorage();
  if (resumes.length > 0) {
    const matched = resumes.find((r) => r.id === activeId);
    return {
      resumes,
      activeResumeId: matched ? matched.id : resumes[0].id,
    };
  }
  const initialSample = createSampleResume('modern-professional');
  writeResumesToStorage([initialSample], initialSample.id);
  return {
    resumes: [initialSample],
    activeResumeId: initialSample.id,
  };
}

const initialState = initStoreData();

export const useResumeStore = create<ResumeStoreState>((set, get) => {
  const scheduleSave = () => {
    set({ saveStatus: 'saving', saveError: null });
    if (autosaveTimer) {
      clearTimeout(autosaveTimer);
    }
    autosaveTimer = setTimeout(() => {
      const { resumes, activeResumeId } = get();
      const result = writeResumesToStorage(resumes, activeResumeId);
      if (result.ok) {
        set({
          saveStatus: 'saved',
          saveError: null,
          lastSavedAt: new Date().toISOString(),
        });
      } else {
        set({
          saveStatus: 'error',
          saveError: result.error ?? 'Failed to save locally.',
        });
      }
    }, 350);
  };

  const mutateActiveResume = (updater: (resume: ResumeDocument) => ResumeDocument) => {
    set((state) => {
      const now = new Date().toISOString();
      const updatedResumes = state.resumes.map((r) =>
        r.id === state.activeResumeId ? { ...updater(r), updatedAt: now } : r
      );
      return { resumes: updatedResumes };
    });
    scheduleSave();
  };

  return {
    resumes: initialState.resumes,
    activeResumeId: initialState.activeResumeId,
    saveStatus: 'saved',
    saveError: null,
    lastSavedAt: initialState.resumes[0]?.updatedAt ?? null,

    getActiveResume: () => {
      const { resumes, activeResumeId } = get();
      return resumes.find((r) => r.id === activeResumeId) || resumes[0] || createSampleResume();
    },

    setActiveResume: (id) => {
      set({ activeResumeId: id });
      scheduleSave();
    },

    createResume: (options) => {
      const templateId = options?.templateId ?? 'modern-professional';
      const newResume = options?.useSampleData
        ? {
            ...createSampleResume(templateId),
            id: makeId('res'),
            title: options?.title || 'New Sample Resume',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          }
        : createBlankResume(options?.title || 'Untitled Resume', templateId);

      set((state) => ({
        resumes: [newResume, ...state.resumes],
        activeResumeId: newResume.id,
      }));
      scheduleSave();
      return newResume.id;
    },

    duplicateResume: (id) => {
      const source = get().resumes.find((r) => r.id === id);
      if (!source) return null;
      const now = new Date().toISOString();
      const copy: ResumeDocument = {
        ...JSON.parse(JSON.stringify(source)),
        id: makeId('res'),
        title: `${source.title} (Copy)`,
        createdAt: now,
        updatedAt: now,
      };
      set((state) => ({
        resumes: [copy, ...state.resumes],
        activeResumeId: copy.id,
      }));
      scheduleSave();
      return copy.id;
    },

    deleteResume: (id) => {
      set((state) => {
        const remaining = state.resumes.filter((r) => r.id !== id);
        if (remaining.length === 0) {
          const fresh = createBlankResume('My First Resume', 'modern-professional');
          return {
            resumes: [fresh],
            activeResumeId: fresh.id,
          };
        }
        const nextActive =
          state.activeResumeId === id ? remaining[0].id : state.activeResumeId;
        return {
          resumes: remaining,
          activeResumeId: nextActive,
        };
      });
      scheduleSave();
    },

    renameResume: (id, title) => {
      const cleaned = title.trim() || 'Untitled Resume';
      set((state) => ({
        resumes: state.resumes.map((r) =>
          r.id === id ? { ...r, title: cleaned, updatedAt: new Date().toISOString() } : r
        ),
      }));
      scheduleSave();
    },

    selectTemplate: (templateId) => {
      mutateActiveResume((r) => ({
        ...r,
        selectedTemplate: templateId,
      }));
    },

    loadSampleIntoActive: () => {
      mutateActiveResume((r) => {
        const sample = createSampleResume(r.selectedTemplate);
        return {
          ...sample,
          id: r.id,
          title: r.title === 'Untitled Resume' ? 'Claire Bennett — Sample Resume' : r.title,
          designSettings: r.designSettings,
          createdAt: r.createdAt,
        };
      });
    },

    clearAllData: () => {
      clearResumeStorage();
      const fresh = createBlankResume('My Resume', 'modern-professional');
      writeResumesToStorage([fresh], fresh.id);
      set({
        resumes: [fresh],
        activeResumeId: fresh.id,
        saveStatus: 'saved',
        saveError: null,
        lastSavedAt: new Date().toISOString(),
      });
    },

    forceSaveNow: () => {
      if (autosaveTimer) {
        clearTimeout(autosaveTimer);
      }
      const { resumes, activeResumeId } = get();
      const result = writeResumesToStorage(resumes, activeResumeId);
      if (result.ok) {
        set({
          saveStatus: 'saved',
          saveError: null,
          lastSavedAt: new Date().toISOString(),
        });
      } else {
        set({
          saveStatus: 'error',
          saveError: result.error ?? 'Failed to save locally.',
        });
      }
    },

    exportResumeJson: (id) => {
      const target = get().resumes.find((r) => r.id === id);
      if (!target) return null;
      return JSON.stringify(target, null, 2);
    },

    importResumeJson: (rawJson) => {
      try {
        const parsed = JSON.parse(rawJson);
        if (!parsed || typeof parsed !== 'object') {
          return { ok: false, error: 'Invalid JSON file format.' };
        }
        const normalized = normalizeResumeDocument({
          ...parsed,
          id: makeId('res'),
          title: parsed.title ? `${parsed.title} (Imported)` : 'Imported Resume',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
        set((state) => ({
          resumes: [normalized, ...state.resumes],
          activeResumeId: normalized.id,
        }));
        scheduleSave();
        return { ok: true, id: normalized.id };
      } catch {
        return { ok: false, error: 'Could not parse JSON backup file. Please verify its contents.' };
      }
    },

    updatePersonalInfo: (patch) => {
      mutateActiveResume((r) => ({
        ...r,
        personalInfo: { ...r.personalInfo, ...patch },
      }));
    },

    updateSummary: (summary) => {
      mutateActiveResume((r) => ({ ...r, summary }));
    },

    updateObjective: (objective) => {
      mutateActiveResume((r) => ({ ...r, objective }));
    },

    addExperience: (item) => {
      const newItem: ExperienceItem = {
        id: makeId('exp'),
        jobTitle: item?.jobTitle ?? '',
        company: item?.company ?? '',
        location: item?.location ?? '',
        employmentType: item?.employmentType ?? 'Full-time',
        startDate: item?.startDate ?? '',
        endDate: item?.endDate ?? '',
        currentlyWorking: item?.currentlyWorking ?? false,
        responsibilities: item?.responsibilities ?? '',
        achievements: item?.achievements ?? '',
        bullets: item?.bullets ?? [''],
      };
      mutateActiveResume((r) => ({
        ...r,
        experience: [...r.experience, newItem],
      }));
    },

    updateExperience: (id, patch) => {
      mutateActiveResume((r) => ({
        ...r,
        experience: r.experience.map((e) => (e.id === id ? { ...e, ...patch } : e)),
      }));
    },

    deleteExperience: (id) => {
      mutateActiveResume((r) => ({
        ...r,
        experience: r.experience.filter((e) => e.id !== id),
      }));
    },

    duplicateExperience: (id) => {
      mutateActiveResume((r) => {
        const idx = r.experience.findIndex((e) => e.id === id);
        if (idx === -1) return r;
        const source = r.experience[idx];
        const copy: ExperienceItem = {
          ...source,
          id: makeId('exp'),
          bullets: [...source.bullets],
        };
        const next = [...r.experience];
        next.splice(idx + 1, 0, copy);
        return { ...r, experience: next };
      });
    },

    reorderExperience: (newList) => {
      mutateActiveResume((r) => ({ ...r, experience: newList }));
    },

    addEducation: (item) => {
      const newItem: EducationItem = {
        id: makeId('edu'),
        degree: item?.degree ?? '',
        institution: item?.institution ?? '',
        location: item?.location ?? '',
        startDate: item?.startDate ?? '',
        endDate: item?.endDate ?? '',
        gpa: item?.gpa ?? '',
        description: item?.description ?? '',
      };
      mutateActiveResume((r) => ({
        ...r,
        education: [...r.education, newItem],
      }));
    },

    updateEducation: (id, patch) => {
      mutateActiveResume((r) => ({
        ...r,
        education: r.education.map((e) => (e.id === id ? { ...e, ...patch } : e)),
      }));
    },

    deleteEducation: (id) => {
      mutateActiveResume((r) => ({
        ...r,
        education: r.education.filter((e) => e.id !== id),
      }));
    },

    reorderEducation: (newList) => {
      mutateActiveResume((r) => ({ ...r, education: newList }));
    },

    addSkill: (item) => {
      const newItem: SkillItem = {
        id: makeId('sk'),
        name: item?.name ?? '',
        category: item?.category ?? 'General',
        level: item?.level ?? 'Advanced',
      };
      mutateActiveResume((r) => ({
        ...r,
        skills: [...r.skills, newItem],
      }));
    },

    updateSkill: (id, patch) => {
      mutateActiveResume((r) => ({
        ...r,
        skills: r.skills.map((s) => (s.id === id ? { ...s, ...patch } : s)),
      }));
    },

    deleteSkill: (id) => {
      mutateActiveResume((r) => ({
        ...r,
        skills: r.skills.filter((s) => s.id !== id),
      }));
    },

    addProject: (item) => {
      const newItem: ProjectItem = {
        id: makeId('prj'),
        name: item?.name ?? '',
        description: item?.description ?? '',
        technologies: item?.technologies ?? '',
        url: item?.url ?? '',
        startDate: item?.startDate ?? '',
        endDate: item?.endDate ?? '',
      };
      mutateActiveResume((r) => ({
        ...r,
        projects: [...r.projects, newItem],
      }));
    },

    updateProject: (id, patch) => {
      mutateActiveResume((r) => ({
        ...r,
        projects: r.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
      }));
    },

    deleteProject: (id) => {
      mutateActiveResume((r) => ({
        ...r,
        projects: r.projects.filter((p) => p.id !== id),
      }));
    },

    addCertification: (item) => {
      const newItem: CertificationItem = {
        id: makeId('cert'),
        name: item?.name ?? '',
        issuer: item?.issuer ?? '',
        issueDate: item?.issueDate ?? '',
        expirationDate: item?.expirationDate ?? '',
        credentialUrl: item?.credentialUrl ?? '',
      };
      mutateActiveResume((r) => ({
        ...r,
        certifications: [...r.certifications, newItem],
      }));
    },

    updateCertification: (id, patch) => {
      mutateActiveResume((r) => ({
        ...r,
        certifications: r.certifications.map((c) => (c.id === id ? { ...c, ...patch } : c)),
      }));
    },

    deleteCertification: (id) => {
      mutateActiveResume((r) => ({
        ...r,
        certifications: r.certifications.filter((c) => c.id !== id),
      }));
    },

    addLanguage: (item) => {
      mutateActiveResume((r) => ({
        ...r,
        languages: [
          ...r.languages,
          { id: makeId('lang'), name: item?.name ?? '', proficiency: item?.proficiency ?? 'Fluent' },
        ],
      }));
    },

    updateLanguage: (id, patch) => {
      mutateActiveResume((r) => ({
        ...r,
        languages: r.languages.map((l) => (l.id === id ? { ...l, ...patch } : l)),
      }));
    },

    deleteLanguage: (id) => {
      mutateActiveResume((r) => ({
        ...r,
        languages: r.languages.filter((l) => l.id !== id),
      }));
    },

    addAward: (item) => {
      mutateActiveResume((r) => ({
        ...r,
        awards: [
          ...r.awards,
          {
            id: makeId('awd'),
            title: item?.title ?? '',
            issuer: item?.issuer ?? '',
            date: item?.date ?? '',
            description: item?.description ?? '',
          },
        ],
      }));
    },

    updateAward: (id, patch) => {
      mutateActiveResume((r) => ({
        ...r,
        awards: r.awards.map((a) => (a.id === id ? { ...a, ...patch } : a)),
      }));
    },

    deleteAward: (id) => {
      mutateActiveResume((r) => ({
        ...r,
        awards: r.awards.filter((a) => a.id !== id),
      }));
    },

    addVolunteer: (item) => {
      mutateActiveResume((r) => ({
        ...r,
        volunteer: [
          ...r.volunteer,
          {
            id: makeId('vol'),
            role: item?.role ?? '',
            organization: item?.organization ?? '',
            location: item?.location ?? '',
            startDate: item?.startDate ?? '',
            endDate: item?.endDate ?? '',
            description: item?.description ?? '',
          },
        ],
      }));
    },

    updateVolunteer: (id, patch) => {
      mutateActiveResume((r) => ({
        ...r,
        volunteer: r.volunteer.map((v) => (v.id === id ? { ...v, ...patch } : v)),
      }));
    },

    deleteVolunteer: (id) => {
      mutateActiveResume((r) => ({
        ...r,
        volunteer: r.volunteer.filter((v) => v.id !== id),
      }));
    },

    addPublication: (item) => {
      mutateActiveResume((r) => ({
        ...r,
        publications: [
          ...r.publications,
          {
            id: makeId('pub'),
            title: item?.title ?? '',
            publisher: item?.publisher ?? '',
            date: item?.date ?? '',
            url: item?.url ?? '',
            summary: item?.summary ?? '',
          },
        ],
      }));
    },

    updatePublication: (id, patch) => {
      mutateActiveResume((r) => ({
        ...r,
        publications: r.publications.map((p) => (p.id === id ? { ...p, ...patch } : p)),
      }));
    },

    deletePublication: (id) => {
      mutateActiveResume((r) => ({
        ...r,
        publications: r.publications.filter((p) => p.id !== id),
      }));
    },

    addCourse: (item) => {
      mutateActiveResume((r) => ({
        ...r,
        courses: [
          ...r.courses,
          {
            id: makeId('crs'),
            title: item?.title ?? '',
            provider: item?.provider ?? '',
            completionDate: item?.completionDate ?? '',
          },
        ],
      }));
    },

    updateCourse: (id, patch) => {
      mutateActiveResume((r) => ({
        ...r,
        courses: r.courses.map((c) => (c.id === id ? { ...c, ...patch } : c)),
      }));
    },

    deleteCourse: (id) => {
      mutateActiveResume((r) => ({
        ...r,
        courses: r.courses.filter((c) => c.id !== id),
      }));
    },

    addInterest: (name) => {
      const cleaned = name.trim();
      if (!cleaned) return;
      mutateActiveResume((r) => ({
        ...r,
        interests: [...r.interests, { id: makeId('int'), name: cleaned }],
      }));
    },

    deleteInterest: (id) => {
      mutateActiveResume((r) => ({
        ...r,
        interests: r.interests.filter((i) => i.id !== id),
      }));
    },

    addReference: (item) => {
      mutateActiveResume((r) => ({
        ...r,
        references: [
          ...r.references,
          {
            id: makeId('ref'),
            name: item?.name ?? '',
            title: item?.title ?? '',
            company: item?.company ?? '',
            email: item?.email ?? '',
            phone: item?.phone ?? '',
          },
        ],
      }));
    },

    updateReference: (id, patch) => {
      mutateActiveResume((r) => ({
        ...r,
        references: r.references.map((rf) => (rf.id === id ? { ...rf, ...patch } : rf)),
      }));
    },

    deleteReference: (id) => {
      mutateActiveResume((r) => ({
        ...r,
        references: r.references.filter((rf) => rf.id !== id),
      }));
    },

    reorderSections: (newOrder) => {
      mutateActiveResume((r) => ({ ...r, sectionOrder: newOrder }));
    },

    toggleSectionVisibility: (sectionId) => {
      mutateActiveResume((r) => ({
        ...r,
        sectionOrder: r.sectionOrder.map((s) =>
          s.id === sectionId ? { ...s, visible: !s.visible } : s
        ),
      }));
    },

    renameSection: (sectionId, title) => {
      mutateActiveResume((r) => ({
        ...r,
        sectionOrder: r.sectionOrder.map((s) => (s.id === sectionId ? { ...s, title } : s)),
        customSections: r.customSections.map((cs) => (cs.id === sectionId ? { ...cs, title } : cs)),
      }));
    },

    addCustomSection: (title) => {
      const cleaned = title.trim() || 'Custom Section';
      const id = makeId('custom');
      const newCustom: CustomSection = {
        id,
        title: cleaned,
        items: [
          {
            id: makeId('cs-item'),
            title: '',
            subtitle: '',
            date: '',
            description: '',
          },
        ],
      };
      mutateActiveResume((r) => ({
        ...r,
        customSections: [...r.customSections, newCustom],
        sectionOrder: [
          ...r.sectionOrder,
          { id, key: id, title: cleaned, visible: true, isCustom: true },
        ],
      }));
    },

    removeCustomSection: (sectionId) => {
      mutateActiveResume((r) => ({
        ...r,
        customSections: r.customSections.filter((cs) => cs.id !== sectionId),
        sectionOrder: r.sectionOrder.filter((s) => s.id !== sectionId),
      }));
    },

    addCustomSectionEntry: (sectionId, entry) => {
      mutateActiveResume((r) => ({
        ...r,
        customSections: r.customSections.map((cs) =>
          cs.id === sectionId
            ? {
                ...cs,
                items: [
                  ...cs.items,
                  {
                    id: makeId('cs-item'),
                    title: entry?.title ?? '',
                    subtitle: entry?.subtitle ?? '',
                    date: entry?.date ?? '',
                    description: entry?.description ?? '',
                  },
                ],
              }
            : cs
        ),
      }));
    },

    updateCustomSectionEntry: (sectionId, entryId, patch) => {
      mutateActiveResume((r) => ({
        ...r,
        customSections: r.customSections.map((cs) =>
          cs.id === sectionId
            ? {
                ...cs,
                items: cs.items.map((it) => (it.id === entryId ? { ...it, ...patch } : it)),
              }
            : cs
        ),
      }));
    },

    deleteCustomSectionEntry: (sectionId, entryId) => {
      mutateActiveResume((r) => ({
        ...r,
        customSections: r.customSections.map((cs) =>
          cs.id === sectionId
            ? {
                ...cs,
                items: cs.items.filter((it) => it.id !== entryId),
              }
            : cs
        ),
      }));
    },

    updateDesignSettings: (patch) => {
      mutateActiveResume((r) => ({
        ...r,
        designSettings: { ...r.designSettings, ...patch },
      }));
    },

    resetDesignSettings: () => {
      mutateActiveResume((r) => ({
        ...r,
        designSettings: { ...DEFAULT_DESIGN_SETTINGS },
      }));
    },
  };
});
