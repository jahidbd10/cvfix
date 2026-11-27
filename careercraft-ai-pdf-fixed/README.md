# CareerCraft AI

**Build Your Professional Resume. Get Closer to Your Dream Job.**

CareerCraft AI is a free, privacy-first, frontend-only resume builder built with React, TypeScript, Vite, Tailwind CSS, Zustand, jsPDF, docx, and dnd-kit. Create, customize, preview, and export A4 PDFs and editable Microsoft Word (.docx) resumes directly in your browser without registration.

## Features

- **20 Functional Resume Templates**: Modern, Classic, Minimal, Executive, Student/Graduate, Creative, Business, Marketing, Finance, Technology, and ATS-Friendly single-column layouts.
- **Live A4 Split-Screen Editor**: Real-time updates with zoom controls, multi-page indicators, preview mode, and fullscreen preview.
- **Complete Resume Sections**: Personal Info (with optional photo upload), Professional Summary & Objective, Work Experience (with bullets & achievements), Education, Skills, Projects, Certifications, Languages, Awards, Volunteer Experience, Publications, Courses, Interests, References, and Custom Sections.
- **Drag-and-Drop Reordering**: Reorder sections, work experience, and education entries smoothly via `dnd-kit`.
- **Design Customization**: Font family, body size, heading size, primary/accent/text colors, section spacing, document margins, line height, and skill display styles.
- **Selectable-Text PDF & Editable DOCX Export**: Native vector A4 PDF generation (`jsPDF`) and Word document export (`docx`).
- **Browser LocalStorage Autosave**: Multi-resume workspace with duplicate, rename, delete, and JSON backup import/export.

## Local Installation

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (runs on port 3000)
npm run dev

# 3. Build for production
npm run build
```

## Upload to GitHub

```bash
git init
git add .
git commit -m "Initial commit: CareerCraft AI resume builder"
git branch -M main
git remote add origin https://github.com/<your-username>/careercraft-ai.git
git push -u origin main
```

## Deploy on Vercel

1. Push your repository to GitHub.
2. Open [Vercel](https://vercel.com) and click **Add New Project**.
3. Import your `careercraft-ai` repository.
4. Vercel automatically detects Vite (`Build Command: npm run build`, `Output Directory: dist`) and uses `vercel.json` for client-side React Router rewrites.
5. Click **Deploy**. No environment variables or external databases are required.
