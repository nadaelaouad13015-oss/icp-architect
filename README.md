# 🎯 ICP Architect

**L'outil qui transforme vos intuitions floues en stratégie de vente laser-focused en 10 minutes.**

Générez votre Ideal Customer Profile complet avec l'IA, puis recevez des messages prêts à l'emploi, des triggers d'achat, et un système de vente complet.

🚀 **[Essayer gratuitement](https://icp-architect.vercel.app)** | 📖 **[Documentation](#)**

---

## ✨ Fonctionnalités

### 🆓 Version Gratuite
- ✅ ICP de base (persona + pains + goals)
- ✅ Analyse de qualité en temps réel
- ✅ Génération IA avec Gemini

### 💎 Premium (29€)
- ✅ Tout Gratuit +
- ✅ ICP complet avec triggers d'achat
- ✅ Messages LinkedIn & Email personnalisés
- ✅ Keywords à utiliser/éviter
- ✅ Anti-ICP (qui NE PAS cibler)
- ✅ Score de clarté
- ✅ Export PDF

### 🚀 Power (79€)
- ✅ Tout Premium +
- ✅ **Power System** : Signaux prédictifs
- ✅ Messagerie adaptée à la maturité client
- ✅ Stress tests de scénarios
- ✅ Buying journey complet
- ✅ Objections cachées + réponses
- ✅ **Templates copy-paste** prêts à l'emploi
- ✅ **Séquence de vente** 7 jours
- ✅ **Script de closing** avec gestion d'objections

---

## 🎯 Pour qui ?

- **Fondateurs** qui veulent cibler juste
- **Sales Directors** qui structurent leur équipe
- **Growth Hackers** qui lancent de nouvelles offres
- **Consultants** qui conseillent des clients

---

## 🛠 Stack Technique

- **Frontend** : React + TypeScript + Vite
- **IA** : Google Gemini
- **Auth** : Clerk
- **Paiements** : Stripe
- **Hosting** : Vercel
- **PDF** : jsPDF

---

## 🚀 Installation Locale

```bash
# Cloner le repo
git clone https://github.com/VOTRE_USERNAME/icp-architect.git
cd icp-architect

# Installer les dépendances
npm install

# Configurer les variables d'environnement
cp .env.example .env.local
# Puis éditer .env.local avec vos clés

# Lancer en dev
npm run dev
```

Ouvrez http://localhost:5173

---

## 📋 Configuration

Voir [CONFIGURATION-COMPLETE.md](./CONFIGURATION-COMPLETE.md) pour le guide complet.

### Variables d'environnement requises :

- `VITE_GEMINI_API_KEY` - Clé API Gemini
- `VITE_CLERK_PUBLISHABLE_KEY` - Clé publique Clerk
- `VITE_STRIPE_PUBLIC_KEY` - Clé publique Stripe
- `STRIPE_SECRET_KEY` - Clé secrète Stripe
- `STRIPE_WEBHOOK_SECRET` - Secret webhook Stripe

---

## 📊 Business Model

**One-time payments** (pas d'abonnement) :
- Premium : 29€
- Power : 79€

**Objectif 3 mois :** 7,350€ MRR (~88K€ ARR)

---

## 🎨 Captures d'écran

[TODO: Ajouter screenshots]

---

## 📝 Roadmap

- [ ] Intégration Supabase (historique des ICP)
- [ ] Mode abonnement mensuel
- [ ] API publique
- [ ] White label pour agences
- [ ] Templates marketplace
- [ ] Intégrations CRM (HubSpot, Pipedrive)

---

## 🤝 Contribution

Les contributions sont les bienvenues ! Ouvrez une issue ou une PR.

---

## 📄 Licence

MIT

---

## 📧 Contact

- **Email** : support@icp-architect.com
- **Twitter** : [@icp_architect](#)
- **LinkedIn** : [ICP Architect](#)

---

**Fait avec ❤️ et Claude**
