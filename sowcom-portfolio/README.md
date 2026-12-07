# SOWCOM Portfolio - Communication Créative

Portfolio immersif de Shaïna Leduc, spécialisée en stratégie de communication, création de contenus digitaux, événementiel et productions visuelles.

## 🚀 Stack Technique

- **Framework**: Next.js 16 avec App Router
- **UI**: React 19, Tailwind CSS
- **Styling**: Custom design system avec variables CSS
- **Animations**: GSAP, Framer Motion
- **TypeScript**: Typage complet
- **API**: Route handlers Next.js

## 📁 Structure

```
sowcom-portfolio/
├── app/                      # Next.js App Router
│   ├── api/                 # API routes
│   │   └── contact/        # Formulaire de contact
│   ├── layout.tsx          # Layout racine
│   ├── page.tsx            # Page d'accueil
│   └── globals.css         # Styles globaux
├── components/              # Composants React
│   ├── Header.tsx          # En-tête avec navigation
│   ├── Hero.tsx            # Section hero
│   ├── About.tsx           # À propos
│   ├── Services.tsx        # Services
│   ├── Portfolio.tsx       # Galerie de projets
│   ├── Process.tsx         # Processus
│   ├── Models.tsx          # Double expertise
│   ├── Contact.tsx         # Formulaire de contact
│   └── Footer.tsx          # Pied de page
├── assets/
│   └── images/             # Images extraites du portfolio
└── styles/                 # Fichiers de style additionnels
```

## 🎨 Design System

**Palette de couleurs**:
- Background: `#000000`
- Panel: `#0E0E0E`
- Text Light: `#F5F2F0`
- Text Muted: `#B9B3B0`
- Accent: `#9B1717`
- Accent Bright: `#C42424`
- Lines: `#3A1010`

**Typographie**:
- Display: Syne (700, 800)
- Script: Pinyon Script
- Body: Quicksand (400, 500, 700)

## 🚀 Démarrage

### Installation
```bash
npm install
```

### Développement
```bash
npm run dev
```
Accédez à `http://localhost:3000`

### Build
```bash
npm run build
npm start
```

## 📸 Assets

- **50 images** extraites du portfolio original
- **13 vidéos** requises (à fournir en MP4)
- Structure prête pour l'intégration des médias

## 📧 Formulaire de Contact

Le formulaire de contact est fonctionnel et envoie les données à l'API.
Pour l'envoi d'emails réels, configurer les variables d'environnement:

```
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASSWORD=
ADMIN_EMAIL=
```

## 📱 Responsive

Site fully responsive:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## ♿ Accessibilité

- Contraste élevé
- Focus visible
- Respect des préférences de réduction de mouvement
- Sémantique HTML propre

## 🎯 Sections

1. **Hero** - Introduction immersive
2. **À propos** - Présentation de Shaïna et son expertise
3. **Services** - 4 piliers de services
4. **Portfolio** - Galerie des réalisations
5. **Processus** - Méthodologie en 5 étapes
6. **Double expertise** - Mannequinat + Communication
7. **Contact** - Formulaire et informations
8. **Footer** - Liens et informations légales

## 🔄 Prochaines étapes

1. ✅ Architecture complète
2. ✅ Composants React
3. ✅ 50 images intégrées
4. ⏳ Intégration des 13 vidéos
5. ⏳ Animations GSAP avancées
6. ⏳ Optimisation des performances
7. ⏳ Déploiement

## 📄 Licence

© 2026 SOWCOM - Shaïna Leduc
