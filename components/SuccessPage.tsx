import React, { useEffect } from 'react';
import { Button } from './Button';

interface SuccessPageProps {
  tier: 'PREMIUM' | 'POWER';
  onContinue: () => void;
}

export const SuccessPage: React.FC<SuccessPageProps> = ({ tier, onContinue }) => {
  useEffect(() => {
    // Confetti animation ou autre célébration
    console.log('🎉 Paiement réussi pour tier:', tier);
  }, [tier]);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-green-50 to-blue-50">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        <div className="text-6xl mb-4">🎉</div>

        <h1 className="text-3xl font-bold mb-4">
          Bienvenue dans {tier === 'PREMIUM' ? 'Premium' : 'Power'} !
        </h1>

        <p className="text-gray-600 mb-6">
          Votre paiement a été confirmé. Vous avez maintenant accès à toutes les fonctionnalités {tier === 'PREMIUM' ? 'Premium' : 'Power'}.
        </p>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <p className="text-sm text-blue-800">
            📧 Un email de confirmation a été envoyé à votre adresse.
          </p>
        </div>

        {tier === 'POWER' && (
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
            <p className="text-sm font-semibold text-purple-800 mb-2">
              🚀 Power System débloqué !
            </p>
            <ul className="text-xs text-purple-700 text-left space-y-1">
              <li>✓ Signaux prédictifs</li>
              <li>✓ Buying journey complet</li>
              <li>✓ Templates copy-paste</li>
              <li>✓ Séquence de vente 7 jours</li>
              <li>✓ Script de closing</li>
            </ul>
          </div>
        )}

        <Button onClick={onContinue} className="w-full py-3">
          Accéder à mon ICP {tier}
        </Button>

        <p className="text-xs text-gray-500 mt-4">
          Besoin d'aide ? Contactez-nous à support@icp-architect.com
        </p>
      </div>
    </div>
  );
};
