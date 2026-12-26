---
name: publier
description: Vérifie la branche dev puis la publie sur main (gilbert-trinidad.com). À utiliser quand Gilbert dit « publie » ou « publie en prod ». Jamais de soi-même.
---

# Publier le portfolio

Ne lance cette procédure que si Gilbert l'a demandée. La fusion dans `main` met le site en ligne.

1. Mets `dev` à jour (`git pull origin dev`) et vérifie qu'il n'y a rien de non commité.
2. Lance `npm run lint` puis `npm run build`. S'il y a une erreur, arrête et explique-la simplement.
3. Vérifie les textes : chaque clé de `src/i18n/fr.js` existe dans `en.js`, aucun `[À CONFIRMER]` ne reste dans les textes visibles.
4. Vérifie que le dernier contrôle GitHub « Vérifier le site » sur `dev` est vert, puis lance `/relire` et résume les points bloquants. Un point bloquant arrête la publication.
5. Donne à Gilbert l'aperçu Vercel de `dev` (https://portfolio-git-dev-gigi603s-projects.vercel.app) et la liste des changements depuis `main` (`git log main..dev --oneline`, en langage simple).
6. **Le « publie » ou « publie en prod » de Gilbert vaut accord** (règle du 26/12/2026) : ne redemande pas de confirmation. Arrête-toi seulement si un test échoue, si le contrôle GitHub est rouge ou si un point bloquant demande un choix de sa part. L'accord vaut pour cette publication, pas pour les suivantes.
7. Fusionne `dev` dans `main` et pousse, en préfixant les commandes par `ACCORD_GILBERT=1` (sinon le garde-fou `.claude/hooks/proteger-main.sh` les bloque) : `git switch main`, `ACCORD_GILBERT=1 git merge --ff-only dev`, `ACCORD_GILBERT=1 git push origin main`.
8. Reviens sur `dev` (`git checkout dev`) et vérifie que gilbert-trinidad.com affiche la nouvelle version.
