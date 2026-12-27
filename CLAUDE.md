# Portfolio de Gilbert Trinidad

Site personnel de Gilbert Trinidad, Product Designer / Builder à Paris : il présente Gilbert et ses projets (Unfate, SPCoach, Mélodie Yeremian ; Atypikhouse a été retiré le 2026-11-09). Site en ligne : gilbert-trinidad.com.

Gilbert ne code pas : il dirige Claude, qui écrit tout le code, et il valide chaque livrable. Réponds-lui en français, simplement, sans jargon technique inutile.

## Stack

- Vue 2 + Vue Router (Vue CLI), Tailwind 2 (`@tailwindcss/postcss7-compat`), AOS pour les animations.
- vue-i18n : français par défaut, anglais en option. Textes dans `src/i18n/fr.js` et `src/i18n/en.js`.
- Données des projets : `src/db/projects.js` (images, liens) ; leurs textes sont dans `src/i18n` (`projects.<id>`).
- Formulaire de contact : EmailJS, identifiants dans `.env` (publics par nature, ils finissent dans le bundle).
- Réglages : `src/config.js` (lien de réservation, vide sur `cdi`).
- Déploiement : Vercel, automatique à chaque push sur GitHub, Node 22.x.

## Commandes

- `npm run serve` : aperçu local sur http://localhost:8080
- `npm run build` : build de production (à lancer avant toute publication)
- `npm run lint` : vérification du code
- `node scripts/verifier-textes.mjs` : textes FR/EN complets et règles de contenu
- `npx playwright test` (après `npm run build`) : accessibilité, liens et erreurs JS, ordinateur + mobile, FR + EN

## Branches

- `local` : travail fait sur le Mac de Gilbert. `cloud-work` : travail fait dans le cloud. Chaque session se met à jour avec l'autre branche au démarrage et pousse sur la sienne (détails : `.claude/rules/branches-synchro.md`).
- `dev` : réunit `local` et `cloud-work` quand Gilbert dit « publie sur dev » (`/publier-dev`). Pas de travail direct dessus.
- `cdi` : version pour les recruteurs.
- `freelance` : ancienne version freelance, gardée telle quelle. Ne pas modifier.
- `main` : production (gilbert-trinidad.com). Jamais de push ni de fusion sans l'accord explicite de Gilbert.

## Règles de contenu (non négociables)

- N'invente jamais de chiffre, de client, de citation ni de témoignage. S'il manque une info, écris `[À CONFIRMER]` et demande à Gilbert.
- Pas de durée de projet.
- WordPress n'apparaît que sur la page du projet Mélodie.
- Le site peut dire que Gilbert cherche un CDI de Product Designer (badge, contact, CV, depuis le 09/11/2026), mais jamais « freelance » dans son titre.
- Jamais « vibe coding ».
- Sur l'IA : « je dirige l'IA et je vérifie chaque livrable », jamais « l'IA fait tout ».
- Tout texte visible existe en français ET en anglais.

## Style visuel

Depuis le 20/11/2026, l'accueil, la navigation et le contact sont en thème sombre néon (Urbanist, violet `#9535d7` + bleu `#6E8BFF`, cadre sombre et navigation en encoche). Les études de cas sont aussi en thème sombre néon depuis le 20/11/2026. Les autres pages gardent le style clair : violet `#9535d7` dominant, formes arrondies, titres en Montserrat, texte en Poppins, ombres douces teintées de violet. Détails dans `.claude/rules/style-visuel.md`.

## Façon de travailler

- **Maquettes d'abord, automatiquement** : quand Gilbert demande un changement de design (page, section, composant, mise en page), de charte graphique ou de parcours utilisateur, lance `/maquettes` sans attendre qu'il le demande, montre-lui le résultat et attends son choix avant de toucher au site. Exceptions : bug, faute de texte, réglage dont il donne la valeur exacte, ou s'il dit « sans maquette ».
- **Tests et relecture seulement à « publie sur dev »** (règle de Gilbert, 25/12/2026) : pas de build, de tests automatiques, de `/relire` ni de sous-agents après un changement sur `local` ou `cloud-work`. Fais la modification, regarde vite le rendu si elle se voit, enregistre et pousse. Tout est vérifié d'un coup dans `/publier-dev` : tests, puis `/relire` (sous-agents `qa-site` et `accessibilite`), points bloquants corrigés et ligne de conclusion donnée à Gilbert. S'il tape `/relire` lui-même, lance-le. Sur GitHub, le contrôle « Vérifier le site » (`.github/workflows/verifier-le-site.yml`) relance à chaque push : textes FR/EN, build, accessibilité axe, liens et erreurs JS, sur ordinateur et mobile. S'il est rouge, corrige avant toute autre chose.

- Avant de produire un travail (design, texte, code, audit) : au moins 3 recherches web et 3 pages lues sur les bonnes pratiques actuelles, sources citées.
- Montre le résultat à Gilbert (capture ou aperçu) avant de le considérer comme fini.
- Ne versionne aucun secret ni info privée : le dépôt est public.

## Skills disponibles (`.claude/skills/`)

- `/etude-de-cas` : écrire ou revoir l'étude de cas d'un projet.
- `/recherche-design` : recherche design ou UX sourcée, au moins 10 sites parcourus, chaque inspiration citée avec son lien, et une recommandation.
- `/direction-visuelle` : 5 pistes visuelles ou palettes, contrastes WCAG calculés.
- `/maquettes` : maquettes avant de coder (3 versions, ou avant / après), lancé automatiquement pour tout changement de design, de charte ou de parcours.
- `/audit-ui` : audit d'un écran par rapport à la charte et aux bonnes pratiques.
- `/relire` : relecture complète (agents `qa-site` + `accessibilite` en parallèle, tests automatiques) et résumé bloquant / à corriger / amélioration.
- `/publier-dev` : « publie sur dev », réunit `local` et `cloud-work` dans `dev`.
- `/publier` : mise en ligne sur `main`, seulement sur demande de Gilbert.

## Agents pour les réseaux sociaux (`.claude/agents/`)

- `community-manager` : accroche, format, description et rythme des posts (Instagram gilbert.build, LinkedIn).
- `product-designer` : exactitude des conseils et utilité pour un débutant.
- Pour chaque post : les deux relisent séparément, reçoivent l'avis de l'autre, se mettent d'accord, puis valident les images finales. Publication seulement avec l'accord de Gilbert.

La charte visuelle reste une rule (`.claude/rules/style-visuel.md`) : elle s'applique à chaque modification, alors que les skills sont des méthodes qu'on lance au besoin.
