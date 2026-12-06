# Guide de Déploiement sur Render (1-Clic Blueprint)

Tout le projet (`club-eporikk`) est préconfiguré pour être déployé automatiquement sur **Render** via le fichier [`render.yaml`](./render.yaml) à la racine.

## Architecture déployée automatiquement

Le Blueprint crée et relie 3 ressources dans la région **Frankfurt** :
1. **`club-eporikk-db`** : Base de données **PostgreSQL managée** partagée par le backend et le frontend.
2. **`club-eporikk-api`** : Backend **AdonisJS** (authentification membres, cotisations, événements, dons), avec migrations automatiques (`migration:run --force`) et données initiales idempotentes (`db:seed`).
3. **`club-eporikk-web`** : Application **Next.js** (site public, espace membre, portail admin `/admin`) qui proxifie dynamiquement `/api/backend/*` vers `club-eporikk-api` via `BACKEND_HOST`.

---

## Étape 1 : Pousser `club-eporikk` sur un dépôt GitHub dédié

> Important : le dossier `club-eporikk` doit être la **racine** de son propre dépôt GitHub afin que Render détecte `render.yaml` automatiquement.

Depuis le dossier `club-eporikk` :

```bash
git init
git add .
git commit -m "chore: configure project for Render deployment"
git branch -M main
git remote add origin https://github.com/<VOTRE_COMPTE>/club-eporikk.git
git push -u origin main
```

*(Les dossiers `node_modules/`, `build/`, `.next/` et les fichiers `.env` locaux sont déjà exclus par `.gitignore` et `backend/.gitignore`.)*

---

## Étape 2 : Déployer en 1 clic sur Render

1. Connectez-vous sur [dashboard.render.com](https://dashboard.render.com).
2. Cliquez sur **New +** → **Blueprint**.
3. Sélectionnez votre dépôt GitHub **`club-eporikk`**.
4. Render détecte automatiquement [`render.yaml`](./render.yaml) et affiche les 3 ressources (`club-eporikk-db`, `club-eporikk-api`, `club-eporikk-web`).
5. Cliquez sur **Deploy Blueprint** (ou **Apply**).

---

## Étape 3 : Personnaliser les identifiants Admin (recommandé après déploiement)

Par défaut, `ADMIN_EMAIL` est défini sur `admin@eporikk.org` et `ADMIN_SESSION_SECRET` est généré aléatoirement par Render.

Pour définir votre propre mot de passe administrateur :
1. Générez un hash sécurisé localement :
   ```bash
   npm run admin:password
   ```
2. Dans le tableau de bord Render du service **`club-eporikk-web`** → **Environment** :
   - Modifiez `ADMIN_EMAIL` si nécessaire.
   - Ajoutez `ADMIN_PASSWORD_HASH` avec le hash `scrypt$...` généré.
3. Sauvegardez : Render redéploiera automatiquement le service.

---

## Remarques importantes sur le plan gratuit Render

- **Démarrage à froid (Cold start)** : Sur le plan `free`, Render met en veille un service après 15 minutes d'inactivité (~30 à 50 secondes pour la première requête).
- **Base PostgreSQL gratuite** : Sur Render Free, la base PostgreSQL est limitée dans le temps (30 jours) sauf passage au plan payant.
- **Développement local** : Rien ne change localement ! Sans `DATABASE_URL` dans `backend/.env`, le backend continue d'utiliser votre MySQL local (`DB_CONNECTION=mysql`).
