# Alcendra Digital by Securyti

Maquette premium en espagnol mexicain sous la marque **Alcendra Digital by Securyti**, validée par Olivier. Elle présente une activité de services digitaux au Mexique : développement web, migration WordPress vers Astro, SEO, e-commerce, applications, IA, CRM, marketing et infrastructure.

## Démarrer

Node.js 22.12 ou supérieur.

```bash
npm ci
npm run dev
```

Ouvrir l'adresse locale indiquée par Astro (par défaut `http://localhost:4321`).

```bash
npm run build
npm run preview
```

La version statique est produite dans `dist/`. Le ZIP contient également un export prêt à servir. Le code source reste la référence pour toute modification.

## Direction créative

- Noir graphite, blanc cassé neutre et orange électrique `#ff8a00`.
- Typographie Manrope hébergée localement et serif éditoriale.
- Hero plein écran avec trois directions visuelles, transitions en fondu, navigation au clavier et au toucher, pause et préférence de mouvement réduit.
- Visuel de développement en studio, services en lignes éditoriales et présentation asymétrique des concepts.
- Aucun logo client, témoignage, classement ou chiffre de performance inventé.
- Les univers CASA / ESTUDIO, FORMA et MAREA sont des concepts illustratifs, pas des références clients.

## Parcours disponibles

- Navigation ancrée et menu mobile.
- Slider de présentation : design web, migration Astro et visibilité Google. La rotation s'arrête pendant le survol, la navigation au clavier, l'ouverture d'une modale et lorsque le slider n'est plus visible. Aucune rotation automatique avec `prefers-reduced-motion`.
- Comparatif interactif WordPress / Astro, accessible au clavier.
- Démonstration SEO pour architecture, santé et hôtellerie.
- Trois concepts consultables dans une fenêtre modale.
- FAQ dépliable.
- Formulaire de brief : choix d'un service, saisie, validation, résumé, copie et téléchargement TXT.
- Les boutons des services présélectionnent le bon service dans le brief.
- Les données du formulaire restent en mémoire dans le navigateur. Aucun envoi, stockage persistant ou backend n'est activé.
- Douze offres adaptées aux services d'Olivier : web, SEO, e-commerce et marketing, applications/CRM/ERP, IA, CMS et backends, branding/UX/UI, motion design, 3D, cloud/IT, CTO as a Service et gestion des services avec Service Hub.
- Section partenaires limitée à O7 Digital Consulting, O7 Digital Group et Service Hub. Sources et correspondances dans [docs/services-and-partners.md](docs/services-and-partners.md).

## Fichiers à modifier

| Besoin | Fichier |
| --- | --- |
| Textes, contenu, structure, marque, métadonnées | `src/pages/index.astro` |
| Nom et signature de marque | `src/config/brand.ts` |
| Wordmark partagé entre l'en-tête et le footer | `src/components/Brand.astro` |
| Contenu et composition du hero | `src/components/HeroSlider.astro` |
| Navigation, rotation et pause du slider | `src/scripts/hero-slider.ts` |
| Offres et choix du brief | `src/data/services.ts` |
| Noms et liens des partenaires | `src/data/partners.ts` |
| Présentation des partenaires | `src/components/Partners.astro` |
| Palette, typographie et responsive | `src/styles/global.css` |
| Présentation des services, projets et sections | `src/styles/refresh.css` |
| Interactions, concepts, brief et exemples SEO | `src/scripts/main.ts` |
| Icônes vectorielles | `src/components/Icon.astro` |
| Images et polices locales | `public/` |
| Configuration Astro | `astro.config.mjs` |

## Passer du concept au site commercial

1. Finaliser le logo, le domaine et les coordonnées pour Alcendra Digital by Securyti.
2. Remplacer les concepts de portfolio par des réalisations validées et autorisées.
3. Raccorder le brief à une destination réelle : CRM, API, Formspree ou autre service choisi. Ajouter les informations de confidentialité adaptées à cette collecte.
4. Ajouter le numéro WhatsApp validé, sans inventer de contact.
5. Valider le périmètre et les tarifs de chaque service, puis enrichir les pages dédiées.
6. Sur le domaine définitif, configurer `site` dans Astro, les URL canoniques, le sitemap et le partage social. Retirer `noindex, nofollow` et remplacer `public/robots.txt` pour autoriser l'indexation une fois le contenu validé.
7. Ajouter Analytics et Search Console avec les identifiants réels.

La première page de Google est présentée comme un objectif de travail. Aucun classement ni délai SEO n'est garanti. Le comparatif Astro décrit une architecture ; il ne prétend pas afficher un audit ou un benchmark de site réel.

## Hébergement

Le projet utilise la sortie statique d'Astro. Sur Vercel : preset Astro, commande `npm run build`, sortie `dist`. Il peut aussi être servi depuis Netlify, Cloudflare Pages ou un serveur statique. Aucun adaptateur serveur n'est nécessaire pour cette maquette.

Le dépôt de travail est [o7digital/alcendra-digital](https://github.com/o7digital/alcendra-digital). Le projet Vercel `alcendra-digital` appartient à l'espace `olivier-steineur`. Les paramètres de compilation sont versionnés dans `vercel.json`.

```bash
vercel link --yes --project alcendra-digital --scope olivier-steineur
npm ci
npm run build
vercel deploy --prod --scope olivier-steineur
```

Les dossiers générés (`dist/`, `.astro/`, `.vercel/`, `node_modules/`) et les fichiers d'environnement restent exclus du dépôt. L'import conserve Astro 5.18.2 et le verrou de dépendances fourni. L'audit npm initial signale cinq dépendances vulnérables (une critique, trois élevées et une faible) ; le correctif global proposé implique une mise à niveau majeure d'Astro. Le déploiement reste entièrement statique, sans endpoint d'optimisation d'images ni backend de collecte.

## Assets

- Images éditoriales locales : Unsplash (`photo-1600210492486-724fe5c67fb0`, intérieur ; `photo-1518837695005-2083093ee35b`, océan).
- Visuel de développement du hero : créé avec l'outil intégré imagegen, puis optimisé en WebP. Fichier : `public/images/alcendra-hero-development.webp`. Direction artistique et prompt dans [docs/hero-art-direction.md](docs/hero-art-direction.md).
- Police Manrope : Google Fonts, SIL Open Font License ; licence dans `public/fonts/OFL.txt`.
- Icônes et objets graphiques : SVG/CSS créés pour ce concept.
- Aucun chargement de police, image ou script tiers n'est nécessaire pour afficher la version exportée.

## Sources techniques

- Astro : https://docs.astro.build/en/concepts/why-astro/
- Google Search Central : https://developers.google.com/search/docs/fundamentals/do-i-need-seo

Consulter `INSTRUCTIONS_CODEX.md` pour poursuivre le projet.
