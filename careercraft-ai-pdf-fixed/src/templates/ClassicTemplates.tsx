import React from 'react';
import {
  getContactParts,
  getFontStack,
  type ResumeTemplateProps,
  SectionBody,
  sectionHasContent,
} from './shared/templateHelpers';

/** 2. Classic Corporate (ATS-Friendly) */
export const ClassicCorporateTemplate: React.FC<ResumeTemplateProps> = ({ resume }) => {
  const ds = resume.designSettings;
  const p = resume.personalInfo;
  const contacts = getContactParts(resume);
  const visible = resume.sectionOrder.filter((s) => sectionHasContent(resume, s));

  return (
    <div style={{ fontFamily: getFontStack(ds.fontFamily), padding: `${ds.pageMargin}mm`, color: ds.textColor }}>
      <header className="text-center pb-3 mb-4" style={{ borderBottom: `1.5px solid ${ds.primaryColor}` }}>
        <h1 className="font-bold tracking-tight" style={{ fontSize: `${ds.headingSize + 9}pt`, color: ds.primaryColor }}>
          {p.fullName || 'Your Full Name'}
        </h1>
        {p.jobTitle && (
          <div className="font-medium mt-0.5 text-slate-700" style={{ fontSize: `${ds.fontSize + 1.5}pt` }}>
            {p.jobTitle}
          </div>
        )}
        {contacts.length > 0 && (
          <div className="mt-1.5 text-slate-600" style={{ fontSize: `${ds.fontSize - 0.7}pt` }}>
            {contacts.join('  |  ')}
          </div>
        )}
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: `${ds.sectionSpacing}px` }}>
        {visible.map((sec) => (
          <section key={sec.id}>
            <h2
              className="font-bold uppercase tracking-wide pb-1 mb-2"
              style={{
                fontSize: `${ds.headingSize}pt`,
                color: ds.primaryColor,
                borderBottom: `1px solid ${ds.primaryColor}`,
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

/** 6. Simple ATS (Strict ATS-Friendly Single Column) */
export const SimpleAtsTemplate: React.FC<ResumeTemplateProps> = ({ resume }) => {
  const ds = resume.designSettings;
  const p = resume.personalInfo;
  const contacts = getContactParts(resume);
  const visible = resume.sectionOrder.filter((s) => sectionHasContent(resume, s));

  return (
    <div style={{ fontFamily: getFontStack(ds.fontFamily), padding: `${ds.pageMargin}mm`, color: '#111827' }}>
      <header className="mb-4">
        <h1 className="font-bold" style={{ fontSize: `${ds.headingSize + 8}pt`, color: '#000000' }}>
          {p.fullName || 'Your Full Name'}
        </h1>
        {p.jobTitle && (
          <div className="font-medium text-slate-800" style={{ fontSize: `${ds.fontSize + 1}pt` }}>
            {p.jobTitle}
          </div>
        )}
        {contacts.length > 0 && (
          <div className="mt-1 text-slate-700" style={{ fontSize: `${ds.fontSize - 0.5}pt` }}>
            {contacts.join(' · ')}
          </div>
        )}
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: `${ds.sectionSpacing}px` }}>
        {visible.map((sec) => (
          <section key={sec.id}>
            <h2
              className="font-bold uppercase pb-0.5 mb-1.5 border-b border-black"
              style={{ fontSize: `${ds.headingSize}pt`, color: '#000000' }}
            >
              {sec.title}
            </h2>
            <SectionBody
              resume={resume}
              section={sec}
              options={{
                primaryColor: '#000000',
                accentColor: '#111827',
                textColor: '#111827',
                mutedColor: '#374151',
                fontSizePt: ds.fontSize,
                lineHeight: ds.lineHeight,
                skillDisplay: 'list',
              }}
            />
          </section>
        ))}
      </div>
    </div>
  );
};

/** 9. Business Professional (ATS-Friendly) */
export const BusinessProfessionalTemplate: React.FC<ResumeTemplateProps> = ({ resume }) => {
  const ds = resume.designSettings;
  const p = resume.personalInfo;
  const contacts = getContactParts(resume);
  const visible = resume.sectionOrder.filter((s) => sectionHasContent(resume, s));

  return (
    <div style={{ fontFamily: getFontStack(ds.fontFamily), padding: `${ds.pageMargin}mm`, color: ds.textColor }}>
      <header className="pb-3 mb-4 flex flex-wrap items-end justify-between gap-3 border-b-2" style={{ borderColor: ds.primaryColor }}>
        <div>
          <h1 className="font-bold tracking-tight" style={{ fontSize: `${ds.headingSize + 9}pt`, color: ds.primaryColor }}>
            {p.fullName || 'Your Full Name'}
          </h1>
          {p.jobTitle && (
            <div className="font-semibold mt-0.5" style={{ fontSize: `${ds.fontSize + 1.5}pt`, color: ds.accentColor }}>
              {p.jobTitle}
            </div>
          )}
        </div>
        <div className="text-right text-slate-600 space-y-0.5" style={{ fontSize: `${ds.fontSize - 0.8}pt` }}>
          {contacts.slice(0, 3).map((c, i) => (
            <div key={i}>{c}</div>
          ))}
          {contacts.length > 3 && <div>{contacts.slice(3).join(' · ')}</div>}
        </div>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: `${ds.sectionSpacing}px` }}>
        {visible.map((sec) => (
          <section key={sec.id}>
            <h2
              className="font-bold uppercase tracking-wider px-2 py-1 mb-2"
              style={{
                fontSize: `${ds.headingSize - 0.5}pt`,
                color: ds.primaryColor,
                backgroundColor: '#F1F5F9',
                borderBottom: `1.5px solid ${ds.primaryColor}`,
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

/** 10. Elegant Classic */
export const ElegantClassicTemplate: React.FC<ResumeTemplateProps> = ({ resume }) => {
  const ds = resume.designSettings;
  const p = resume.personalInfo;
  const contacts = getContactParts(resume);
  const visible = resume.sectionOrder.filter((s) => sectionHasContent(resume, s));

  return (
    <div
      style={{
        fontFamily: ds.fontFamily === 'Plus Jakarta Sans' ? "'Source Serif 4', Georgia, serif" : getFontStack(ds.fontFamily),
        padding: `${ds.pageMargin}mm`,
        color: ds.textColor,
      }}
    >
      <header className="text-center pb-4 mb-5 border-b border-double border-slate-400">
        <h1 className="font-bold tracking-normal" style={{ fontSize: `${ds.headingSize + 10}pt`, color: ds.primaryColor }}>
          {p.fullName || 'Your Full Name'}
        </h1>
        {p.jobTitle && (
          <div className="italic mt-0.5 text-slate-600" style={{ fontSize: `${ds.fontSize + 1.5}pt` }}>
            {p.jobTitle}
          </div>
        )}
        {contacts.length > 0 && (
          <div className="mt-2 text-slate-600" style={{ fontSize: `${ds.fontSize - 0.8}pt` }}>
            {contacts.join('  •  ')}
          </div>
        )}
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: `${ds.sectionSpacing}px` }}>
        {visible.map((sec) => (
          <section key={sec.id}>
            <div className="flex items-center gap-3 mb-2">
              <h2
                className="font-bold tracking-wide uppercase shrink-0"
                style={{ fontSize: `${ds.headingSize - 0.5}pt`, color: ds.primaryColor }}
              >
                {sec.title}
              </h2>
              <div className="h-px flex-1 bg-slate-300" />
            </div>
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

/** 17. Traditional Black (ATS-Friendly) */
export const TraditionalBlackTemplate: React.FC<ResumeTemplateProps> = ({ resume }) => {
  const ds = resume.designSettings;
  const p = resume.personalInfo;
  const contacts = getContactParts(resume);
  const visible = resume.sectionOrder.filter((s) => sectionHasContent(resume, s));

  return (
    <div style={{ fontFamily: getFontStack(ds.fontFamily), padding: `${ds.pageMargin}mm`, color: '#000000' }}>
      <header className="pb-2.5 mb-4 border-b-2 border-black">
        <h1 className="font-bold uppercase tracking-wide" style={{ fontSize: `${ds.headingSize + 8}pt`, color: '#000000' }}>
          {p.fullName || 'Your Full Name'}
        </h1>
        <div className="flex flex-wrap items-center justify-between gap-2 mt-1">
          {p.jobTitle && (
            <div className="font-semibold" style={{ fontSize: `${ds.fontSize + 1}pt` }}>
              {p.jobTitle}
            </div>
          )}
          {contacts.length > 0 && (
            <div className="text-neutral-700" style={{ fontSize: `${ds.fontSize - 0.8}pt` }}>
              {contacts.join(' | ')}
            </div>
          )}
        </div>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: `${ds.sectionSpacing}px` }}>
        {visible.map((sec) => (
          <section key={sec.id}>
            <h2
              className="font-bold uppercase tracking-wider pb-0.5 mb-1.5 border-b border-neutral-800"
              style={{ fontSize: `${ds.headingSize}pt`, color: '#000000' }}
            >
              {sec.title}
            </h2>
            <SectionBody
              resume={resume}
              section={sec}
              options={{
                primaryColor: '#000000',
                accentColor: '#171717',
                textColor: '#171717',
                mutedColor: '#404040',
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
