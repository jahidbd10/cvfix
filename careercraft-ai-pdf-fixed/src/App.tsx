import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';

const TemplatesPage = lazy(() =>
  import('./pages/Templates').then((m) => ({ default: m.TemplatesPage }))
);
const BuilderPage = lazy(() =>
  import('./pages/Builder').then((m) => ({ default: m.BuilderPage }))
);
const MyResumesPage = lazy(() =>
  import('./pages/MyResumes').then((m) => ({ default: m.MyResumesPage }))
);
const PrivacyPage = lazy(() =>
  import('./pages/Privacy').then((m) => ({ default: m.PrivacyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/Terms').then((m) => ({ default: m.TermsPage }))
);
const ContactPage = lazy(() =>
  import('./pages/Contact').then((m) => ({ default: m.ContactPage }))
);

const RouteFallback: React.FC = () => (
  <div className="min-h-[60vh] flex items-center justify-center text-sm text-slate-500">
    Loading workspace...
  </div>
);

const AppShell: React.FC = () => {
  const location = useLocation();
  const isBuilder = location.pathname.startsWith('/builder');

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar />
      <div className="flex-1">
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/templates" element={<TemplatesPage />} />
            <Route path="/builder" element={<BuilderPage />} />
            <Route path="/builder/:id" element={<BuilderPage />} />
            <Route path="/my-resumes" element={<MyResumesPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </div>
      {!isBuilder && <Footer />}
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
