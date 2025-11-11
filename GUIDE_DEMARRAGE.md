# 🚀 Guide de Démarrage - Plateforme d'Inscription

## 📋 Prérequis

- Node.js (v18 ou supérieur)
- npm ou yarn
- Git

## 🔧 Installation

1. **Cloner le projet** (si nécessaire)
```bash
git clone <url-du-repo>
cd react1_gestion_inscription
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configurer les variables d'environnement**
```bash
# Copier le fichier .env.example
cp .env.example .env

# Éditer le fichier .env avec vos configurations
```

4. **Lancer le serveur de développement**
```bash
npm run dev
```

L'application sera accessible sur `http://localhost:3000`

## 🎯 Comptes de Test

### Compte Candidat
- Email: `candidat@test.com`
- Mot de passe: `password`
- Accès: Dashboard candidat + Formulaire d'inscription

### Compte Administrateur
- Email: `admin@test.com`
- Mot de passe: `password`
- Accès: Dashboard admin + Gestion des candidatures

## 📱 Fonctionnalités Principales

### Pour les Candidats

1. **Inscription en 5 étapes**
   - Étape 1: Informations personnelles
   - Étape 2: Informations académiques
   - Étape 3: Upload de documents
   - Étape 4: Paiement en ligne
   - Étape 5: Confirmation

2. **Dashboard Candidat**
   - Vue d'ensemble des candidatures
   - Suivi de progression
   - Notifications

### Pour les Administrateurs

1. **Dashboard Administrateur**
   - Statistiques en temps réel
   - Graphiques d'évolution
   - Programmes populaires

2. **Gestion des Candidatures**
   - Liste complète des candidatures
   - Filtres et recherche
   - Validation/Rejet
   - Export des données

## 🏗️ Structure du Projet

```
src/
├── components/          # Composants réutilisables
│   ├── FileUpload.jsx
│   ├── LoadingSpinner.jsx
│   ├── Navbar.jsx
│   ├── ProgressStepper.jsx
│   └── StatsCard.jsx
├── pages/              # Pages de l'application
│   ├── admin/
│   │   ├── AdminDashboard.jsx
│   │   └── AdminApplications.jsx
│   ├── candidate/
│   │   ├── CandidateDashboard.jsx
│   │   ├── InscriptionForm.jsx
│   │   └── steps/
│   │       ├── Step1PersonalInfo.jsx
│   │       ├── Step2AcademicInfo.jsx
│   │       ├── Step3Documents.jsx
│   │       ├── Step4Payment.jsx
│   │       └── Step5Confirmation.jsx
│   ├── LandingPage.jsx
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   └── NotFound.jsx
├── services/           # Services API
│   ├── api.js
│   ├── adminService.js
│   ├── authService.js
│   └── inscriptionService.js
├── store/             # State management (Zustand)
│   ├── authStore.js
│   └── inscriptionStore.js
├── hooks/             # Custom hooks
│   ├── useDebounce.js
│   └── useLocalStorage.js
├── utils/             # Utilitaires
│   ├── constants.js
│   └── helpers.js
├── App.jsx            # Composant principal
├── main.jsx           # Point d'entrée
└── index.css          # Styles globaux
```

## 🎨 Technologies Utilisées

- **React 18** - Framework UI
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router v6** - Routing
- **Zustand** - State management
- **React Hook Form** - Gestion des formulaires
- **Zod** - Validation
- **Recharts** - Graphiques
- **Framer Motion** - Animations
- **Lucide React** - Icônes
- **Sonner** - Notifications toast
- **Axios** - HTTP client

## 🔌 Intégration Backend

Le frontend est prêt à être connecté à un backend Spring Boot. Les services API sont déjà configurés dans `src/services/`.

### Configuration API

Modifier le fichier `.env`:
```env
VITE_API_BASE_URL=http://localhost:8080/api
```

### Endpoints Backend Requis

- `POST /api/auth/login` - Connexion
- `POST /api/auth/register` - Inscription
- `GET /api/inscriptions/user` - Candidatures de l'utilisateur
- `POST /api/inscriptions` - Créer une inscription
- `PUT /api/inscriptions/:id` - Mettre à jour
- `POST /api/inscriptions/:id/documents` - Upload documents
- `POST /api/inscriptions/:id/payment` - Traiter paiement
- `GET /api/admin/dashboard/stats` - Statistiques admin
- `GET /api/admin/inscriptions` - Liste des candidatures
- `POST /api/admin/inscriptions/:id/validate` - Valider
- `POST /api/admin/inscriptions/:id/reject` - Rejeter

## 📦 Build pour Production

```bash
npm run build
```

Les fichiers de production seront générés dans le dossier `dist/`.

## 🧪 Développement

### Lancer en mode développement
```bash
npm run dev
```

### Linter
```bash
npm run lint
```

### Preview de production
```bash
npm run preview
```

## 🎯 Prochaines Étapes

1. **Backend Spring Boot**
   - Créer les endpoints API
   - Implémenter l'authentification JWT
   - Configurer la base de données
   - Gérer l'upload de fichiers

2. **Fonctionnalités Avancées**
   - Intégration Stripe pour les paiements
   - Service d'envoi d'emails (MJML)
   - OCR pour la vérification des documents
   - Notifications SMS
   - OAuth2 (Google, Microsoft)

3. **Optimisations**
   - Tests unitaires et E2E
   - Optimisation des performances
   - SEO
   - PWA

## 📞 Support

Pour toute question ou problème, consultez la documentation ou créez une issue sur le repository.

## 📄 License

MIT
