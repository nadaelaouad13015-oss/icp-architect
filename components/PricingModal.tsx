import React, { useState } from 'react';
import { PRICING, createCheckoutSession } from '../services/stripeService';
import { Button } from './Button';

interface PricingModalProps {
  onClose: () => void;
  currentTier?: 'PREMIUM' | 'POWER';
}

export const PricingModal: React.FC<PricingModalProps> = ({ onClose, currentTier = 'PREMIUM' }) => {
  const [loading, setLoading] = useState(false);
  const [selectedTier, setSelectedTier] = useState<'PREMIUM' | 'POWER'>(currentTier);

  const handlePurchase = async () => {
    setLoading(true);
    try {
      await createCheckoutSession(selectedTier);
    } catch (error) {
      console.error(error);
      alert('Erreur lors du paiement. Veuillez réessayer.');
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold">Débloquez votre ICP complet</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">
            ×
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Premium Card */}
          <div
            className={`border-2 rounded-xl p-6 cursor-pointer transition-all ${
              selectedTier === 'PREMIUM'
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-blue-300'
            }`}
            onClick={() => setSelectedTier('PREMIUM')}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold">{PRICING.PREMIUM.name}</h3>
              <div className="text-right">
                <div className="text-3xl font-bold">{PRICING.PREMIUM.price}€</div>
                <div className="text-sm text-gray-500">paiement unique</div>
              </div>
            </div>

            <ul className="space-y-2">
              {PRICING.PREMIUM.features.map((feature, idx) => (
                <li key={idx} className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Power Card */}
          <div
            className={`border-2 rounded-xl p-6 cursor-pointer transition-all relative ${
              selectedTier === 'POWER'
                ? 'border-purple-500 bg-purple-50'
                : 'border-gray-200 hover:border-purple-300'
            }`}
            onClick={() => setSelectedTier('POWER')}
          >
            <div className="absolute -top-3 left-6 bg-purple-500 text-white px-3 py-1 rounded-full text-xs font-bold">
              RECOMMANDÉ
            </div>

            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold">{PRICING.POWER.name}</h3>
              <div className="text-right">
                <div className="text-3xl font-bold">{PRICING.POWER.price}€</div>
                <div className="text-sm text-gray-500">paiement unique</div>
              </div>
            </div>

            <ul className="space-y-2">
              {PRICING.POWER.features.map((feature, idx) => (
                <li key={idx} className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex justify-between items-center">
          <div className="text-sm text-gray-600">
            🔒 Paiement sécurisé par Stripe
          </div>
          <Button
            onClick={handlePurchase}
            disabled={loading}
            className="px-8 py-3"
          >
            {loading ? 'Redirection...' : `Acheter ${PRICING[selectedTier].name} - ${PRICING[selectedTier].price}€`}
          </Button>
        </div>

        <div className="mt-4 text-center text-xs text-gray-500">
          Satisfaction garantie ou remboursé sous 7 jours
        </div>
      </div>
    </div>
  );
};
