import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  Packer,
  PageNumber,
  Paragraph,
  TabStopPosition,
  TabStopType,
  TextRun,
} from 'docx';
import { saveAs } from 'file-saver';
import type { ResumeDocument, SectionConfig } from '../types/resume';
import { getContactParts, sectionHasContent } from '../templates/shared/templateHelpers';

function cleanHex(hex: string): string {
  const raw = hex.replace('#', '').trim();
  if (/^[0-9a-fA-F]{6}$/.test(raw)) return raw.toUpperCase();
  if (/^[0-9a-fA-F]{3}$/.test(raw)) {
    return raw
      .split('')
      .map((c) => c + c)
      .join('')
      .toUpperCase();
  }
  return '0F2942';
}

function mmToTwip(mm: number): number {
  return Math.round(mm * 56.6929);
}

function mapWordFont(fontFamily: string): string {
  if (fontFamily === 'Georgia' || fontFamily === 'Merriweather' || fontFamily === 'Lora' || fontFamily === 'Source Serif 4') {
    return 'Georgia';
  }
  if (fontFamily === 'JetBrains Mono') {
    return 'Consolas';
  }
  return 'Calibri';
}

function sanitizeFileName(title: string): string {
  const clean = title
    .trim()
    .replace(/[^a-zA-Z0-9-_ ]+/g, '')
    .replace(/\s+/g, '_');
  return clean || 'CareerCraft_Resume';
}

export async function exportResumeToDocx(resume: ResumeDocument): Promise<void> {
  const ds = resume.designSettings;
  const p = resume.personalInfo;
  const wordFont = mapWordFont(ds.fontFamily);
  const primaryHex = cleanHex(ds.primaryColor);
  const accentHex = cleanHex(ds.accentColor);
  const textHex = cleanHex(ds.textColor);
  const bodySizeHalfPt = Math.round((ds.fontSize || 10) * 2);
  const headingSizeHalfPt = Math.round((ds.headingSize || 12) * 2);
  const marginTwip = mmToTwip(Math.max(10, Math.min(24, ds.pageMargin || 15)));
  const printableWidthTwip = 11906 - marginTwip * 2;

  const children: Paragraph[] = [];

  // Header: Name
  children.push(
    new Paragraph({
      spacing: { after: 60 },
      children: [
        new TextRun({
          text: p.fullName || 'Your Full Name',
          bold: true,
          size: headingSizeHalfPt + 16,
          color: primaryHex,
          font: wordFont,
        }),
      ],
    })
  );

  if (p.jobTitle) {
    children.push(
      new Paragraph({
        spacing: { after: 80 },
        children: [
          new TextRun({
            text: p.jobTitle,
            bold: true,
            size: bodySizeHalfPt + 4,
            color: accentHex,
            font: wordFont,
          }),
        ],
      })
    );
  }

  const contacts = getContactParts(resume);
  if (contacts.length > 0) {
    children.push(
      new Paragraph({
        spacing: { after: 180 },
        border: {
          bottom: {
            style: BorderStyle.SINGLE,
            size: 12,
            color: primaryHex,
            space: 6,
          },
        },
        children: [
          new TextRun({
            text: contacts.join('  |  '),
            size: Math.max(bodySizeHalfPt - 2, 16),
            color: '475569',
            font: wordFont,
          }),
        ],
      })
    );
  }

  const addSectionHeading = (title: string) => {
    children.push(
      new Paragraph({
        spacing: { before: 220, after: 100 },
        border: {
          bottom: {
            style: BorderStyle.SINGLE,
            size: 6,
            color: 'CBD5E1',
            space: 3,
          },
        },
        children: [
          new TextRun({
            text: title.toUpperCase(),
            bold: true,
            size: headingSizeHalfPt,
            color: primaryHex,
            font: wordFont,
          }),
        ],
      })
    );
  };

  const renderSection = (sec: SectionConfig) => {
    addSectionHeading(sec.title);

    switch (sec.key) {
      case 'summary': {
        if (resume.summary.trim()) {
          children.push(
            new Paragraph({
              spacing: { after: 100 },
              children: [
                new TextRun({
                  text: resume.summary.trim(),
                  size: bodySizeHalfPt,
                  color: textHex,
                  font: wordFont,
                }),
              ],
            })
          );
        }
        if (resume.objective.trim()) {
          children.push(
            new Paragraph({
              spacing: { after: 100 },
              children: [
                new TextRun({
                  text: resume.summary.trim() ? `Objective: ${resume.objective.trim()}` : resume.objective.trim(),
                  size: bodySizeHalfPt,
                  color: '475569',
                  font: wordFont,
                }),
              ],
            })
          );
        }
        break;
      }

      case 'experience': {
        for (const exp of resume.experience) {
          const dateRange = [exp.startDate, exp.currentlyWorking ? 'Present' : exp.endDate]
            .filter(Boolean)
            .join(' – ');
          children.push(
            new Paragraph({
              spacing: { before: 80, after: 40 },
              tabStops: [
                {
                  type: TabStopType.RIGHT,
                  position: printableWidthTwip || TabStopPosition.MAX,
                },
              ],
              children: [
                new TextRun({
                  text: exp.jobTitle || 'Role Title',
                  bold: true,
                  size: bodySizeHalfPt,
                  color: primaryHex,
                  font: wordFont,
                }),
                ...(exp.company
                  ? [
                      new TextRun({
                        text: ` · ${exp.company}`,
                        size: bodySizeHalfPt,
                        color: textHex,
                        font: wordFont,
                      }),
                    ]
                  : []),
                ...(dateRange
                  ? [
                      new TextRun({
                        text: `\t${dateRange}`,
                        size: Math.max(bodySizeHalfPt - 2, 16),
                        color: '64748B',
                        font: wordFont,
                      }),
                    ]
                  : []),
              ],
            })
          );

          const subMeta = [exp.location, exp.employmentType].filter(Boolean).join(' · ');
          if (subMeta) {
            children.push(
              new Paragraph({
                spacing: { after: 40 },
                children: [
                  new TextRun({
                    text: subMeta,
                    size: Math.max(bodySizeHalfPt - 2, 16),
                    color: '64748B',
                    font: wordFont,
                  }),
                ],
              })
            );
          }

          if (exp.responsibilities.trim()) {
            children.push(
              new Paragraph({
                spacing: { after: 50 },
                children: [
                  new TextRun({
                    text: exp.responsibilities.trim(),
                    size: bodySizeHalfPt,
                    color: textHex,
                    font: wordFont,
                  }),
                ],
              })
            );
          }

          for (const b of exp.bullets.map((x) => x.trim()).filter(Boolean)) {
            children.push(
              new Paragraph({
                bullet: { level: 0 },
                spacing: { after: 40 },
                children: [
                  new TextRun({
                    text: b,
                    size: bodySizeHalfPt,
                    color: textHex,
                    font: wordFont,
                  }),
                ],
              })
            );
          }

          if (exp.achievements.trim()) {
            children.push(
              new Paragraph({
                spacing: { after: 80 },
                children: [
                  new TextRun({
                    text: 'Key Achievement: ',
                    bold: true,
                    size: bodySizeHalfPt - 1,
                    color: primaryHex,
                    font: wordFont,
                  }),
                  new TextRun({
                    text: exp.achievements.trim(),
                    size: bodySizeHalfPt - 1,
                    color: '475569',
                    font: wordFont,
                  }),
                ],
              })
            );
          }
        }
        break;
      }

      case 'education': {
        for (const edu of resume.education) {
          const dates = [edu.startDate, edu.endDate].filter(Boolean).join(' – ');
          children.push(
            new Paragraph({
              spacing: { before: 60, after: 30 },
              tabStops: [{ type: TabStopType.RIGHT, position: printableWidthTwip }],
              children: [
                new TextRun({
                  text: edu.degree || 'Degree',
                  bold: true,
                  size: bodySizeHalfPt,
                  color: primaryHex,
                  font: wordFont,
                }),
                ...(dates
                  ? [
                      new TextRun({
                        text: `\t${dates}`,
                        size: Math.max(bodySizeHalfPt - 2, 16),
                        color: '64748B',
                        font: wordFont,
                      }),
                    ]
                  : []),
              ],
            })
          );
          const instLine = [edu.institution, edu.location, edu.gpa ? `GPA: ${edu.gpa}` : '']
            .filter(Boolean)
            .join(' · ');
          if (instLine) {
            children.push(
              new Paragraph({
                spacing: { after: 40 },
                children: [
                  new TextRun({
                    text: instLine,
                    size: Math.max(bodySizeHalfPt - 1, 16),
                    color: '475569',
                    font: wordFont,
                  }),
                ],
              })
            );
          }
          if (edu.description.trim()) {
            children.push(
              new Paragraph({
                spacing: { after: 80 },
                children: [
                  new TextRun({
                    text: edu.description.trim(),
                    size: bodySizeHalfPt,
                    color: textHex,
                    font: wordFont,
                  }),
                ],
              })
            );
          }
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
          children.push(
            new Paragraph({
              spacing: { after: 80 },
              children: [
                new TextRun({
                  text: resume.skills.map((s) => s.name.trim()).filter(Boolean).join(', '),
                  size: bodySizeHalfPt,
                  color: textHex,
                  font: wordFont,
                }),
              ],
            })
          );
        } else {
          for (const [cat, items] of entries) {
            children.push(
              new Paragraph({
                spacing: { after: 40 },
                children: [
                  new TextRun({
                    text: `${cat}: `,
                    bold: true,
                    size: bodySizeHalfPt,
                    color: primaryHex,
                    font: wordFont,
                  }),
                  new TextRun({
                    text: items.join(', '),
                    size: bodySizeHalfPt,
                    color: textHex,
                    font: wordFont,
                  }),
                ],
              })
            );
          }
        }
        break;
      }

      case 'projects': {
        for (const proj of resume.projects) {
          const dates = [proj.startDate, proj.endDate].filter(Boolean).join(' – ');
          children.push(
            new Paragraph({
              spacing: { before: 60, after: 30 },
              tabStops: [{ type: TabStopType.RIGHT, position: printableWidthTwip }],
              children: [
                new TextRun({
                  text: proj.name || 'Project',
                  bold: true,
                  size: bodySizeHalfPt,
                  color: primaryHex,
                  font: wordFont,
                }),
                ...(proj.url
                  ? [
                      new TextRun({
                        text: ` · ${proj.url}`,
                        size: Math.max(bodySizeHalfPt - 2, 16),
                        color: accentHex,
                        font: wordFont,
                      }),
                    ]
                  : []),
                ...(dates
                  ? [
                      new TextRun({
                        text: `\t${dates}`,
                        size: Math.max(bodySizeHalfPt - 2, 16),
                        color: '64748B',
                        font: wordFont,
                      }),
                    ]
                  : []),
              ],
            })
          );
          if (proj.technologies) {
            children.push(
              new Paragraph({
                spacing: { after: 30 },
                children: [
                  new TextRun({
                    text: `Technologies: ${proj.technologies}`,
                    size: Math.max(bodySizeHalfPt - 2, 16),
                    color: '475569',
                    font: wordFont,
                  }),
                ],
              })
            );
          }
          if (proj.description.trim()) {
            children.push(
              new Paragraph({
                spacing: { after: 70 },
                children: [
                  new TextRun({
                    text: proj.description.trim(),
                    size: bodySizeHalfPt,
                    color: textHex,
                    font: wordFont,
                  }),
                ],
              })
            );
          }
        }
        break;
      }

      case 'certifications': {
        for (const cert of resume.certifications) {
          children.push(
            new Paragraph({
              bullet: { level: 0 },
              spacing: { after: 40 },
              children: [
                new TextRun({
                  text: cert.name,
                  bold: true,
                  size: bodySizeHalfPt,
                  color: primaryHex,
                  font: wordFont,
                }),
                new TextRun({
                  text: [cert.issuer ? ` — ${cert.issuer}` : '', cert.issueDate ? ` (${cert.issueDate})` : '']
                    .filter(Boolean)
                    .join(''),
                  size: bodySizeHalfPt,
                  color: textHex,
                  font: wordFont,
                }),
              ],
            })
          );
        }
        break;
      }

      case 'languages': {
        for (const lang of resume.languages) {
          children.push(
            new Paragraph({
              spacing: { after: 35 },
              children: [
                new TextRun({
                  text: `${lang.name}: `,
                  bold: true,
                  size: bodySizeHalfPt,
                  color: primaryHex,
                  font: wordFont,
                }),
                new TextRun({
                  text: lang.proficiency,
                  size: bodySizeHalfPt,
                  color: textHex,
                  font: wordFont,
                }),
              ],
            })
          );
        }
        break;
      }

      case 'awards': {
        for (const awd of resume.awards) {
          children.push(
            new Paragraph({
              spacing: { after: 40 },
              children: [
                new TextRun({
                  text: [awd.title, awd.issuer, awd.date].filter(Boolean).join(' · '),
                  bold: true,
                  size: bodySizeHalfPt,
                  color: primaryHex,
                  font: wordFont,
                }),
              ],
            })
          );
          if (awd.description) {
            children.push(
              new Paragraph({
                spacing: { after: 60 },
                children: [
                  new TextRun({
                    text: awd.description,
                    size: bodySizeHalfPt,
                    color: textHex,
                    font: wordFont,
                  }),
                ],
              })
            );
          }
        }
        break;
      }

      case 'volunteer': {
        for (const vol of resume.volunteer) {
          children.push(
            new Paragraph({
              spacing: { after: 40 },
              children: [
                new TextRun({
                  text: [vol.role, vol.organization, [vol.startDate, vol.endDate].filter(Boolean).join(' – ')]
                    .filter(Boolean)
                    .join(' · '),
                  bold: true,
                  size: bodySizeHalfPt,
                  color: primaryHex,
                  font: wordFont,
                }),
              ],
            })
          );
          if (vol.description) {
            children.push(
              new Paragraph({
                spacing: { after: 70 },
                children: [
                  new TextRun({
                    text: vol.description,
                    size: bodySizeHalfPt,
                    color: textHex,
                    font: wordFont,
                  }),
                ],
              })
            );
          }
        }
        break;
      }

      case 'publications': {
        for (const pub of resume.publications) {
          children.push(
            new Paragraph({
              spacing: { after: 40 },
              children: [
                new TextRun({
                  text: [pub.title, pub.publisher, pub.date].filter(Boolean).join(' · '),
                  bold: true,
                  size: bodySizeHalfPt,
                  color: primaryHex,
                  font: wordFont,
                }),
              ],
            })
          );
          if (pub.summary) {
            children.push(
              new Paragraph({
                spacing: { after: 60 },
                children: [
                  new TextRun({
                    text: pub.summary,
                    size: bodySizeHalfPt,
                    color: textHex,
                    font: wordFont,
                  }),
                ],
              })
            );
          }
        }
        break;
      }

      case 'courses': {
        for (const crs of resume.courses) {
          children.push(
            new Paragraph({
              bullet: { level: 0 },
              spacing: { after: 35 },
              children: [
                new TextRun({
                  text: [crs.title, crs.provider, crs.completionDate].filter(Boolean).join(' · '),
                  size: bodySizeHalfPt,
                  color: textHex,
                  font: wordFont,
                }),
              ],
            })
          );
        }
        break;
      }

      case 'interests': {
        children.push(
          new Paragraph({
            spacing: { after: 60 },
            children: [
              new TextRun({
                text: resume.interests.map((i) => i.name).filter(Boolean).join(' · '),
                size: bodySizeHalfPt,
                color: textHex,
                font: wordFont,
              }),
            ],
          })
        );
        break;
      }

      case 'references': {
        for (const rf of resume.references) {
          children.push(
            new Paragraph({
              spacing: { after: 50 },
              children: [
                new TextRun({
                  text: [rf.name, rf.title, rf.company, rf.email, rf.phone].filter(Boolean).join(' · '),
                  size: bodySizeHalfPt,
                  color: textHex,
                  font: wordFont,
                }),
              ],
            })
          );
        }
        break;
      }

      default: {
        const custom = resume.customSections.find((c) => c.id === sec.key || c.id === sec.id);
        if (custom) {
          for (const it of custom.items) {
            const head = [it.title, it.subtitle, it.date].filter(Boolean).join(' · ');
            if (head) {
              children.push(
                new Paragraph({
                  spacing: { after: 35 },
                  children: [
                    new TextRun({
                      text: head,
                      bold: true,
                      size: bodySizeHalfPt,
                      color: primaryHex,
                      font: wordFont,
                    }),
                  ],
                })
              );
            }
            if (it.description) {
              children.push(
                new Paragraph({
                  spacing: { after: 70 },
                  children: [
                    new TextRun({
                      text: it.description,
                      size: bodySizeHalfPt,
                      color: textHex,
                      font: wordFont,
                    }),
                  ],
                })
              );
            }
          }
        }
        break;
      }
    }
  };

  for (const sec of resume.sectionOrder) {
    if (sectionHasContent(resume, sec)) {
      renderSection(sec);
    }
  }

  const wordDoc = new Document({
    sections: [
      {
        properties: {
          page: {
            size: {
              width: 11906,
              height: 16838,
            },
            margin: {
              top: marginTwip,
              right: marginTwip,
              bottom: marginTwip,
              left: marginTwip,
            },
          },
        },
        footers: ds.showPageNumbers
          ? {
              default: new Footer({
                children: [
                  new Paragraph({
                    alignment: AlignmentType.RIGHT,
                    children: [
                      new TextRun({
                        children: ['Page ', PageNumber.CURRENT, ' of ', PageNumber.TOTAL_PAGES],
                        size: 16,
                        color: '64748B',
                        font: wordFont,
                      }),
                    ],
                  }),
                ],
              }),
            }
          : undefined,
        children,
      },
    ],
  });

  const blob = await Packer.toBlob(wordDoc);
  const fileName = `${sanitizeFileName(p.fullName || resume.title)}.docx`;
  saveAs(blob, fileName);
}
