---
name: relire
description: Lance la relecture complète du site (agents qa-site et accessibilite en parallèle + tests automatiques) et rend un résumé simple. À utiliser quand Gilbert tape /relire, demande de relire, vérifier ou tester le site, ou pendant « publie sur dev ». Jamais de soi-même après un simple changement sur local ou cloud-work.
argument-hint: "[page ou changement à cibler, facultatif]"
---

# Relire le site : $ARGUMENTS

Gilbert ne code pas : le résumé final est en français simple, sans jargon.

1. **Tests automatiques** (les mêmes que le contrôle GitHub « Vérifier le site ») :
   - `node scripts/verifier-textes.mjs`
   - `npm run build`
   - `npx playwright test` (sur un poste sans le Chromium de Playwright : `npx playwright install chromium` une fois, ou préfixer par `CHROME_PATH=` + le chemin de Chrome).
2. **En même temps**, lance les deux sous-agents en parallèle, dans le même message : `qa-site` et `accessibilite`. Donne-leur la cible ($ARGUMENTS) si Gilbert en a donné une, sinon le diff depuis `main` (`git diff main...HEAD --stat`) et le résultat des tests.
3. **Fusionne** leurs retours sans doublon, classés en trois niveaux :
   - ❌ Bloquant : empêche de publier (erreur, texte manquant en FR ou EN, contraste insuffisant, lien cassé, règle de contenu de `CLAUDE.md` non respectée).
   - ⚠️ À corriger : gêne réelle mais pas urgente.
   - 💡 Amélioration : idée, pas une erreur.
   Pour chaque point : la page, le problème en une phrase, la correction proposée.
4. **Rends à Gilbert** : une ligne de verdict (« Prêt à publier » ou « N point(s) bloquant(s) »), puis la liste. Termine par les lignes de conclusion des deux agents.
5. Ne corrige rien sans l'accord de Gilbert, sauf s'il a demandé « relis et corrige ». Après une correction, relance seulement ce qui avait échoué.

Rappel : un test automatique ne voit qu'une partie des problèmes d'accessibilité ; signale ce qui demande un vrai test au clavier ou au lecteur d'écran.
