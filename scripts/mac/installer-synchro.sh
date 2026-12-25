#!/bin/bash
# Installe (ou réinstalle) la synchro automatique cloud-work → local sur le Mac.
# À lancer une fois depuis le dossier du portfolio : bash scripts/mac/installer-synchro.sh
set -e
dossier=$(cd "$(dirname "$0")/../.." && pwd)
cible="$HOME/Library/LaunchAgents/com.gilbert.portfolio-synchro.plist"
mkdir -p "$HOME/Library/LaunchAgents" "$HOME/Library/Logs"
sed -e "s#__DOSSIER__#$dossier#" -e "s#__HOME__#$HOME#g" "$dossier/scripts/mac/com.gilbert.portfolio-synchro.plist" > "$cible"
launchctl bootout "gui/$(id -u)" "$cible" 2>/dev/null || true
launchctl bootstrap "gui/$(id -u)" "$cible"
echo "Synchro installée. Journal : ~/Library/Logs/portfolio-synchro.log"
