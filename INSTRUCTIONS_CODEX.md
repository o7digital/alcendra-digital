# Reprendre le concept avec Codex

## Contexte

Olivier prépare avec Agustín une offre de services digitaux pour le Mexique sous la marque **Alcendra Digital by Securyti**, validée par Olivier. Respecter l'orthographe « Securyti ». Le cœur de l'offre est la migration WordPress vers Astro, associée au design premium et au SEO Google. L'offre complète inclut également e-commerce, applications, IA, automatisations, CRM, marketing et infrastructure.

## Instruction à donner à Codex

> Reprends ce projet Astro existant. Préserve sa direction graphique premium et son fonctionnement responsive. Commence par lire README.md et les fichiers src/pages/index.astro, src/styles/global.css et src/scripts/main.ts. Installe avec npm ci et lance npm run dev. Applique les modifications que je te donne sans reconstruire le site avec un autre framework. Ne remplace pas les compositions visuelles par des cartes génériques. La marque validée est « Alcendra Digital by Securyti ». Ne publie pas de coordonnées, chiffres de résultats, témoignages ou références clients sans validation. Termine par npm run build et vérifie les interactions ainsi que l'absence de débordement horizontal sur mobile.

## Modifications futures probables

- Identité visuelle : finaliser le logo et les déclinaisons de la marque validée.
- Présentation d'Olivier et Agustín : ajouter leurs rôles et informations validées.
- Pages de services : `/migracion-wordpress-astro/`, `/seo-mexico/`, `/desarrollo-web/` et autres offres validées.
- Réalisations : remplacer les démonstrations par de vrais projets, avec autorisation et résultats sourcés.
- Formulaire : brancher un endpoint réel et n'afficher « envoyé » qu'après succès effectif.
- WhatsApp : utiliser le numéro fourni et un lien `wa.me` correct.
- CMS : choisir le périmètre éditable avant de sélectionner la solution.
- Production : domaine, canoniques, sitemap, indexation et statistiques.

## Points de contrôle

- L'onglet WordPress / Astro doit changer le contenu et accepter les flèches du clavier.
- Les secteurs SEO doivent modifier requête, titre, description et liens illustratifs.
- Chaque carte de concept doit afficher le bon contenu et permettre d'ouvrir le brief correspondant.
- Les modales doivent se fermer avec Échap et restituer le défilement.
- Le formulaire valide les champs requis et le format du courriel.
- Aucun texte saisi ne doit être injecté comme HTML.
- Les fonctions de copie et de téléchargement doivent conserver les accents.
- Conserver `prefers-reduced-motion` et les styles de focus.
- Tester à 390 px, 768 px et sur bureau après toute modification de mise en page.

Ce concept n'a ni backend de collecte, ni système de réservation, ni boutique connectée. Ces services sont présentés commercialement ; ils seront développés selon les projets.
