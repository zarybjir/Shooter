# Nainstaluje Gravedigger na Windows a přidá ho do knihovny Steamu i s obrázky. V PowerShellu:
#   irm https://raw.githubusercontent.com/zarybjir/Shooter/main/aplikace/instalace.ps1 | iex
# Odebrání: $env:HRA_ODEBER=1 a znovu stejný příkaz. $env:HRA_NOVE_OBRAZKY=1 přepíše i vlastní obrázky ve Steamu. Práva správce nejsou potřeba, postup ve hře zůstává.
& {
  $ErrorActionPreference = 'Stop'; $ProgressPreference = 'SilentlyContinue'
  $Id = 'gravedigger'; $Jmeno = 'Gravedigger'; $Exe = 'Gravedigger.exe'; $Zip = 'Gravedigger-Windows.zip'
  $Vydani = if ($env:HRA_VYDANI) { $env:HRA_VYDANI } else { 'https://github.com/zarybjir/Shooter/releases/latest/download' }
  $Obrazky = if ($env:HRA_OBRAZKY) { $env:HRA_OBRAZKY } else { 'https://raw.githubusercontent.com/zarybjir/Shooter/main/aplikace/steam' }
  $Programy = if ($env:HRA_CIL) { $env:HRA_CIL } else { Join-Path $env:LOCALAPPDATA 'Programs' }
  $Cil = Join-Path $Programy $Id; $Program = Join-Path $Cil $Exe; $NaWindows = [Environment]::OSVersion.Platform -eq 'Win32NT'
  $Stav = @{ steam = $false }
  $Latin = [Text.Encoding]::GetEncoding(28591) # bajt = znak, aby se cizí záznamy nezměnily
  function Utf([string]$t) { $Latin.GetString([Text.Encoding]::UTF8.GetBytes($t)) }

  # ── Steam: binární seznam her. Neznámé záznamy zůstávají bajt po bajtu. ──
  function Preskoc([byte[]]$b, [int]$i) { # vrátí pozici za koncem mapy
    while ($true) {
      $t = $b[$i]; $i++; if ($t -eq 8) { return $i }
      while ($b[$i] -ne 0) { $i++ }; $i++
      switch ($t) { 0 { $i = Preskoc $b $i } 1 { while ($b[$i] -ne 0) { $i++ }; $i++ } { $_ -in 2, 3, 4, 6 } { $i += 4 } { $_ -in 7, 10 } { $i += 8 } default { if ($t -notin 0, 1, 2, 3, 4, 6, 7, 10) { throw "neznámý typ $t" } } }
    }
  }
  function Polozky([byte[]]$b) { # jednotlivé hry jako texty v Latin-1, bez pořadového čísla
    if ($b.Length -lt 13) { return }
    $i = 11 # \0shortcuts\0
    while ($b[$i] -eq 0) { $i++; while ($b[$i] -ne 0) { $i++ }; $i++; $k = Preskoc $b $i; $Latin.GetString($b, $i, $k - $i); $i = $k }
  }
  function Crc([byte[]]$b) { [uint32]$c = [uint32]::MaxValue; foreach ($x in $b) { $c = $c -bxor $x; for ($k = 0; $k -lt 8; $k++) { if ($c -band 1) { $c = ($c -shr 1) -bxor [uint32]3988292384 } else { $c = $c -shr 1 } } }; $c -bxor [uint32]::MaxValue }
  function Text([string]$k, [string]$v) { "$([char]1)$k$([char]0)$(Utf $v)$([char]0)" }
  function Cislo([string]$k, [uint32]$v) { "$([char]2)$k$([char]0)$($Latin.GetString([BitConverter]::GetBytes($v)))" }
  function Uprav-Steam([bool]$pridat) {
    $s = if ($env:HRA_STEAM) { $env:HRA_STEAM } elseif ($NaWindows) { (Get-ItemProperty 'HKCU:\Software\Valve\Steam' -ErrorAction SilentlyContinue).SteamPath }
    if (-not $s -or -not (Test-Path (Join-Path $s 'userdata'))) { Write-Host 'Steam tu není.'; return }
    $ucty = @(Get-ChildItem (Join-Path $s 'userdata') -Directory | Where-Object { $_.Name -match '^[1-9]\d*$' } | Sort-Object LastWriteTime); $ucet = $ucty | Select-Object -Last 1
    $lu = Join-Path $s 'config/loginusers.vdf'
    if (Test-Path $lu) { foreach ($m in [regex]::Matches([IO.File]::ReadAllText($lu), '(?s)"(7656\d{13})"\s*\{(.*?)\}')) { if ($m.Groups[2].Value -match '(?i)"MostRecent"\s*"1"') { $n = [string]([long]$m.Groups[1].Value - 76561197960265728); $q = $ucty | Where-Object Name -eq $n; if ($q) { $ucet = $q } } } }
    if (-not $ucet) { Write-Host 'Ve Steamu ještě není přihlášený žádný účet.'; return }
    $bezel = $NaWindows -and (Get-Process steam -ErrorAction SilentlyContinue)
    if ($bezel) { # Steam si seznam her drží v paměti a při ukončení ho přepíše
      Write-Host 'Steam se na chvíli zavře a znovu spustí.'; & (Join-Path $s 'steam.exe') -shutdown
      for ($i = 0; $i -lt 40 -and (Get-Process steam -ErrorAction SilentlyContinue); $i++) { Start-Sleep 1 }
      if (Get-Process steam -ErrorAction SilentlyContinue) { Write-Host "Steam se nepodařilo zavřít. Ručně: Steam > Hry > Přidat hru mimo službu Steam."; return }
    }
    try {
      $konf = Join-Path $ucet.FullName 'config'; $grid = Join-Path $konf 'grid'; New-Item -ItemType Directory -Force $grid | Out-Null; $p = Join-Path $konf 'shortcuts.vdf'
      $hry = @(); if (Test-Path $p) { [byte[]]$b = [IO.File]::ReadAllBytes($p); $hry = @(Polozky $b); if (-not (Test-Path "$p.zaloha")) { Copy-Item $p "$p.zaloha" } }
      $klic = "(?i)\x01appname\x00$([regex]::Escape((Utf $Jmeno)))(\.exe)?\x00" # i hra přidaná dřív ručně, aby v knihovně nebyla dvakrát
      $nase = @($hry | Where-Object { $_ -match $klic }); $hry = @($hry | Where-Object { $_ -notmatch $klic })
      [uint32]$ap = (Crc ([Text.Encoding]::UTF8.GetBytes("`"$Program`"$Jmeno"))) -bor [uint32]2147483648
      if ($nase -and $nase[0] -match '(?is)\x02appid\x00(.{4})') { $ap = [BitConverter]::ToUInt32($Latin.GetBytes($Matches[1]), 0) }
      if ($pridat) {
        if ($nase) { # co si hráč ve Steamu nastavil, zůstává, jen cesty míří na nainstalovanou hru
          $z = $nase[0]; foreach ($d in @(@('AppName', $Jmeno), @('Exe', "`"$Program`""), @('StartDir', "`"$Cil`""), @('icon', $Program))) { $z = [regex]::Replace($z, "(?i)(\x01$($d[0])\x00)[^\x00]*", ('${1}' + (Utf $d[1]).Replace('$', '$$'))) }
          $hry += $z
        }
        else { $hry += (Cislo 'appid' $ap) + (Text 'AppName' $Jmeno) + (Text 'Exe' "`"$Program`"") + (Text 'StartDir' "`"$Cil`"") + (Text 'icon' $Program) + (Text 'ShortcutPath' '') + (Text 'LaunchOptions' '') + (Cislo 'IsHidden' 0) + (Cislo 'AllowDesktopConfig' 1) + (Cislo 'AllowOverlay' 1) + (Cislo 'OpenVR' 0) + (Cislo 'Devkit' 0) + (Text 'DevkitGameID' '') + (Cislo 'DevkitOverrideAppID' 0) + (Cislo 'LastPlayTime' 0) + (Text 'FlatpakAppID' '') + "$([char]0)tags$([char]0)$([char]8)$([char]8)" }
        foreach ($o in @(@('obal.jpg', 'p'), @('siroky.jpg', ''), @('pozadi.jpg', '_hero'), @('logo.png', '_logo'))) {
          $f = Join-Path $Cil "steam/$($o[0])"; $uz = @('png', 'jpg', 'jpeg', 'webp' | ForEach-Object { Join-Path $grid "$ap$($o[1]).$_" } | Where-Object { Test-Path $_ })
          if (-not (Test-Path $f) -or ($uz -and -not $env:HRA_NOVE_OBRAZKY)) { continue } # obrázek, který si hráč nastavil sám, zůstává
          $uz | Remove-Item; Copy-Item -Force $f (Join-Path $grid "$ap$($o[1])$([IO.Path]::GetExtension($o[0]))")
        }
        if ((Test-Path (Join-Path $Cil 'steam/logo.png')) -and -not (Test-Path (Join-Path $grid "$ap.json"))) { [IO.File]::WriteAllText((Join-Path $grid "$ap.json"), '{"nVersion":1,"logoPosition":{"pinnedPosition":"BottomLeft","nWidthPct":42,"nHeightPct":60}}') }
      } elseif ($nase) { Get-ChildItem $grid | Where-Object { $_.Name -match "^$ap(p|_hero|_logo)?\.(png|jpg|jpeg|webp|json)$" } | Remove-Item }
      $o = "$([char]0)shortcuts$([char]0)"; for ($i = 0; $i -lt $hry.Count; $i++) { $o += "$([char]0)$i$([char]0)" + $hry[$i] }; $o += "$([char]8)$([char]8)"
      [IO.File]::WriteAllBytes("$p.n", $Latin.GetBytes($o)); Move-Item -Force "$p.n" $p
      if ($pridat) { $Stav.steam = $true; Write-Host 'Hra je v knihovně Steamu i s obrázky, v části Mimo Steam.' }
    } finally { if ($bezel) { Start-Process (Join-Path $s 'steam.exe') } }
  }
  function Zastupci { @([Environment]::GetFolderPath('Desktop'), [Environment]::GetFolderPath('Programs')) | Where-Object { $_ } | ForEach-Object { Join-Path $_ "$Jmeno.lnk" } }

  if ($NaWindows -and (Get-Process ([IO.Path]::GetFileNameWithoutExtension($Exe)) -ErrorAction SilentlyContinue)) { Write-Host 'Hra běží. Nejdřív je potřeba ji ukončit.' -ForegroundColor Red; return }
  if ($env:HRA_ODEBER) { Uprav-Steam $false; if (Test-Path $Cil) { Remove-Item -Recurse -Force $Cil }; if ($NaWindows) { Zastupci | Where-Object { Test-Path $_ } | Remove-Item }; Write-Host "Odebráno: $Jmeno. Postup ve hře zůstal."; return }

  $Tmp = Join-Path ([IO.Path]::GetTempPath()) "$Id-$([guid]::NewGuid())"; New-Item -ItemType Directory $Tmp | Out-Null
  try {
    [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
    Write-Host "1/3 Stahuje se $Jmeno"
    Invoke-WebRequest -UseBasicParsing "$Vydani/SHA256SUMS.txt" -OutFile (Join-Path $Tmp 'soucty'); Invoke-WebRequest -UseBasicParsing "$Vydani/$Zip" -OutFile (Join-Path $Tmp $Zip)
    $ma = (Get-FileHash (Join-Path $Tmp $Zip) -Algorithm SHA256).Hash; $radek = Get-Content (Join-Path $Tmp 'soucty') | Where-Object { $_ -match [regex]::Escape($Zip) + '$' }
    if (-not $radek -or ($radek -split '\s+')[0] -ne $ma) { throw 'Kontrolní součet nesedí. Nic se nenainstalovalo.' }
    Write-Host '2/3 Instaluje se'
    $Nova = Join-Path $Tmp 'nova'; Expand-Archive (Join-Path $Tmp $Zip) $Nova; if (-not (Test-Path (Join-Path $Nova $Exe))) { throw 'Balíček není úplný.' }
    New-Item -ItemType Directory -Force (Join-Path $Nova 'steam') | Out-Null
    foreach ($o in 'obal.jpg', 'siroky.jpg', 'pozadi.jpg', 'logo.png') { try { Invoke-WebRequest -UseBasicParsing "$Obrazky/$o" -OutFile (Join-Path $Nova "steam/$o") } catch { } }
    New-Item -ItemType Directory -Force $Programy | Out-Null; if (Test-Path $Cil) { Remove-Item -Recurse -Force $Cil }; Move-Item $Nova $Cil
    if ($NaWindows) { $w = New-Object -ComObject WScript.Shell; foreach ($z in Zastupci) { $l = $w.CreateShortcut($z); $l.TargetPath = $Program; $l.WorkingDirectory = $Cil; $l.IconLocation = "$Program,0"; $l.Save() } }
    Write-Host '3/3 Knihovna Steamu'; Uprav-Steam $true
    Write-Host "Hotovo. $Jmeno je na ploše a v nabídce Start$(if ($Stav.steam) { ', také v knihovně Steamu' })."
  } finally { Remove-Item -Recurse -Force $Tmp -ErrorAction SilentlyContinue }
}
