import { portfolio } from '../data/portfolio.js';
import { translations } from '../data/translations.js';

export async function downloadCv(language = 'fr') {
  const { jsPDF } = await import('jspdf');
  const copy = translations[language];
  const pdf = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const left = 18;
  const right = pageWidth - left;
  let y = 20;

  const ensureSpace = (height) => {
    if (y + height > pageHeight - 16) {
      pdf.addPage();
      y = 18;
    }
  };

  const writeParagraph = (text, options = {}) => {
    const { size = 9, color = [77, 75, 88], lineHeight = 4.5, gap = 2 } = options;
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(size);
    pdf.setTextColor(...color);
    const lines = pdf.splitTextToSize(text, right - left);
    ensureSpace(lines.length * lineHeight + gap);
    pdf.text(lines, left, y);
    y += lines.length * lineHeight + gap;
  };

  const writeSection = (title) => {
    ensureSpace(12);
    y += 2;
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(10);
    pdf.setTextColor(107, 81, 209);
    pdf.text(title.toUpperCase(), left, y);
    y += 2;
    pdf.setDrawColor(224, 220, 237);
    pdf.line(left, y, right, y);
    y += 5;
  };

  pdf.setFillColor(25, 22, 36);
  pdf.rect(0, 0, pageWidth, 48, 'F');
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(22);
  pdf.setTextColor(255, 255, 255);
  pdf.text(portfolio.name, left, 22);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(11);
  pdf.setTextColor(195, 179, 255);
  pdf.text(copy.role, left, 30);
  pdf.setFontSize(8.5);
  pdf.setTextColor(226, 223, 234);
  pdf.text(`${copy.location}  ·  ${portfolio.email}`, left, 39);
  y = 57;

  writeParagraph(copy.bio, { size: 9.5, lineHeight: 4.8, color: [55, 53, 65], gap: 1 });
  writeSection(copy.skillsTitlePdf);
  const skillCategoryNames = { Frontend: copy.frontend, Backend: copy.backend, Tools: copy.tools };
  portfolio.skills.forEach(({ category, items }) => {
    writeParagraph(`${skillCategoryNames[category]}: ${items.join(' · ')}`, { size: 9, lineHeight: 4.5, gap: 1 });
  });

  writeSection(copy.projectsTitlePdf);
  portfolio.projects.forEach((project) => {
    writeParagraph(project.name, {
      size: 9.5,
      lineHeight: 4.6,
      color: [37, 34, 48],
      gap: 0.5,
    });
    writeParagraph(project.stack.join(' · '), { size: 8.5, lineHeight: 4.2, gap: 2 });
  });

  writeSection(copy.experienceTitlePdf);
  writeParagraph(copy.experienceDescription, { size: 8.5, lineHeight: 4.2, gap: 2 });

  writeSection(copy.educationTitlePdf);
  portfolio.education.forEach((item, index) => {
    const qualification = copy[index === 0 ? 'educationFullstack' : 'educationBaccalaureate'];
    writeParagraph(`${qualification} — ${item.institution} (${item.period})`, {
      size: 8.7,
      lineHeight: 4.3,
      gap: 1,
    });
  });
  writeParagraph(copy.javascriptCertificate, { size: 8.7, lineHeight: 4.3, gap: 1 });

  writeSection(copy.linksTitlePdf);
  writeParagraph(`${copy.emailPdf}: ${portfolio.email}`, { size: 8.5 });
  writeParagraph(`${copy.githubPdf}: ${portfolio.github}`, { size: 8.5 });
  pdf.save(`Fatima-Ezzahra-El-Gharad-CV-${language.toUpperCase()}.pdf`);
}
