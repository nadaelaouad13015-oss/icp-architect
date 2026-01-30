import { useState, useEffect } from 'react';
import { useUser } from '@clerk/clerk-react';

export type SubscriptionTier = 'FREE' | 'PREMIUM' | 'POWER';

interface Subscription {
  tier: SubscriptionTier;
  isActive: boolean;
  expiresAt?: Date;
}

export const useSubscription = () => {
  const { user } = useUser();
  const [subscription, setSubscription] = useState<Subscription>({
    tier: 'FREE',
    isActive: false,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSubscription = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        // Récupérer le tier depuis les metadata Clerk
        const userTier = user.publicMetadata?.tier as SubscriptionTier || 'FREE';

        setSubscription({
          tier: userTier,
          isActive: userTier !== 'FREE',
        });
      } catch (error) {
        console.error('Erreur récupération subscription:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSubscription();
  }, [user]);

  const hasAccess = (requiredTier: SubscriptionTier): boolean => {
    const tierHierarchy: Record<SubscriptionTier, number> = {
      FREE: 0,
      PREMIUM: 1,
      POWER: 2,
    };

    return tierHierarchy[subscription.tier] >= tierHierarchy[requiredTier];
  };

  return {
    subscription,
    loading,
    hasAccess,
  };
};
