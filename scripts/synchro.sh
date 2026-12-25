#!/bin/bash
# Synchronise les deux branches de travail :
#   local      = travail fait sur le Mac de Gilbert (Claude Code dans le terminal ou l'app)
#   cloud-work = travail fait dans le cloud (claude.ai)
# Chaque côté récupère le travail de l'autre, sans jamais écraser un travail en cours.
#
# Usage : scripts/synchro.sh [demarrage|auto]
#   demarrage : au début d'une session Claude Code (hook SessionStart) : se place sur sa branche,
#               la met à jour et y fusionne l'autre branche.
#   auto      : tâche planifiée du Mac (toutes les 5 min) : fusionne cloud-work dans local,
#               seulement si le Mac est déjà sur local. Ne change jamais de branche.
set -u
mode=${1:-demarrage}
cd "$(git -C "$(dirname "$0")" rev-parse --show-toplevel 2>/dev/null)" || exit 0
log() { echo "[synchro $(date '+%Y-%m-%d %H:%M')] $*"; }

if [ "${CLAUDE_CODE_REMOTE:-}" = "true" ]; then mine=cloud-work; other=local; else mine=local; other=cloud-work; fi

# Une fusion déjà en cours : on n'y touche pas.
gitdir=$(git rev-parse --git-dir)
if [ -e "$gitdir/MERGE_HEAD" ] || [ -d "$gitdir/rebase-merge" ] || [ -d "$gitdir/rebase-apply" ]; then
  log "Une fusion est déjà en cours : rien fait."; exit 0
fi

if ! git fetch -q origin "$mine" "$other" 2>/dev/null; then
  log "GitHub injoignable : synchro sautée."; exit 0
fi

cur=$(git branch --show-current)
if [ "$cur" != "$mine" ]; then
  if [ "$mode" = "auto" ]; then log "Le dossier est sur « $cur », pas sur « $mine » : rien fait."; exit 0; fi
  if [ -n "$(git status --porcelain --untracked-files=no)" ]; then
    log "Modifications non commitées sur « $cur » : je reste dessus. Passe sur « $mine » quand elles sont enregistrées."; exit 0
  fi
  git switch -q "$mine" 2>/dev/null || git switch -q -c "$mine" --track "origin/$mine" || { log "Impossible de passer sur « $mine »."; exit 0; }
  log "Passage sur la branche « $mine »."
fi

# fusion sûre : en cas de conflit on annule, et des modifications locales en cours bloquent la fusion sans rien perdre
fusionner() {
  if git merge -q --no-edit "$1" >/dev/null 2>&1; then return 0; fi
  if [ -e "$gitdir/MERGE_HEAD" ]; then
    git merge --abort
    log "CONFLIT entre « $mine » et « $1 » : fusion annulée, à régler avec Claude."
  else
    log "Fusion de « $1 » reportée : des fichiers modifiés mais pas encore commités sont concernés."
  fi
  return 1
}

# 1. Rattraper sa propre branche sur GitHub (une autre session a pu y pousser)
git merge-base --is-ancestor "origin/$mine" HEAD || fusionner "origin/$mine" || exit 0
# 2. Récupérer le travail de l'autre côté
if git merge-base --is-ancestor "origin/$other" HEAD; then
  log "« $mine » contient déjà tout « $other »."
else
  fusionner "origin/$other" || exit 0
  log "Travail de « $other » récupéré dans « $mine »."
fi
# 3. Publier le résultat pour que l'autre côté le voie
if [ "$(git rev-parse HEAD)" != "$(git rev-parse "origin/$mine")" ]; then
  git push -q origin "$mine" 2>/dev/null && log "« $mine » envoyé sur GitHub." || log "Envoi de « $mine » sur GitHub impossible pour l'instant."
fi
exit 0
