import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-50 border-t border-slate-200 text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2.5 text-lg font-bold text-[#0F2942]">
              <svg width="24" height="24" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <rect width="64" height="64" rx="14" fill="#0F2942" />
                <rect x="16" y="13" width="32" height="38" rx="4" fill="#FFFFFF" />
                <rect x="22" y="20" width="14" height="3.5" rx="1.75" fill="#1D4ED8" />
                <rect x="22" y="28" width="20" height="2.5" rx="1.25" fill="#64748B" />
                <rect x="22" y="34" width="20" height="2.5" rx="1.25" fill="#94A3B8" />
                <circle cx="44" cy="44" r="9" fill="#2563EB" />
                <path
                  d="M40.5 44.2L42.8 46.5L47.8 41.5"
                  stroke="#FFFFFF"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>CareerCraft AI</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed max-w-md text-slate-600">
              Build your professional resume and get closer to your dream job. All resume data stays
              private in your browser&apos;s local storage and is never uploaded to a remote server.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Useful Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/templates" className="hover:text-slate-900 transition-colors">
                  Resume Templates
                </Link>
              </li>
              <li>
                <Link to="/builder" className="hover:text-slate-900 transition-colors">
                  Resume Builder
                </Link>
              </li>
              <li>
                <Link to="/my-resumes" className="hover:text-slate-900 transition-colors">
                  My Resumes
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-slate-900 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/privacy" className="hover:text-slate-900 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-slate-900 transition-colors">
                  Terms and Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {year} CareerCraft AI. Free online resume builder.</p>
          <p>Client-side local storage · Zero account registration required</p>
        </div>
      </div>
    </footer>
  );
};
