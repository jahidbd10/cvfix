import type { ResumeDocument } from '../types/resume';
import { DEFAULT_DESIGN_SETTINGS, DEFAULT_SECTION_ORDER } from '../data/sampleResume';

const RESUMES_STORAGE_KEY = 'careercraft_resumes_v1';
const ACTIVE_ID_STORAGE_KEY = 'careercraft_active_resume_id_v1';

export interface StorageReadResult {
  resumes: ResumeDocument[];
  activeId: string | null;
}

export function readResumesFromStorage(): StorageReadResult {
  try {
    const rawResumes = localStorage.getItem(RESUMES_STORAGE_KEY);
    const activeId = localStorage.getItem(ACTIVE_ID_STORAGE_KEY);
    if (!rawResumes) {
      return { resumes: [], activeId: null };
    }
    const parsed = JSON.parse(rawResumes);
    if (!Array.isArray(parsed)) {
      return { resumes: [], activeId: null };
    }
    const normalized = parsed
      .filter((item): item is ResumeDocument => Boolean(item && typeof item === 'object' && item.id))
      .map(normalizeResumeDocument);

    return {
      resumes: normalized,
      activeId,
    };
  } catch {
    return { resumes: [], activeId: null };
  }
}

export function writeResumesToStorage(
  resumes: ResumeDocument[],
  activeId: string | null
): { ok: boolean; error?: string } {
  try {
    localStorage.setItem(RESUMES_STORAGE_KEY, JSON.stringify(resumes));
    if (activeId) {
      localStorage.setItem(ACTIVE_ID_STORAGE_KEY, activeId);
    } else {
      localStorage.removeItem(ACTIVE_ID_STORAGE_KEY);
    }
    return { ok: true };
  } catch (err) {
    const message =
      err instanceof DOMException && err.name === 'QuotaExceededError'
        ? 'Browser storage quota exceeded. Remove large uploaded photos or export JSON backups.'
        : 'Unable to save to browser storage.';
    return { ok: false, error: message };
  }
}

export function clearResumeStorage(): void {
  try {
    localStorage.removeItem(RESUMES_STORAGE_KEY);
    localStorage.removeItem(ACTIVE_ID_STORAGE_KEY);
  } catch {
    // ignore storage access errors
  }
}

export function normalizeResumeDocument(raw: Partial<ResumeDocument>): ResumeDocument {
  const now = new Date().toISOString();
  return {
    id: typeof raw.id === 'string' && raw.id.trim() ? raw.id : `res-${Date.now()}`,
    title: typeof raw.title === 'string' && raw.title.trim() ? raw.title : 'Untitled Resume',
    selectedTemplate: raw.selectedTemplate || 'modern-professional',
    personalInfo: {
      fullName: raw.personalInfo?.fullName ?? '',
      jobTitle: raw.personalInfo?.jobTitle ?? '',
      email: raw.personalInfo?.email ?? '',
      phone: raw.personalInfo?.phone ?? '',
      address: raw.personalInfo?.address ?? '',
      city: raw.personalInfo?.city ?? '',
      country: raw.personalInfo?.country ?? '',
      linkedin: raw.personalInfo?.linkedin ?? '',
      portfolio: raw.personalInfo?.portfolio ?? '',
      website: raw.personalInfo?.website ?? '',
      photoUrl: raw.personalInfo?.photoUrl ?? '',
    },
    summary: raw.summary ?? '',
    objective: raw.objective ?? '',
    experience: Array.isArray(raw.experience) ? raw.experience : [],
    education: Array.isArray(raw.education) ? raw.education : [],
    skills: Array.isArray(raw.skills) ? raw.skills : [],
    projects: Array.isArray(raw.projects) ? raw.projects : [],
    certifications: Array.isArray(raw.certifications) ? raw.certifications : [],
    languages: Array.isArray(raw.languages) ? raw.languages : [],
    awards: Array.isArray(raw.awards) ? raw.awards : [],
    volunteer: Array.isArray(raw.volunteer) ? raw.volunteer : [],
    publications: Array.isArray(raw.publications) ? raw.publications : [],
    courses: Array.isArray(raw.courses) ? raw.courses : [],
    interests: Array.isArray(raw.interests) ? raw.interests : [],
    references: Array.isArray(raw.references) ? raw.references : [],
    customSections: Array.isArray(raw.customSections) ? raw.customSections : [],
    sectionOrder:
      Array.isArray(raw.sectionOrder) && raw.sectionOrder.length > 0
        ? raw.sectionOrder
        : DEFAULT_SECTION_ORDER.map((s) => ({ ...s })),
    designSettings: {
      ...DEFAULT_DESIGN_SETTINGS,
      ...(raw.designSettings || {}),
    },
    createdAt: raw.createdAt || now,
    updatedAt: raw.updatedAt || now,
  };
}
