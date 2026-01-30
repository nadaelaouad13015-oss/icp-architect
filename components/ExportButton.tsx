import React from 'react';
import { Button } from './Button';
import { exportToPDF } from '../services/pdfService';
import type { FreeICP, PremiumICP, PowerSystem } from '../types';

interface ExportButtonProps {
  freeData: FreeICP;
  premiumData?: PremiumICP;
  powerData?: PowerSystem;
}

export const ExportButton: React.FC<ExportButtonProps> = ({
  freeData,
  premiumData,
  powerData,
}) => {
  const handleExport = () => {
    try {
      exportToPDF(freeData, premiumData, powerData);
    } catch (error) {
      console.error('Erreur export PDF:', error);
      alert('Erreur lors de l\'export PDF. Veuillez réessayer.');
    }
  };

  return (
    <Button onClick={handleExport} className="flex items-center gap-2">
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
      Télécharger en PDF
    </Button>
  );
};
