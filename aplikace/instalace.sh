#!/usr/bin/env bash
# Nainstaluje Gravedigger na SteamOS (Legion Go S, Steam Deck) nebo jiný 64bitový Linux a přidá ho do knihovny Steamu i s obrázky.
#   curl -fsSL https://raw.githubusercontent.com/zarybjir/Shooter/main/aplikace/instalace.sh | bash
# Volby: --bez-steamu, --nove-obrazky (přepíše i vlastní obrázky ve Steamu), --odeber. Bez hesla správce, vše je v domovské složce. Opakované spuštění aplikaci obnoví, postup ve hře zůstane.
set -euo pipefail

ID=gravedigger
JMENO='Gravedigger'
SOUBOR=Gravedigger.AppImage
PARAMETRY='--ozone-platform=x11'
VYDANI="${HRA_VYDANI:-https://github.com/zarybjir/Shooter/releases/latest/download}"
OBRAZKY="${HRA_OBRAZKY:-https://raw.githubusercontent.com/zarybjir/Shooter/main/aplikace/steam}"

rekni() { printf '\n\033[1m%s\033[0m\n' "$*"; }
konec() { printf '\n\033[31m%s\033[0m\n' "$*" >&2; exit 1; }

steam_skript() { cat <<'STEAM_PY'
"""Přidá hru do knihovny Steamu i s obrázky, nebo ji odebere. Steam nesmí běžet, jinak změnu při ukončení přepíše.
steam.py pridej <kořen Steamu> <jméno> <program> <složka> <parametry> <ikona> <složka s obrázky>
steam.py odeber <kořen Steamu> <jméno> <program>"""
import os, re, shutil, struct, sys, zlib

def cti(b, i=0):
    """Binární VDF: mapa jako seznam [typ, klíč, hodnota], aby se zachovalo pořadí i neznámé položky."""
    m = []
    while True:
        t = b[i]; i += 1
        if t == 8: return m, i
        j = b.index(0, i); k = b[i:j].decode('utf-8', 'surrogateescape'); i = j + 1
        if t == 0: v, i = cti(b, i)
        elif t == 1: j = b.index(0, i); v = b[i:j].decode('utf-8', 'surrogateescape'); i = j + 1
        elif t in (2, 3, 4, 6): v = b[i:i + 4]; i += 4
        elif t in (7, 10): v = b[i:i + 8]; i += 8
        else: raise ValueError(f'neznámý typ {t}')
        m.append([t, k, v])
def pis(m):
    o = b''
    for t, k, v in m:
        o += bytes([t]) + k.encode('utf-8', 'surrogateescape') + b'\0'
        o += pis(v) if t == 0 else v.encode('utf-8', 'surrogateescape') + b'\0' if t == 1 else v
    return o + b'\x08'
def dej(m, k): return next((x for x in m if x[1].lower() == k.lower()), None)
def nastav(m, t, k, v):
    x = dej(m, k)
    if x: x[0], x[2] = t, v
    else: m.append([t, k, v])

def holy(s): return re.sub(r'\.(appimage|exe|desktop)$', '', str(s).strip().lower())

def uzivatele(koren):
    """Naposledy přihlášený účet, jinak ten, jehož složka se měnila poslední."""
    u = os.path.join(koren, 'userdata'); s = [d for d in (os.listdir(u) if os.path.isdir(u) else []) if d.isdigit() and d != '0' and os.path.isdir(os.path.join(u, d))]
    try:
        with open(os.path.join(koren, 'config/loginusers.vdf'), encoding='utf-8', errors='replace') as f:
            for sid, blok in re.findall(r'"(7656\d{13})"\s*\{(.*?)\}', f.read(), re.S):
                d = str(int(sid) - 76561197960265728)
                if re.search(r'"MostRecent"\s*"1"', blok, re.I) and d in s: return [d]
    except OSError: pass
    return sorted(s, key=lambda d: os.path.getmtime(os.path.join(u, d)))[-1:]

def main():
    co, koren, jmeno, program = sys.argv[1:5]; exe = f'"{program}"'; ucty = uzivatele(koren)
    if not ucty: print('Ve Steamu ještě není přihlášený žádný účet.'); return 3
    for u in ucty:
        konf = os.path.join(koren, 'userdata', u, 'config'); p = os.path.join(konf, 'shortcuts.vdf'); os.makedirs(os.path.join(konf, 'grid'), exist_ok=True)
        b = open(p, 'rb').read() if os.path.exists(p) else b''
        try:
            koren_m = cti(b + b'\x08')[0] if b else []
            hry = dej(koren_m, 'shortcuts')
        except (ValueError, IndexError): print('Seznam her ve Steamu se nepodařilo přečíst, zůstává beze změny.'); return 4
        if not hry: hry = [0, 'shortcuts', []]; koren_m.append(hry)
        nase = [x for x in hry[2] if x[0] == 0 and holy((dej(x[2], 'appname') or [0, 0, ''])[2]) == holy(jmeno)]  # i hra přidaná dřív ručně, aby v knihovně nebyla dvakrát
        if co == 'odeber':
            for x in nase:
                a = dej(x[2], 'appid'); ap = struct.unpack('<I', a[2])[0] if a else 0
                for n in os.listdir(os.path.join(konf, 'grid')):
                    if ap and re.fullmatch(rf'{ap}(p|_hero|_logo)?\.(png|jpg|jpeg|webp|json)', n): os.remove(os.path.join(konf, 'grid', n))
                hry[2].remove(x)
            if not nase: continue
        else:
            slozka, param, ikona, obr = sys.argv[5:9]
            if nase: z = nase[0][2]; a = dej(z, 'appid')
            else: z = []; a = None; hry[2].append([0, '', z])
            ap = struct.unpack('<I', a[2])[0] if a and any(a[2]) else zlib.crc32((exe + jmeno).encode()) | 0x80000000
            nastav(z, 2, 'appid', struct.pack('<I', ap)); nastav(z, 1, 'AppName', jmeno); nastav(z, 1, 'Exe', exe); nastav(z, 1, 'StartDir', f'"{slozka}"'); nastav(z, 1, 'icon', ikona)
            for t, k, v in ((1, 'ShortcutPath', ''), (1, 'LaunchOptions', param), (2, 'IsHidden', b'\0' * 4), (2, 'AllowDesktopConfig', b'\1\0\0\0'), (2, 'AllowOverlay', b'\1\0\0\0'), (2, 'OpenVR', b'\0' * 4), (2, 'Devkit', b'\0' * 4), (1, 'DevkitGameID', ''), (2, 'DevkitOverrideAppID', b'\0' * 4), (2, 'LastPlayTime', b'\0' * 4), (1, 'FlatpakAppID', ''), (0, 'tags', [])):
                if not dej(z, k): z.append([t, k, v])  # co si hráč ve Steamu nastavil, zůstává
            grid = os.path.join(konf, 'grid')
            for zdroj, cil in (('obal.jpg', 'p'), ('siroky.jpg', ''), ('pozadi.jpg', '_hero'), ('logo.png', '_logo')):
                f = os.path.join(obr, zdroj); uz = [n for n in (f'{ap}{cil}.{e}' for e in ('png', 'jpg', 'jpeg', 'webp')) if os.path.exists(os.path.join(grid, n))]
                if not os.path.exists(f) or uz and not os.environ.get('NOVE_OBRAZKY'): continue  # obrázek, který si hráč nastavil sám, zůstává
                for n in uz: os.remove(os.path.join(grid, n))
                shutil.copyfile(f, os.path.join(grid, f'{ap}{cil}{zdroj[-4:]}'))
            if os.path.exists(os.path.join(obr, 'logo.png')) and not os.path.exists(os.path.join(grid, f'{ap}.json')):
                with open(os.path.join(konf, 'grid', f'{ap}.json'), 'w') as f: f.write('{"nVersion":1,"logoPosition":{"pinnedPosition":"BottomLeft","nWidthPct":42,"nHeightPct":60}}')
        for i, x in enumerate(hry[2]): x[1] = str(i)
        if b and not os.path.exists(p + '.zaloha'): shutil.copyfile(p, p + '.zaloha')
        with open(p + '.n', 'wb') as f: f.write(pis(koren_m))
        os.replace(p + '.n', p)
    return 0
if __name__ == '__main__': sys.exit(main())
STEAM_PY
}
koren_steamu() {
  local d
  for d in "${HRA_STEAM:-/neni}" "$HOME/.local/share/Steam" "$HOME/.steam/steam" "$HOME/.var/app/com.valvesoftware.Steam/.local/share/Steam"; do
    if [ -d "$d/userdata" ]; then echo "$d"; return 0; fi
  done
  return 1
}
bezi_steam() { pgrep -x steam > /dev/null 2>&1; }
# Steam si seznam her drží v paměti a při ukončení ho přepíše, proto se na chvíli zavře.
s_vypnutym_steamem() {
  local znovu=0 i
  if bezi_steam; then
    if pgrep -f 'SteamLaunch AppId=' > /dev/null 2>&1; then echo "Ve Steamu běží hra. Po jejím ukončení stačí skript spustit znovu."; return 5; fi
    echo "Steam se na chvíli zavře a znovu spustí."; znovu=1
    steam -shutdown < /dev/null > /dev/null 2>&1 || true
    for i in $(seq 40); do if ! bezi_steam; then break; fi; sleep 1; done
    if bezi_steam; then echo "Steam se nepodařilo zavřít."; return 5; fi
  fi
  local rc=0; "$@" || rc=$?
  if [ "$znovu" = 1 ]; then (setsid steam < /dev/null > /dev/null 2>&1 &); fi
  return $rc
}
steam_uprav() { steam_skript | NOVE_OBRAZKY="${NOVE_OBRAZKY:-}" python3 - "$@"; }

hlavni() {
  local DATA CIL ZASTUPCE IKONA PLOCHA KOREN TMP KDE='' VOLBA="${1:-}"
  DATA="${XDG_DATA_HOME:-$HOME/.local/share}"; CIL="$DATA/$ID"; ZASTUPCE="$DATA/applications/$ID.desktop"; IKONA="$DATA/icons/hicolor/512x512/apps/$ID.png"
  PLOCHA="$(xdg-user-dir DESKTOP 2> /dev/null || true)"; if [ -z "$PLOCHA" ] || [ "$PLOCHA" = "$HOME" ]; then PLOCHA="$HOME/Desktop"; fi

  if [ "$(id -u)" = 0 ] && [ -z "${HRA_ZKOUSKA:-}" ]; then konec "Skript se spouští jako běžný uživatel, ne přes sudo."; fi
  if pgrep -f "^$CIL/" > /dev/null 2>&1; then konec "Hra běží. Nejdřív je potřeba ji ukončit."; fi

  if [ "$VOLBA" = --odeber ]; then
    if KOREN=$(koren_steamu) && command -v python3 > /dev/null; then s_vypnutym_steamem steam_uprav odeber "$KOREN" "$JMENO" "$CIL/AppRun" || echo "V knihovně Steamu je potřeba hru odebrat ručně."; fi
    rm -rf "${CIL:?}" "$ZASTUPCE" "$IKONA" "$PLOCHA/$ID.desktop"
    rekni "Odebráno: $JMENO. Postup ve hře zůstal v ${XDG_CONFIG_HOME:-$HOME/.config}."
    return 0
  fi

  if [ "$(uname -s)-$(uname -m)" != Linux-x86_64 ]; then konec "Skript je jen pro 64bitový Linux (x86_64)."; fi
  for p in curl sha256sum; do if ! command -v "$p" > /dev/null; then konec "Chybí program $p."; fi; done
  mkdir -p "$DATA"
  if [ "$(df -Pk "$DATA" | awk 'NR==2{print $4}')" -lt 1200000 ]; then konec "Na disku je málo místa, potřeba je asi 1,2 GB."; fi
  TMP="$(mktemp -d "$DATA/.$ID.XXXXXX")"; trap "rm -rf '$TMP'" EXIT

  rekni "1/3 Stahuje se $JMENO"
  curl -fL --retry 3 -sS -o "$TMP/soucty" "$VYDANI/SHA256SUMS.txt" || konec "Vydání se nepodařilo stáhnout. Pomoci může kontrola připojení."
  curl -fL --retry 3 --progress-bar -o "$TMP/$SOUBOR" "$VYDANI/$SOUBOR" || konec "Hru se nepodařilo stáhnout. Pomoci může kontrola připojení."
  (cd "$TMP" && grep " [ *]\?$SOUBOR\$" soucty | sha256sum -c --status) || konec "Kontrolní součet nesedí. Nic se nenainstalovalo."

  rekni "2/3 Instaluje se"
  case "$SOUBOR" in
    *.tar.gz) mkdir "$TMP/squashfs-root"; tar -xzf "$TMP/$SOUBOR" -C "$TMP/squashfs-root" || konec "Balíček se nepodařilo rozbalit." ;;
    *) chmod +x "$TMP/$SOUBOR"; (cd "$TMP" && "./$SOUBOR" --appimage-extract > /dev/null) || konec "Balíček se nepodařilo rozbalit." ;;
  esac
  if [ ! -x "$TMP/squashfs-root/AppRun" ]; then konec "Balíček není úplný."; fi
  chmod -R u+rwX,go+rX "$TMP/squashfs-root"; mkdir "$TMP/squashfs-root/steam"
  for o in ikona.png obal.jpg siroky.jpg pozadi.jpg logo.png; do curl -fL --retry 2 -sS -o "$TMP/squashfs-root/steam/$o" "$OBRAZKY/$o" 2> /dev/null || rm -f "$TMP/squashfs-root/steam/$o"; done
  if [ -e "$CIL" ]; then mv "$CIL" "$TMP/stara"; fi # stará verze zmizí, až když je nová celá
  mv "$TMP/squashfs-root" "$CIL"
  mkdir -p "$(dirname "$ZASTUPCE")" "$(dirname "$IKONA")"
  if [ -f "$CIL/steam/ikona.png" ]; then cp "$CIL/steam/ikona.png" "$IKONA"; else cp -L "$CIL/.DirIcon" "$IKONA" 2> /dev/null || true; fi
  cat > "$ZASTUPCE" <<K
[Desktop Entry]
Type=Application
Name=$JMENO
Exec="$CIL/AppRun" $PARAMETRY
Path=$CIL
Icon=$IKONA
Categories=Game;
Terminal=false
StartupWMClass=$ID
K
  chmod +x "$ZASTUPCE"
  if [ -d "$PLOCHA" ]; then cp "$ZASTUPCE" "$PLOCHA/"; chmod +x "$PLOCHA/$ID.desktop"; fi

  rekni "3/3 Knihovna Steamu"
  if [ "$VOLBA" = --nove-obrazky ]; then export NOVE_OBRAZKY=1; fi
  if [ "$VOLBA" = --bez-steamu ]; then echo "Vynechává se."
  elif ! KOREN=$(koren_steamu); then echo "Steam tu není, hra je v nabídce aplikací."
  elif ! command -v python3 > /dev/null; then
    if command -v steamos-add-to-steam > /dev/null && steamos-add-to-steam "$ZASTUPCE" < /dev/null > /dev/null 2>&1; then echo "Hra je v knihovně, jen bez obrázků (chybí python3)."; else echo "Ručně: Steam > Hry > Přidat hru mimo službu Steam > $JMENO."; fi
  elif s_vypnutym_steamem steam_uprav pridej "$KOREN" "$JMENO" "$CIL/AppRun" "$CIL" "$PARAMETRY" "$IKONA" "$CIL/steam"; then echo "Hra je v knihovně Steamu i s obrázky, v části Mimo Steam."; KDE=' a v knihovně Steamu'
  else echo "Do knihovny se hra nepřidala. Ručně: Steam > Hry > Přidat hru mimo službu Steam > $JMENO."; fi

  rekni "Hotovo. $JMENO je v nabídce aplikací$KDE."
}
# Volání až na konci: nedokončené stažení skriptu tak nic nespustí.
hlavni "$@"
