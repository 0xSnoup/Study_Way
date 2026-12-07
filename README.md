# 🎓 StudyWay Tunisie — Plateforme d'Accompagnement pour Étudier à l'Étranger

> **Version 2.0.0** — Développé spécifiquement pour les bacheliers et étudiants universitaires en Tunisie souhaitant poursuivre leurs études en **France**, **Allemagne**, **Italie**, **Canada** et **Belgique**.

> 🗄️ **Comptes & base de données** : voir [README_BASE_DE_DONNEES.md](README_BASE_DE_DONNEES.md) (SQLite, `npm start`, Node.js 22.5+).

---

## 🌟 Présentation du Projet

**StudyWay Tunisie** est une plateforme web moderne conçue pour simplifier, structurer et sécuriser le parcours des étudiants tunisiens vers l'international. Elle centralise les offres de formations, les démarches administratives officielles (Campus France Tunisie, Uni-Assist, Universitaly, IRCC), l'estimation des budgets réels en **Dinars Tunisiens (TND)**, les tests de langues organisés en Tunisie et le suivi des candidatures.

---

## 🚀 Fonctionnalités Clés

### 1. 🔍 Catalogue Multi-Critères de Formations
- Plus de 20 formations universitaires et d'ingénieurs répertoriées (Licence, Master, Cycle d'ingénieur).
- Filtrage instantané par pays, niveau d'études, domaine, langue d'enseignement, et plafond de frais de scolarité.
- Tri intelligent par **score de compatibilité**, date limite (deadline), ou frais de scolarité.

### 2. 🎯 Algorithme Intelligent de Compatibilité
- Calcule un score personnalisé sur **100%** basé sur le profil de l'étudiant :
  - **Pays souhaités** (20%)
  - **Niveau d'études visé** (15%)
  - **Domaine d'études** (10%)
  - **Moyenne tunisienne sur 20** au Baccalauréat ou en Licence (20%)
  - **Niveau de langue certifié** (CECRL A1–C2, 20%)
  - **Capacité budgétaire** (15%)

### 3. 💵 Simulateur de Budget & Convertisseur en Dinars (TND)
- Calcul détaillé du coût annuel réel : scolarité, loyer (Cité U / CROUS), alimentation, transport, mutuelle santé, frais de visa, et billets d'avion Tunis A/R.
- **Bascule de devise instantanée** en un clic : affichage en **EUR (€)** ou **Dinars Tunisiens (DT)** basé sur les taux indicatifs de la Banque Centrale de Tunisie (BCT).

### 4. 🛂 Guides Visas & Démarches Consulaires en Tunisie
- Fiches pays détaillées avec les centres de dépôt à Tunis (**TLScontact**, **Visametric**, **VFS Global**).
- Procédures complètes pour chaque destination :
  - **France** : Procédure obligatoire Études en France (Campus France Tunisie), entretien pédagogique, VLS-TS.
  - **Allemagne** : Reconnaissance Anabin, Uni-Assist, compte bloqué (*Sperrkonto* de 11 904 €) chez Coracle/Fintiba/Expatrio.
  - **Italie** : Pré-inscription Universitaly, Déclaration de Valeur (*Dichiarazione di Valore* - DoV) / CIMEA, bourses régionales DSU.
  - **Canada** : Établissements d'enseignement désignés (EED), CAQ pour le Québec, permis d'études IRCC et biométrie à Tunis.
  - **Belgique** : Équivalence de diplôme CESS (Fédération Wallonie-Bruxelles), prise en charge Annexe 32.

### 5. 🗣️ Tests de Langues & Centres d'Examen en Tunisie
- Comparatif des certifications requises : **TCF DAP/TP**, **DELF B2 / DALF C1**, **IELTS Academic**, **TOEFL iBT**, **TestDaF**, **TEF Canada**, **GMAT/GRE**.
- Liste des centres d'examen agréés en Tunisie (Institut Français de Tunisie Tunis/Sousse/Sfax, British Council Tunis, Goethe-Institut Tunis, Amideast).
- Coûts indicatifs en Dinars (TND) et conseils d'inscription anticipée.

### 6. 📁 Espace Étudiant & Pipeline de Candidatures
- **Profil académique** personnalisable.
- **Suivi des statuts** (Brouillon, Dossier déposé, Entretien passé, En examen, Acceptée, Refusée, Visa demandé, Visa accordé).
- **Deadlines & Comptes à rebours** : Alertes automatiques quand une échéance est à moins de 30 ou 60 jours.
- **Checklist interactive de documents** (Diplômes, traductions assermentées, attestation de blocage, garanties financières, hébergement).
- **Export & Sauvegarde** : Téléchargement et restauration des données au format JSON.

### 7. 🛡️ Espace Administration & Traçabilité des Sources
- Audit de conformité des portails officiels avec date de dernière vérification.
- Statistiques de fréquentation et gestion des comptes utilisateurs.

### 8. 🤖 Conseiller Virtuel IA (« Mohamed Salah »)
- Assistant conversationnel d'orientation accessible 24/7 via le bouton flottant en bas à droite.
- Connaissance experte des spécificités tunisiennes : démarches **Campus France**, compte bloqué allemand (*Sperrkonto*), **bourses DSU** italiennes, **permis d'études & CAQ Canada**, réglementation des devises de la **Banque Centrale de Tunisie (BCT)** et circuit de **légalisation des diplômes au Belvédère**.
- Recommandations dynamiques de formations avec boutons d'actions directs vers les fiches du catalogue.
- Suggestions rapides en un clic et mémorisation de l'historique de discussion.

---

## 📂 Architecture et Décomposition des Fichiers

Le projet a été intégralement décomposé en modules clairs, maintenables et réutilisables :

```
StudyWay Tunisia/
├── index.html                   # Point d'entrée HTML5 avec chargeur universel
├── server.js                    # Serveur de développement local autonome (Node.js natif)
├── package.json                 # Métadonnées et commandes de lancement
├── README.md                    # Documentation complète du projet
├── assets/
│   └── favicon.svg              # Logo et icône vectorielle SVG
│
├── css/
│   ├── variables.css            # Tokens CSS, thèmes Clair & Sombre, typographie
│   ├── base.css                 # Reset, layout responsive, header, footer
│   ├── components.css           # Boutons, cartes, badges, formulaires, tables, modales, toasts
│   ├── views.css                # Styles spécifiques aux vues (hero, catalogue, guide, dashboard)
│   └── chatbot.css              # Styles du widget chatbot d'orientation flottant
│
├── js/
│   ├── config.js                # Taux de change BCT, niveaux de langues, constantes
│   ├── bundle.js                # Bundle autonome (compatible ouverture directe file://)
│   │
│   ├── data/
│   │   ├── countries.js         # Données consulaires et financières des 5 pays
│   │   ├── universities.js      # Catalogue des 17 universités prestigieuses
│   │   ├── programs.js          # 20 programmes académiques détaillés
│   │   ├── sources.js           # Sources officielles et organismes de référence
│   │   ├── tests.js             # Examens linguistiques et centres de test en Tunisie
│   │   └── guide-data.js        # Calendrier en 6 étapes, FAQ et glossaire administratif
│   │
│   ├── services/
│   │   ├── storage.js           # Gestion LocalStorage avec export/import JSON
│   │   ├── auth.js              # Authentification, hachage SHA-256 et comptes démo
│   │   ├── scoring.js           # Algorithme de calcul du score de compatibilité
│   │   └── budget.js            # Calculateur de budget et conversions TND/EUR/CAD
│   │
│   ├── components/
│   │   ├── navbar.js            # Barre de navigation réactive et contrôles de thème/devise
│   │   ├── toast.js             # Système de notifications toast élégantes
│   │   ├── modal.js             # Gestionnaire de boîtes de dialogue et popups
│   │   └── chatbot.js           # Conseiller virtuel intelligent ("Mohamed Salah")
│   │
│   ├── views/
│   │   ├── home.js              # Page d'accueil avec hero banner et statistiques
│   │   ├── search.js            # Catalogue avec multi-filtres et tri dynamique
│   │   ├── program-detail.js    # Fiche complète d'une formation et budget détaillé
│   │   ├── comparison.js        # Grille comparative multi-formations
│   │   ├── visa.js              # Guides des visas et formalités bancaires BCT
│   │   ├── tests.js             # Guide des tests de langue et centres en Tunisie
│   │   ├── guide.js             # Parcours en 6 étapes, FAQ interactive et glossaire
│   │   ├── dashboard.js         # Espace étudiant (profil, favoris, candidatures, checklist)
│   │   ├── admin.js             # Panneau d'administration et audit des sources
│   │   └── auth.js              # Page de connexion et création de compte
│   │
│   └── app.js                   # Contrôleur central, routeur et gestionnaire d'état
│
└── scripts/
    └── build.js                 # Script de compilation pour le bundle autonome
```

---

## 💻 Comment Lancer le Projet

### Option 1 : Double-clic direct (Sans installation)
Grâce au chargeur universel implémenté dans `index.html`, vous pouvez **simplement double-cliquer sur `index.html`** dans l'Explorateur Windows. Il s'ouvrira directement dans votre navigateur web habituel (Edge, Chrome, Firefox, etc.) avec toutes ses fonctionnalités actives !

### Option 2 : Serveur local Node.js (Recommandé)
Ouvrez un terminal dans le dossier du projet et exécutez :

```bash
npm start
```
ou directement :
```bash
node server.js
```

Puis ouvrez votre navigateur à l'adresse : **`http://localhost:3000`**

---

## 🔑 Comptes de Démonstration Préconfigurés

Pour faciliter vos tests sans avoir à créer un compte manuellement, des boutons de connexion en 1 clic sont disponibles sur la page de connexion :

1. **Compte Étudiant Démo :**
   - **Email :** `etudiant@demo.tn`
   - **Mot de passe :** `etudiant123`
   - *(Profil pré-rempli : Licence en Informatique, moyenne 14.2/20, niveau C1 Français / B2 Anglais)*

2. **Compte Administrateur Démo :**
   - **Email :** `admin@studyway.tn`
   - **Mot de passe :** `admin123`
   - *(Accès complet au tableau de bord d'administration et à l'audit des sources)*

---

## 📋 Technologies Utilisées
- **HTML5 Sémantique** & Accessibilité (ARIA)
- **CSS3 Modulaire** avec Custom Properties (Design Tokens, Thème Sombre/Clair, Glassmorphism)
- **JavaScript Moderne (ES6+ Modules)** avec Architecture Service/Vue/Composant
- **Web Crypto API (SHA-256)** pour la sécurisation locale des mots de passe
- **LocalStorage API** avec sérialisation JSON et sauvegarde exportable


## v2.1
- Conseiller IA (page dédiée) + chatbot Mohamed Salah, tous deux branchés sur Grok via `server.js` (clé dans `.env`).
- 24 pays au total ; les pays marqués `needsVerification` ont des montants à confirmer sur les sources officielles.
