# 🔐 Configuration Stripe pour ICP Architect

## Étape 1 : Créer un compte Stripe

1. Allez sur : https://dashboard.stripe.com/register
2. Créez un compte (ou connectez-vous)

## Étape 2 : Récupérer les clés API

1. Allez sur : https://dashboard.stripe.com/apikeys
2. Copiez votre **Publishable key** (commence par `pk_test_...`)
3. Copiez votre **Secret key** (commence par `sk_test_...`)

## Étape 3 : Créer les produits

1. Allez sur : https://dashboard.stripe.com/products

### Produit Premium (29€)
- Cliquez sur "+ Ajouter un produit"
- Nom : **ICP Architect - Premium**
- Prix : **29 EUR**
- Type : **Paiement unique**
- Cliquez sur "Save product"
- **Copiez le Price ID** (commence par `price_...`)

### Produit Power (79€)
- Cliquez sur "+ Ajouter un produit"
- Nom : **ICP Architect - Power**
- Prix : **79 EUR**
- Type : **Paiement unique**
- Cliquez sur "Save product"
- **Copiez le Price ID** (commence par `price_...`)

## Étape 4 : Configurer le Webhook

1. Allez sur : https://dashboard.stripe.com/webhooks
2. Cliquez sur "+ Add endpoint"
3. Endpoint URL : `https://votre-app.vercel.app/api/webhook`
4. Événements à écouter :
   - `checkout.session.completed`
   - `payment_intent.payment_failed`
5. Copiez le **Signing secret** (commence par `whsec_...`)

## Étape 5 : Ajouter les variables d'environnement

### Dans .env.local (local)
```
VITE_STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

### Sur Vercel (production)
```bash
vercel env add VITE_STRIPE_PUBLIC_KEY
vercel env add STRIPE_SECRET_KEY
vercel env add STRIPE_WEBHOOK_SECRET
```

Ou via le dashboard : https://vercel.com/votre-projet/settings/environment-variables

## Étape 6 : Mettre à jour les Price IDs

Dans `services/stripeService.ts`, remplacez :
```typescript
PREMIUM: {
  priceId: 'price_VOTRE_PRICE_ID_PREMIUM',
  // ...
},
POWER: {
  priceId: 'price_VOTRE_PRICE_ID_POWER',
  // ...
}
```

## Tester en local

```bash
npm run dev
```

## Passer en production

1. Une fois testé, allez sur : https://dashboard.stripe.com/settings/toggle_livemode
2. Activez le "Live mode"
3. Récupérez les clés **production** (pk_live_... et sk_live_...)
4. Mettez à jour les variables d'environnement sur Vercel

---

✅ Une fois configuré, vous pourrez accepter des paiements !
