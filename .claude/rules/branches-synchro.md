# Branches de travail : local et cloud-work

Règle de Gilbert (25/12/2026). Elle s'applique à chaque session, sur le Mac comme dans le cloud.

## Qui travaille où

- Sur le Mac (Claude Code dans le terminal ou l'app Claude, dossier `~/Projects/portfolio`) : branche **`local`**.
- Dans le cloud (claude.ai, Claude Code web, fils du projet) : branche **`cloud-work`**. On sait qu'on est dans le cloud quand la variable `CLAUDE_CODE_REMOTE` vaut `true`.
- **`dev`** ne reçoit plus de travail direct : il réunit `local` et `cloud-work` quand Gilbert dit « publie sur dev » (skill `/publier-dev`).
- `main` (le site en ligne) : inchangé, seulement avec `/publier` et le « publie » explicite de Gilbert.

## Au début de chaque session

1. Lance `bash scripts/synchro.sh demarrage` (le hook SessionStart le fait déjà sur le Mac ; dans le cloud, lance-le toi-même si tu ne vois pas de ligne `[synchro …]`).
2. Le script se place sur ta branche, la met à jour depuis GitHub, puis y fusionne l'autre branche (`cloud-work` sur le Mac, `local` dans le cloud), et la renvoie sur GitHub.
3. Lis sa dernière ligne. En cas de « CONFLIT », règle-le avant tout autre travail (fusionne à la main, en gardant les deux travaux) et dis-le à Gilbert simplement.

Dans le cloud, si l'environnement t'a mis sur une autre branche (ex. `claude/...`), passe sur `cloud-work` avant de modifier quoi que ce soit.

## À la fin de chaque changement

1. Pas de tests ni de `/relire` à ce stade : ils se font à « publie sur dev » (règle de CLAUDE.md).
2. Commit, puis `git push origin <ta branche>` (`local` sur le Mac, `cloud-work` dans le cloud). Pas de push sur `dev` ni `main` hors des skills `/publier-dev` et `/publier`.
3. Mac allumé : il récupère `cloud-work` tout seul dans `local` toutes les 5 minutes (tâche `com.gilbert.portfolio-synchro`, journal `~/Library/Logs/portfolio-synchro.log`), si le dossier est sur `local`. L'aperçu `npm run serve` se recharge alors tout seul.

## Phrases de Gilbert

- « publie sur dev » → `/publier-dev` (réunit `local` + `cloud-work` dans `dev`).
- « publie », « publie en prod » → `/publier` (`dev` vers `main`, le site en ligne).
- Doute entre les deux : demande-lui.
