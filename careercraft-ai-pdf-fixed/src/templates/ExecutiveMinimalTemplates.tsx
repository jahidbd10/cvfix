import React from 'react';
import {
  getContactParts,
  getFontStack,
  ProfileAvatar,
  type ResumeTemplateProps,
  SectionBody,
  sectionHasContent,
} from './shared/templateHelpers';

/** 3. Minimal Clean (ATS-Friendly) */
export const MinimalCleanTemplate: React.FC<ResumeTemplateProps> = ({ resume }) => {
  const ds = resume.designSettings;
  const p = resume.personalInfo;
  const contacts = getContactParts(resume);
  const visible = resume.sectionOrder.filter((s) => sectionHasContent(resume, s));

  return (
    <div style={{ fontFamily: getFontStack(ds.fontFamily), padding: `${ds.pageMargin + 2}mm`, color: ds.textColor }}>
      <header className="mb-6">
        <h1 className="font-semibold tracking-tight" style={{ fontSize: `${ds.headingSize + 10}pt`, color: ds.primaryColor }}>
          {p.fullName || 'Your Full Name'}
        </h1>
        {p.jobTitle && (
          <div className="mt-0.5 text-slate-500" style={{ fontSize: `${ds.fontSize + 1.8}pt` }}>
            {p.jobTitle}
          </div>
        )}
        {contacts.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-slate-500" style={{ fontSize: `${ds.fontSize - 0.8}pt` }}>
            {contacts.map((c, i) => (
              <span key={i}>{c}</span>
            ))}
          </div>
        )}
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: `${ds.sectionSpacing + 2}px` }}>
        {visible.map((sec) => (
          <section key={sec.id}>
            <h2
              className="font-semibold uppercase tracking-[0.12em] mb-2 text-slate-500"
              style={{ fontSize: `${Math.max(ds.headingSize - 1.5, 8.5)}pt`, color: ds.accentColor }}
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
    </div>
  );
};

/** 4. Executive Elite */
export const ExecutiveEliteTemplate: React.FC<ResumeTemplateProps> = ({ resume }) => {
  const ds = resume.designSettings;
  const p = resume.personalInfo;
  const contacts = getContactParts(resume);
  const visible = resume.sectionOrder.filter((s) => sectionHasContent(resume, s));

  return (
    <div style={{ fontFamily: getFontStack(ds.fontFamily), color: ds.textColor }}>
      <header
        className="text-white"
        style={{
          backgroundColor: ds.primaryColor,
          padding: `${Math.max(ds.pageMargin - 2, 11)}mm ${ds.pageMargin}mm`,
        }}
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="font-bold tracking-tight text-white" style={{ fontSize: `${ds.headingSize + 10}pt` }}>
              {p.fullName || 'Your Full Name'}
            </h1>
            {p.jobTitle && (
              <div className="mt-1 font-medium text-blue-200" style={{ fontSize: `${ds.fontSize + 2}pt` }}>
                {p.jobTitle}
              </div>
            )}
          </div>
          <ProfileAvatar photoUrl={p.photoUrl} fullName={p.fullName} sizePx={68} borderColor="rgba(255,255,255,0.4)" />
        </div>
        {contacts.length > 0 && (
          <div className="mt-3 pt-2.5 border-t border-white/20 flex flex-wrap gap-x-4 gap-y-1 text-slate-200" style={{ fontSize: `${ds.fontSize - 0.8}pt` }}>
            {contacts.map((c, i) => (
              <span key={i}>{c}</span>
            ))}
          </div>
        )}
      </header>

      <div
        style={{
          padding: `${ds.pageMargin}mm`,
          display: 'flex',
          flexDirection: 'column',
          gap: `${ds.sectionSpacing}px`,
        }}
      >
        {visible.map((sec) => (
          <section key={sec.id}>
            <h2
              className="font-bold uppercase tracking-wider pb-1 mb-2"
              style={{
                fontSize: `${ds.headingSize}pt`,
                color: ds.primaryColor,
                borderBottom: `2px solid ${ds.accentColor}`,
              }}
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
    </div>
  );
};

/** 19. Clean Executive (Left-Margin Section Label Grid) */
export const CleanExecutiveTemplate: React.FC<ResumeTemplateProps> = ({ resume }) => {
  const ds = resume.designSettings;
  const p = resume.personalInfo;
  const contacts = getContactParts(resume);
  const visible = resume.sectionOrder.filter((s) => sectionHasContent(resume, s));
  const useSingle = ds.pageLayout === 'single-column';

  return (
    <div style={{ fontFamily: getFontStack(ds.fontFamily), padding: `${ds.pageMargin}mm`, color: ds.textColor }}>
      <header className="grid grid-cols-[1fr_auto] gap-4 pb-4 mb-5 border-b border-slate-300">
        <div>
          <h1 className="font-bold tracking-tight" style={{ fontSize: `${ds.headingSize + 9}pt`, color: ds.primaryColor }}>
            {p.fullName || 'Your Full Name'}
          </h1>
          {p.jobTitle && (
            <div className="font-medium mt-0.5" style={{ fontSize: `${ds.fontSize + 1.5}pt`, color: ds.accentColor }}>
              {p.jobTitle}
            </div>
          )}
        </div>
        <div className="text-right text-slate-600 space-y-0.5" style={{ fontSize: `${ds.fontSize - 0.8}pt` }}>
          {contacts.slice(0, 4).map((c, i) => (
            <div key={i}>{c}</div>
          ))}
        </div>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: `${ds.sectionSpacing + 2}px` }}>
        {visible.map((sec) => (
          <section
            key={sec.id}
            className={useSingle ? '' : 'grid grid-cols-[23%_77%] gap-4 items-start'}
          >
            <h2
              className={`font-bold uppercase tracking-wider ${useSingle ? 'mb-1.5' : 'pt-0.5'}`}
              style={{ fontSize: `${ds.headingSize - 1}pt`, color: ds.primaryColor }}
            >
              {sec.title}
            </h2>
            <div>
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
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

/** 20. Professional Minimalist (ATS-Friendly) */
export const ProfessionalMinimalistTemplate: React.FC<ResumeTemplateProps> = ({ resume }) => {
  const ds = resume.designSettings;
  const p = resume.personalInfo;
  const contacts = getContactParts(resume);
  const visible = resume.sectionOrder.filter((s) => sectionHasContent(resume, s));

  return (
    <div style={{ fontFamily: getFontStack(ds.fontFamily), padding: `${ds.pageMargin}mm`, color: ds.textColor }}>
      <header className="mb-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="font-bold tracking-tight" style={{ fontSize: `${ds.headingSize + 8}pt`, color: ds.primaryColor }}>
            {p.fullName || 'Your Full Name'}
          </h1>
          {p.jobTitle && (
            <span className="font-medium text-slate-600" style={{ fontSize: `${ds.fontSize + 1}pt` }}>
              {p.jobTitle}
            </span>
          )}
        </div>
        {contacts.length > 0 && (
          <div className="mt-1.5 pt-1.5 border-t border-slate-200 text-slate-600 flex flex-wrap gap-x-3 gap-y-0.5" style={{ fontSize: `${ds.fontSize - 0.8}pt` }}>
            {contacts.map((c, i) => (
              <span key={i}>{c}</span>
            ))}
          </div>
        )}
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: `${ds.sectionSpacing}px` }}>
        {visible.map((sec) => (
          <section key={sec.id} className="pt-2 border-t border-slate-200">
            <h2
              className="font-bold uppercase tracking-widest mb-2"
              style={{ fontSize: `${ds.headingSize - 1}pt`, color: ds.primaryColor }}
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
    </div>
  );
};

/** 7. Graduate Starter (ATS-Friendly, prioritizes Education & Projects cleanly) */
export const GraduateStarterTemplate: React.FC<ResumeTemplateProps> = ({ resume }) => {
  const ds = resume.designSettings;
  const p = resume.personalInfo;
  const contacts = getContactParts(resume);
  const visibleRaw = resume.sectionOrder.filter((s) => sectionHasContent(resume, s));
  // If user has not customized away from default, keep Education prominent right after Summary
  const priorityOrder = ['summary', 'education', 'projects', 'skills', 'experience'];
  const visible = [...visibleRaw].sort((a, b) => {
    const ia = priorityOrder.indexOf(a.key);
    const ib = priorityOrder.indexOf(b.key);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return 0;
  });

  return (
    <div style={{ fontFamily: getFontStack(ds.fontFamily), padding: `${ds.pageMargin}mm`, color: ds.textColor }}>
      <header className="pb-3 mb-4 border-b-2" style={{ borderColor: ds.accentColor }}>
        <h1 className="font-bold" style={{ fontSize: `${ds.headingSize + 8}pt`, color: ds.primaryColor }}>
          {p.fullName || 'Your Full Name'}
        </h1>
        {p.jobTitle && (
          <div className="font-medium mt-0.5" style={{ fontSize: `${ds.fontSize + 1}pt`, color: ds.accentColor }}>
            {p.jobTitle}
          </div>
        )}
        {contacts.length > 0 && (
          <div className="mt-1.5 text-slate-600 flex flex-wrap gap-x-3 gap-y-0.5" style={{ fontSize: `${ds.fontSize - 0.7}pt` }}>
            {contacts.map((c, i) => (
              <span key={i}>{c}</span>
            ))}
          </div>
        )}
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: `${ds.sectionSpacing}px` }}>
        {visible.map((sec) => (
          <section key={sec.id}>
            <h2
              className="font-bold uppercase tracking-wide pb-0.5 mb-2 border-b border-slate-200"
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
    </div>
  );
};
