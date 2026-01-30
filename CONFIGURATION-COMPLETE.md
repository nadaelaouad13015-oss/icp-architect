# 🚀 Configuration Complète - ICP Architect

## ✅ FONCTIONNALITÉS IMPLÉMENTÉES :

1. ✅ **Authentification Clerk** - Connexion/Inscription sécurisée
2. ✅ **Paiements Stripe** - Checkout + Webhook
3. ✅ **Système de subscription** - Free/Premium/Power avec vérification
4. ✅ **Export PDF** - Téléchargement de l'ICP en PDF professionnel
5. ✅ **Pricing Modal** - Interface de sélection de tier
6. ✅ **Success Page** - Confirmation après paiement

## 🔧 CONFIGURATION RAPIDE (15 minutes)

### ÉTAPE 1 : Clerk (Authentification) - 5 min

1. **Créer un compte :** https://dashboard.clerk.com/sign-up

2. **Créer une application :**
   - Nom : ICP Architect
   - Sélectionner : Email + Password

3. **Récupérer les clés :** https://dashboard.clerk.com/apps/[votre-app]/api-keys
   - **Publishable key** : `pk_test_...`
   - **Secret key** : `sk_test_...`

4. **Configurer les URLs :**
   - Sign-in URL : `/sign-in`
   - Sign-up URL : `/sign-up`
   - After sign-in : `/`
   - After sign-up : `/`

### ÉTAPE 2 : Stripe (Paiements) - 5 min

1. **Compte Stripe :** https://dashboard.stripe.com/register

2. **Créer les produits :** https://dashboard.stripe.com/products

   **Premium - 29€ :**
   - Nom : ICP Architect Premium
   - Prix : 29 EUR (paiement unique)
   - Copier le **Price ID** : `price_...`

   **Power - 79€ :**
   - Nom : ICP Architect Power
   - Prix : 79 EUR (paiement unique)
   - Copier le **Price ID** : `price_...`

3. **Récupérer les clés :** https://dashboard.stripe.com/apikeys
   - Publishable : `pk_test_...`
   - Secret : `sk_test_...`

### ÉTAPE 3 : Variables d'environnement - 3 min

**Créer `.env.local` :**
```bash
# Gemini AI
VITE_GEMINI_API_KEY=votre_cle_gemini

# Clerk
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...

# Stripe
VITE_STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_... (on configure après déploiement)
```

**Sur Vercel :**
```bash
vercel env add VITE_GEMINI_API_KEY
vercel env add VITE_CLERK_PUBLISHABLE_KEY
vercel env add VITE_STRIPE_PUBLIC_KEY
vercel env add STRIPE_SECRET_KEY
vercel env add STRIPE_WEBHOOK_SECRET
```

### ÉTAPE 4 : Mettre à jour les Price IDs - 1 min

Dans `services/stripeService.ts` :
```typescript
export const PRICING = {
  PREMIUM: {
    priceId: 'price_VOTRE_PRICE_ID_PREMIUM', // ← ICI
    // ...
  },
  POWER: {
    priceId: 'price_VOTRE_PRICE_ID_POWER', // ← ICI
    // ...
  }
};
```

### ÉTAPE 5 : GitHub + Déploiement - 5 min

**Option A : Via GitHub CLI**
```bash
cd ~/icp-architect
gh repo create icp-architect --private --source=. --push
```

**Option B : Manuellement**
```bash
# 1. Créer repo sur https://github.com/new
# 2. Puis :
cd ~/icp-architect
git remote add origin https://github.com/VOTRE_USERNAME/icp-architect.git
git push -u origin main
```

**Déployer sur Vercel :**
```bash
vercel --prod
```

### ÉTAPE 6 : Configurer le Webhook Stripe - 2 min

1. https://dashboard.stripe.com/webhooks
2. "+ Add endpoint"
3. URL : `https://votre-app.vercel.app/api/webhook`
4. Événements :
   - `checkout.session.completed`
   - `payment_intent.payment_failed`
5. Copier le **Signing secret** : `whsec_...`
6. L'ajouter dans Vercel env vars

## 🧪 TESTER EN LOCAL :

```bash
cd ~/icp-architect
npm run dev
```

Ouvrez http://localhost:5173

**Test paiement Stripe :**
- Carte : `4242 4242 4242 4242`
- Date : n'importe quelle date future
- CVC : 123

## 📋 CHECKLIST AVANT LANCEMENT :

- [ ] Compte Clerk créé et configuré
- [ ] Compte Stripe créé avec 2 produits
- [ ] Variables d'environnement configurées (.env.local + Vercel)
- [ ] Price IDs mis à jour dans le code
- [ ] Repo GitHub créé et code pushé
- [ ] App déployée sur Vercel
- [ ] Webhook Stripe configuré
- [ ] Test de paiement réussi en local
- [ ] Test de paiement réussi en production

## 🎯 APRÈS LE LANCEMENT :

### Semaine 1 : Product Hunt
- Préparer screenshots + video démo
- Lancer un mardi/mercredi
- Offre : 50% off les 100 premiers (14.5€ et 39.5€)

### Semaine 2-3 : LinkedIn
- 10 posts sur l'ICP, la prospection, le sales
- Partager des exemples d'ICP générés
- Témoignages early adopters

### Mois 2 : SEO
- Générer 100 pages `/icp-[industry]`
- Articles de blog
- Guest posts

### Mois 3 : Partenariats
- Lemlist, Apollo, HubSpot
- Agences de prospection
- Communautés sales (SalesHacker, etc.)

## 💰 PRICING RECOMMANDÉ :

**Lancement (1er mois) :**
- Premium : 14.5€ (au lieu de 29€)
- Power : 39.5€ (au lieu de 79€)

**Après 100 clients :**
- Premium : 29€
- Power : 79€

**Après 500 clients :**
- Premium : 49€
- Power : 129€
- Enterprise : 299€ (custom branding + support)

## 📊 OBJECTIFS 3 MOIS :

| Mois | Clients | MRR |
|------|---------|-----|
| M1 | 30 (20 Premium, 10 Power) | 1,370€ |
| M2 | 80 (50 Premium, 30 Power) | 3,820€ |
| M3 | 150 (90 Premium, 60 Power) | 7,350€ |

**ARR en M3 : 88,200€** 🎯

---

🚀 **Vous avez tout ce qu'il faut pour lancer !**
