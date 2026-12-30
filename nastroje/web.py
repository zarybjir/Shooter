#!/usr/bin/env python3
"""Sestaví web hry: python3 nastroje/web.py CÍL VERZE. Zkopíruje navrh/, přidá aktualizace, manifest a ikony."""
import hashlib, json, pathlib, shutil, sys
koren = pathlib.Path(__file__).resolve().parent.parent
cil, verze = pathlib.Path(sys.argv[1]), sys.argv[2]
if cil.exists():
    sys.exit(f'{cil} už existuje')
shutil.copytree(koren / 'navrh', cil)
for f in (koren / 'web').iterdir():
    if f.name != 'sw.js':
        shutil.copy(f, cil / f.name)
i = cil / 'index.html'
s = i.read_text('utf-8')
hlava = ('<link rel="manifest" href="hra.webmanifest"><link rel="icon" href="ikona-192.png"><link rel="apple-touch-icon" href="ikona-192.png">'
         f'<meta name="theme-color" content="#0a0807"><meta name="verze" content="{verze}">')
assert s.count('</head>') == 1 and s.count('</body>') == 1
i.write_text(s.replace('</head>', hlava + '</head>').replace('</body>', '<script type="module" src="aktualizace.js"></script></body>'), 'utf-8')
soubory = {f.relative_to(cil).as_posix(): hashlib.sha256(f.read_bytes()).hexdigest() for f in sorted(cil.rglob('*')) if f.is_file()}
sw = (koren / 'web' / 'sw.js').read_text('utf-8').replace('@@VERZE@@', verze).replace('@@SOUBORY@@', json.dumps(soubory))
(cil / 'sw.js').write_text(sw, 'utf-8')
print(f'{len(soubory)} souborů, verze {verze}')
