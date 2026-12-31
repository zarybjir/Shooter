#!/usr/bin/env bash
# Zkontroluje hotové balíčky v dist: obsahují stejnou hru jako navrh/ a linuxová aplikace se opravdu spustí. Zapíše kontrolní součty.
set -euo pipefail
cd "$(dirname "$0")/dist"
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT; A="$PWD/Gravedigger.AppImage"; HRA="$PWD/../../navrh"; mkdir "$T/data" "$T/win"
chmod +x "$A"; (cd "$T" && "$A" --appimage-extract > /dev/null)
diff -rq "$T/squashfs-root/resources/hra" "$HRA"; echo "Hra v AppImage sedí"
unzip -q Gravedigger-Windows.zip -d "$T/win"; test -f "$T/win/Gravedigger.exe"; diff -rq "$T/win/resources/hra" "$HRA"; echo "Hra ve Windows sedí"
# Bez grafické karty se kreslí programově, proto se čeká až dvě minuty.
node "$OLDPWD/zkouska-steam.js" "$T/steam" # napodobená knihovna Steamu s hrou
GRAVEDIGGER_STEAM="$T/steam" GRAVEDIGGER_DATA="$T/data" GRAVEDIGGER_OKNO=1 timeout 120 xvfb-run -a "$T/squashfs-root/gravedigger" --ozone-platform=x11 --no-sandbox --use-angle=swiftshader --enable-unsafe-swiftshader > "$T/log" 2>&1 &
P=$!
for _ in $(seq 115); do if grep -q '\[hra\] běží' "$T/log"; then break; fi; kill -0 $P 2> /dev/null || break; sleep 1; done
grep '\[hra\]' "$T/log" || true
if ! grep -q '\[hra\] běží' "$T/log"; then echo "Aplikace se nespustila"; tail -30 "$T/log"; exit 1; fi
grep -q "obrázky do Steamu: 4" "$T/log"; test -f "$T/steam/userdata/123/config/grid/3456789012p.jpg"; echo "Obrázky do Steamu sedí"
kill $P 2> /dev/null || true; wait $P 2> /dev/null || true
sha256sum Gravedigger.AppImage Gravedigger-Windows.zip | tee SHA256SUMS.txt
