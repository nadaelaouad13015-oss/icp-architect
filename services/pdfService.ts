import jsPDF from 'jspdf';
import type { FreeICP, PremiumICP, PowerSystem } from '../types';

export const exportToPDF = (
  freeData: FreeICP,
  premiumData?: PremiumICP,
  powerData?: PowerSystem
) => {
  const doc = new jsPDF();
  let yPos = 20;

  // Header
  doc.setFontSize(24);
  doc.setTextColor(30, 58, 138); // Blue
  doc.text('Votre ICP Complet', 20, yPos);
  yPos += 15;

  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  doc.text(`Généré le ${new Date().toLocaleDateString('fr-FR')}`, 20, yPos);
  yPos += 15;

  // Persona
  doc.setFontSize(16);
  doc.setTextColor(0, 0, 0);
  doc.text('Persona', 20, yPos);
  yPos += 8;

  doc.setFontSize(11);
  doc.text(`Nom: ${freeData.persona.name}`, 25, yPos);
  yPos += 6;
  doc.text(`Rôle: ${freeData.persona.role}`, 25, yPos);
  yPos += 6;
  doc.text(`Type d'entreprise: ${freeData.persona.companyType}`, 25, yPos);
  yPos += 6;
  doc.text(`Maturité: ${freeData.persona.maturity}`, 25, yPos);
  yPos += 10;

  // Context
  doc.setFontSize(16);
  doc.text('Contexte', 20, yPos);
  yPos += 8;

  doc.setFontSize(10);
  const contextLines = doc.splitTextToSize(freeData.context, 170);
  doc.text(contextLines, 25, yPos);
  yPos += contextLines.length * 5 + 5;

  // Pains
  if (yPos > 250) {
    doc.addPage();
    yPos = 20;
  }

  doc.setFontSize(16);
  doc.text('Points de douleur', 20, yPos);
  yPos += 8;

  doc.setFontSize(10);
  freeData.pains.forEach((pain, idx) => {
    if (yPos > 270) {
      doc.addPage();
      yPos = 20;
    }
    doc.text(`${idx + 1}. ${pain}`, 25, yPos);
    yPos += 6;
  });
  yPos += 5;

  // Goals
  if (yPos > 250) {
    doc.addPage();
    yPos = 20;
  }

  doc.setFontSize(16);
  doc.text('Objectifs', 20, yPos);
  yPos += 8;

  doc.setFontSize(10);
  freeData.goals.forEach((goal, idx) => {
    if (yPos > 270) {
      doc.addPage();
      yPos = 20;
    }
    doc.text(`${idx + 1}. ${goal}`, 25, yPos);
    yPos += 6;
  });

  // Premium data
  if (premiumData) {
    doc.addPage();
    yPos = 20;

    doc.setFontSize(18);
    doc.setTextColor(147, 51, 234); // Purple
    doc.text('Section Premium', 20, yPos);
    yPos += 12;

    // Triggers
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text('Signaux d\'achat', 20, yPos);
    yPos += 8;

    doc.setFontSize(10);
    premiumData.triggers.forEach((trigger, idx) => {
      if (yPos > 270) {
        doc.addPage();
        yPos = 20;
      }
      doc.text(`• ${trigger}`, 25, yPos);
      yPos += 6;
    });
    yPos += 5;

    // Messages
    if (yPos > 200) {
      doc.addPage();
      yPos = 20;
    }

    doc.setFontSize(14);
    doc.text('Messages type', 20, yPos);
    yPos += 8;

    doc.setFontSize(10);
    doc.text('LinkedIn:', 25, yPos);
    yPos += 5;
    const linkedinLines = doc.splitTextToSize(premiumData.messages.linkedin, 165);
    doc.text(linkedinLines, 30, yPos);
    yPos += linkedinLines.length * 5 + 5;

    doc.text('Email:', 25, yPos);
    yPos += 5;
    const emailLines = doc.splitTextToSize(premiumData.messages.email, 165);
    doc.text(emailLines, 30, yPos);
    yPos += emailLines.length * 5 + 5;
  }

  // Footer
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text(
      `Page ${i} sur ${pageCount} | Généré par ICP Architect`,
      20,
      285
    );
  }

  // Download
  const filename = `ICP-${freeData.persona.name.replace(/\s+/g, '-')}-${Date.now()}.pdf`;
  doc.save(filename);
};
