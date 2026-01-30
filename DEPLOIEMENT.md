# 🚀 Guide de Déploiement - ICP Architect

## ✅ Ce qui est DÉJÀ fait :

1. ✅ **Git initialisé** - Code versionné
2. ✅ **Stripe intégré** - Checkout + Webhook
3. ✅ **Pricing Modal** - Interface de paiement
4. ✅ **Success Page** - Confirmation après paiement
5. ✅ **API Backend** - Serverless functions Vercel

## 🔧 Ce qu'il faut faire MAINTENANT :

### ÉTAPE 1 : Créer un compte Stripe (5 min)

1. **Inscription :** https://dashboard.stripe.com/register
2. **Récupérer les clés :** https://dashboard.stripe.com/apikeys
   - Publishable key : `pk_test_...`
   - Secret key : `sk_test_...`

3. **Créer les produits :** https://dashboard.stripe.com/products

   **Produit 1 - Premium (29€) :**
   - Nom : ICP Architect - Premium
   - Prix : 29 EUR (paiement unique)
   - **Copier le Price ID** → `price_...`

   **Produit 2 - Power (79€) :**
   - Nom : ICP Architect - Power
   - Prix : 79 EUR (paiement unique)
   - **Copier le Price ID** → `price_...`

### ÉTAPE 2 : Configurer les variables d'environnement

**Dans votre fichier `.env.local` :**
```bash
VITE_GEMINI_API_KEY=votre_cle_gemini
VITE_STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_... (on le configure après)
```

**Sur Vercel :**
```bash
# Option 1 : Via CLI
vercel env add VITE_GEMINI_API_KEY
vercel env add VITE_STRIPE_PUBLIC_KEY
vercel env add STRIPE_SECRET_KEY
vercel env add STRIPE_WEBHOOK_SECRET

# Option 2 : Via Dashboard
# Allez sur https://vercel.com/votre-projet/settings/environment-variables
```

### ÉTAPE 3 : Mettre à jour les Price IDs

Dans `services/stripeService.ts`, ligne 8-9 :
```typescript
PREMIUM: {
  priceId: 'price_VOTRE_PRICE_ID_PREMIUM', // ← Remplacer ici
  // ...
},
POWER: {
  priceId: 'price_VOTRE_PRICE_ID_POWER', // ← Remplacer ici
  // ...
}
```

### ÉTAPE 4 : Pousser sur GitHub

```bash
# Créer le repo sur GitHub (si pas encore fait)
gh repo create icp-architect --private --source=. --push

# OU manuellement :
# 1. Créer un repo sur https://github.com/new
# 2. Puis :
git remote add origin https://github.com/VOTRE_USERNAME/icp-architect.git
git branch -M main
git push -u origin main
```

### ÉTAPE 5 : Déployer sur Vercel

```bash
# Le projet est déjà lié à Vercel
# Il suffit de pousser pour redéployer
git push origin main

# Vercel redéploie automatiquement
```

**Ou via CLI :**
```bash
npm install -g vercel
vercel --prod
```

### ÉTAPE 6 : Configurer le Webhook Stripe

1. Allez sur : https://dashboard.stripe.com/webhooks
2. Cliquez sur "+ Add endpoint"
3. Endpoint URL : `https://icp-architect.vercel.app/api/webhook`
4. Événements : `checkout.session.completed`, `payment_intent.payment_failed`
5. **Copiez le Signing secret** : `whsec_...`
6. Ajoutez-le dans les variables d'environnement Vercel

### ÉTAPE 7 : Tester le paiement

1. Allez sur votre app : https://icp-architect.vercel.app
2. Complétez le formulaire ICP
3. Cliquez sur "Débloquer Premium"
4. Utilisez la carte de test Stripe :
   - Numéro : `4242 4242 4242 4242`
   - Date : n'importe quelle date future
   - CVC : n'importe quel 3 chiffres

## 🎯 Prochaines améliorations (optionnel) :

- [ ] Authentification (Clerk) - pour sauvegarder les ICP
- [ ] Base de données (Supabase) - historique des générations
- [ ] Export PDF - télécharger l'ICP en PDF
- [ ] Analytics - tracker les conversions
- [ ] Email automation - Envoyer l'ICP par email

## 📱 Support

- Docs Stripe : https://docs.stripe.com/
- Docs Vercel : https://vercel.com/docs
- Besoin d'aide ? Demandez à Claude !

---

🚀 **Votre app est prête à faire de l'argent !**
