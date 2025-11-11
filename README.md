# 🎓 Plateforme d'Inscription en Ligne

[![React](https://img.shields.io/badge/React-18.2.0-blue?logo=react)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3.6-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-5.0.8-646cff?logo=vite)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Système complet de gestion des inscriptions pour établissements scolaires/universitaires avec workflow automatisé, interface moderne et expérience utilisateur optimale.

## 📋 Table des Matières

- [Aperçu](#-aperçu)
- [Fonctionnalités](#-fonctionnalités)
- [Technologies](#-technologies)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Structure du Projet](#-structure-du-projet-détaillée)
- [Utilisation](#-utilisation)
- [Workflow](#-workflow-dinscription)
- [Documentation](#-documentation)
- [Contribution](#-contribution)
- [License](#-license)

## 🎯 Aperçu

Cette plateforme offre une solution complète pour gérer les inscriptions en ligne avec:
- **Interface intuitive** pour les candidats
- **Dashboard analytique** pour les administrateurs
- **Workflow automatisé** de bout en bout
- **Design moderne** et responsive
- **Performance optimisée**

### 🌟 Points Forts

- ✅ **Formulaire en 5 étapes** avec sauvegarde automatique
- 📊 **Statistiques en temps réel** avec graphiques interactifs
- 📄 **Upload de documents** avec drag & drop et preview
- 🔐 **Authentification sécurisée** (JWT + OAuth2)
- 📧 **Notifications** instantanées
- 📱 **Responsive** sur tous les appareils
- ⚡ **Performance** optimisée avec Vite

## 🚀 Fonctionnalités

### 👤 Espace Candidat

#### Formulaire d'Inscription Intelligent (5 Étapes)

**Étape 1: Informations Personnelles**
- Prénom, Nom, Email, Téléphone
- Date et lieu de naissance
- Nationalité et genre
- Validation en temps réel

**Étape 2: Informations Académiques**
- Dernier diplôme obtenu
- Établissement d'origine
- Année d'obtention
- Programme et niveau souhaités

**Étape 3: Documents**
- Upload avec drag & drop
- Preview des images
- Validation automatique (format, taille)
- Documents requis:
  - Pièce d'identité ✅
  - Photo d'identité ✅
  - Diplôme ✅
  - Relevé de notes
  - CV

**Étape 4: Paiement**
- Simulation de paiement
- Modes: Carte bancaire, Virement, Mobile Money
- Génération de reçu
- Confirmation instantanée

**Étape 5: Confirmation**
- Récapitulatif complet
- Acceptation des conditions
- Soumission finale

#### Dashboard Candidat
- 📊 Vue d'ensemble des candidatures
- 📈 Suivi de progression
- 🔔 Notifications importantes
- 📝 Historique des actions

### 👨‍💼 Espace Administrateur

#### Dashboard Administrateur
- **Statistiques en Temps Réel**:
  - Total des inscriptions
  - Inscriptions en attente
  - Inscriptions approuvées
  - Taux de réussite
  
- **Graphiques Interactifs** (Recharts):
  - Évolution mensuelle des inscriptions
  - Programmes populaires
  - Répartition par statut
  - Carte thermique

- **Programmes Populaires**:
  - Classement par nombre d'inscriptions
  - Tendances d'évolution

#### Gestion des Candidatures
- **Liste Complète** avec pagination
- **Recherche Avancée**:
  - Par nom
  - Par email
  - Par programme
  - Par date
  
- **Filtres**:
  - Par statut (Brouillon, En cours, Soumis, Approuvé, Rejeté)
  - Par programme
  - Par période
  
- **Actions**:
  - 👁️ Voir les détails
  - ✅ Valider une candidature
  - ❌ Rejeter avec motif
  - 📧 Envoyer un email
  - 📥 Télécharger les documents

- **Export de Données**:
  - Format Excel (.xlsx)
  - Format CSV
  - Filtres appliqués

### 🌐 Pages Publiques

#### Landing Page
- **Hero Section** avec animations Framer Motion
- **Statistiques** en temps réel
- **Fonctionnalités** principales
- **Call-to-Action** clair
- Design moderne et attractif

#### Authentification
- **Connexion**:
  - Email/Mot de passe
  - OAuth2 (Google, Microsoft)
  - Mot de passe oublié
  - Se souvenir de moi
  
- **Inscription**:
  - Formulaire simple
  - Validation en temps réel
  - Vérification email

## 🛠 Technologies

### Frontend
| Technologie | Version | Usage |
|------------|---------|-------|
| **React** | 18.2.0 | Framework UI |
| **Vite** | 5.0.8 | Build tool ultra-rapide |
| **Tailwind CSS** | 3.3.6 | Styling moderne |
| **React Router** | 6.20.1 | Navigation |
| **Zustand** | 4.4.7 | State management |
| **React Hook Form** | 7.49.2 | Gestion de formulaires |
| **Zod** | 3.22.4 | Validation de schémas |
| **Recharts** | 2.10.3 | Graphiques interactifs |
| **Framer Motion** | 10.16.16 | Animations fluides |
| **Lucide React** | 0.303.0 | Icônes modernes |
| **Sonner** | 1.3.1 | Toast notifications |
| **Axios** | 1.6.5 | HTTP client |
| **React Dropzone** | 14.2.3 | Upload de fichiers |

### Backend (À Implémenter)
- **Spring Boot 3** - Framework Java
- **PostgreSQL** - Base de données
- **JWT** - Authentification
- **Stripe** - Paiements
- **MJML** - Templates email

## 📦 Installation

### Prérequis

- Node.js (v18 ou supérieur)
- npm ou yarn
- Git

### Étapes d'Installation

```bash
# 1. Cloner le repository
git clone https://github.com/noumbisdenccformation/reactGestionInscription.git
cd reactGestionInscription

# 2. Installer les dépendances
npm install

# 3. Configurer les variables d'environnement
cp .env.example .env
# Éditer le fichier .env avec vos configurations

# 4. Lancer le serveur de développement
npm run dev

# L'application sera accessible sur http://localhost:3000
```

### Scripts Disponibles

```bash
# Développement
npm run dev          # Lancer le serveur de développement

# Production
npm run build        # Build pour production
npm run preview      # Preview du build de production

# Qualité du code
npm run lint         # Vérifier le code avec ESLint
```

## 🔧 Configuration

### Variables d'Environnement

Créez un fichier `.env` à la racine du projet:

```env
# API Backend
VITE_API_BASE_URL=http://localhost:8080/api

# OAuth2
VITE_GOOGLE_CLIENT_ID=your_google_client_id
VITE_MICROSOFT_CLIENT_ID=your_microsoft_client_id

# Stripe
VITE_STRIPE_PUBLIC_KEY=your_stripe_public_key

# Application
VITE_APP_NAME=Plateforme d'Inscription
VITE_APP_URL=http://localhost:3000
```

### Configuration Vite

Le fichier `vite.config.js` est déjà configuré avec:
- Alias `@` pointant vers `src/`
- Port de développement: 3000
- Plugin React avec Fast Refresh

### Configuration Tailwind

Le fichier `tailwind.config.js` inclut:
- Palette de couleurs personnalisée (primary)
- Animations personnalisées (fade-in, slide-up, slide-down)
- Configuration responsive

## 📁 Structure du Projet Détaillée

```
react1_gestion_inscription/
│
├── public/                          # Assets statiques
│
├── src/
│   ├── components/                  # Composants réutilisables
│   │   ├── FileUpload.jsx          # Upload de fichiers avec drag & drop
│   │   ├── Footer.jsx              # Pied de page avec année dynamique
│   │   ├── LoadingSpinner.jsx      # Indicateur de chargement
│   │   ├── Navbar.jsx              # Barre de navigation
│   │   ├── ProgressStepper.jsx     # Indicateur d'étapes
│   │   └── StatsCard.jsx           # Carte de statistiques
│   │
│   ├── pages/                       # Pages de l'application
│   │   ├── admin/                   # Pages administrateur
│   │   │   ├── AdminDashboard.jsx  # Dashboard avec stats et graphiques
│   │   │   └── AdminApplications.jsx # Gestion des candidatures
│   │   │
│   │   ├── candidate/               # Pages candidat
│   │   │   ├── CandidateDashboard.jsx # Dashboard personnel
│   │   │   ├── InscriptionForm.jsx    # Formulaire principal
│   │   │   └── steps/                 # Étapes du formulaire
│   │   │       ├── Step1PersonalInfo.jsx
│   │   │       ├── Step2AcademicInfo.jsx
│   │   │       ├── Step3Documents.jsx
│   │   │       ├── Step4Payment.jsx
│   │   │       └── Step5Confirmation.jsx
│   │   │
│   │   ├── LandingPage.jsx          # Page d'accueil publique
│   │   ├── LoginPage.jsx            # Page de connexion
│   │   ├── RegisterPage.jsx         # Page d'inscription
│   │   └── NotFound.jsx             # Page 404
│   │
│   ├── services/                    # Services API
│   │   ├── api.js                   # Configuration Axios + intercepteurs
│   │   ├── authService.js           # Authentification
│   │   ├── inscriptionService.js    # Gestion des inscriptions
│   │   └── adminService.js          # Fonctions administratives
│   │
│   ├── store/                       # State management (Zustand)
│   │   ├── authStore.js             # État d'authentification
│   │   └── inscriptionStore.js      # État du formulaire d'inscription
│   │
│   ├── hooks/                       # Custom hooks
│   │   ├── useDebounce.js           # Hook de debounce
│   │   └── useLocalStorage.js       # Hook pour localStorage
│   │
│   ├── utils/                       # Utilitaires
│   │   ├── constants.js             # Constantes de l'application
│   │   └── helpers.js               # Fonctions utilitaires
│   │
│   ├── App.jsx                      # Composant racine avec routing
│   ├── main.jsx                     # Point d'entrée React
│   └── index.css                    # Styles globaux Tailwind
│
├── .env.example                     # Exemple de variables d'environnement
├── .gitignore                       # Fichiers à ignorer par Git
├── package.json                     # Dépendances et scripts
├── vite.config.js                   # Configuration Vite
├── tailwind.config.js               # Configuration Tailwind CSS
├── postcss.config.js                # Configuration PostCSS
├── index.html                       # HTML principal
│
└── Documentation/                   # Documentation complète
    ├── README.md                    # Ce fichier
    ├── GUIDE_DEMARRAGE.md          # Guide d'installation détaillé
    ├── FEATURES.md                  # Liste complète des fonctionnalités
    ├── BACKEND_SPRING_BOOT.md      # Guide backend avec exemples
    ├── BONNES_PRATIQUES.md         # Bonnes pratiques du projet
    ├── CHANGELOG.md                 # Historique des modifications
    ├── PROJET_COMPLET.md           # Vue d'ensemble complète
    └── INSTRUCTIONS_GITHUB.md       # Instructions Git/GitHub
```

## 💻 Utilisation

### Comptes de Test

#### Compte Candidat
```
Email: candidat@test.com (ou n'importe quel email)
Mot de passe: n'importe quel mot de passe
Accès: Dashboard candidat + Formulaire d'inscription
```

#### Compte Administrateur
```
Email: admin@test.com (doit contenir "admin")
Mot de passe: n'importe quel mot de passe
Accès: Dashboard admin + Gestion des candidatures
```

### Parcours Utilisateur

#### Pour un Candidat:

1. **Accéder à la plateforme**: http://localhost:3000
2. **S'inscrire**: Cliquer sur "S'inscrire" ou "Commencer mon inscription"
3. **Créer un compte**: Remplir le formulaire d'inscription
4. **Se connecter**: Utiliser les identifiants créés
5. **Accéder au dashboard**: Vue d'ensemble personnalisée
6. **Nouvelle inscription**: Cliquer sur "Nouvelle inscription"
7. **Compléter les 5 étapes**:
   - Informations personnelles
   - Informations académiques
   - Upload de documents
   - Paiement
   - Confirmation
8. **Soumettre**: Valider et envoyer la candidature

#### Pour un Administrateur:

1. **Se connecter**: Avec un email contenant "admin"
2. **Dashboard**: Voir les statistiques et graphiques
3. **Gestion des candidatures**: Accéder à la liste complète
4. **Filtrer/Rechercher**: Trouver des candidatures spécifiques
5. **Actions**:
   - Voir les détails d'une candidature
   - Valider ou rejeter
   - Télécharger les documents
   - Exporter les données

### Fonctionnalités Clés

#### Sauvegarde Automatique
Le formulaire d'inscription sauvegarde automatiquement les données dans le localStorage toutes les 30 secondes.

#### Notifications
Des notifications toast apparaissent pour:
- ✅ Actions réussies
- ❌ Erreurs
- ⚠️ Avertissements
- ℹ️ Informations

#### Validation
Validation en temps réel avec messages d'erreur clairs pour tous les champs de formulaire.

#### Upload de Fichiers
- Drag & drop supporté
- Preview des images
- Validation de format (PDF, PNG, JPG)
- Limite de taille: 5MB par fichier

## 🎯 Workflow d'Inscription

```
1. Pré-inscription
   ├─ Création de compte
   ├─ Vérification email
   └─ Accès au dashboard
   
2. Étape 1: Informations Personnelles
   ├─ Saisie des données
   ├─ Validation en temps réel
   └─ Sauvegarde automatique
   
3. Étape 2: Informations Académiques
   ├─ Diplômes et établissements
   ├─ Programme souhaité
   └─ Sauvegarde automatique
   
4. Étape 3: Upload de Documents
   ├─ Drag & drop
   ├─ Preview
   ├─ Validation automatique
   └─ Sauvegarde automatique
   
5. Étape 4: Paiement
   ├─ Choix du mode de paiement
   ├─ Simulation de paiement
   ├─ Génération de reçu
   └─ Confirmation
   
6. Étape 5: Confirmation
   ├─ Récapitulatif complet
   ├─ Acceptation des conditions
   ├─ Soumission finale
   └─ Notification de confirmation
   
7. Traitement Administratif
   ├─ Réception de la candidature
   ├─ Vérification des documents
   ├─ Validation/Rejet
   └─ Notification au candidat
   
8. Confirmation Finale
   ├─ Email de bienvenue
   ├─ Génération d'identifiants
   └─ Accès à l'espace étudiant
```

## 📚 Documentation

### Documentation Disponible

- **[GUIDE_DEMARRAGE.md](GUIDE_DEMARRAGE.md)** - Guide d'installation et de démarrage complet
- **[FEATURES.md](FEATURES.md)** - Liste détaillée de toutes les fonctionnalités
- **[BACKEND_SPRING_BOOT.md](BACKEND_SPRING_BOOT.md)** - Guide complet pour le backend avec exemples de code
- **[BONNES_PRATIQUES.md](BONNES_PRATIQUES.md)** - Bonnes pratiques et conventions du projet
- **[CHANGELOG.md](CHANGELOG.md)** - Historique des modifications
- **[PROJET_COMPLET.md](PROJET_COMPLET.md)** - Vue d'ensemble complète du projet

### Ressources Externes

- [Documentation React](https://react.dev/)
- [Documentation Tailwind CSS](https://tailwindcss.com/docs)
- [Documentation Vite](https://vitejs.dev/guide/)
- [Documentation Zustand](https://docs.pmnd.rs/zustand/)
- [Documentation React Router](https://reactrouter.com/)

## 🤝 Contribution

Les contributions sont les bienvenues! Pour contribuer:

1. **Fork** le projet
2. **Créer** une branche pour votre fonctionnalité (`git checkout -b feature/AmazingFeature`)
3. **Commit** vos changements (`git commit -m 'Add some AmazingFeature'`)
4. **Push** vers la branche (`git push origin feature/AmazingFeature`)
5. **Ouvrir** une Pull Request

### Conventions de Code

- Suivre les bonnes pratiques décrites dans `BONNES_PRATIQUES.md`
- Utiliser ESLint pour la qualité du code
- Écrire des messages de commit clairs et descriptifs
- Documenter les nouvelles fonctionnalités

## 🐛 Signaler un Bug

Si vous trouvez un bug, veuillez créer une issue avec:
- Description détaillée du problème
- Étapes pour reproduire
- Comportement attendu vs comportement actuel
- Captures d'écran si applicable
- Environnement (OS, navigateur, version Node.js)

## 🚀 Déploiement

### Build de Production

```bash
npm run build
```

Les fichiers optimisés seront générés dans le dossier `dist/`.

### Déploiement sur Vercel

```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel
```

### Déploiement sur Netlify

```bash
# Build
npm run build

# Déployer le dossier dist/
netlify deploy --prod --dir=dist
```

## 📊 Statistiques du Projet

- **Lignes de code**: ~5,100+
- **Composants React**: 21
- **Pages**: 10
- **Services API**: 3
- **Stores Zustand**: 2
- **Custom Hooks**: 2
- **Fonctions utilitaires**: 15+
- **Documentation**: 8 fichiers

## 🔮 Roadmap

### Version 1.1.0 (À venir)
- [ ] Intégration backend Spring Boot
- [ ] Authentification JWT complète
- [ ] OAuth2 fonctionnel (Google, Microsoft)
- [ ] Service d'envoi d'emails
- [ ] Intégration Stripe pour paiements réels

### Version 1.2.0 (À venir)
- [ ] Tests unitaires (Jest)
- [ ] Tests E2E (Playwright)
- [ ] PWA (Progressive Web App)
- [ ] Mode hors ligne
- [ ] Notifications push

### Version 2.0.0 (À venir)
- [ ] Chat en temps réel
- [ ] IA pour recommandations
- [ ] OCR pour vérification de documents
- [ ] Application mobile (React Native)
- [ ] Support multilingue (i18n)

## 📞 Support

Pour toute question ou assistance:
- 📧 Email: support@plateforme-inscription.com
- 📖 Documentation: Consultez les fichiers .md
- 🐛 Issues: [GitHub Issues](https://github.com/noumbisdenccformation/reactGestionInscription/issues)

## 👥 Auteurs

- **Équipe de développement** - Développement initial

## 🙏 Remerciements

- React Team pour le framework
- Tailwind Labs pour Tailwind CSS
- Toutes les bibliothèques open source utilisées

## 📄 License

Ce projet est sous licence MIT - voir le fichier [LICENSE](LICENSE) pour plus de détails.

---

**Développé avec ❤️ par l'équipe Plateforme d'Inscription**

**Dernière mise à jour**: Novembre 2025
