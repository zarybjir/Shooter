#!/usr/bin/env bash
# Vyzkouší instalátor na hotových balíčcích z dist: prázdný domov, napodobený Steam, instalace, opakování a odebrání. Nic mimo dočasnou složku nemění.
set -euo pipefail
cd "$(dirname "$0")"; ZDE="$PWD"
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT; K="$T/.local/share/Steam/userdata/123/config"; mkdir -p "$K"
export HOME="$T" HRA_ZKOUSKA=1 HRA_VYDANI="file://$ZDE/dist" HRA_OBRAZKY="file://$ZDE/steam"; unset XDG_DATA_HOME XDG_CONFIG_HOME
chyba() { echo "CHYBA: $*"; exit 1; }
bash instalace.sh > "$T/log" 2>&1 || { cat "$T/log"; chyba "instalace selhala"; }
test -x "$T/.local/share/gravedigger/AppRun" || chyba "aplikace chybí"; grep -q 'Gravedigger' "$K/shortcuts.vdf" || chyba "hra není v knihovně"
N=$(find "$K/grid" -name '*.jpg' -o -name '*_logo.png' | wc -l); if [ "$N" -lt 4 ]; then chyba "v knihovně jsou jen $N obrázky ze 4"; fi
bash instalace.sh > "$T/log" 2>&1 || { cat "$T/log"; chyba "opakovaná instalace selhala"; }
if [ "$(grep -ao 'AppName' "$K/shortcuts.vdf" | wc -l)" != 1 ]; then chyba "hra je v knihovně dvakrát"; fi
bash instalace.sh --odeber > /dev/null; if [ -e "$T/.local/share/gravedigger" ] || grep -q 'Gravedigger' "$K/shortcuts.vdf"; then chyba "odebrání nefunguje"; fi
echo "Instalátor v pořádku"
