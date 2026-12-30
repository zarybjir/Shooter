#!/usr/bin/env bash
# Gravedigger na Legion Go S se SteamOS (i Steam Deck, Bazzite). Spusť v režimu plochy, v Konsoli.
# Hra běží v samostatném okně Chromu přes celou obrazovku a aktualizuje se sama. Skript lze pustit znovu.
set -euo pipefail
URL="${GRAVEDIGGER_URL:-https://zarybjir.github.io/Shooter/}"
APP=com.google.Chrome
DIR="$HOME/.local/share/gravedigger"
PLOCHA="$HOME/.local/share/applications/gravedigger.desktop"
rekni() { printf '\n== %s\n' "$*"; }
if [ "$(id -u)" = 0 ]; then echo "Spusť bez sudo."; exit 1; fi
command -v flatpak >/dev/null || { echo "Chybí flatpak, tohle není SteamOS."; exit 1; }
curl -fsS -o /dev/null "$URL" || { echo "Adresa $URL neodpovídá. Je zapnuté GitHub Pages a je Legion online?"; exit 1; }
mkdir -p "$DIR" "$(dirname "$PLOCHA")"
if ! flatpak info "$APP" >/dev/null 2>&1; then
  rekni "Instaluju Chrome"
  flatpak remote-add --user --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo
  flatpak install --user -y flathub "$APP"
fi
rekni "Povoluju Chromu ovladač"
flatpak override --user --filesystem=/run/udev:ro "$APP"
curl -fsS -o "$DIR/ikona.png" "${URL}ikona-512.png"
cat > "$DIR/spust.sh" <<EOF
#!/usr/bin/env bash
# vlastní profil: postup ve hře je oddělený od běžného Chromu
exec flatpak run $APP --user-data-dir="\$HOME/.var/app/$APP/gravedigger" --kiosk --no-first-run --no-default-browser-check \\
  --password-store=basic --autoplay-policy=no-user-gesture-required --ignore-gpu-blocklist --disable-features=Translate \\
  --disable-pinch --overscroll-history-navigation=0 "$URL"
EOF
cat > "$PLOCHA" <<EOF
[Desktop Entry]
Type=Application
Name=Gravedigger
Exec=$DIR/spust.sh
Icon=$DIR/ikona.png
Terminal=false
Categories=Game;
EOF
chmod +x "$DIR/spust.sh" "$PLOCHA"
if command -v steamos-add-to-steam >/dev/null && steamos-add-to-steam "$PLOCHA"; then
  rekni "Hotovo. Gravedigger je v knihovně Steamu mezi hrami mimo Steam."
else
  rekni "Hotovo. V nabídce aplikací klikni na Gravedigger pravým tlačítkem a zvol Přidat do Steamu."
fi
echo "Pokud hra nereaguje na ovladač: ve Steamu u hry Nastavení ovladače, šablona Gamepad."
