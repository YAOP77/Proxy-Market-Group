# Proxy Market Group - Site Web d'Entreprise

Site web professionnel développé avec React 18, TypeScript et React Router.

## 🚀 Technologies Utilisées

- **React 18.2.0** - Bibliothèque UI moderne
- **TypeScript 4.9.5** - Typage statique pour une meilleure maintenabilité
- **React Router 6.21.1** - Navigation multi-pages
- **Bootstrap** - Framework CSS pour le design responsive
- **EmailJS** - Service d'envoi d'emails via formulaire de contact

## 📋 Prérequis

- Node.js >= 16.x
- npm >= 8.x

## 🛠️ Installation

1. Cloner le repository
```bash
git clone <repository-url>
cd "Proxy Market Group"
```

2. Installer les dépendances
```bash
npm install
```

3. Configurer les variables d'environnement
```bash
# Créer un fichier .env à la racine du projet
REACT_APP_EMAILJS_SERVICE_ID=votre_service_id
REACT_APP_EMAILJS_TEMPLATE_ID=votre_template_id
REACT_APP_EMAILJS_PUBLIC_KEY=votre_public_key
```

## 🎯 Utilisation

### Développement
```bash
npm start
```
L'application sera accessible sur `http://localhost:3000`

### Build de production
```bash
npm run build
```
Les fichiers optimisés seront générés dans le dossier `build/`

### Tests
```bash
npm test
```

### Linting
```bash
npm run lint
```

### Formatage du code
```bash
npm run format
```

## 📁 Structure du Projet

```
src/
├── components/          # Composants réutilisables
│   ├── about.tsx
│   ├── contact.tsx
│   ├── features.tsx
│   ├── gallery.tsx
│   ├── header.tsx
│   ├── image.tsx
│   ├── navigation.tsx
│   ├── services.tsx
│   ├── Team.tsx
│   └── testimonials.tsx
├── pages/               # Pages de l'application
│   ├── Home.tsx
│   ├── About.tsx
│   ├── Services.tsx
│   ├── Portfolio.tsx
│   ├── Contact.tsx
│   └── NotFound.tsx
├── types/               # Types TypeScript
│   └── index.ts
├── data/                # Données JSON
│   └── data.json
├── App.tsx              # Composant principal avec routing
└── index.tsx            # Point d'entrée
```

## 🌐 Routes Disponibles

- `/` - Page d'accueil (landing page complète)
- `/about` - Page À propos
- `/services` - Page Services
- `/portfolio` - Page Portfolio
- `/contact` - Page Contact
- `*` - Page 404 (toute autre route)

## ⚙️ Configuration EmailJS

Pour utiliser le formulaire de contact, vous devez :

1. Créer un compte sur [EmailJS](https://www.emailjs.com/)
2. Configurer un service email
3. Créer un template d'email
4. Récupérer votre Public Key
5. Ajouter ces informations dans le fichier `.env`

## 🔒 Sécurité

- Les clés API EmailJS sont stockées dans des variables d'environnement
- Ne jamais commiter le fichier `.env` dans le repository
- Utiliser HTTPS en production

## 📝 Notes sur les Vulnérabilités

Certaines vulnérabilités peuvent apparaître dans `npm audit`. La plupart sont dans les dépendances de `react-scripts` et ne sont pas critiques pour le développement local. Pour la production, considérez :

- Migrer vers Vite ou Next.js pour de meilleures performances et sécurité
- Mettre à jour régulièrement les dépendances
- Utiliser `npm audit fix` pour corriger les vulnérabilités non-breaking

## 🚀 Déploiement

### Netlify
```bash
npm run build
# Déployer le dossier build/
```

### Vercel
```bash
vercel
```

### GitHub Pages
```bash
npm install --save-dev gh-pages
npm run build
npx gh-pages -d build
```

## 📄 Licence

Ce projet est privé et propriétaire de Proxy Market Group.

## 👥 Contribution

Pour contribuer au projet, veuillez créer une branche et soumettre une pull request.

## 📞 Support

Pour toute question ou problème, contactez l'équipe de développement.

---

**Dernière mise à jour** : 2024
