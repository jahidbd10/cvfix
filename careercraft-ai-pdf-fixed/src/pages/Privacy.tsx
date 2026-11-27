import React from 'react';

export const PrivacyPage: React.FC = () => {
  return (
    <main className="py-12 lg:py-16 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <header className="pb-6 border-b border-slate-200">
          <h1 className="text-3xl font-bold text-[#0F2942] tracking-tight">Privacy Policy</h1>
          <p className="mt-2 text-sm text-slate-500">Effective Date: November 2026</p>
        </header>

        <section className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
          <h2 className="text-lg font-semibold text-slate-900">1. Local-First Data Architecture</h2>
          <p>
            CareerCraft AI is designed as a client-side resume builder. All personal details,
            employment history, education records, uploaded profile photos, and customization
            settings you enter are stored exclusively in your web browser&apos;s LocalStorage.
          </p>
          <p>
            This application does not transmit, upload, or store your resume contents on a remote
            database or external server.
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
          <h2 className="text-lg font-semibold text-slate-900">2. Document Exports &amp; Backups</h2>
          <p>
            PDF, Microsoft Word (DOCX), and JSON backup files are generated directly inside your
            browser. Files are saved straight to your device without passing through third-party
            conversion servers.
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
          <h2 className="text-lg font-semibold text-slate-900">3. No Account or Tracking Cookies</h2>
          <p>
            CareerCraft AI does not require registration, login credentials, or advertising tracking
            cookies. You remain in complete control of your data and can delete individual resumes
            or clear all stored browser data at any time from the My Resumes page.
          </p>
        </section>
      </div>
    </main>
  );
};
