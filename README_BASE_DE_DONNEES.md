# 🗄️ Base de données & comptes utilisateurs — StudyWay Tunisie

Le site fonctionne maintenant de **deux façons** :

| Mode | Quand ? | Où sont les comptes et données ? |
|------|---------|----------------------------------|
| **Base de données** (recommandé) | Vous lancez `npm start` et ouvrez `http://localhost:3000` | Dans un fichier **SQLite** (`data/studyway.db`) sur le serveur |
| **Mode local** (secours) | Vous ouvrez `index.html` directement, ou le site est hébergé sans serveur Node | Dans le navigateur de chaque visiteur (non partagé) |

Le site détecte tout seul le mode. En bas de la page de connexion, un point **vert** indique que la base de données est active, un point **orange** que vous êtes en mode local.

---

## 1. Démarrage rapide (3 étapes)

**Prérequis : Node.js 22.5 ou plus récent** (`node -v` pour vérifier). Aucune autre installation : pas de `npm install`.

```bash
# 1. Créez votre fichier de configuration
cp .env.example .env          # (Windows : copy .env.example .env)

# 2. Éditez .env : changez ADMIN_PASSWORD (voir section 2)

# 3. Lancez
npm start
```

Ouvrez ensuite **http://localhost:3000**. La base `data/studyway.db` est créée automatiquement au premier lancement.

---

## 2. Configuration (fichier `.env`)

| Variable | Rôle | Valeur conseillée |
|----------|------|-------------------|
| `PORT` | Port du serveur | `3000` |
| `DATABASE_PATH` | Emplacement du fichier de base | `./data/studyway.db` |
| `SESSION_DAYS` | Durée de connexion (jours) | `30` |
| `COOKIE_SECURE` | Cookie réservé au HTTPS | `false` en local, **`true` en production** |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Compte administrateur créé au démarrage s'il n'existe pas | **Changez le mot de passe !** |
| `SEED_DEMO` | Crée `etudiant@demo.tn` et `admin@studyway.tn` (mots de passe publics) | `true` en local, **`false` en production** |

> ⚠️ En production : `SEED_DEMO=false`, `COOKIE_SECURE=true` (site en HTTPS), un mot de passe administrateur solide, et **ne publiez jamais `.env`**.

Le fichier `.env` n'est jamais envoyé aux visiteurs : le serveur refuse de servir `.env`, `server/`, `data/` et `server.js`.

---

## 3. Ce qui est stocké en base

| Table | Contenu |
|-------|---------|
| `users` | Nom, email (unique), mot de passe **haché (scrypt + sel)**, rôle (`student`/`admin`), téléphone, niveau, pays, dates |
| `sessions` | Sessions de connexion (seul un **hash** du jeton est stocké) |
| `user_data` | Données de chaque étudiant : profil, candidatures, favoris, comparateur, checklist de documents, devise |

Chaque étudiant retrouve ses données sur n'importe quel appareil après connexion. À la déconnexion, les données personnelles sont effacées du navigateur.

---

## 4. Commandes utiles

```bash
npm run db:init                                   # crée / vérifie la base
npm run admin:create -- moi@exemple.com MotDePasse123 "Mon Nom"   # nouvel administrateur
npm run db:users                                  # liste des comptes
npm run db:backup                                 # copie de sauvegarde → data/backups/
npm run db:reset                                  # ⚠️ supprime TOUTES les données
```

**Sauvegarde :** copiez régulièrement `data/studyway.db` (ou lancez `npm run db:backup`).

---

## 5. Sécurité intégrée

- Mots de passe hachés avec **scrypt** (jamais stockés en clair) ; 8 caractères minimum.
- Cookie de session **HttpOnly** + **SameSite=Lax** (inaccessible au JavaScript de la page).
- Protection contre les tentatives répétées (10 connexions / minute / IP et par email) et contre les requêtes venant d'un autre site (CSRF).
- Le rôle **administrateur** ne peut pas être demandé depuis le formulaire d'inscription.
- Seules les clés de données autorisées peuvent être enregistrées ; taille des requêtes limitée.

## 6. Mise en ligne

1. Hébergez le dossier sur un serveur avec **Node.js 22.5+** (VPS, Railway, Render, Fly.io…).
2. Servez-le en **HTTPS** (reverse proxy Nginx/Caddy ou fonction HTTPS de l'hébergeur) et mettez `COOKIE_SECURE=true`.
3. Gardez `data/` sur un **disque persistant** (sinon la base est perdue à chaque redéploiement).
4. Planifiez une sauvegarde régulière de `data/studyway.db`.

## 7. Autre base de données (MySQL, PostgreSQL, Supabase…)

L'accès à la base est isolé dans `server/db.js` et `server/api.js` (≈ 10 requêtes SQL). Pour passer à PostgreSQL ou MySQL, il suffit de remplacer ces requêtes ; le site (interface) ne change pas. SQLite suffit largement jusqu'à plusieurs milliers d'utilisateurs.
