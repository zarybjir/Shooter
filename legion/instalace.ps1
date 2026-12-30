# Gravedigger na Legion Go S s Windows. Hra bezi v Edge pres celou obrazovku a aktualizuje se sama.
$ErrorActionPreference = 'Stop'
$url = 'https://zarybjir.github.io/Shooter/'
$edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) { throw 'Edge nenalezen.' }
Invoke-WebRequest $url -UseBasicParsing | Out-Null
$profil = "$env:LOCALAPPDATA\Gravedigger"
New-Item -ItemType Directory -Force $profil | Out-Null
$z = (New-Object -ComObject WScript.Shell).CreateShortcut("$([Environment]::GetFolderPath('Desktop'))\Gravedigger.lnk")
$z.TargetPath = $edge
$z.Arguments = "--user-data-dir=`"$profil`" --kiosk $url --edge-kiosk-type=fullscreen --no-first-run --autoplay-policy=no-user-gesture-required"
$z.Save()
Write-Host 'Hotovo. Zastupce Gravedigger je na plose. Hra se ukonci klavesami Alt+F4.'
