import React from 'react';

export const TermsPage: React.FC = () => {
  return (
    <main className="py-12 lg:py-16 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <header className="pb-6 border-b border-slate-200">
          <h1 className="text-3xl font-bold text-[#0F2942] tracking-tight">Terms and Conditions</h1>
          <p className="mt-2 text-sm text-slate-500">Effective Date: November 2026</p>
        </header>

        <section className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
          <h2 className="text-lg font-semibold text-slate-900">1. Free Usage License</h2>
          <p>
            CareerCraft AI provides free access to its resume editor, template library, and PDF /
            DOCX export utilities for personal job-seeking and career development purposes.
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
          <h2 className="text-lg font-semibold text-slate-900">2. User Content Ownership</h2>
          <p>
            You retain 100% ownership and responsibility for all text, credentials, and images you
            enter into CareerCraft AI. Because data is stored locally in your browser, we recommend
            periodically exporting JSON backups if you clear browser data or switch devices.
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
          <h2 className="text-lg font-semibold text-slate-900">3. ATS &amp; Hiring Disclaimer</h2>
          <p>
            While CareerCraft AI offers ATS-friendly single-column layouts with selectable text,
            every employer uses different applicant tracking configurations. We do not guarantee
            specific parsing behavior across all third-party recruiting platforms or hiring outcomes.
          </p>
        </section>
      </div>
    </main>
  );
};
