---
name: publier-dev
description: Réunit les branches local (Mac) et cloud-work (cloud) dans dev, vérifie, puis remet les trois branches au même niveau. À utiliser quand Gilbert dit « publie sur dev ». Pas pour la mise en ligne (main), qui passe par /publier.
---

# Publier sur dev

Lancée seulement quand Gilbert dit « publie sur dev ». Réponds en français, simplement. Suis la règle `.claude/rules/branches-synchro.md`.

1. **Enregistre le travail en cours** de ta branche (`local` ou `cloud-work`) : commit et push. Rien ne doit rester non commité.
2. **Récupère tout** : `git fetch origin dev local cloud-work`.
3. **Réunis** dans `dev` : `git switch dev && git merge --ff-only origin/dev`, puis `git merge --no-edit origin/local` et `git merge --no-edit origin/cloud-work`.
   - Conflit : règle-le en gardant les deux travaux. Si un choix de contenu ou de design est nécessaire, arrête-toi (`git merge --abort`) et demande à Gilbert.
4. **Vérifie** : `node scripts/verifier-textes.mjs`, `npm run build`, `npx playwright test`. Si le diff touche une page ou un style, lance `/relire`. Un point bloquant arrête tout.
5. **Pousse** `dev` : `git push origin dev`. Attends que le contrôle GitHub « Vérifier le site » soit vert.
6. **Remets les deux branches au niveau de dev** (elles sont incluses dans dev, donc simple avance) : `git push origin dev:local dev:cloud-work`. Si GitHub refuse parce qu'une branche a bougé entre-temps, recommence à l'étape 2.
7. **Reviens sur ta branche** (`git switch local` ou `cloud-work`, puis `git merge --ff-only origin/<ta branche>`).
8. **Rends compte à Gilbert** : ce qui est arrivé sur dev (en langage simple, `git log --oneline` des nouveautés), le lien https://portfolio-git-dev-gigi603s-projects.vercel.app, et la ligne de conclusion de `/relire` si elle a tourné. Rappelle que rien n'est en ligne tant qu'il n'a pas dit « publie ».
