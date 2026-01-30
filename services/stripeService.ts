import { loadStripe } from '@stripe/stripe-js';

// Clés Stripe (à configurer dans .env.local)
const STRIPE_PUBLIC_KEY = import.meta.env.VITE_STRIPE_PUBLIC_KEY || '';

export const stripePromise = loadStripe(STRIPE_PUBLIC_KEY);

export const PRICING = {
  PREMIUM: {
    name: 'Premium',
    price: 29,
    priceId: 'price_premium', // À remplacer par le vrai ID Stripe
    features: [
      'ICP Complet avec triggers',
      'Messages LinkedIn & Email personnalisés',
      'Keywords à utiliser/éviter',
      'Anti-ICP',
      'Score de clarté'
    ]
  },
  POWER: {
    name: 'Power',
    price: 79,
    priceId: 'price_power', // À remplacer par le vrai ID Stripe
    features: [
      'Tout Premium +',
      'Signaux prédictifs',
      'Messagerie par maturité client',
      'Stress tests scénarios',
      'Buying journey complet',
      'Objections cachées',
      'Templates copy-paste',
      'Séquence de vente 7 jours',
      'Script de closing'
    ]
  }
};

export const createCheckoutSession = async (tier: 'PREMIUM' | 'POWER') => {
  try {
    const response = await fetch('/api/create-checkout-session', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        priceId: PRICING[tier].priceId,
        tier: tier
      }),
    });

    const session = await response.json();

    const stripe = await stripePromise;
    if (!stripe) throw new Error('Stripe not loaded');

    const result = await stripe.redirectToCheckout({
      sessionId: session.id,
    });

    if (result.error) {
      throw new Error(result.error.message);
    }
  } catch (error) {
    console.error('Erreur checkout:', error);
    throw error;
  }
};
