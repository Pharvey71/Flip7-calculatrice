FLIP 7 — CALCULATRICE WEB, ÉDITION 3.0
====================================

UTILISATION
- Pour voir l’application immédiatement sur un ordinateur, ouvrez index.html
  dans un navigateur moderne. Selon le navigateur, certaines fonctions PWA
  ou de stockage exigent plutôt un site servi en HTTPS.
- Choisissez Standard ou Vengeance avant de commencer une partie.
- Ajoutez ou renommez les joueurs. Cliquez sur leur fiche pour choisir le joueur actif.
- Sélectionnez les cartes, les bonus ou les malus, puis enregistrez le score.
- Utilisez « Total direct » pour saisir un pointage manuellement.
- Après la partie, cliquez sur « Terminer et archiver » afin de remplir
  les statistiques et l’historique.
- Les données sont sauvegardées dans le navigateur sur l’appareil utilisé.
  Exportez un fichier JSON pour les transférer ou les restaurer.
  Le CSV contient les résultats des parties archivées.

RÈGLES CALCULÉES
Standard : cartes 0 à 12; somme des cartes, ×2 sur les numéros seulement,
  puis bonus positifs et +15 si sept cartes sont sélectionnées.
Vengeance : cartes 0 à 13, avec un 13 multicolore (porte-bonheur) distinct
  du 13 normal; les deux font 26 points et comptent pour deux cartes dans
  un Flip 7 de sept cartes. Division par 2 arrondie à l’inférieur, puis
  soustraction des malus, sans score inférieur à zéro; +15 après le calcul
  si sept cartes ont été sélectionnées. Le zéro spécial donne 0 point sauf
  si un Flip 7 est réalisé. Le 7 porte-malheur défausse les autres cartes.
  Les autres actions, effets et corrections restent saisissables au total direct.

INSTALLATION SUR UN SITE (GitHub Pages, Netlify, etc.)
- Publiez TOUS les fichiers de ce dossier ensemble, avec les sous-dossiers.
- Pour GitHub Pages, placez-les à la racine du dépôt, puis activez
  Settings > Pages > Deploy from a branch > main / (root).
- Ouvrez le lien HTTPS généré. Le navigateur pourra proposer d’installer
  l’application sur un écran d’accueil; le service worker assure le cache
  des fichiers de base pour un usage hors ligne après le premier accès.
- Chaque navigateur/appareil conserve ses propres données. Il n’y a pas
  de serveur, de comptes, ni de synchronisation entre utilisateurs.

Cette calculatrice n’est pas un produit officiel Flip 7.
Références de règles :
https://games4all.ee/wp-content/uploads/2025/11/Flip_7_Rules-ENG.pdf
https://flip-7.com/wp-content/uploads/2026/10/flip7_vengeance_regles_fr.pdf
