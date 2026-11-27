import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useResumeStore } from '../store/resumeStore';

const inputClass =
  'w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700';

export const CertificationsSection: React.FC = () => {
  const resume = useResumeStore((s) => s.getActiveResume());
  const addCertification = useResumeStore((s) => s.addCertification);
  const updateCertification = useResumeStore((s) => s.updateCertification);
  const deleteCertification = useResumeStore((s) => s.deleteCertification);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Certifications</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Include professional licenses, industry certificates, and verified credentials.
          </p>
        </div>
        <button
          type="button"
          onClick={() => addCertification()}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#163859] whitespace-nowrap cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Certification</span>
        </button>
      </div>

      {resume.certifications.length === 0 ? (
        <div className="p-6 text-center rounded-xl border border-dashed border-slate-300 bg-slate-50">
          <p className="text-sm font-medium text-slate-700">No certifications added yet</p>
          <button
            type="button"
            onClick={() => addCertification()}
            className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#163859] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Certification</span>
          </button>
        </div>
      ) : (
        <div className="space-y-3.5">
          {resume.certifications.map((cert) => (
            <div key={cert.id} className="p-4 bg-white border border-slate-200 rounded-xl space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-slate-900">
                  {cert.name || 'Certification Name'}
                </span>
                <button
                  type="button"
                  onClick={() => deleteCertification(cert.id)}
                  aria-label="Delete certification"
                  className="p-1.5 text-slate-400 hover:text-red-600 rounded hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-700 mb-1">Certification Name</label>
                  <input
                    type="text"
                    value={cert.name}
                    onChange={(e) => updateCertification(cert.id, { name: e.target.value })}
                    placeholder="e.g. AWS Certified Solutions Architect"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Issuing Organization</label>
                  <input
                    type="text"
                    value={cert.issuer}
                    onChange={(e) => updateCertification(cert.id, { issuer: e.target.value })}
                    placeholder="Amazon Web Services"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Credential URL</label>
                  <input
                    type="text"
                    value={cert.credentialUrl}
                    onChange={(e) => updateCertification(cert.id, { credentialUrl: e.target.value })}
                    placeholder="credly.com/badges/..."
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Issue Date</label>
                  <input
                    type="text"
                    value={cert.issueDate}
                    onChange={(e) => updateCertification(cert.id, { issueDate: e.target.value })}
                    placeholder="Oct 2023"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Expiration Date (Optional)</label>
                  <input
                    type="text"
                    value={cert.expirationDate}
                    onChange={(e) => updateCertification(cert.id, { expirationDate: e.target.value })}
                    placeholder="Oct 2026"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
