import React, { useState } from 'react';
import { Upload, Trash2, AlertCircle } from 'lucide-react';
import { useResumeStore } from '../store/resumeStore';

const inputClass =
  'w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700 transition-colors';
const labelClass = 'block text-xs font-medium text-slate-700 mb-1';

export const PersonalInfoSection: React.FC = () => {
  const resume = useResumeStore((s) => s.getActiveResume());
  const updatePersonalInfo = useResumeStore((s) => s.updatePersonalInfo);
  const p = resume.personalInfo;
  const [photoError, setPhotoError] = useState<string | null>(null);

  const emailInvalid =
    p.email.trim().length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email.trim());

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setPhotoError(null);
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setPhotoError('Please select a valid image file (PNG, JPG, or WebP).');
      return;
    }
    if (file.size > 1024 * 1024 * 1.5) {
      setPhotoError('Please choose an image smaller than 1.5 MB so browser autosave stays fast.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updatePersonalInfo({ photoUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-base font-semibold text-slate-900">Personal Information</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Add your contact details and professional links shown in the resume header.
        </p>
      </div>

      {/* Optional Profile Photo */}
      <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/70 flex flex-wrap items-center gap-4">
        {p.photoUrl ? (
          <img
            src={p.photoUrl}
            alt={p.fullName || 'Profile'}
            referrerPolicy="no-referrer"
            className="w-14 h-14 rounded-full object-cover border border-slate-300"
          />
        ) : (
          <div className="w-14 h-14 rounded-full bg-slate-200 flex items-center justify-center text-xs font-semibold text-slate-500">
            Photo
          </div>
        )}
        <div className="flex-1 min-w-[200px]">
          <div className="text-xs font-medium text-slate-800">Profile Photo (Optional)</div>
          <p className="text-xs text-slate-500 mt-0.5">
            Displayed on modern and sidebar templates. Omit for strict ATS resumes.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              <span>{p.photoUrl ? 'Change Photo' : 'Upload Photo'}</span>
              <input type="file" accept="image/*" onChange={handlePhotoUpload} className="sr-only" />
            </label>
            {p.photoUrl && (
              <button
                type="button"
                onClick={() => updatePersonalInfo({ photoUrl: '' })}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium text-red-600 hover:bg-red-50 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Remove</span>
              </button>
            )}
          </div>
          {photoError && (
            <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {photoError}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor="pi-fullName" className={labelClass}>
            Full Name
          </label>
          <input
            id="pi-fullName"
            type="text"
            value={p.fullName}
            onChange={(e) => updatePersonalInfo({ fullName: e.target.value })}
            placeholder="e.g. Claire Bennett"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="pi-jobTitle" className={labelClass}>
            Professional Job Title
          </label>
          <input
            id="pi-jobTitle"
            type="text"
            value={p.jobTitle}
            onChange={(e) => updatePersonalInfo({ jobTitle: e.target.value })}
            placeholder="e.g. Senior Product Manager"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="pi-email" className={labelClass}>
            Email Address
          </label>
          <input
            id="pi-email"
            type="email"
            value={p.email}
            onChange={(e) => updatePersonalInfo({ email: e.target.value })}
            placeholder="name@example.com"
            className={`${inputClass} ${emailInvalid ? 'border-red-400 focus:border-red-500' : ''}`}
          />
          {emailInvalid && (
            <p className="mt-1 text-xs text-red-600">Please enter a valid email address.</p>
          )}
        </div>
        <div>
          <label htmlFor="pi-phone" className={labelClass}>
            Phone Number
          </label>
          <input
            id="pi-phone"
            type="tel"
            value={p.phone}
            onChange={(e) => updatePersonalInfo({ phone: e.target.value })}
            placeholder="+1 (415) 555-0194"
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="pi-address" className={labelClass}>
            Street Address (Optional)
          </label>
          <input
            id="pi-address"
            type="text"
            value={p.address}
            onChange={(e) => updatePersonalInfo({ address: e.target.value })}
            placeholder="742 Market Street, Suite 400"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="pi-city" className={labelClass}>
            City / State
          </label>
          <input
            id="pi-city"
            type="text"
            value={p.city}
            onChange={(e) => updatePersonalInfo({ city: e.target.value })}
            placeholder="San Francisco, CA"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="pi-country" className={labelClass}>
            Country
          </label>
          <input
            id="pi-country"
            type="text"
            value={p.country}
            onChange={(e) => updatePersonalInfo({ country: e.target.value })}
            placeholder="United States"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="pi-linkedin" className={labelClass}>
            LinkedIn Profile
          </label>
          <input
            id="pi-linkedin"
            type="text"
            value={p.linkedin}
            onChange={(e) => updatePersonalInfo({ linkedin: e.target.value })}
            placeholder="linkedin.com/in/username"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="pi-portfolio" className={labelClass}>
            Portfolio Website
          </label>
          <input
            id="pi-portfolio"
            type="text"
            value={p.portfolio}
            onChange={(e) => updatePersonalInfo({ portfolio: e.target.value })}
            placeholder="yourportfolio.com"
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="pi-website" className={labelClass}>
            Personal Website / GitHub
          </label>
          <input
            id="pi-website"
            type="text"
            value={p.website}
            onChange={(e) => updatePersonalInfo({ website: e.target.value })}
            placeholder="github.com/username or personal site"
            className={inputClass}
          />
        </div>
      </div>
    </div>
  );
};
