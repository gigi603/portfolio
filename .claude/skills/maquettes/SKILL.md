---
name: maquettes
description: Génère des maquettes à regarder avant de coder un changement de design du portfolio. À utiliser automatiquement, sans que Gilbert le demande, dès qu'il veut créer, modifier, refaire ou améliorer une page, une section, un composant, une mise en page, la charte graphique (couleurs, typographie, style) ou le parcours utilisateur (navigation, étapes, enchaînement des écrans). Pas pour un bug, une faute de texte ou un changement technique invisible.
argument-hint: "[page, section, charte ou parcours]"
---

# Maquettes : $ARGUMENTS

But : Gilbert choisit sur des images, avant que le site change. Tant qu'il n'a pas choisi, ne modifie aucun fichier du site (`src/`, `public/`).

## Quand ne pas en faire

- Correction de bug, faute de texte, changement technique invisible.
- Réglage unique dont Gilbert donne la valeur exacte (« mets ce bouton en `#6E8BFF` »).
- Gilbert dit « sans maquette » ou « fais-le directement ».
- Il vient de valider une maquette : passe au code.

## Quoi produire

| Demande | Maquettes |
|---|---|
| Ouverte (« améliore », « refais », « propose ») | **3 versions différentes** par leur structure ou leur hiérarchie, pas seulement par une couleur |
| Précise (« passe les projets en 2 colonnes ») | **Avant / après**, 1 version |
| Charte graphique (couleurs, typographie, ambiance) | Méthode de `/direction-visuelle` (5 pistes, contrastes calculés), appliquée à un vrai écran du site |
| Parcours utilisateur | **Schéma des écrans d'abord** : écrans simplifiés reliés par des flèches, parcours actuel puis parcours proposé. Ensuite, maquettes fidèles des écrans qui changent |

## Étapes

1. **Regarde l'existant** : capture la page actuelle (Playwright, 1440 px et 390 px) et lis `.claude/rules/style-visuel.md`.
2. **Recherche** : celle prévue par `CLAUDE.md` (3 recherches, 3 pages lues), ou `/recherche-design` si Gilbert demande des références.
3. **Construis** chaque maquette en page HTML autonome : vrais textes du site (`src/i18n/fr.js`), vraies images, charte respectée. Texte manquant : `[À CONFIRMER]`. Une maquette qui sort de la charte est signalée comme telle.
4. **Capture** chaque version en 1440 px et 390 px, puis **regarde les captures** : texte coupé, débordement, contraste (`node .claude/skills/direction-visuelle/scripts/contraste.mjs "#texte" "#fond"`). Corrige avant de montrer.
5. **Range** dans `maquettes/<AAAA-MM-JJ>-<sujet>/` à la racine du projet (dossier ignoré par Git, le dépôt est public). Dans le cloud, où Gilbert n'a pas accès à ce dossier : `/mnt/project-files/design/maquettes/<AAAA-MM-JJ>-<sujet>/`.
6. **Assemble** un `index.html` qui montre l'état actuel et les versions A, B, C côte à côte, en ordinateur et en mobile. Sur le Mac, ouvre-le avec `open`.

## Réponse à Gilbert

- Le chemin complet de `index.html`.
- Par version : l'idée en une phrase, un pour, un contre.
- Classement or / argent / bronze et ta recommandation en une ligne.
- Termine par la question : quelle version coder, ou quel mélange (« la A avec le menu de la B ») ?

Après son choix : code la version retenue en FR et EN, compare le rendu réel à la maquette. Les tests et `/relire` attendent « publie sur dev ».

## Pourquoi cette méthode

- 3 versions au minimum, 5 au maximum, puis on fusionne les meilleures idées : [NN/g, conception parallèle](https://www.nngroup.com/articles/parallel-and-iterative-design/).
- Écrans simplifiés reliés par des flèches pour un parcours : [NN/g, wireflows](https://www.nngroup.com/articles/wireflows/).
