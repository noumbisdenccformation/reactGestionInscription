# 🎓 Plateforme d'Inscription en Ligne

Système complet de gestion des inscriptions pour établissements scolaires/universitaires avec workflow automatisé.

## 🚀 Fonctionnalités

### Espace Candidat
- ✅ Formulaire intelligent en 5 étapes
- 📄 Upload de documents avec preview
- 💾 Sauvegarde automatique
- 📧 Notifications en temps réel

### Espace Administrateur
- 📊 Dashboard avec statistiques temps réel
- 📑 Gestion et validation des dossiers
- 📈 Carte thermique des inscriptions
- 📥 Export massif (Excel/CSV)

### Pages Publiques
- 🌐 Landing page moderne avec animations
- 🔐 Authentification multi-providers (Email, Google, Microsoft)
- 🤖 CAPTCHA intelligent

## 🛠 Technologies

- **Frontend**: React 18, Tailwind CSS, Framer Motion
- **Routing**: React Router v6
- **State Management**: Zustand
- **Forms**: React Hook Form + Zod
- **Charts**: Recharts
- **Icons**: Lucide React
- **Backend**: Spring Boot 3 (à configurer séparément)

## 📦 Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build pour production
npm run build
```

## 🔧 Configuration

1. Copier `.env.example` vers `.env`
2. Configurer les variables d'environnement
3. Lancer le projet

## 📁 Structure du Projet

```
src/
├── components/        # Composants réutilisables
├── pages/            # Pages de l'application
├── hooks/            # Custom hooks
├── store/            # State management (Zustand)
├── services/         # API services
├── utils/            # Utilitaires
└── styles/           # Styles globaux
```

## 🎯 Workflow d'Inscription

1. **Pré-inscription** - Formulaire initial + vérification email
2. **Documents** - Upload et contrôle automatique
3. **Paiement** - Intégration Stripe + génération reçu
4. **Validation** - Workflow administratif parallèle
5. **Confirmation** - Email de bienvenue + identifiants

## 📄 License

MIT
