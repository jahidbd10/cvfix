import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useResumeStore } from '../store/resumeStore';

const inputClass =
  'w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700';

type SubTab =
  | 'languages'
  | 'awards'
  | 'volunteer'
  | 'publications'
  | 'courses'
  | 'interests'
  | 'references'
  | 'custom';

export const AdditionalSections: React.FC = () => {
  const resume = useResumeStore((s) => s.getActiveResume());
  const store = useResumeStore();
  const [subTab, setSubTab] = useState<SubTab>('languages');
  const [interestDraft, setInterestDraft] = useState('');
  const [customTitleDraft, setCustomTitleDraft] = useState('');

  const ensureVisible = (key: string) => {
    const sec = resume.sectionOrder.find((s) => s.key === key);
    if (sec && !sec.visible) {
      store.toggleSectionVisibility(sec.id);
    }
  };

  const tabs: Array<{ id: SubTab; label: string; count: number }> = [
    { id: 'languages', label: 'Languages', count: resume.languages.length },
    { id: 'awards', label: 'Awards', count: resume.awards.length },
    { id: 'volunteer', label: 'Volunteer', count: resume.volunteer.length },
    { id: 'publications', label: 'Publications', count: resume.publications.length },
    { id: 'courses', label: 'Courses', count: resume.courses.length },
    { id: 'interests', label: 'Interests', count: resume.interests.length },
    { id: 'references', label: 'References', count: resume.references.length },
    { id: 'custom', label: 'Custom', count: resume.customSections.length },
  ];

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-base font-semibold text-slate-900">Additional Sections</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Adding entries automatically enables the corresponding section on your resume.
        </p>
      </div>

      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 rounded-lg">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSubTab(t.id)}
            className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              subTab === t.id
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.label}
            {t.count > 0 ? ` (${t.count})` : ''}
          </button>
        ))}
      </div>

      {/* Languages */}
      {subTab === 'languages' && (
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => {
              ensureVisible('languages');
              store.addLanguage();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#163859] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Language</span>
          </button>
          {resume.languages.map((lang) => (
            <div key={lang.id} className="grid grid-cols-[1fr_1fr_auto] gap-2 items-center">
              <input
                type="text"
                value={lang.name}
                onChange={(e) => store.updateLanguage(lang.id, { name: e.target.value })}
                placeholder="Language (e.g. Spanish)"
                className={inputClass}
              />
              <input
                type="text"
                value={lang.proficiency}
                onChange={(e) => store.updateLanguage(lang.id, { proficiency: e.target.value })}
                placeholder="Proficiency (e.g. Native, Fluent)"
                className={inputClass}
              />
              <button
                type="button"
                onClick={() => store.deleteLanguage(lang.id)}
                aria-label="Delete language"
                className="p-2 text-slate-400 hover:text-red-600 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Awards */}
      {subTab === 'awards' && (
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => {
              ensureVisible('awards');
              store.addAward();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#163859] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Award</span>
          </button>
          {resume.awards.map((awd) => (
            <div key={awd.id} className="p-3.5 border border-slate-200 rounded-xl space-y-2.5 bg-white">
              <div className="flex justify-between items-center gap-2">
                <input
                  type="text"
                  value={awd.title}
                  onChange={(e) => store.updateAward(awd.id, { title: e.target.value })}
                  placeholder="Award Title"
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={() => store.deleteAward(awd.id)}
                  aria-label="Delete award"
                  className="p-2 text-slate-400 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={awd.issuer}
                  onChange={(e) => store.updateAward(awd.id, { issuer: e.target.value })}
                  placeholder="Issuing Organization"
                  className={inputClass}
                />
                <input
                  type="text"
                  value={awd.date}
                  onChange={(e) => store.updateAward(awd.id, { date: e.target.value })}
                  placeholder="Date"
                  className={inputClass}
                />
              </div>
              <textarea
                rows={2}
                value={awd.description}
                onChange={(e) => store.updateAward(awd.id, { description: e.target.value })}
                placeholder="Brief context..."
                className={inputClass}
              />
            </div>
          ))}
        </div>
      )}

      {/* Volunteer */}
      {subTab === 'volunteer' && (
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => {
              ensureVisible('volunteer');
              store.addVolunteer();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#163859] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Volunteer Experience</span>
          </button>
          {resume.volunteer.map((vol) => (
            <div key={vol.id} className="p-3.5 border border-slate-200 rounded-xl space-y-2.5 bg-white">
              <div className="flex justify-between items-center gap-2">
                <input
                  type="text"
                  value={vol.role}
                  onChange={(e) => store.updateVolunteer(vol.id, { role: e.target.value })}
                  placeholder="Volunteer Role"
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={() => store.deleteVolunteer(vol.id)}
                  aria-label="Delete volunteer entry"
                  className="p-2 text-slate-400 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="text"
                  value={vol.organization}
                  onChange={(e) => store.updateVolunteer(vol.id, { organization: e.target.value })}
                  placeholder="Organization"
                  className={inputClass}
                />
                <input
                  type="text"
                  value={vol.startDate}
                  onChange={(e) => store.updateVolunteer(vol.id, { startDate: e.target.value })}
                  placeholder="Start Date"
                  className={inputClass}
                />
                <input
                  type="text"
                  value={vol.endDate}
                  onChange={(e) => store.updateVolunteer(vol.id, { endDate: e.target.value })}
                  placeholder="End Date"
                  className={inputClass}
                />
              </div>
              <textarea
                rows={2}
                value={vol.description}
                onChange={(e) => store.updateVolunteer(vol.id, { description: e.target.value })}
                placeholder="Responsibilities & impact..."
                className={inputClass}
              />
            </div>
          ))}
        </div>
      )}

      {/* Publications */}
      {subTab === 'publications' && (
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => {
              ensureVisible('publications');
              store.addPublication();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#163859] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Publication</span>
          </button>
          {resume.publications.map((pub) => (
            <div key={pub.id} className="p-3.5 border border-slate-200 rounded-xl space-y-2.5 bg-white">
              <div className="flex justify-between items-center gap-2">
                <input
                  type="text"
                  value={pub.title}
                  onChange={(e) => store.updatePublication(pub.id, { title: e.target.value })}
                  placeholder="Publication Title"
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={() => store.deletePublication(pub.id)}
                  aria-label="Delete publication"
                  className="p-2 text-slate-400 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="text"
                  value={pub.publisher}
                  onChange={(e) => store.updatePublication(pub.id, { publisher: e.target.value })}
                  placeholder="Journal / Publisher"
                  className={inputClass}
                />
                <input
                  type="text"
                  value={pub.date}
                  onChange={(e) => store.updatePublication(pub.id, { date: e.target.value })}
                  placeholder="Date"
                  className={inputClass}
                />
                <input
                  type="text"
                  value={pub.url}
                  onChange={(e) => store.updatePublication(pub.id, { url: e.target.value })}
                  placeholder="URL / DOI"
                  className={inputClass}
                />
              </div>
              <textarea
                rows={2}
                value={pub.summary}
                onChange={(e) => store.updatePublication(pub.id, { summary: e.target.value })}
                placeholder="Brief summary..."
                className={inputClass}
              />
            </div>
          ))}
        </div>
      )}

      {/* Courses */}
      {subTab === 'courses' && (
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => {
              ensureVisible('courses');
              store.addCourse();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#163859] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Course</span>
          </button>
          {resume.courses.map((crs) => (
            <div key={crs.id} className="grid grid-cols-[1fr_1fr_110px_auto] gap-2 items-center">
              <input
                type="text"
                value={crs.title}
                onChange={(e) => store.updateCourse(crs.id, { title: e.target.value })}
                placeholder="Course Title"
                className={inputClass}
              />
              <input
                type="text"
                value={crs.provider}
                onChange={(e) => store.updateCourse(crs.id, { provider: e.target.value })}
                placeholder="Provider"
                className={inputClass}
              />
              <input
                type="text"
                value={crs.completionDate}
                onChange={(e) => store.updateCourse(crs.id, { completionDate: e.target.value })}
                placeholder="Year"
                className={inputClass}
              />
              <button
                type="button"
                onClick={() => store.deleteCourse(crs.id)}
                aria-label="Delete course"
                className="p-2 text-slate-400 hover:text-red-600 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Interests */}
      {subTab === 'interests' && (
        <div className="space-y-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!interestDraft.trim()) return;
              ensureVisible('interests');
              store.addInterest(interestDraft);
              setInterestDraft('');
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={interestDraft}
              onChange={(e) => setInterestDraft(e.target.value)}
              placeholder="e.g. Marathon Running, Open Source Mentoring"
              className={inputClass}
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#163859] whitespace-nowrap cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </form>
          <div className="space-y-1.5">
            {resume.interests.map((it) => (
              <div
                key={it.id}
                className="flex items-center justify-between px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm"
              >
                <span>{it.name}</span>
                <button
                  type="button"
                  onClick={() => store.deleteInterest(it.id)}
                  aria-label="Remove interest"
                  className="text-slate-400 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* References */}
      {subTab === 'references' && (
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => {
              ensureVisible('references');
              store.addReference();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#163859] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Reference</span>
          </button>
          {resume.references.map((rf) => (
            <div key={rf.id} className="p-3.5 border border-slate-200 rounded-xl space-y-2.5 bg-white">
              <div className="flex justify-between items-center gap-2">
                <input
                  type="text"
                  value={rf.name}
                  onChange={(e) => store.updateReference(rf.id, { name: e.target.value })}
                  placeholder="Reference Full Name"
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={() => store.deleteReference(rf.id)}
                  aria-label="Delete reference"
                  className="p-2 text-slate-400 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={rf.title}
                  onChange={(e) => store.updateReference(rf.id, { title: e.target.value })}
                  placeholder="Job Title"
                  className={inputClass}
                />
                <input
                  type="text"
                  value={rf.company}
                  onChange={(e) => store.updateReference(rf.id, { company: e.target.value })}
                  placeholder="Company"
                  className={inputClass}
                />
                <input
                  type="email"
                  value={rf.email}
                  onChange={(e) => store.updateReference(rf.id, { email: e.target.value })}
                  placeholder="Email"
                  className={inputClass}
                />
                <input
                  type="tel"
                  value={rf.phone}
                  onChange={(e) => store.updateReference(rf.id, { phone: e.target.value })}
                  placeholder="Phone"
                  className={inputClass}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Custom Sections */}
      {subTab === 'custom' && (
        <div className="space-y-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!customTitleDraft.trim()) return;
              store.addCustomSection(customTitleDraft);
              setCustomTitleDraft('');
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={customTitleDraft}
              onChange={(e) => setCustomTitleDraft(e.target.value)}
              placeholder="New Custom Section Title (e.g. Speaking Engagements)"
              className={inputClass}
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#163859] whitespace-nowrap cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Create Section</span>
            </button>
          </form>

          {resume.customSections.map((cs) => (
            <div key={cs.id} className="p-4 border border-slate-200 rounded-xl space-y-3 bg-white">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200">
                <h3 className="text-sm font-semibold text-slate-900">{cs.title}</h3>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => store.addCustomSectionEntry(cs.id)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Item</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => store.removeCustomSection(cs.id)}
                    aria-label="Remove custom section"
                    className="p-1 text-slate-400 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              {cs.items.map((item) => (
                <div key={item.id} className="space-y-2 pt-1">
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) =>
                        store.updateCustomSectionEntry(cs.id, item.id, { title: e.target.value })
                      }
                      placeholder="Item Title"
                      className={inputClass}
                    />
                    <input
                      type="text"
                      value={item.subtitle}
                      onChange={(e) =>
                        store.updateCustomSectionEntry(cs.id, item.id, { subtitle: e.target.value })
                      }
                      placeholder="Subtitle / Org"
                      className={inputClass}
                    />
                    <div className="flex gap-1">
                      <input
                        type="text"
                        value={item.date}
                        onChange={(e) =>
                          store.updateCustomSectionEntry(cs.id, item.id, { date: e.target.value })
                        }
                        placeholder="Date"
                        className={inputClass}
                      />
                      <button
                        type="button"
                        onClick={() => store.deleteCustomSectionEntry(cs.id, item.id)}
                        aria-label="Delete item"
                        className="p-2 text-slate-400 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    value={item.description}
                    onChange={(e) =>
                      store.updateCustomSectionEntry(cs.id, item.id, { description: e.target.value })
                    }
                    placeholder="Description..."
                    className={inputClass}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
