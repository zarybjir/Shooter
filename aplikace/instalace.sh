#!/usr/bin/env bash
# Nainstaluje Gravedigger na SteamOS (Legion Go S, Steam Deck) nebo jiný 64bitový Linux. Bez hesla správce, vše zůstane v domovské složce.
# Aplikaci složí z veřejného kódu na GitHubu a oficiálního Electronu, jehož kontrolní součet ověří. Hru si pak aktualizuje sama.
# Opakované spuštění aplikaci obnoví, postup ve hře zůstane. Odinstalace: bash instalace.sh --odeber
# Jen doplnit obrázky k hře, která už ve Steamu je: bash instalace.sh --obrazky
set -euo pipefail

VERZE=45.8.3   # stejná jako v package.json
SOUCET=274b637d90afc70e027efac2423161769b4ccc953c3af248d0287af6e6fe5d4c
ELECTRON="https://github.com/electron/electron/releases/download/v$VERZE/electron-v$VERZE-linux-x64.zip"
KOD=https://codeload.github.com/zarybjir/Shooter/tar.gz/refs/heads/main
OBRAZKY="https://raw.githubusercontent.com/zarybjir/Shooter/main/aplikace/steam https://raw.githubusercontent.com/zarybjir/Shooter/claude/charming-ride-gztahl/aplikace/steam"

DATA="${XDG_DATA_HOME:-$HOME/.local/share}"
CIL="$DATA/gravedigger"
ZASTUPCE="$DATA/applications/gravedigger.desktop"
IKONA="$DATA/icons/gravedigger.png"
STEAM="$DATA/gravedigger-ve-steamu"
PLOCHA="$(xdg-user-dir DESKTOP 2>/dev/null || true)"; [ -n "$PLOCHA" ] && [ "$PLOCHA" != "$HOME" ] || PLOCHA="$HOME/Desktop"

rekni() { printf '\n\033[1m%s\033[0m\n' "$*"; }
konec() { printf '\n\033[31m%s\033[0m\n' "$*" >&2; exit 1; }

# Obrázky do knihovny Steamu: složka userdata/<uživatel>/config/grid, jméno souboru je číslo hry ze shortcuts.vdf.
# Seznam her jen čte, nic v něm nemění. Vlastní obrázky, které si hráč nastavil sám, nechá být. $1 = kolik vteřin na hru čekat.
obrazky() {
  command -v python3 >/dev/null || { echo "Obrázky do Steamu nejde doplnit, chybí python3."; return 1; }
  local d z s ok
  d="$(mktemp -d)"
  for s in obal.jpg siroky.jpg pozadi.jpg logo.png; do
    ok=
    for z in $OBRAZKY; do if curl -fsSL --retry 2 -o "$d/$s" "$z/$s" 2>/dev/null; then ok=1; break; fi; done
    [ -n "$ok" ] || { rm -rf "$d"; echo "Obrázky se nepodařilo stáhnout."; return 1; }
  done
  python3 - "$d" "$1" "$DATA/Steam" "$HOME/.local/share/Steam" "$HOME/.steam/steam" "$HOME/.var/app/com.valvesoftware.Steam/.local/share/Steam" <<'PY' && ok=1 || ok=
import glob, os, shutil, struct, sys, time, zlib
zdroj, cekat, koreny = sys.argv[1], int(sys.argv[2]), sys.argv[3:]

def cti(b, i=0):  # binární VDF: 0 vnořený záznam, 1 text, 2 číslo, 8 konec
    v = {}
    while i < len(b):
        t = b[i]; i += 1
        if t == 8: break
        j = b.index(0, i); k = b[i:j].decode('utf8', 'replace').lower(); i = j + 1
        if t == 0: v[k], i = cti(b, i)
        elif t == 1: j = b.index(0, i); v[k] = b[i:j].decode('utf8', 'replace'); i = j + 1
        elif t == 2: v[k] = struct.unpack_from('<I', b, i)[0]; i += 4
        elif t == 7: v[k] = struct.unpack_from('<Q', b, i)[0]; i += 8
        else: raise ValueError(t)
    return v, i

def hry():
    for p in sorted({os.path.realpath(p) for k in koreny for p in glob.glob(os.path.join(k, 'userdata', '*', 'config', 'shortcuts.vdf'))}):
        try: z = cti(open(p, 'rb').read())[0].get('shortcuts', {})
        except (OSError, ValueError, struct.error): continue
        for h in z.values():
            if isinstance(h, dict) and 'gravedigger' in h.get('appname', '').lower():
                yield os.path.join(os.path.dirname(p), 'grid'), h.get('appid') or zlib.crc32((h.get('exe', '') + h['appname']).encode()) | 0x80000000

konec = time.time() + cekat
while not (n := list(hry())) and time.time() < konec: time.sleep(1)
for slozka, cislo in n:
    os.makedirs(slozka, exist_ok=True)
    for s, pripona in (('obal.jpg', 'p'), ('siroky.jpg', ''), ('pozadi.jpg', '_hero'), ('logo.png', '_logo')):
        zaklad = os.path.join(slozka, f'{cislo}{pripona}')
        if not any(os.path.exists(zaklad + e) for e in ('.png', '.jpg', '.jpeg', '.webp')):
            shutil.copy(os.path.join(zdroj, s), zaklad + s[-4:])
sys.exit(0 if n else 1)
PY
  rm -rf "$d"
  if [ -n "$ok" ]; then echo "Obrázky do knihovny Steamu jsou doplněné. Ukážou se po restartu Steamu."
  else echo "Hru jsem v knihovně Steamu nenašel. Přidej ji tam a spusť skript s volbou --obrazky."; return 1; fi
}

[ "$(id -u)" != 0 ] || [ -n "${GRAVEDIGGER_ZKOUSKA:-}" ] || konec "Spusť skript jako běžný uživatel, ne přes sudo."
if [ "${1:-}" = --obrazky ]; then obrazky 0 || exit 1; exit 0; fi
if pgrep -f "^$CIL/gravedigger" >/dev/null 2>&1; then konec "Hra běží. Ukonči ji a spusť skript znovu."; fi

if [ "${1:-}" = --odeber ]; then
  rm -rf "$CIL" "$ZASTUPCE" "$IKONA" "$STEAM" "$PLOCHA/gravedigger.desktop"
  rekni "Hra je odebraná. Postup zůstal v ${XDG_CONFIG_HOME:-$HOME/.config}/Gravedigger."
  echo "Pokud je i v knihovně Steamu, odeber ji tam ručně."
  exit 0
fi

[ "$(uname -s)-$(uname -m)" = Linux-x86_64 ] || konec "Skript je jen pro 64bitový Linux (x86_64)."
for p in curl tar sha256sum; do command -v "$p" >/dev/null || konec "Chybí program $p."; done
mkdir -p "$DATA"
[ "$(df -Pk "$DATA" | awk 'NR==2{print $4}')" -gt 900000 ] || konec "Na disku je málo místa, potřeba je asi 900 MB."

TMP="$(mktemp -d "$DATA/.gravedigger.XXXXXX")"
trap 'rm -rf "$TMP"' EXIT

rekni "1/4 Stahuju hru"
curl -fL --retry 3 -sS -o "$TMP/kod.tar.gz" "$KOD" || konec "Hru se nepodařilo stáhnout. Zkontroluj připojení."
mkdir "$TMP/kod"; tar -xzf "$TMP/kod.tar.gz" -C "$TMP/kod" --strip-components=1
[ -f "$TMP/kod/navrh/index.html" ] && [ -f "$TMP/kod/aplikace/main.js" ] || konec "Stažený kód není úplný."

NOVA="$TMP/nova"; mkdir "$NOVA"
rekni "2/4 Stahuju Electron $VERZE (asi 120 MB)"
curl -fL --retry 3 --progress-bar -o "$TMP/electron.zip" "$ELECTRON" || konec "Electron se nepodařilo stáhnout. Zkontroluj připojení."
echo "$SOUCET  $TMP/electron.zip" | sha256sum -c --status || konec "Kontrolní součet Electronu nesedí. Nic jsem nenainstaloval."

rekni "3/4 Skládám aplikaci"
if command -v unzip >/dev/null; then unzip -q "$TMP/electron.zip" -d "$NOVA"
elif command -v bsdtar >/dev/null; then bsdtar -xf "$TMP/electron.zip" -C "$NOVA"
elif command -v python3 >/dev/null; then python3 -m zipfile -e "$TMP/electron.zip" "$NOVA"
else konec "Chybí program na rozbalení (unzip, bsdtar nebo python3)."; fi
mv "$NOVA/electron" "$NOVA/gravedigger"
chmod +x "$NOVA/gravedigger" "$NOVA/chrome_crashpad_handler" "$NOVA/chrome-sandbox" 2>/dev/null || true
rm -f "$NOVA/resources/default_app.asar"
mkdir "$NOVA/resources/app"
for s in main.js obnova.js preload.js nacitani.html ikona.png package.json; do cp "$TMP/kod/aplikace/$s" "$NOVA/resources/app/"; done
for s in steam.js steam; do if [ -e "$TMP/kod/aplikace/$s" ]; then cp -r "$TMP/kod/aplikace/$s" "$NOVA/resources/app/"; fi; done
cp -r "$TMP/kod/navrh" "$NOVA/resources/hra"
# stará verze zmizí, až když je nová celá
if [ -e "$CIL" ]; then mv "$CIL" "$TMP/stara"; fi
mv "$NOVA" "$CIL"

rekni "4/4 Přidávám zástupce"
mkdir -p "$(dirname "$ZASTUPCE")" "$(dirname "$IKONA")"
cp "$CIL/resources/app/ikona.png" "$IKONA"
cat > "$ZASTUPCE" <<K
[Desktop Entry]
Type=Application
Name=Gravedigger
Exec="$CIL/gravedigger" --ozone-platform=x11
Path=$CIL
Icon=$IKONA
Categories=Game;
Terminal=false
K
chmod +x "$ZASTUPCE"
if [ -d "$PLOCHA" ]; then cp "$ZASTUPCE" "$PLOCHA/"; chmod +x "$PLOCHA/gravedigger.desktop"; fi

if [ -e "$STEAM" ]; then echo "Ve Steamu už hra je."
elif command -v steamos-add-to-steam >/dev/null && steamos-add-to-steam "$ZASTUPCE" </dev/null >/dev/null 2>&1; then touch "$STEAM"; echo "Hra je přidaná do knihovny Steamu."
else echo "Do Steamu ji přidáš ručně: Steam > Hry > Přidat hru mimo službu Steam > Gravedigger."; fi

if [ -e "$STEAM" ]; then obrazky 20 || true; else echo "Obrázky do knihovny pak doplníš volbou --obrazky."; fi

rekni "Hotovo. Hru najdeš na ploše a v nabídce Hry."
echo "Nové verze si stahuje sama při spuštění."
