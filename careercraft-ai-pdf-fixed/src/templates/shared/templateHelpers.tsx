import React from 'react';
import type {
  DesignSettings,
  ResumeDocument,
  SectionConfig,
  SkillLevel,
} from '../../types/resume';

export interface ResumeTemplateProps {
  resume: ResumeDocument;
}

export function getFontStack(fontFamily: DesignSettings['fontFamily']): string {
  switch (fontFamily) {
    case 'Plus Jakarta Sans':
      return "'Plus Jakarta Sans', system-ui, sans-serif";
    case 'DM Sans':
      return "'DM Sans', system-ui, sans-serif";
    case 'Source Serif 4':
      return "'Source Serif 4', Georgia, serif";
    case 'Merriweather':
      return "'Merriweather', Georgia, serif";
    case 'Lora':
      return "'Lora', Georgia, serif";
    case 'JetBrains Mono':
      return "'JetBrains Mono', monospace";
    case 'Georgia':
      return 'Georgia, serif';
    case 'Helvetica':
      return 'Helvetica, Arial, sans-serif';
    default:
      return "'Plus Jakarta Sans', system-ui, sans-serif";
  }
}

export function getSkillPercent(level: SkillLevel): number {
  switch (level) {
    case 'Expert':
      return 95;
    case 'Advanced':
      return 80;
    case 'Intermediate':
      return 60;
    case 'Beginner':
      return 38;
    default:
      return 75;
  }
}

export function formatLocation(city: string, country: string, address?: string): string {
  const parts = [city, country].map((v) => v?.trim()).filter(Boolean);
  if (parts.length > 0) return parts.join(', ');
  return address?.trim() || '';
}

export function getContactParts(resume: ResumeDocument): string[] {
  const p = resume.personalInfo;
  const loc = formatLocation(p.city, p.country, p.address);
  return [p.email, p.phone, loc, p.linkedin, p.portfolio, p.website]
    .map((v) => v?.trim())
    .filter(Boolean);
}

export function sectionHasContent(resume: ResumeDocument, section: SectionConfig): boolean {
  if (!section.visible) return false;
  switch (section.key) {
    case 'summary':
      return Boolean(resume.summary.trim() || resume.objective.trim());
    case 'experience':
      return resume.experience.length > 0;
    case 'education':
      return resume.education.length > 0;
    case 'skills':
      return resume.skills.length > 0;
    case 'projects':
      return resume.projects.length > 0;
    case 'certifications':
      return resume.certifications.length > 0;
    case 'languages':
      return resume.languages.length > 0;
    case 'awards':
      return resume.awards.length > 0;
    case 'volunteer':
      return resume.volunteer.length > 0;
    case 'publications':
      return resume.publications.length > 0;
    case 'courses':
      return resume.courses.length > 0;
    case 'interests':
      return resume.interests.length > 0;
    case 'references':
      return resume.references.length > 0;
    default: {
      const custom = resume.customSections.find((c) => c.id === section.key || c.id === section.id);
      return Boolean(custom && custom.items.length > 0);
    }
  }
}

export interface SectionBodyOptions {
  primaryColor: string;
  accentColor: string;
  textColor: string;
  mutedColor?: string;
  fontSizePt: number;
  lineHeight: number;
  darkBackground?: boolean;
  compact?: boolean;
  skillDisplay?: DesignSettings['skillDisplay'];
  monospaceTags?: boolean;
}

export const SectionBody: React.FC<{
  resume: ResumeDocument;
  section: SectionConfig;
  options: SectionBodyOptions;
}> = ({ resume, section, options }) => {
  const {
    primaryColor,
    accentColor,
    textColor,
    mutedColor = '#475569',
    fontSizePt,
    lineHeight,
    darkBackground = false,
    compact = false,
    skillDisplay = resume.designSettings.skillDisplay,
    monospaceTags = false,
  } = options;

  const baseStyle: React.CSSProperties = {
    fontSize: `${fontSizePt}pt`,
    lineHeight,
    color: darkBackground ? '#F8FAFC' : textColor,
  };

  const subTextColor = darkBackground ? '#CBD5E1' : mutedColor;
  const dividerColor = darkBackground ? 'rgba(255,255,255,0.18)' : '#E2E8F0';
  const entryGap = compact ? '6px' : '10px';

  switch (section.key) {
    case 'summary': {
      const text = resume.summary.trim() || resume.objective.trim();
      if (!text) return null;
      return (
        <div style={baseStyle} className="space-y-1.5">
          {resume.summary.trim() && <p className="whitespace-pre-line">{resume.summary}</p>}
          {resume.objective.trim() && (
            <p className="whitespace-pre-line" style={{ color: subTextColor }}>
              {resume.summary.trim() ? `Objective: ${resume.objective}` : resume.objective}
            </p>
          )}
        </div>
      );
    }

    case 'experience': {
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: entryGap }}>
          {resume.experience.map((exp) => {
            const bullets = exp.bullets.map((b) => b.trim()).filter(Boolean);
            const dateRange = [
              exp.startDate,
              exp.currentlyWorking ? 'Present' : exp.endDate,
            ]
              .filter(Boolean)
              .join(' – ');

            return (
              <div key={exp.id} className="break-inside-avoid" style={baseStyle}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <div className="font-semibold" style={{ color: darkBackground ? '#FFFFFF' : primaryColor }}>
                    {exp.jobTitle || 'Role Title'}
                    {exp.company && (
                      <span className="font-normal" style={{ color: darkBackground ? '#E2E8F0' : textColor }}>
                        {' · '}
                        {exp.company}
                      </span>
                    )}
                  </div>
                  {dateRange && (
                    <div className="tabular-nums text-[0.88em]" style={{ color: subTextColor }}>
                      {dateRange}
                    </div>
                  )}
                </div>

                {(exp.location || exp.employmentType) && (
                  <div className="text-[0.88em] mb-1" style={{ color: subTextColor }}>
                    {[exp.location, exp.employmentType].filter(Boolean).join(' · ')}
                  </div>
                )}

                {exp.responsibilities.trim() && (
                  <p className="mt-0.5 whitespace-pre-line">{exp.responsibilities}</p>
                )}

                {bullets.length > 0 && (
                  <ul className="mt-1 list-disc pl-4 space-y-0.5">
                    {bullets.map((b, idx) => (
                      <li key={idx}>{b}</li>
                    ))}
                  </ul>
                )}

                {exp.achievements.trim() && (
                  <p className="mt-1 text-[0.94em]" style={{ color: subTextColor }}>
                    <span className="font-medium" style={{ color: darkBackground ? '#FFFFFF' : primaryColor }}>
                      Key Achievement:{' '}
                    </span>
                    {exp.achievements}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      );
    }

    case 'education': {
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: entryGap }}>
          {resume.education.map((edu) => {
            const dateRange = [edu.startDate, edu.endDate].filter(Boolean).join(' – ');
            return (
              <div key={edu.id} className="break-inside-avoid" style={baseStyle}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <div className="font-semibold" style={{ color: darkBackground ? '#FFFFFF' : primaryColor }}>
                    {edu.degree || 'Degree'}
                  </div>
                  {dateRange && (
                    <div className="tabular-nums text-[0.88em]" style={{ color: subTextColor }}>
                      {dateRange}
                    </div>
                  )}
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-2 text-[0.92em]" style={{ color: subTextColor }}>
                  <span>{[edu.institution, edu.location].filter(Boolean).join(', ')}</span>
                  {edu.gpa && <span className="tabular-nums">GPA: {edu.gpa}</span>}
                </div>
                {edu.description.trim() && (
                  <p className="mt-0.5 text-[0.94em] whitespace-pre-line">{edu.description}</p>
                )}
              </div>
            );
          })}
        </div>
      );
    }

    case 'skills': {
      const grouped = resume.skills.reduce<Record<string, typeof resume.skills>>((acc, sk) => {
        const cat = sk.category.trim() || 'Core Skills';
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(sk);
        return acc;
      }, {});

      if (skillDisplay === 'bars') {
        return (
          <div className="space-y-1.5" style={baseStyle}>
            {resume.skills.map((sk) => (
              <div key={sk.id} className="break-inside-avoid">
                <div className="flex justify-between text-[0.92em] mb-0.5">
                  <span className="font-medium">{sk.name}</span>
                  <span style={{ color: subTextColor }} className="text-[0.85em]">
                    {sk.level}
                  </span>
                </div>
                <div
                  className="h-1.5 w-full rounded-sm overflow-hidden"
                  style={{ backgroundColor: darkBackground ? 'rgba(255,255,255,0.16)' : '#E2E8F0' }}
                >
                  <div
                    className="h-full rounded-sm"
                    style={{
                      width: `${getSkillPercent(sk.level)}%`,
                      backgroundColor: darkBackground ? '#93C5FD' : accentColor,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        );
      }

      if (skillDisplay === 'compact') {
        return (
          <div className="flex flex-wrap gap-1.5" style={baseStyle}>
            {resume.skills.map((sk) => (
              <span
                key={sk.id}
                className={monospaceTags ? 'font-mono' : ''}
                style={{
                  fontSize: `${Math.max(fontSizePt - 0.75, 8)}pt`,
                  padding: '2px 7px',
                  border: `1px solid ${dividerColor}`,
                  borderRadius: '3px',
                  backgroundColor: darkBackground ? 'rgba(255,255,255,0.08)' : '#F8FAFC',
                }}
              >
                {sk.name}
              </span>
            ))}
          </div>
        );
      }

      const categoryEntries = Object.entries(grouped);
      return (
        <div className="space-y-1" style={baseStyle}>
          {categoryEntries.map(([category, items]) => (
            <div key={category} className="break-inside-avoid">
              {categoryEntries.length > 1 && (
                <span className="font-semibold" style={{ color: darkBackground ? '#FFFFFF' : primaryColor }}>
                  {category}:{' '}
                </span>
              )}
              <span>{items.map((i) => i.name).filter(Boolean).join(', ')}</span>
            </div>
          ))}
        </div>
      );
    }

    case 'projects': {
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: entryGap }}>
          {resume.projects.map((proj) => {
            const dates = [proj.startDate, proj.endDate].filter(Boolean).join(' – ');
            return (
              <div key={proj.id} className="break-inside-avoid" style={baseStyle}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <div className="font-semibold" style={{ color: darkBackground ? '#FFFFFF' : primaryColor }}>
                    {proj.name || 'Project Title'}
                    {proj.url && (
                      <span className="font-normal text-[0.88em]" style={{ color: darkBackground ? '#93C5FD' : accentColor }}>
                        {' · '}
                        {proj.url}
                      </span>
                    )}
                  </div>
                  {dates && (
                    <span className="tabular-nums text-[0.88em]" style={{ color: subTextColor }}>
                      {dates}
                    </span>
                  )}
                </div>
                {proj.technologies && (
                  <div
                    className={`text-[0.88em] ${monospaceTags ? 'font-mono' : ''}`}
                    style={{ color: subTextColor }}
                  >
                    Stack: {proj.technologies}
                  </div>
                )}
                {proj.description && <p className="mt-0.5 whitespace-pre-line">{proj.description}</p>}
              </div>
            );
          })}
        </div>
      );
    }

    case 'certifications': {
      return (
        <div className="space-y-1.5" style={baseStyle}>
          {resume.certifications.map((cert) => (
            <div key={cert.id} className="flex flex-wrap items-baseline justify-between gap-x-2 break-inside-avoid">
              <div>
                <span className="font-semibold" style={{ color: darkBackground ? '#FFFFFF' : primaryColor }}>
                  {cert.name}
                </span>
                {cert.issuer && <span style={{ color: subTextColor }}> — {cert.issuer}</span>}
              </div>
              {cert.issueDate && (
                <span className="tabular-nums text-[0.88em]" style={{ color: subTextColor }}>
                  {cert.issueDate}
                  {cert.expirationDate ? ` – ${cert.expirationDate}` : ''}
                </span>
              )}
            </div>
          ))}
        </div>
      );
    }

    case 'languages': {
      return (
        <div className="space-y-1" style={baseStyle}>
          {resume.languages.map((lang) => (
            <div key={lang.id} className="flex items-baseline justify-between gap-2 break-inside-avoid">
              <span className="font-medium">{lang.name}</span>
              <span className="text-[0.9em]" style={{ color: subTextColor }}>
                {lang.proficiency}
              </span>
            </div>
          ))}
        </div>
      );
    }

    case 'awards': {
      return (
        <div className="space-y-1.5" style={baseStyle}>
          {resume.awards.map((awd) => (
            <div key={awd.id} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                <span className="font-semibold" style={{ color: darkBackground ? '#FFFFFF' : primaryColor }}>
                  {awd.title}
                  {awd.issuer ? ` · ${awd.issuer}` : ''}
                </span>
                {awd.date && (
                  <span className="tabular-nums text-[0.88em]" style={{ color: subTextColor }}>
                    {awd.date}
                  </span>
                )}
              </div>
              {awd.description && <p className="text-[0.94em] mt-0.5">{awd.description}</p>}
            </div>
          ))}
        </div>
      );
    }

    case 'volunteer': {
      return (
        <div className="space-y-2" style={baseStyle}>
          {resume.volunteer.map((vol) => (
            <div key={vol.id} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                <span className="font-semibold" style={{ color: darkBackground ? '#FFFFFF' : primaryColor }}>
                  {vol.role}
                  {vol.organization ? ` · ${vol.organization}` : ''}
                </span>
                {(vol.startDate || vol.endDate) && (
                  <span className="tabular-nums text-[0.88em]" style={{ color: subTextColor }}>
                    {[vol.startDate, vol.endDate].filter(Boolean).join(' – ')}
                  </span>
                )}
              </div>
              {vol.location && (
                <div className="text-[0.88em]" style={{ color: subTextColor }}>
                  {vol.location}
                </div>
              )}
              {vol.description && <p className="mt-0.5 whitespace-pre-line">{vol.description}</p>}
            </div>
          ))}
        </div>
      );
    }

    case 'publications': {
      return (
        <div className="space-y-1.5" style={baseStyle}>
          {resume.publications.map((pub) => (
            <div key={pub.id} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                <span className="font-semibold" style={{ color: darkBackground ? '#FFFFFF' : primaryColor }}>
                  {pub.title}
                </span>
                {pub.date && (
                  <span className="tabular-nums text-[0.88em]" style={{ color: subTextColor }}>
                    {pub.date}
                  </span>
                )}
              </div>
              {(pub.publisher || pub.url) && (
                <div className="text-[0.88em]" style={{ color: subTextColor }}>
                  {[pub.publisher, pub.url].filter(Boolean).join(' · ')}
                </div>
              )}
              {pub.summary && <p className="mt-0.5 text-[0.94em]">{pub.summary}</p>}
            </div>
          ))}
        </div>
      );
    }

    case 'courses': {
      return (
        <div className="space-y-1" style={baseStyle}>
          {resume.courses.map((crs) => (
            <div key={crs.id} className="flex flex-wrap items-baseline justify-between gap-x-2 break-inside-avoid">
              <span>
                <span className="font-medium">{crs.title}</span>
                {crs.provider && <span style={{ color: subTextColor }}> — {crs.provider}</span>}
              </span>
              {crs.completionDate && (
                <span className="tabular-nums text-[0.88em]" style={{ color: subTextColor }}>
                  {crs.completionDate}
                </span>
              )}
            </div>
          ))}
        </div>
      );
    }

    case 'interests': {
      return (
        <p style={baseStyle}>
          {resume.interests.map((i) => i.name).filter(Boolean).join(' · ')}
        </p>
      );
    }

    case 'references': {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5" style={baseStyle}>
          {resume.references.map((ref) => (
            <div key={ref.id} className="break-inside-avoid">
              <div className="font-semibold" style={{ color: darkBackground ? '#FFFFFF' : primaryColor }}>
                {ref.name}
              </div>
              <div className="text-[0.9em]" style={{ color: subTextColor }}>
                {[ref.title, ref.company].filter(Boolean).join(', ')}
              </div>
              <div className="text-[0.88em]" style={{ color: subTextColor }}>
                {[ref.email, ref.phone].filter(Boolean).join(' · ')}
              </div>
            </div>
          ))}
        </div>
      );
    }

    default: {
      const custom = resume.customSections.find((c) => c.id === section.key || c.id === section.id);
      if (!custom) return null;
      return (
        <div className="space-y-2" style={baseStyle}>
          {custom.items.map((item) => (
            <div key={item.id} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                <span className="font-semibold" style={{ color: darkBackground ? '#FFFFFF' : primaryColor }}>
                  {item.title}
                  {item.subtitle ? ` · ${item.subtitle}` : ''}
                </span>
                {item.date && (
                  <span className="tabular-nums text-[0.88em]" style={{ color: subTextColor }}>
                    {item.date}
                  </span>
                )}
              </div>
              {item.description && <p className="mt-0.5 whitespace-pre-line">{item.description}</p>}
            </div>
          ))}
        </div>
      );
    }
  }
};

export const ProfileAvatar: React.FC<{
  photoUrl: string;
  fullName: string;
  sizePx?: number;
  roundedClass?: string;
  borderColor?: string;
}> = ({ photoUrl, fullName, sizePx = 72, roundedClass = 'rounded-full', borderColor = '#E2E8F0' }) => {
  if (!photoUrl) return null;
  return (
    <img
      src={photoUrl}
      alt={fullName || 'Candidate portrait'}
      referrerPolicy="no-referrer"
      className={`object-cover shrink-0 ${roundedClass}`}
      style={{
        width: `${sizePx}px`,
        height: `${sizePx}px`,
        border: `2px solid ${borderColor}`,
      }}
    />
  );
};
