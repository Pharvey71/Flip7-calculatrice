# Flip 7 — Calculatrice de points (français, mobile)

Application Web non officielle en **français (Canada)** pour compter les points des parties de Flip 7 Standard et Vengeance.

## Fonctions

- Pointage par cartes ou saisie manuelle, édition Standard et Vengeance.
- Joueurs et classement, manches, parties archivées, statistiques.
- Sauvegarde automatique dans le navigateur (sur cet appareil seulement).
- Exportation CSV, sauvegarde/restauration JSON.
- Interface réactive et tactile pour iPhone, Android, tablette et ordinateur.
- PWA installable depuis le navigateur et fichiers de base disponibles hors connexion après une première ouverture en ligne.

## Publication sur GitHub Pages

1. Connectez-vous à GitHub et créez un dépôt public, par exemple `flip7-calculatrice`.
2. Téléversez **le contenu du dossier** (pas le dossier parent ni le ZIP) à la racine du dépôt : `index.html`, `style.css`, `app.js`, `scoring.js`, `service-worker.js`, `manifest.webmanifest`, `.nojekyll` et le dossier `icons/`.
3. Dans le dépôt, allez à **Settings → Pages → Build and deployment**.
4. Choisissez **Deploy from a branch**, puis `main` et `/(root)`. Enregistrez.
5. Une fois le déploiement terminé, ouvrez `https://VOTRE-UTILISATEUR.github.io/flip7-calculatrice/`.

Les liens internes sont relatifs et fonctionnent également sur un site GitHub Pages servi sous un chemin de dépôt.

## Ajouter à l’écran d’accueil

- **iPhone (Safari) :** ouvrir l’adresse HTTPS, toucher Partager, puis **Sur l’écran d’accueil** / **Ajouter à l’écran d’accueil**.
- **Android (Chrome) :** ouvrir l’adresse HTTPS, puis le menu ⋮ et **Installer l’application** ou **Ajouter à l’écran d’accueil** selon la version.

## Sauvegarde et confidentialité

Aucun serveur applicatif et aucun compte requis. Les noms et pointages restent dans le stockage local du navigateur utilisé. Le stockage peut être effacé par le navigateur ou l’utilisateur, et les données **ne sont pas synchronisées entre appareils**. Utilisez **Historique → Sauvegarde JSON** pour conserver une copie, et **Importer JSON** pour la restaurer.

## Maintenance et vérification

Une mise à jour du code ou des fichiers hors connexion peut nécessiter de modifier la constante `CACHE` dans `service-worker.js` pour forcer le renouvellement de la cache sur les appareils déjà installés.

Test élémentaire du moteur : `node tests/scoring.test.js` (Node.js installé).

Cette application est une aide au pointage non officielle, sans affiliation au jeu ou à ses titulaires de droits.
