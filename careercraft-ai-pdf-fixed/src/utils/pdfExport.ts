import { jsPDF } from 'jspdf';
import type { ResumeDocument, SectionConfig } from '../types/resume';
import { getTemplateMetadata } from '../templates/TemplateRegistry';
import { formatLocation, getContactParts, sectionHasContent } from '../templates/shared/templateHelpers';

const A4_WIDTH = 210;
const A4_HEIGHT = 297;

function hexToRgb(hex: string): [number, number, number] {
  const cleaned = hex.replace('#', '');
  const full =
    cleaned.length === 3
      ? cleaned
          .split('')
          .map((c) => c + c)
          .join('')
      : cleaned;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [15, 41, 66];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function mapPdfFont(fontFamily: string): 'helvetica' | 'times' | 'courier' {
  if (
    fontFamily === 'Source Serif 4' ||
    fontFamily === 'Merriweather' ||
    fontFamily === 'Lora' ||
    fontFamily === 'Georgia'
  ) {
    return 'times';
  }
  if (fontFamily === 'JetBrains Mono') {
    return 'courier';
  }
  return 'helvetica';
}

function sanitizeFileName(title: string): string {
  const clean = title
    .trim()
    .replace(/[^a-zA-Z0-9-_ ]+/g, '')
    .replace(/\s+/g, '_');
  return clean || 'CareerCraft_Resume';
}

const SIDE_KEYS = new Set(['skills', 'languages', 'certifications', 'interests', 'courses']);

export async function exportResumeToPdf(resume: ResumeDocument): Promise<void> {
  const ds = resume.designSettings;
  const meta = getTemplateMetadata(resume.selectedTemplate);
  const pdfFont = mapPdfFont(ds.fontFamily);
  const doc = new jsPDF({
    unit: 'mm',
    format: 'a4',
    orientation: 'portrait',
    compress: true,
  });

  const margin = Math.max(10, Math.min(24, ds.pageMargin || 15));
  const bottomLimit = A4_HEIGHT - margin - (ds.showPageNumbers ? 7 : 2);
  const baseFontPt = ds.fontSize || 10;
  const headingPt = ds.headingSize || 12;
  const lineHFactor = ds.lineHeight || 1.45;
  const lineMm = (baseFontPt * 0.352778) * lineHFactor;

  const isMonochrome =
    resume.selectedTemplate === 'simple-ats' || resume.selectedTemplate === 'traditional-black';
  const primaryRgb = isMonochrome ? ([0, 0, 0] as [number, number, number]) : hexToRgb(ds.primaryColor);
  const accentRgb = isMonochrome ? ([20, 20, 20] as [number, number, number]) : hexToRgb(ds.accentColor);
  const textRgb = isMonochrome ? ([17, 24, 39] as [number, number, number]) : hexToRgb(ds.textColor);
  const mutedRgb: [number, number, number] = [90, 102, 118];

  const effectiveLayout =
    ds.pageLayout === 'single-column'
      ? 'single-column'
      : ds.pageLayout === 'two-column' && meta.layoutType === 'single-column'
      ? 'two-column'
      : meta.layoutType;

  const isSidebarTemplate = effectiveLayout === 'sidebar';
  const isDarkSidebar = resume.selectedTemplate === 'modern-sidebar';
  const isBannerHeader = resume.selectedTemplate === 'executive-elite';
  const isCenteredHeader =
    resume.selectedTemplate === 'classic-corporate' ||
    resume.selectedTemplate === 'elegant-classic' ||
    resume.selectedTemplate === 'finance-professional';

  const visibleSections = resume.sectionOrder.filter((s) => sectionHasContent(resume, s));
  const p = resume.personalInfo;
  const contacts = getContactParts(resume);

  const drawSidebarBg = () => {
    if (!isSidebarTemplate) return;
    const sidebarW = 66;
    if (isDarkSidebar) {
      doc.setFillColor(...primaryRgb);
      doc.rect(0, 0, sidebarW, A4_HEIGHT, 'F');
    } else {
      doc.setFillColor(241, 245, 249);
      doc.rect(0, 0, sidebarW, A4_HEIGHT, 'F');
      doc.setDrawColor(226, 232, 240);
      doc.line(sidebarW, 0, sidebarW, A4_HEIGHT);
    }
  };

  // Helper to render wrapped text block inside a specific column [x, width]
  const writeWrapped = (
    text: string,
    x: number,
    y: number,
    maxW: number,
    fontSize: number,
    rgb: [number, number, number],
    style: 'normal' | 'bold' | 'italic' = 'normal',
    ensureSpace?: (currentY: number, neededMm: number) => number,
    customLineMm?: number
  ): number => {
    if (!text.trim()) return y;
    doc.setFont(pdfFont, style);
    doc.setFontSize(fontSize);
    doc.setTextColor(...rgb);
    const step = customLineMm ?? fontSize * 0.352778 * lineHFactor;
    const paragraphs = text.split('\n');
    let curY = y;

    for (const para of paragraphs) {
      const trimmed = para.trim();
      if (!trimmed) {
        curY += step * 0.5;
        continue;
      }
      const lines: string[] = doc.splitTextToSize(trimmed, maxW);
      for (const line of lines) {
        if (ensureSpace) {
          curY = ensureSpace(curY, step + 1);
        }
        doc.text(line, x, curY);
        curY += step;
      }
    }
    return curY;
  };

  const renderSectionContent = (
    sec: SectionConfig,
    x: number,
    startY: number,
    colW: number,
    darkBg: boolean,
    ensureSpace: (neededMm: number) => number
  ): number => {
    let y = startY;
    const fgPrimary: [number, number, number] = darkBg ? [255, 255, 255] : primaryRgb;
    const fgText: [number, number, number] = darkBg ? [241, 245, 249] : textRgb;
    const fgMuted: [number, number, number] = darkBg ? [203, 213, 225] : mutedRgb;
    const fgAccent: [number, number, number] = darkBg ? [147, 197, 253] : accentRgb;

    // Section heading
    y = ensureSpace(y, 10);
    doc.setFont(pdfFont, 'bold');
    doc.setFontSize(headingPt);
    const headingRgb: [number, number, number] = darkBg ? [191, 219, 254] : primaryRgb;
    doc.setTextColor(...headingRgb);
    doc.text(sec.title.toUpperCase(), x, y);
    y += 1.8;
    if (darkBg) {
      doc.setDrawColor(255, 255, 255);
      doc.setLineWidth(0.2);
    } else {
      doc.setDrawColor(203, 213, 225);
      doc.setLineWidth(0.3);
    }
    doc.line(x, y, x + colW, y);
    y += 4.5;

    switch (sec.key) {
      case 'summary': {
        const text = resume.summary.trim() || resume.objective.trim();
        y = writeWrapped(text, x, y, colW, baseFontPt, fgText, 'normal', ensureSpace);
        if (resume.summary.trim() && resume.objective.trim()) {
          y += 1.5;
          y = writeWrapped(
            `Objective: ${resume.objective.trim()}`,
            x,
            y,
            colW,
            baseFontPt,
            fgMuted,
            'normal',
            ensureSpace
          );
        }
        break;
      }

      case 'experience': {
        for (const exp of resume.experience) {
          y = ensureSpace(y, 12);
          const dateRange = [exp.startDate, exp.currentlyWorking ? 'Present' : exp.endDate]
            .filter(Boolean)
            .join(' - ');

          doc.setFont(pdfFont, 'bold');
          doc.setFontSize(baseFontPt);
          doc.setTextColor(...fgPrimary);
          const headerText = exp.company
            ? `${exp.jobTitle || 'Role'} · ${exp.company}`
            : exp.jobTitle || 'Role';

          const dateW = dateRange ? doc.getTextWidth(dateRange) + 4 : 0;
          const titleLines: string[] = doc.splitTextToSize(headerText, Math.max(colW - dateW, 30));
          doc.text(titleLines[0] || '', x, y);
          if (dateRange) {
            doc.setFont(pdfFont, 'normal');
            doc.setFontSize(baseFontPt - 0.8);
            doc.setTextColor(...fgMuted);
            doc.text(dateRange, x + colW, y, { align: 'right' });
          }
          y += lineMm;
          for (let i = 1; i < titleLines.length; i++) {
            doc.setFont(pdfFont, 'bold');
            doc.setFontSize(baseFontPt);
            doc.setTextColor(...fgPrimary);
            doc.text(titleLines[i], x, y);
            y += lineMm;
          }

          const metaLine = [exp.location, exp.employmentType].filter(Boolean).join(' · ');
          if (metaLine) {
            doc.setFont(pdfFont, 'normal');
            doc.setFontSize(baseFontPt - 0.8);
            doc.setTextColor(...fgMuted);
            doc.text(metaLine, x, y);
            y += lineMm * 0.9;
          }

          if (exp.responsibilities.trim()) {
            y = writeWrapped(exp.responsibilities, x, y, colW, baseFontPt, fgText, 'normal', ensureSpace);
          }

          const bullets = exp.bullets.map((b) => b.trim()).filter(Boolean);
          for (const b of bullets) {
            y = ensureSpace(y, lineMm);
            doc.setFont(pdfFont, 'normal');
            doc.setFontSize(baseFontPt);
            doc.setTextColor(...fgText);
            doc.text('•', x + 1.5, y);
            y = writeWrapped(b, x + 5, y, colW - 5, baseFontPt, fgText, 'normal', ensureSpace);
          }

          if (exp.achievements.trim()) {
            y = writeWrapped(
              `Key Achievement: ${exp.achievements.trim()}`,
              x,
              y,
              colW,
              baseFontPt - 0.4,
              fgMuted,
              'italic',
              ensureSpace
            );
          }
          y += 2.5;
        }
        break;
      }

      case 'education': {
        for (const edu of resume.education) {
          y = ensureSpace(y, 10);
          const dates = [edu.startDate, edu.endDate].filter(Boolean).join(' - ');
          doc.setFont(pdfFont, 'bold');
          doc.setFontSize(baseFontPt);
          doc.setTextColor(...fgPrimary);
          const degLines: string[] = doc.splitTextToSize(
            edu.degree || 'Degree',
            Math.max(colW - (dates ? 32 : 0), 30)
          );
          doc.text(degLines[0] || '', x, y);
          if (dates) {
            doc.setFont(pdfFont, 'normal');
            doc.setFontSize(baseFontPt - 0.8);
            doc.setTextColor(...fgMuted);
            doc.text(dates, x + colW, y, { align: 'right' });
          }
          y += lineMm;
          for (let i = 1; i < degLines.length; i++) {
            doc.setFont(pdfFont, 'bold');
            doc.setFontSize(baseFontPt);
            doc.setTextColor(...fgPrimary);
            doc.text(degLines[i], x, y);
            y += lineMm;
          }

          const inst = [edu.institution, edu.location, edu.gpa ? `GPA: ${edu.gpa}` : '']
            .filter(Boolean)
            .join(' · ');
          if (inst) {
            y = writeWrapped(inst, x, y, colW, baseFontPt - 0.5, fgMuted, 'normal', ensureSpace);
          }
          if (edu.description.trim()) {
            y = writeWrapped(edu.description, x, y, colW, baseFontPt - 0.3, fgText, 'normal', ensureSpace);
          }
          y += 2;
        }
        break;
      }

      case 'skills': {
        const grouped = resume.skills.reduce<Record<string, string[]>>((acc, s) => {
          if (!s.name.trim()) return acc;
          const cat = s.category.trim() || 'Core';
          if (!acc[cat]) acc[cat] = [];
          acc[cat].push(s.name.trim());
          return acc;
        }, {});
        const entries = Object.entries(grouped);
        if (entries.length <= 1) {
          const allNames = resume.skills.map((s) => s.name.trim()).filter(Boolean).join(', ');
          y = writeWrapped(allNames, x, y, colW, baseFontPt, fgText, 'normal', ensureSpace);
        } else {
          for (const [cat, items] of entries) {
            y = writeWrapped(
              `${cat}: ${items.join(', ')}`,
              x,
              y,
              colW,
              baseFontPt,
              fgText,
              'normal',
              ensureSpace
            );
          }
        }
        break;
      }

      case 'projects': {
        for (const proj of resume.projects) {
          y = ensureSpace(y, 10);
          const dates = [proj.startDate, proj.endDate].filter(Boolean).join(' - ');
          doc.setFont(pdfFont, 'bold');
          doc.setFontSize(baseFontPt);
          doc.setTextColor(...fgPrimary);
          doc.text(proj.name || 'Project', x, y);
          if (dates) {
            doc.setFont(pdfFont, 'normal');
            doc.setFontSize(baseFontPt - 0.8);
            doc.setTextColor(...fgMuted);
            doc.text(dates, x + colW, y, { align: 'right' });
          }
          y += lineMm;
          if (proj.technologies || proj.url) {
            y = writeWrapped(
              [proj.technologies ? `Stack: ${proj.technologies}` : '', proj.url]
                .filter(Boolean)
                .join(' · '),
              x,
              y,
              colW,
              baseFontPt - 0.6,
              fgAccent,
              'normal',
              ensureSpace
            );
          }
          if (proj.description.trim()) {
            y = writeWrapped(proj.description, x, y, colW, baseFontPt, fgText, 'normal', ensureSpace);
          }
          y += 2;
        }
        break;
      }

      case 'certifications': {
        for (const cert of resume.certifications) {
          const line = [cert.name, cert.issuer, cert.issueDate].filter(Boolean).join(' — ');
          y = writeWrapped(line, x, y, colW, baseFontPt, fgText, 'normal', ensureSpace);
          y += 0.8;
        }
        break;
      }

      case 'languages': {
        for (const lang of resume.languages) {
          const line = [lang.name, lang.proficiency].filter(Boolean).join(' — ');
          y = writeWrapped(line, x, y, colW, baseFontPt, fgText, 'normal', ensureSpace);
        }
        break;
      }

      case 'awards': {
        for (const awd of resume.awards) {
          const titleLine = [awd.title, awd.issuer, awd.date].filter(Boolean).join(' · ');
          y = writeWrapped(titleLine, x, y, colW, baseFontPt, fgPrimary, 'bold', ensureSpace);
          if (awd.description) {
            y = writeWrapped(awd.description, x, y, colW, baseFontPt - 0.3, fgText, 'normal', ensureSpace);
          }
          y += 1;
        }
        break;
      }

      case 'volunteer': {
        for (const vol of resume.volunteer) {
          const head = [vol.role, vol.organization, [vol.startDate, vol.endDate].filter(Boolean).join(' - ')]
            .filter(Boolean)
            .join(' · ');
          y = writeWrapped(head, x, y, colW, baseFontPt, fgPrimary, 'bold', ensureSpace);
          if (vol.description) {
            y = writeWrapped(vol.description, x, y, colW, baseFontPt, fgText, 'normal', ensureSpace);
          }
          y += 1.5;
        }
        break;
      }

      case 'publications': {
        for (const pub of resume.publications) {
          const head = [pub.title, pub.publisher, pub.date].filter(Boolean).join(' · ');
          y = writeWrapped(head, x, y, colW, baseFontPt, fgPrimary, 'bold', ensureSpace);
          if (pub.summary) {
            y = writeWrapped(pub.summary, x, y, colW, baseFontPt - 0.3, fgText, 'normal', ensureSpace);
          }
          y += 1.2;
        }
        break;
      }

      case 'courses': {
        for (const crs of resume.courses) {
          const line = [crs.title, crs.provider, crs.completionDate].filter(Boolean).join(' · ');
          y = writeWrapped(line, x, y, colW, baseFontPt, fgText, 'normal', ensureSpace);
        }
        break;
      }

      case 'interests': {
        const line = resume.interests.map((i) => i.name).filter(Boolean).join(' · ');
        y = writeWrapped(line, x, y, colW, baseFontPt, fgText, 'normal', ensureSpace);
        break;
      }

      case 'references': {
        for (const rf of resume.references) {
          const line = [rf.name, rf.title, rf.company, rf.email, rf.phone].filter(Boolean).join(' · ');
          y = writeWrapped(line, x, y, colW, baseFontPt, fgText, 'normal', ensureSpace);
          y += 1;
        }
        break;
      }

      default: {
        const custom = resume.customSections.find((c) => c.id === sec.key || c.id === sec.id);
        if (custom) {
          for (const it of custom.items) {
            const head = [it.title, it.subtitle, it.date].filter(Boolean).join(' · ');
            if (head) y = writeWrapped(head, x, y, colW, baseFontPt, fgPrimary, 'bold', ensureSpace);
            if (it.description) {
              y = writeWrapped(it.description, x, y, colW, baseFontPt, fgText, 'normal', ensureSpace);
            }
            y += 1.5;
          }
        }
        break;
      }
    }

    return y + Math.max(2, ds.sectionSpacing * 0.28);
  };

  if (isSidebarTemplate) {
    drawSidebarBg();
    const sideX = 9;
    const sideW = 48;
    const mainX = 74;
    const mainW = A4_WIDTH - mainX - margin;

    let sideY = margin + 4;
    doc.setFont(pdfFont, 'bold');
    doc.setFontSize(headingPt + 5);
    const nameColor: [number, number, number] = isDarkSidebar ? [255, 255, 255] : primaryRgb;
    doc.setTextColor(...nameColor);
    const nameLines: string[] = doc.splitTextToSize(p.fullName || 'Your Full Name', sideW);
    for (const nl of nameLines) {
      doc.text(nl, sideX, sideY);
      sideY += 6.5;
    }

    if (p.jobTitle) {
      doc.setFont(pdfFont, 'normal');
      doc.setFontSize(baseFontPt + 0.5);
      const titleColor: [number, number, number] = isDarkSidebar ? [191, 219, 254] : accentRgb;
      doc.setTextColor(...titleColor);
      const jtLines: string[] = doc.splitTextToSize(p.jobTitle, sideW);
      for (const jl of jtLines) {
        doc.text(jl, sideX, sideY);
        sideY += 4.5;
      }
    }
    sideY += 4;

    if (contacts.length > 0) {
      doc.setFont(pdfFont, 'bold');
      doc.setFontSize(headingPt - 1);
      const contactHeadColor: [number, number, number] = isDarkSidebar ? [191, 219, 254] : primaryRgb;
      doc.setTextColor(...contactHeadColor);
      doc.text('CONTACT', sideX, sideY);
      sideY += 4;
      for (const c of contacts) {
        sideY = writeWrapped(
          c,
          sideX,
          sideY,
          sideW,
          baseFontPt - 0.8,
          isDarkSidebar ? [226, 232, 240] : mutedRgb
        );
      }
      sideY += 4;
    }

    const sideSecs = visibleSections.filter((s) => SIDE_KEYS.has(s.key));
    const mainSecs = visibleSections.filter((s) => !SIDE_KEYS.has(s.key));

    let sidePage = 1;
    const ensureSideSpace = (currentY: number, needed: number) => {
      if (currentY + needed > bottomLimit) {
        sidePage += 1;
        if (sidePage > doc.getNumberOfPages()) {
          doc.addPage();
          doc.setPage(sidePage);
          drawSidebarBg();
        } else {
          doc.setPage(sidePage);
        }
        sideY = margin;
        return sideY;
      }
      return currentY;
    };

    for (const sec of sideSecs) {
      doc.setPage(sidePage);
      sideY = renderSectionContent(sec, sideX, sideY, sideW, isDarkSidebar, ensureSideSpace);
    }

    let mainPage = 1;
    let mainY = margin + 4;
    doc.setPage(1);
    const ensureMainSpace = (currentY: number, needed: number) => {
      if (currentY + needed > bottomLimit) {
        mainPage += 1;
        if (mainPage > doc.getNumberOfPages()) {
          doc.addPage();
          doc.setPage(mainPage);
          drawSidebarBg();
        } else {
          doc.setPage(mainPage);
        }
        mainY = margin;
        return mainY;
      }
      return currentY;
    };

    for (const sec of mainSecs) {
      doc.setPage(mainPage);
      mainY = renderSectionContent(sec, mainX, mainY, mainW, false, ensureMainSpace);
    }
  } else {
    // Single-column or Two-column with full-width header
    let y = margin + 4;
    const contentW = A4_WIDTH - margin * 2;

    if (isBannerHeader) {
      const bannerH = 32;
      doc.setFillColor(...primaryRgb);
      doc.rect(0, 0, A4_WIDTH, bannerH, 'F');
      doc.setFont(pdfFont, 'bold');
      doc.setFontSize(headingPt + 8);
      doc.setTextColor(255, 255, 255);
      doc.text(p.fullName || 'Your Full Name', margin, 13);
      if (p.jobTitle) {
        doc.setFont(pdfFont, 'normal');
        doc.setFontSize(baseFontPt + 1.5);
        doc.setTextColor(191, 219, 254);
        doc.text(p.jobTitle, margin, 19.5);
      }
      if (contacts.length > 0) {
        doc.setFontSize(baseFontPt - 1);
        doc.setTextColor(226, 232, 240);
        const cLines: string[] = doc.splitTextToSize(contacts.join('  ·  '), contentW);
        doc.text(cLines.slice(0, 2), margin, 25.5);
      }
      y = bannerH + 8;
    } else {
      doc.setFont(pdfFont, 'bold');
      doc.setFontSize(headingPt + 8);
      doc.setTextColor(...primaryRgb);
      const nameStr = p.fullName || 'Your Full Name';
      if (isCenteredHeader) {
        doc.text(nameStr, A4_WIDTH / 2, y, { align: 'center' });
      } else {
        doc.text(nameStr, margin, y);
      }
      y += 6.5;

      if (p.jobTitle) {
        doc.setFont(pdfFont, 'normal');
        doc.setFontSize(baseFontPt + 1.5);
        doc.setTextColor(...accentRgb);
        if (isCenteredHeader) {
          doc.text(p.jobTitle, A4_WIDTH / 2, y, { align: 'center' });
        } else {
          doc.text(p.jobTitle, margin, y);
        }
        y += 5;
      }

      if (contacts.length > 0) {
        const contactLine = contacts.join('  |  ');
        doc.setFont(pdfFont, 'normal');
        doc.setFontSize(baseFontPt - 0.8);
        doc.setTextColor(...mutedRgb);
        const cLines: string[] = doc.splitTextToSize(contactLine, contentW);
        for (const cl of cLines) {
          if (isCenteredHeader) {
            doc.text(cl, A4_WIDTH / 2, y, { align: 'center' });
          } else {
            doc.text(cl, margin, y);
          }
          y += 4;
        }
      } else {
        const loc = formatLocation(p.city, p.country, p.address);
        if (loc) {
          doc.text(loc, margin, y);
          y += 4;
        }
      }

      doc.setDrawColor(...primaryRgb);
      doc.setLineWidth(0.5);
      doc.line(margin, y, A4_WIDTH - margin, y);
      y += 6;
    }

    if (effectiveLayout === 'two-column') {
      const mainW = contentW * 0.65;
      const sideW = contentW * 0.31;
      const sideX = margin + mainW + contentW * 0.04;
      const mainSecs = visibleSections.filter((s) => !SIDE_KEYS.has(s.key));
      const sideSecs = visibleSections.filter((s) => SIDE_KEYS.has(s.key));

      let mainPage = 1;
      let mainY = y;
      const ensureMain = (currentY: number, needed: number) => {
        if (currentY + needed > bottomLimit) {
          mainPage += 1;
          if (mainPage > doc.getNumberOfPages()) {
            doc.addPage();
          }
          doc.setPage(mainPage);
          mainY = margin;
          return mainY;
        }
        return currentY;
      };

      for (const sec of mainSecs) {
        doc.setPage(mainPage);
        mainY = renderSectionContent(sec, margin, mainY, mainW, false, ensureMain);
      }

      let sidePage = 1;
      let sideY = y;
      const ensureSide = (currentY: number, needed: number) => {
        if (currentY + needed > bottomLimit) {
          sidePage += 1;
          if (sidePage > doc.getNumberOfPages()) {
            doc.addPage();
          }
          doc.setPage(sidePage);
          sideY = margin;
          return sideY;
        }
        return currentY;
      };

      for (const sec of sideSecs) {
        doc.setPage(sidePage);
        sideY = renderSectionContent(sec, sideX, sideY, sideW, false, ensureSide);
      }
    } else {
      let curY = y;
      const ensureSingle = (currentY: number, needed: number) => {
        if (currentY + needed > bottomLimit) {
          doc.addPage();
          curY = margin;
          return curY;
        }
        return currentY;
      };
      for (const sec of visibleSections) {
        curY = renderSectionContent(sec, margin, curY, contentW, false, ensureSingle);
      }
    }
  }

  // Optional page numbering
  if (ds.showPageNumbers) {
    const total = doc.getNumberOfPages();
    for (let i = 1; i <= total; i++) {
      doc.setPage(i);
      doc.setFont(pdfFont, 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(...mutedRgb);
      doc.text(`Page ${i} of ${total}`, A4_WIDTH - margin, A4_HEIGHT - 8, { align: 'right' });
    }
  }

  const fileName = `${sanitizeFileName(p.fullName || resume.title)}.pdf`;
  doc.save(fileName);
}
