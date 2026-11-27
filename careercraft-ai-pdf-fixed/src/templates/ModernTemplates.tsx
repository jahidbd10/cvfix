import React from 'react';
import {
  getContactParts,
  getFontStack,
  ProfileAvatar,
  type ResumeTemplateProps,
  SectionBody,
  sectionHasContent,
} from './shared/templateHelpers';

const SIDEBAR_KEYS = new Set(['skills', 'languages', 'certifications', 'interests', 'courses']);

/** 1. Modern Professional */
export const ModernProfessionalTemplate: React.FC<ResumeTemplateProps> = ({ resume }) => {
  const ds = resume.designSettings;
  const p = resume.personalInfo;
  const contacts = getContactParts(resume);
  const visible = resume.sectionOrder.filter((s) => sectionHasContent(resume, s));
  const useSingle = ds.pageLayout === 'single-column';
  const mainSections = useSingle ? visible : visible.filter((s) => !SIDEBAR_KEYS.has(s.key));
  const sideSections = useSingle ? [] : visible.filter((s) => SIDEBAR_KEYS.has(s.key));

  return (
    <div
      style={{
        fontFamily: getFontStack(ds.fontFamily),
        padding: `${ds.pageMargin}mm`,
        color: ds.textColor,
      }}
    >
      <header
        className="flex items-center justify-between gap-4 pb-3.5 mb-4"
        style={{ borderBottom: `2px solid ${ds.primaryColor}` }}
      >
        <div className="min-w-0">
          <h1
            className="font-bold tracking-tight leading-tight"
            style={{ fontSize: `${ds.headingSize + 9}pt`, color: ds.primaryColor }}
          >
            {p.fullName || 'Your Full Name'}
          </h1>
          {p.jobTitle && (
            <div
              className="font-medium mt-0.5"
              style={{ fontSize: `${ds.fontSize + 2}pt`, color: ds.accentColor }}
            >
              {p.jobTitle}
            </div>
          )}
          {contacts.length > 0 && (
            <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-2 text-slate-600" style={{ fontSize: `${ds.fontSize - 1}pt` }}>
              {contacts.map((c, i) => (
                <span key={i}>{c}</span>
              ))}
            </div>
          )}
        </div>
        <ProfileAvatar photoUrl={p.photoUrl} fullName={p.fullName} sizePx={68} borderColor={ds.accentColor} />
      </header>

      <div className={useSingle ? 'space-y-4' : 'grid grid-cols-[1fr_32%] gap-6'}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: `${ds.sectionSpacing}px` }}>
          {mainSections.map((sec) => (
            <section key={sec.id}>
              <h2
                className="font-bold uppercase tracking-wider pb-1 mb-2"
                style={{
                  fontSize: `${ds.headingSize}pt`,
                  color: ds.primaryColor,
                  borderBottom: `1px solid #E2E8F0`,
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

        {!useSingle && sideSections.length > 0 && (
          <aside
            className="pl-4"
            style={{
              borderLeft: '1px solid #E2E8F0',
              display: 'flex',
              flexDirection: 'column',
              gap: `${ds.sectionSpacing}px`,
            }}
          >
            {sideSections.map((sec) => (
              <section key={sec.id}>
                <h2
                  className="font-bold uppercase tracking-wider pb-1 mb-2"
                  style={{
                    fontSize: `${ds.headingSize - 0.5}pt`,
                    color: ds.accentColor,
                    borderBottom: `1px solid #E2E8F0`,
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
                    fontSizePt: ds.fontSize - 0.3,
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

/** 5. Modern Two Column */
export const ModernTwoColumnTemplate: React.FC<ResumeTemplateProps> = ({ resume }) => {
  const ds = resume.designSettings;
  const p = resume.personalInfo;
  const contacts = getContactParts(resume);
  const visible = resume.sectionOrder.filter((s) => sectionHasContent(resume, s));
  const useSingle = ds.pageLayout === 'single-column';
  const sideSections = useSingle ? [] : visible.filter((s) => SIDEBAR_KEYS.has(s.key));
  const mainSections = useSingle ? visible : visible.filter((s) => !SIDEBAR_KEYS.has(s.key));

  return (
    <div
      className="min-h-full"
      style={{
        fontFamily: getFontStack(ds.fontFamily),
        color: ds.textColor,
      }}
    >
      <div className={useSingle ? '' : 'grid grid-cols-[33%_67%] min-h-[296mm]'}>
        {!useSingle && (
          <aside
            style={{
              backgroundColor: '#F1F5F9',
              padding: `${ds.pageMargin}mm ${Math.max(ds.pageMargin - 3, 10)}mm`,
              borderRight: '1px solid #E2E8F0',
            }}
          >
            {p.photoUrl && (
              <div className="mb-4 flex justify-center">
                <ProfileAvatar photoUrl={p.photoUrl} fullName={p.fullName} sizePx={84} borderColor={ds.primaryColor} />
              </div>
            )}
            <div className="mb-5">
              <h1
                className="font-bold leading-tight"
                style={{ fontSize: `${ds.headingSize + 6}pt`, color: ds.primaryColor }}
              >
                {p.fullName || 'Your Full Name'}
              </h1>
              {p.jobTitle && (
                <div className="font-medium mt-1" style={{ fontSize: `${ds.fontSize + 0.8}pt`, color: ds.accentColor }}>
                  {p.jobTitle}
                </div>
              )}
            </div>

            {contacts.length > 0 && (
              <div className="mb-5 space-y-1 text-slate-700" style={{ fontSize: `${ds.fontSize - 0.8}pt` }}>
                <div
                  className="font-bold uppercase tracking-wider mb-1.5 pb-1"
                  style={{
                    fontSize: `${ds.headingSize - 1}pt`,
                    color: ds.primaryColor,
                    borderBottom: `1px solid #CBD5E1`,
                  }}
                >
                  Contact
                </div>
                {contacts.map((c, i) => (
                  <div key={i} className="break-words">
                    {c}
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: `${ds.sectionSpacing}px` }}>
              {sideSections.map((sec) => (
                <section key={sec.id}>
                  <h2
                    className="font-bold uppercase tracking-wider pb-1 mb-2"
                    style={{
                      fontSize: `${ds.headingSize - 0.8}pt`,
                      color: ds.primaryColor,
                      borderBottom: `1px solid #CBD5E1`,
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
                      fontSizePt: ds.fontSize - 0.4,
                      lineHeight: ds.lineHeight,
                    }}
                  />
                </section>
              ))}
            </div>
          </aside>
        )}

        <main style={{ padding: `${ds.pageMargin}mm` }}>
          {useSingle && (
            <header className="pb-3 mb-4 border-b border-slate-200">
              <h1 className="font-bold" style={{ fontSize: `${ds.headingSize + 8}pt`, color: ds.primaryColor }}>
                {p.fullName || 'Your Full Name'}
              </h1>
              {p.jobTitle && <div style={{ color: ds.accentColor }}>{p.jobTitle}</div>}
              <div className="flex flex-wrap gap-3 mt-1 text-slate-600" style={{ fontSize: `${ds.fontSize - 0.8}pt` }}>
                {contacts.map((c, i) => <span key={i}>{c}</span>)}
              </div>
            </header>
          )}
          <div style={{ display: 'flex', flexDirection: 'column', gap: `${ds.sectionSpacing}px` }}>
            {mainSections.map((sec) => (
              <section key={sec.id}>
                <h2
                  className="font-bold uppercase tracking-wider pb-1 mb-2"
                  style={{
                    fontSize: `${ds.headingSize}pt`,
                    color: ds.primaryColor,
                    borderBottom: `1.5px solid ${ds.accentColor}`,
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
        </main>
      </div>
    </div>
  );
};

/** 18. Modern Sidebar (Dark Navy Sidebar) */
export const ModernSidebarTemplate: React.FC<ResumeTemplateProps> = ({ resume }) => {
  const ds = resume.designSettings;
  const p = resume.personalInfo;
  const contacts = getContactParts(resume);
  const visible = resume.sectionOrder.filter((s) => sectionHasContent(resume, s));
  const useSingle = ds.pageLayout === 'single-column';
  const sideSections = useSingle ? [] : visible.filter((s) => SIDEBAR_KEYS.has(s.key));
  const mainSections = useSingle ? visible : visible.filter((s) => !SIDEBAR_KEYS.has(s.key));

  return (
    <div style={{ fontFamily: getFontStack(ds.fontFamily), color: ds.textColor }}>
      <div className={useSingle ? '' : 'grid grid-cols-[34%_66%] min-h-[296mm]'}>
        {!useSingle && (
          <aside
            style={{
              backgroundColor: ds.primaryColor,
              color: '#FFFFFF',
              padding: `${ds.pageMargin}mm ${Math.max(ds.pageMargin - 3, 10)}mm`,
            }}
          >
            {p.photoUrl && (
              <div className="mb-4">
                <ProfileAvatar photoUrl={p.photoUrl} fullName={p.fullName} sizePx={78} borderColor="rgba(255,255,255,0.4)" />
              </div>
            )}
            <h1 className="font-bold leading-tight text-white" style={{ fontSize: `${ds.headingSize + 6}pt` }}>
              {p.fullName || 'Your Full Name'}
            </h1>
            {p.jobTitle && (
              <div className="mt-1 font-medium text-blue-200" style={{ fontSize: `${ds.fontSize + 0.5}pt` }}>
                {p.jobTitle}
              </div>
            )}

            {contacts.length > 0 && (
              <div className="mt-5 mb-5 space-y-1 text-slate-200" style={{ fontSize: `${ds.fontSize - 0.8}pt` }}>
                <div className="uppercase tracking-wider font-semibold text-blue-200 pb-1 mb-1.5 border-b border-white/20" style={{ fontSize: `${ds.headingSize - 1.2}pt` }}>
                  Contact
                </div>
                {contacts.map((c, i) => (
                  <div key={i} className="break-words">
                    {c}
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: `${ds.sectionSpacing}px` }}>
              {sideSections.map((sec) => (
                <section key={sec.id}>
                  <h2
                    className="font-semibold uppercase tracking-wider text-blue-200 pb-1 mb-2 border-b border-white/20"
                    style={{ fontSize: `${ds.headingSize - 1}pt` }}
                  >
                    {sec.title}
                  </h2>
                  <SectionBody
                    resume={resume}
                    section={sec}
                    options={{
                      primaryColor: '#FFFFFF',
                      accentColor: '#93C5FD',
                      textColor: '#F8FAFC',
                      fontSizePt: ds.fontSize - 0.4,
                      lineHeight: ds.lineHeight,
                      darkBackground: true,
                    }}
                  />
                </section>
              ))}
            </div>
          </aside>
        )}

        <main style={{ padding: `${ds.pageMargin}mm` }}>
          {useSingle && (
            <header className="p-4 mb-4 rounded text-white" style={{ backgroundColor: ds.primaryColor }}>
              <h1 className="font-bold" style={{ fontSize: `${ds.headingSize + 8}pt` }}>{p.fullName || 'Your Full Name'}</h1>
              {p.jobTitle && <div className="text-blue-200">{p.jobTitle}</div>}
              <div className="flex flex-wrap gap-3 mt-1.5 text-slate-200" style={{ fontSize: `${ds.fontSize - 0.8}pt` }}>
                {contacts.map((c, i) => <span key={i}>{c}</span>)}
              </div>
            </header>
          )}
          <div style={{ display: 'flex', flexDirection: 'column', gap: `${ds.sectionSpacing}px` }}>
            {mainSections.map((sec) => (
              <section key={sec.id}>
                <h2
                  className="font-bold uppercase tracking-wider pb-1 mb-2"
                  style={{
                    fontSize: `${ds.headingSize}pt`,
                    color: ds.primaryColor,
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
        </main>
      </div>
    </div>
  );
};

/** 16. Contemporary Blue */
export const ContemporaryBlueTemplate: React.FC<ResumeTemplateProps> = ({ resume }) => {
  const ds = resume.designSettings;
  const p = resume.personalInfo;
  const contacts = getContactParts(resume);
  const visible = resume.sectionOrder.filter((s) => sectionHasContent(resume, s));
  const useSingle = ds.pageLayout === 'single-column';
  const mainSections = useSingle ? visible : visible.filter((s) => !SIDEBAR_KEYS.has(s.key));
  const sideSections = useSingle ? [] : visible.filter((s) => SIDEBAR_KEYS.has(s.key));

  return (
    <div style={{ fontFamily: getFontStack(ds.fontFamily), padding: `${ds.pageMargin}mm`, color: ds.textColor }}>
      <header className="mb-5 flex items-start justify-between gap-4">
        <div style={{ borderLeft: `4px solid ${ds.accentColor}`, paddingLeft: '12px' }}>
          <h1 className="font-extrabold tracking-tight" style={{ fontSize: `${ds.headingSize + 9}pt`, color: ds.primaryColor }}>
            {p.fullName || 'Your Full Name'}
          </h1>
          {p.jobTitle && (
            <div className="font-semibold mt-0.5" style={{ fontSize: `${ds.fontSize + 1.5}pt`, color: ds.accentColor }}>
              {p.jobTitle}
            </div>
          )}
          {contacts.length > 0 && (
            <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-2 text-slate-600" style={{ fontSize: `${ds.fontSize - 0.8}pt` }}>
              {contacts.map((c, i) => (
                <span key={i}>{c}</span>
              ))}
            </div>
          )}
        </div>
        <ProfileAvatar photoUrl={p.photoUrl} fullName={p.fullName} sizePx={66} roundedClass="rounded-lg" borderColor={ds.accentColor} />
      </header>

      <div className={useSingle ? 'space-y-4' : 'grid grid-cols-[1fr_31%] gap-6'}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: `${ds.sectionSpacing}px` }}>
          {mainSections.map((sec) => (
            <section key={sec.id}>
              <h2
                className="font-bold tracking-wide uppercase mb-2 flex items-center gap-2"
                style={{ fontSize: `${ds.headingSize}pt`, color: ds.accentColor }}
              >
                <span>{sec.title}</span>
                <span className="flex-1 h-px bg-slate-200" />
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
          <aside className="bg-slate-50/90 p-3.5 rounded-md border border-slate-200/80 self-start" style={{ display: 'flex', flexDirection: 'column', gap: `${ds.sectionSpacing}px` }}>
            {sideSections.map((sec) => (
              <section key={sec.id}>
                <h2 className="font-bold uppercase tracking-wide mb-1.5" style={{ fontSize: `${ds.headingSize - 0.8}pt`, color: ds.primaryColor }}>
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

/** 11. Compact Professional */
export const CompactProfessionalTemplate: React.FC<ResumeTemplateProps> = ({ resume }) => {
  const ds = resume.designSettings;
  const p = resume.personalInfo;
  const contacts = getContactParts(resume);
  const visible = resume.sectionOrder.filter((s) => sectionHasContent(resume, s));
  const useSingle = ds.pageLayout === 'single-column';
  const mainSections = useSingle ? visible : visible.filter((s) => !SIDEBAR_KEYS.has(s.key));
  const sideSections = useSingle ? [] : visible.filter((s) => SIDEBAR_KEYS.has(s.key));
  const compactFont = Math.max(ds.fontSize - 0.6, 8.5);
  const compactSpacing = Math.max(ds.sectionSpacing - 4, 8);

  return (
    <div style={{ fontFamily: getFontStack(ds.fontFamily), padding: `${Math.max(ds.pageMargin - 3, 10)}mm`, color: ds.textColor }}>
      <header className="pb-2.5 mb-3 flex flex-wrap items-baseline justify-between gap-2 border-b-2" style={{ borderColor: ds.primaryColor }}>
        <div>
          <h1 className="font-bold" style={{ fontSize: `${ds.headingSize + 6}pt`, color: ds.primaryColor }}>
            {p.fullName || 'Your Full Name'}
          </h1>
          {p.jobTitle && (
            <span className="font-medium text-slate-600 ml-2" style={{ fontSize: `${ds.fontSize + 0.5}pt` }}>
              {p.jobTitle}
            </span>
          )}
        </div>
        <div className="text-right text-slate-600" style={{ fontSize: `${compactFont - 0.5}pt` }}>
          {contacts.slice(0, 4).join(' · ')}
        </div>
      </header>

      <div className={useSingle ? 'space-y-3' : 'grid grid-cols-[1fr_29%] gap-4'}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: `${compactSpacing}px` }}>
          {mainSections.map((sec) => (
            <section key={sec.id}>
              <h2
                className="font-bold uppercase tracking-wider mb-1 pb-0.5 border-b border-slate-200"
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
                  fontSizePt: compactFont,
                  lineHeight: Math.max(ds.lineHeight - 0.08, 1.25),
                  compact: true,
                }}
              />
            </section>
          ))}
        </div>

        {!useSingle && sideSections.length > 0 && (
          <aside style={{ display: 'flex', flexDirection: 'column', gap: `${compactSpacing}px` }}>
            {sideSections.map((sec) => (
              <section key={sec.id}>
                <h2
                  className="font-bold uppercase tracking-wider mb-1 pb-0.5 border-b border-slate-200"
                  style={{ fontSize: `${ds.headingSize - 1.2}pt`, color: ds.accentColor }}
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
                    fontSizePt: compactFont - 0.3,
                    lineHeight: Math.max(ds.lineHeight - 0.08, 1.25),
                    compact: true,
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
