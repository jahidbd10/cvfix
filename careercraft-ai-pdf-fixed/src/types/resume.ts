export type TemplateId =
  | 'modern-professional'
  | 'classic-corporate'
  | 'minimal-clean'
  | 'executive-elite'
  | 'modern-two-column'
  | 'simple-ats'
  | 'graduate-starter'
  | 'creative-portfolio'
  | 'business-professional'
  | 'elegant-classic'
  | 'compact-professional'
  | 'academic-resume'
  | 'marketing-specialist'
  | 'finance-professional'
  | 'software-developer'
  | 'contemporary-blue'
  | 'traditional-black'
  | 'modern-sidebar'
  | 'clean-executive'
  | 'professional-minimalist';

export type TemplateCategory =
  | 'All'
  | 'ATS-Friendly'
  | 'Modern'
  | 'Classic'
  | 'Minimal'
  | 'Professional'
  | 'Executive'
  | 'Student'
  | 'Fresh Graduate'
  | 'Creative'
  | 'Business'
  | 'Marketing'
  | 'Finance'
  | 'Technology';

export type SectionKey =
  | 'summary'
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'languages'
  | 'awards'
  | 'volunteer'
  | 'publications'
  | 'courses'
  | 'interests'
  | 'references';

export interface SectionConfig {
  id: string;
  key: SectionKey | string;
  title: string;
  visible: boolean;
  isCustom?: boolean;
}

export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  linkedin: string;
  portfolio: string;
  website: string;
  photoUrl: string;
}

export interface ExperienceItem {
  id: string;
  jobTitle: string;
  company: string;
  location: string;
  employmentType: string;
  startDate: string;
  endDate: string;
  currentlyWorking: boolean;
  responsibilities: string;
  achievements: string;
  bullets: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  gpa: string;
  description: string;
}

export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

export interface SkillItem {
  id: string;
  name: string;
  category: string;
  level: SkillLevel;
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  technologies: string;
  url: string;
  startDate: string;
  endDate: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expirationDate: string;
  credentialUrl: string;
}

export interface LanguageItem {
  id: string;
  name: string;
  proficiency: string;
}

export interface AwardItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
}

export interface VolunteerItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface PublicationItem {
  id: string;
  title: string;
  publisher: string;
  date: string;
  url: string;
  summary: string;
}

export interface CourseItem {
  id: string;
  title: string;
  provider: string;
  completionDate: string;
}

export interface InterestItem {
  id: string;
  name: string;
}

export interface ReferenceItem {
  id: string;
  name: string;
  title: string;
  company: string;
  email: string;
  phone: string;
}

export interface CustomSectionEntry {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  description: string;
}

export interface CustomSection {
  id: string;
  title: string;
  items: CustomSectionEntry[];
}

export type ResumeFontFamily =
  | 'Plus Jakarta Sans'
  | 'DM Sans'
  | 'Source Serif 4'
  | 'Merriweather'
  | 'Lora'
  | 'JetBrains Mono'
  | 'Georgia'
  | 'Helvetica';

export type SkillDisplayMode = 'list' | 'bars' | 'compact';
export type PageLayoutPreference = 'auto' | 'single-column' | 'two-column';

export interface DesignSettings {
  fontFamily: ResumeFontFamily;
  fontSize: number; // pt (9.5 - 12)
  headingSize: number; // pt (11 - 18)
  primaryColor: string;
  accentColor: string;
  textColor: string;
  sectionSpacing: number; // px (10 - 26)
  pageMargin: number; // mm (10 - 24)
  lineHeight: number; // 1.25 - 1.75
  pageLayout: PageLayoutPreference;
  skillDisplay: SkillDisplayMode;
  showPageNumbers: boolean;
}

export interface ResumeDocument {
  id: string;
  title: string;
  selectedTemplate: TemplateId;
  personalInfo: PersonalInfo;
  summary: string;
  objective: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillItem[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  languages: LanguageItem[];
  awards: AwardItem[];
  volunteer: VolunteerItem[];
  publications: PublicationItem[];
  courses: CourseItem[];
  interests: InterestItem[];
  references: ReferenceItem[];
  customSections: CustomSection[];
  sectionOrder: SectionConfig[];
  designSettings: DesignSettings;
  createdAt: string;
  updatedAt: string;
}

export interface TemplateMetadata {
  id: TemplateId;
  name: string;
  description: string;
  categories: Exclude<TemplateCategory, 'All'>[];
  atsFriendly: boolean;
  layoutType: 'single-column' | 'two-column' | 'sidebar';
  supportsPhoto: boolean;
  defaultPrimary: string;
  defaultAccent: string;
  recommendedFont: ResumeFontFamily;
}
