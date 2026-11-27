import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleHashLink = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      e.preventDefault();
      const target = document.getElementById(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const navLinkClass = (active: boolean) =>
    `text-sm font-medium transition-colors whitespace-nowrap shrink-0 pb-0.5 border-b-2 ${
      active
        ? 'text-slate-900 border-blue-700'
        : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#0F2942] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 rounded"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="64" height="64" rx="14" fill="#0F2942" />
            <rect x="16" y="13" width="32" height="38" rx="4" fill="#FFFFFF" />
            <rect x="22" y="20" width="14" height="3.5" rx="1.75" fill="#1D4ED8" />
            <rect x="22" y="28" width="20" height="2.5" rx="1.25" fill="#64748B" />
            <rect x="22" y="34" width="20" height="2.5" rx="1.25" fill="#94A3B8" />
            <rect x="22" y="40" width="15" height="2.5" rx="1.25" fill="#94A3B8" />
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

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
          <Link to="/" className={navLinkClass(location.pathname === '/')}>
            Home
          </Link>
          <Link to="/templates" className={navLinkClass(location.pathname === '/templates')}>
            Resume Templates
          </Link>
          <a
            href="/#how-it-works"
            onClick={(e) => handleHashLink(e, 'how-it-works')}
            className={navLinkClass(false)}
          >
            How It Works
          </a>
          <a
            href="/#features"
            onClick={(e) => handleHashLink(e, 'features')}
            className={navLinkClass(false)}
          >
            Features
          </a>
          <Link to="/my-resumes" className={navLinkClass(location.pathname === '/my-resumes')}>
            My Resumes
          </Link>
        </nav>

        {/* Zone 3: 1 primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => navigate('/builder')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#0F2942] hover:bg-[#163859] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            Create Resume
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="block py-2.5 px-3 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-50"
          >
            Home
          </Link>
          <Link
            to="/templates"
            onClick={() => setMobileOpen(false)}
            className="block py-2.5 px-3 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-50"
          >
            Resume Templates
          </Link>
          <a
            href="/#how-it-works"
            onClick={(e) => handleHashLink(e, 'how-it-works')}
            className="block py-2.5 px-3 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-50"
          >
            How It Works
          </a>
          <a
            href="/#features"
            onClick={(e) => handleHashLink(e, 'features')}
            className="block py-2.5 px-3 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-50"
          >
            Features
          </a>
          <Link
            to="/my-resumes"
            onClick={() => setMobileOpen(false)}
            className="block py-2.5 px-3 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-50"
          >
            My Resumes
          </Link>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              navigate('/builder');
            }}
            className="w-full mt-2 py-2.5 px-4 text-sm font-semibold text-white bg-[#0F2942] hover:bg-[#163859] rounded-lg transition-colors cursor-pointer"
          >
            Create Resume
          </button>
        </div>
      )}
    </header>
  );
};
