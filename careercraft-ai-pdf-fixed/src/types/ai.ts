import type { ResumeDocument } from './resume';

/**
 * Future-ready interfaces for optional AI assistance modules.
 * CareerCraft AI v1 runs 100% client-side with zero external AI API calls.
 * Future plugins can implement this interface cleanly without altering UI state contracts.
 */
export interface SummaryGenerationInput {
  jobTitle: string;
  yearsOfExperience: number;
  keySkills: string[];
  tone: 'executive' | 'concise' | 'technical' | 'academic';
}

export interface ExperienceRewriteInput {
  jobTitle: string;
  company: string;
  rawNotes: string;
  targetRole?: string;
}

export interface AtsAnalysisReport {
  keywordMatches: string[];
  missingKeywords: string[];
  formattingChecks: Array<{
    check: string;
    passed: boolean;
    recommendation?: string;
  }>;
}

export interface ResumeAssistantProvider {
  readonly providerName: string;
  generateProfessionalSummary(input: SummaryGenerationInput): Promise<string>;
  improveExperienceBullets(input: ExperienceRewriteInput): Promise<string[]>;
  suggestSkills(jobTitle: string, existingSkills: string[]): Promise<string[]>;
  generateCoverLetter(resume: ResumeDocument, jobDescription: string): Promise<string>;
  analyzeAtsCompatibility(resume: ResumeDocument, jobDescription: string): Promise<AtsAnalysisReport>;
}
