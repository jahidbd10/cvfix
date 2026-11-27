import React from 'react';
import {
  getContactParts,
  getFontStack,
  ProfileAvatar,
  type ResumeTemplateProps,
  SectionBody,
  sectionHasContent,
} from './shared/templateHelpers';

const RIGHT_KEYS = new Set(['skills', 'projects', 'certifications', 'languages', 'interests']);

/** 8. Creative Portfolio */
export const CreativePortfolioTemplate: React.FC<ResumeTemplateProps> = ({ resume }) => {
  const ds = resume.designSettings;
  const p = resume.personalInfo;
  const contacts = getContactParts(resume);
  const visible = resume.sectionOrder.filter((s) => sectionHasContent(resume, s));
  const useSingle = ds.pageLayout === 'single-column';
  const leftSections = useSingle ? visible : visible.filter((s) => !RIGHT_KEYS.has(s.key));
  const rightSections = useSingle ? [] : visible.filter((s) => RIGHT_KEYS.has(s.key));

  return (
    <div style={{ fontFamily: getFontStack(ds.fontFamily), color: ds.textColor }}>
      <header
        className="flex items-center justify-between gap-4"
        style={{
          padding: `${ds.pageMargin}mm ${ds.pageMargin}mm ${Math.max(ds.pageMargin - 4, 8)}mm`,
          borderBottom: `3px solid ${ds.accentColor}`,
          backgroundColor: '#F8FAFC',
        }}
      >
        <div>
          <h1 className="font-extrabold tracking-tight" style={{ fontSize: `${ds.headingSize + 10}pt`, color: ds.primaryColor }}>
            {p.fullName || 'Your Full Name'}
          </h1>
          {p.jobTitle && (
            <div className="font-semibold mt-0.5" style={{ fontSize: `${ds.fontSize + 1.8}pt`, color: ds.accentColor }}>
              {p.jobTitle}
            </div>
          )}
          {contacts.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-x-3.5 gap-y-0.5 text-slate-600" style={{ fontSize: `${ds.fontSize - 0.8}pt` }}>
              {contacts.map((c, i) => (
                <span key={i}>{c}</span>
              ))}
            </div>
          )}
        </div>
        <ProfileAvatar photoUrl={p.photoUrl} fullName={p.fullName} sizePx={76} roundedClass="rounded-xl" borderColor={ds.accentColor} />
      </header>

      <div
        className={useSingle ? 'space-y-4' : 'grid grid-cols-[62%_38%] gap-6'}
        style={{ padding: `${ds.pageMargin}mm` }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: `${ds.sectionSpacing}px` }}>
          {leftSections.map((sec) => (
            <section key={sec.id}>
              <h2
                className="font-bold uppercase tracking-wider mb-2 pb-1"
                style={{ fontSize: `${ds.headingSize}pt`, color: ds.primaryColor, borderBottom: `1.5px solid ${ds.accentColor}` }}
              >
                {sec.title}
              </h2>
              <SectionBody
                resume={resume}
                section={sec}
                options={{
                  primaryColor: ds.primaryColor,
                  accentColor: ds.accentColor,
                  textColor: ds.textColor,
                  fontSizePt: ds.fontSize,
                  lineHeight: ds.lineHeight,
                }}
              />
            </section>
          ))}
        </div>

        {!useSingle && rightSections.length > 0 && (
          <aside style={{ display: 'flex', flexDirection: 'column', gap: `${ds.sectionSpacing}px` }}>
            {rightSections.map((sec) => (
              <section key={sec.id} className="p-3 rounded-md bg-slate-50 border border-slate-200/80">
                <h2
                  className="font-bold uppercase tracking-wider mb-2"
                  style={{ fontSize: `${ds.headingSize - 0.6}pt`, color: ds.accentColor }}
                >
                  {sec.title}
                </h2>
                <SectionBody
                  resume={resume}
                  section={sec}
                  options={{
                    primaryColor: ds.primaryColor,
                    accentColor: ds.accentColor,
                    textColor: ds.textColor,
                    fontSizePt: ds.fontSize - 0.4,
                    lineHeight: ds.lineHeight,
                  }}
                />
              </section>
            ))}
          </aside>
        )}
      </div>
    </div>
  );
};

/** 12. Academic Resume (ATS-Friendly CV) */
export const AcademicResumeTemplate: React.FC<ResumeTemplateProps> = ({ resume }) => {
  const ds = resume.designSettings;
  const p = resume.personalInfo;
  const contacts = getContactParts(resume);
  const visibleRaw = resume.sectionOrder.filter((s) => sectionHasContent(resume, s));
  const priority = ['summary', 'education', 'publications', 'experience', 'projects', 'awards', 'courses'];
  const visible = [...visibleRaw].sort((a, b) => {
    const ia = priority.indexOf(a.key);
    const ib = priority.indexOf(b.key);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return 0;
  });

  return (
    <div
      style={{
        fontFamily: ds.fontFamily === 'Plus Jakarta Sans' ? "'Merriweather', Georgia, serif" : getFontStack(ds.fontFamily),
        padding: `${ds.pageMargin}mm`,
        color: ds.textColor,
      }}
    >
      <header className="pb-3 mb-4 border-b border-slate-400">
        <h1 className="font-bold" style={{ fontSize: `${ds.headingSize + 7}pt`, color: ds.primaryColor }}>
          {p.fullName || 'Your Full Name'}
        </h1>
        {p.jobTitle && (
          <div className="mt-0.5 text-slate-700" style={{ fontSize: `${ds.fontSize + 1}pt` }}>
            {p.jobTitle}
          </div>
        )}
        {contacts.length > 0 && (
          <div className="mt-1.5 text-slate-600" style={{ fontSize: `${ds.fontSize - 0.8}pt` }}>
            {contacts.join('  ·  ')}
          </div>
        )}
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: `${ds.sectionSpacing}px` }}>
        {visible.map((sec) => (
          <section key={sec.id}>
            <h2
              className="font-bold uppercase tracking-wide pb-1 mb-2 border-b border-slate-300"
              style={{ fontSize: `${ds.headingSize - 0.5}pt`, color: ds.primaryColor }}
            >
              {sec.title}
            </h2>
            <SectionBody
              resume={resume}
              section={sec}
              options={{
                primaryColor: ds.primaryColor,
                accentColor: ds.accentColor,
                textColor: ds.textColor,
                fontSizePt: ds.fontSize - 0.2,
                lineHeight: ds.lineHeight,
              }}
            />
          </section>
        ))}
      </div>
    </div>
  );
};

/** 13. Marketing Specialist */
export const MarketingSpecialistTemplate: React.FC<ResumeTemplateProps> = ({ resume }) => {
  const ds = resume.designSettings;
  const p = resume.personalInfo;
  const contacts = getContactParts(resume);
  const visible = resume.sectionOrder.filter((s) => sectionHasContent(resume, s));
  const useSingle = ds.pageLayout === 'single-column';
  const sideKeys = new Set(['skills', 'certifications', 'languages', 'awards']);
  const mainSections = useSingle ? visible : visible.filter((s) => !sideKeys.has(s.key));
  const sideSections = useSingle ? [] : visible.filter((s) => sideKeys.has(s.key));

  return (
    <div style={{ fontFamily: getFontStack(ds.fontFamily), padding: `${ds.pageMargin}mm`, color: ds.textColor }}>
      <header className="pb-4 mb-4 border-b-2" style={{ borderColor: ds.accentColor }}>
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="font-extrabold tracking-tight" style={{ fontSize: `${ds.headingSize + 9}pt`, color: ds.primaryColor }}>
              {p.fullName || 'Your Full Name'}
            </h1>
            {p.jobTitle && (
              <div className="font-semibold mt-0.5" style={{ fontSize: `${ds.fontSize + 1.5}pt`, color: ds.accentColor }}>
                {p.jobTitle}
              </div>
            )}
          </div>
          <ProfileAvatar photoUrl={p.photoUrl} fullName={p.fullName} sizePx={66} borderColor={ds.accentColor} />
        </div>
        {contacts.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-x-3.5 gap-y-0.5 text-slate-600" style={{ fontSize: `${ds.fontSize - 0.8}pt` }}>
            {contacts.map((c, i) => (
              <span key={i}>{c}</span>
            ))}
          </div>
        )}
      </header>

      <div className={useSingle ? 'space-y-4' : 'grid grid-cols-[1fr_32%] gap-5'}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: `${ds.sectionSpacing}px` }}>
          {mainSections.map((sec) => (
            <section key={sec.id}>
              <h2
                className="font-bold uppercase tracking-wider mb-2"
                style={{ fontSize: `${ds.headingSize}pt`, color: ds.primaryColor }}
              >
                {sec.title}
              </h2>
              <SectionBody
                resume={resume}
                section={sec}
                options={{
                  primaryColor: ds.primaryColor,
                  accentColor: ds.accentColor,
                  textColor: ds.textColor,
                  fontSizePt: ds.fontSize,
                  lineHeight: ds.lineHeight,
                }}
              />
            </section>
          ))}
        </div>

        {!useSingle && sideSections.length > 0 && (
          <aside className="pl-4 border-l border-slate-200" style={{ display: 'flex', flexDirection: 'column', gap: `${ds.sectionSpacing}px` }}>
            {sideSections.map((sec) => (
              <section key={sec.id}>
                <h2
                  className="font-bold uppercase tracking-wider mb-2"
                  style={{ fontSize: `${ds.headingSize - 0.6}pt`, color: ds.accentColor }}
                >
                  {sec.title}
                </h2>
                <SectionBody
                  resume={resume}
                  section={sec}
                  options={{
                    primaryColor: ds.primaryColor,
                    accentColor: ds.accentColor,
                    textColor: ds.textColor,
                    fontSizePt: ds.fontSize - 0.3,
                    lineHeight: ds.lineHeight,
                    skillDisplay: ds.skillDisplay === 'list' ? 'bars' : ds.skillDisplay,
                  }}
                />
              </section>
            ))}
          </aside>
        )}
      </div>
    </div>
  );
};

/** 14. Finance Professional (ATS-Friendly) */
export const FinanceProfessionalTemplate: React.FC<ResumeTemplateProps> = ({ resume }) => {
  const ds = resume.designSettings;
  const p = resume.personalInfo;
  const contacts = getContactParts(resume);
  const visible = resume.sectionOrder.filter((s) => sectionHasContent(resume, s));

  return (
    <div style={{ fontFamily: getFontStack(ds.fontFamily), padding: `${ds.pageMargin}mm`, color: '#0F172A' }}>
      <header className="text-center pb-2.5 mb-3.5 border-b border-slate-900">
        <h1 className="font-bold uppercase tracking-wider" style={{ fontSize: `${ds.headingSize + 7}pt`, color: ds.primaryColor }}>
          {p.fullName || 'Your Full Name'}
        </h1>
        {p.jobTitle && (
          <div className="font-medium text-slate-700 mt-0.5" style={{ fontSize: `${ds.fontSize + 0.5}pt` }}>
            {p.jobTitle}
          </div>
        )}
        {contacts.length > 0 && (
          <div className="mt-1 text-slate-600 tabular-nums" style={{ fontSize: `${ds.fontSize - 0.8}pt` }}>
            {contacts.join('  •  ')}
          </div>
        )}
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: `${Math.max(ds.sectionSpacing - 2, 10)}px` }}>
        {visible.map((sec) => (
          <section key={sec.id}>
            <h2
              className="font-bold uppercase tracking-wider pb-0.5 mb-1.5 border-b border-slate-700"
              style={{ fontSize: `${ds.headingSize - 0.5}pt`, color: ds.primaryColor }}
            >
              {sec.title}
            </h2>
            <SectionBody
              resume={resume}
              section={sec}
              options={{
                primaryColor: ds.primaryColor,
                accentColor: ds.accentColor,
                textColor: '#0F172A',
                fontSizePt: ds.fontSize - 0.2,
                lineHeight: Math.max(ds.lineHeight - 0.05, 1.3),
              }}
            />
          </section>
        ))}
      </div>
    </div>
  );
};

/** 15. Software Developer */
export const SoftwareDeveloperTemplate: React.FC<ResumeTemplateProps> = ({ resume }) => {
  const ds = resume.designSettings;
  const p = resume.personalInfo;
  const contacts = getContactParts(resume);
  const visible = resume.sectionOrder.filter((s) => sectionHasContent(resume, s));
  const useSingle = ds.pageLayout === 'single-column';
  const techSideKeys = new Set(['skills', 'projects', 'certifications', 'languages']);
  const mainSections = useSingle ? visible : visible.filter((s) => !techSideKeys.has(s.key));
  const sideSections = useSingle ? [] : visible.filter((s) => techSideKeys.has(s.key));

  return (
    <div style={{ fontFamily: getFontStack(ds.fontFamily), padding: `${ds.pageMargin}mm`, color: ds.textColor }}>
      <header className="pb-3 mb-4 border-b border-slate-300">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="font-bold tracking-tight" style={{ fontSize: `${ds.headingSize + 8}pt`, color: ds.primaryColor }}>
            {p.fullName || 'Your Full Name'}
          </h1>
          {p.jobTitle && (
            <div className="font-mono font-medium" style={{ fontSize: `${ds.fontSize + 0.8}pt`, color: ds.accentColor }}>
              {p.jobTitle}
            </div>
          )}
        </div>
        {contacts.length > 0 && (
          <div className="mt-1.5 font-mono text-slate-600 flex flex-wrap gap-x-3 gap-y-0.5" style={{ fontSize: `${Math.max(ds.fontSize - 1.2, 7.8)}pt` }}>
            {contacts.map((c, i) => (
              <span key={i}>{c}</span>
            ))}
          </div>
        )}
      </header>

      <div className={useSingle ? 'space-y-4' : 'grid grid-cols-[1fr_34%] gap-5'}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: `${ds.sectionSpacing}px` }}>
          {mainSections.map((sec) => (
            <section key={sec.id}>
              <h2
                className="font-bold uppercase tracking-wider pb-1 mb-2 border-b border-slate-200"
                style={{ fontSize: `${ds.headingSize}pt`, color: ds.primaryColor }}
              >
                {sec.title}
              </h2>
              <SectionBody
                resume={resume}
                section={sec}
                options={{
                  primaryColor: ds.primaryColor,
                  accentColor: ds.accentColor,
                  textColor: ds.textColor,
                  fontSizePt: ds.fontSize,
                  lineHeight: ds.lineHeight,
                  monospaceTags: true,
                }}
              />
            </section>
          ))}
        </div>

        {!useSingle && sideSections.length > 0 && (
          <aside className="pl-4 border-l border-slate-200" style={{ display: 'flex', flexDirection: 'column', gap: `${ds.sectionSpacing}px` }}>
            {sideSections.map((sec) => (
              <section key={sec.id}>
                <h2
                  className="font-bold uppercase tracking-wider pb-1 mb-2 border-b border-slate-200"
                  style={{ fontSize: `${ds.headingSize - 0.6}pt`, color: ds.accentColor }}
                >
                  {sec.title}
                </h2>
                <SectionBody
                  resume={resume}
                  section={sec}
                  options={{
                    primaryColor: ds.primaryColor,
                    accentColor: ds.accentColor,
                    textColor: ds.textColor,
                    fontSizePt: ds.fontSize - 0.4,
                    lineHeight: ds.lineHeight,
                    monospaceTags: true,
                    skillDisplay: ds.skillDisplay === 'list' ? 'compact' : ds.skillDisplay,
                  }}
                />
              </section>
            ))}
          </aside>
        )}
      </div>
    </div>
  );
};
