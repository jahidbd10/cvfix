import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Download,
  FileText,
  HardDrive,
  LayoutTemplate,
  Palette,
  ShieldCheck,
  Sliders,
  UserX,
} from 'lucide-react';
import { createSampleResume } from '../data/sampleResume';
import { TEMPLATE_REGISTRY, ResumeTemplateRenderer } from '../templates/TemplateRegistry';
import { TemplateCard } from '../components/TemplateCard';
import { TemplatePreviewModal } from '../components/TemplatePreviewModal';
import { useResumeStore } from '../store/resumeStore';
import type { TemplateId, TemplateMetadata } from '../types/resume';

const HERO_PREVIEW_IDS: TemplateId[] = [
  'modern-professional',
  'classic-corporate',
  'executive-elite',
];

const POPULAR_TEMPLATE_IDS: TemplateId[] = [
  'modern-professional',
  'classic-corporate',
  'minimal-clean',
  'executive-elite',
  'modern-two-column',
  'simple-ats',
];

const FAQS = [
  {
    q: 'Is CareerCraft AI completely free to use?',
    a: 'Yes. Every template, editor feature, design setting, PDF export, and Word DOCX download is 100% free with no paywalls or hidden subscriptions.',
  },
  {
    q: 'Do I need to create an account or sign in?',
    a: 'No registration is required. Open the builder, enter your details, and download your resume right away.',
  },
  {
    q: 'Where is my resume information stored?',
    a: 'Your resume data is saved automatically in your own browser using LocalStorage. Nothing is uploaded to an external database or server, and you can export JSON backups anytime.',
  },
  {
    q: 'Can I switch templates after filling in my information?',
    a: 'Yes. Every template uses the same standardized resume structure, so you can switch across all 20 templates at any time without retyping a single word.',
  },
  {
    q: 'Are the PDFs selectable text or images?',
    a: 'CareerCraft AI generates real A4 vector PDF documents with selectable text, clean page margins, and multi-page support—not flat image screenshots.',
  },
  {
    q: 'Which templates work best with Applicant Tracking Systems (ATS)?',
    a: 'Templates marked ATS-Friendly use single-column layouts, standard headings, clear dates, and clean bullet formatting to improve machine readability. Because every employer configures ATS software differently, we recommend testing your final PDF when applying.',
  },
];

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const selectTemplate = useResumeStore((s) => s.selectTemplate);
  const [heroTemplateId, setHeroTemplateId] = useState<TemplateId>('modern-professional');
  const [previewModalTemplate, setPreviewModalTemplate] = useState<TemplateMetadata | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const heroResume = useMemo(() => {
    const sample = createSampleResume(heroTemplateId);
    const meta = TEMPLATE_REGISTRY.find((t) => t.id === heroTemplateId);
    if (meta) {
      sample.designSettings = {
        ...sample.designSettings,
        primaryColor: meta.defaultPrimary,
        accentColor: meta.defaultAccent,
        fontFamily: meta.recommendedFont,
      };
    }
    return sample;
  }, [heroTemplateId]);

  const popularTemplates = useMemo(
    () =>
      POPULAR_TEMPLATE_IDS.map((id) => TEMPLATE_REGISTRY.find((t) => t.id === id)).filter(
        (t): t is TemplateMetadata => Boolean(t)
      ),
    []
  );

  const handleUseTemplate = (templateId: TemplateId) => {
    selectTemplate(templateId);
    navigate('/builder');
  };

  return (
    <main>
      {/* A. Hero Section */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-medium text-blue-700">
                Free Online Resume Builder · Zero Sign-Up Required
              </p>
              <h1
                className="font-bold tracking-tight text-[#0F2942] leading-[1.12]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance' }}
              >
                Create a Professional Resume in Minutes
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Build a beautiful, ATS-friendly resume using professional templates. Customize your
                CV and download it instantly for free.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigate('/builder')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold text-white bg-[#0F2942] hover:bg-[#163859] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Create My Resume</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <Link
                  to="/templates"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-lg text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 transition-colors whitespace-nowrap"
                >
                  Explore Templates
                </Link>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500">
                <span>20 Functional Templates</span>
                <span aria-hidden="true">·</span>
                <span>Selectable PDF &amp; Editable DOCX</span>
                <span aria-hidden="true">·</span>
                <span>Private Local Browser Saving</span>
              </div>
            </div>

            {/* Right-side interactive visual resume preview */}
            <div className="lg:col-span-6">
              <div className="bg-slate-100 rounded-2xl p-4 sm:p-5 border border-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-medium text-slate-600">
                    Interactive Live Preview
                  </span>
                  <div className="inline-flex items-center gap-1 p-1 bg-white rounded-lg border border-slate-200">
                    {HERO_PREVIEW_IDS.map((id) => {
                      const meta = TEMPLATE_REGISTRY.find((t) => t.id === id);
                      const active = heroTemplateId === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setHeroTemplateId(id)}
                          className={`px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#0F2942] text-white'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {meta?.name.split(' ')[0]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div
                  className="relative bg-white rounded-lg overflow-hidden border border-slate-200 mx-auto shadow-sm"
                  style={{ aspectRatio: '210 / 252', maxWidth: '470px' }}
                >
                  <div
                    className="origin-top-left pointer-events-none select-none bg-white"
                    style={{
                      width: '794px',
                      minHeight: '1123px',
                      transform: 'scale(0.59)',
                      transformOrigin: 'top left',
                    }}
                  >
                    <ResumeTemplateRenderer resume={heroResume} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. Popular Resume Templates */}
      <section className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2942] tracking-tight">
                Popular Resume Templates
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
                Every layout renders your real experience cleanly in A4 format. Switch templates
                anytime without re-entering your information.
              </p>
            </div>
            <Link
              to="/templates"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap"
            >
              <span>View all 20 templates</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularTemplates.map((tpl) => (
              <TemplateCard
                key={tpl.id}
                template={tpl}
                onSelect={handleUseTemplate}
                onPreview={setPreviewModalTemplate}
              />
            ))}
          </div>
        </div>
      </section>

      {/* C. How It Works */}
      <section id="how-it-works" className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2942] tracking-tight">
              How It Works
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Go from blank page to application-ready PDF and Word documents in four clear steps.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Choose a Template',
                body: 'Browse 20 single-column, two-column, and ATS-friendly layouts tailored to your industry.',
              },
              {
                step: '02',
                title: 'Add Your Information',
                body: 'Fill in personal details, work history, education, skills, projects, and certifications.',
              },
              {
                step: '03',
                title: 'Customize Your Resume',
                body: 'Adjust fonts, margins, spacing, accent colors, and drag-and-drop section order live.',
              },
              {
                step: '04',
                title: 'Download Your Resume',
                body: 'Export an A4 selectable-text PDF or an editable Microsoft Word DOCX file instantly.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-xl border border-slate-200 bg-white flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono font-semibold text-blue-700 mb-3 tabular-nums">
                    Step {item.step}
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D. Features */}
      <section id="features" className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2942] tracking-tight">
              Built for Speed, Privacy, and Document Quality
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Everything you need to author, format, and export a polished CV without creating an
              account.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: LayoutTemplate,
                title: 'Professional Templates',
                desc: '20 distinct React-rendered layouts spanning corporate, executive, student, and tech roles.',
              },
              {
                icon: FileText,
                title: 'Live Resume Preview',
                desc: 'See every keystroke, bullet point, and page break update in real time at A4 scale.',
              },
              {
                icon: Palette,
                title: 'Easy Customization',
                desc: 'Control typography, heading scale, colors, line height, margins, and section order.',
              },
              {
                icon: ShieldCheck,
                title: 'ATS-Friendly Layouts',
                desc: 'Dedicated single-column templates with standard headings and selectable text.',
              },
              {
                icon: Download,
                title: 'PDF Download',
                desc: 'Generate clean multi-page A4 vector PDFs with selectable text—never blurry screenshots.',
              },
              {
                icon: Sliders,
                title: 'DOCX Download',
                desc: 'Export real Microsoft Word (.docx) files you can open and refine anytime.',
              },
              {
                icon: HardDrive,
                title: 'Automatic Local Saving',
                desc: 'Debounced browser autosave stores multiple resumes locally and supports JSON backups.',
              },
              {
                icon: UserX,
                title: 'No Registration Required',
                desc: 'Start writing immediately with zero sign-up walls, cookies, or server uploads.',
              },
            ].map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="p-5 rounded-xl bg-white border border-slate-200 space-y-2.5"
                >
                  <div className="w-9 h-9 rounded-lg bg-slate-100 text-[#0F2942] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">{feat.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. Why Choose CareerCraft AI? */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2942] tracking-tight">
                Why Choose CareerCraft AI?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Many online builders lock your finished resume behind a surprise checkout screen
                after you spend an hour typing. CareerCraft AI keeps every feature open, fast, and
                private on your device.
              </p>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => navigate('/builder')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-[#0F2942] hover:bg-[#163859] transition-colors cursor-pointer"
                >
                  <span>Open Resume Builder</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-slate-200 border border-slate-200 rounded-xl bg-slate-50/50">
              {[
                {
                  title: 'No paywall before download',
                  detail:
                    'Download both A4 PDF and editable DOCX files as many times as you want without a credit card.',
                },
                {
                  title: 'Local-first privacy by architecture',
                  detail:
                    'Your employment history and contact details never leave your browser unless you export a file yourself.',
                },
                {
                  title: 'True template portability',
                  detail:
                    'Test your content in Minimal Clean, Classic Corporate, or Modern Sidebar with one click—zero reformatting required.',
                },
                {
                  title: 'Multi-resume workspace',
                  detail:
                    'Maintain tailored versions for different job titles, duplicate drafts, and back up everything as JSON.',
                },
              ].map((row) => (
                <div key={row.title} className="p-5 flex items-start gap-3.5">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">{row.title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{row.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* F. Frequently Asked Questions */}
      <section className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2942] tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Common questions about templates, privacy, and document exports.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer hover:bg-slate-50/70 transition-colors"
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-900">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* G. Final CTA */}
      <section className="py-16 lg:py-20 bg-[#0F2942] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Build Your Professional Resume. Get Closer to Your Dream Job.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-200 max-w-2xl mx-auto">
            Start with one of 20 clean templates, tailor your experience in real time, and export a
            ready-to-send PDF or Word document in minutes.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/builder')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold bg-white text-[#0F2942] hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <span>Create My Resume</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              to="/templates"
              className="inline-flex items-center px-6 py-3 rounded-lg text-sm font-semibold border border-white/30 text-white hover:bg-white/10 transition-colors"
            >
              Browse Templates
            </Link>
          </div>
        </div>
      </section>

      <TemplatePreviewModal
        template={previewModalTemplate}
        onClose={() => setPreviewModalTemplate(null)}
        onUseTemplate={handleUseTemplate}
      />
    </main>
  );
};
