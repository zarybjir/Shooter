# Vyrobí zvuky střelby pro hru ze skutečných nahrávek (CC0, seznam v dokumentace/ZVUKY.md).
#   python3 -I nastroje/strelba/vyrob.py <složka s rozbalenými nahrávkami> [složka pro WAV] [jen=revo,samo] [pridej=mec,palc]
# jen = jen WAV na poslech, nic nezapíše; pridej = vyrobí jen tyto soubory (podle f) a doplní je do strelbaData.js, ostatní nechá být.
# Potřebuje numpy, scipy a ffmpeg s libopus a libmp3lame. Zapíše navrh/zvuk/*.ogg (Opus), *.mp3 (starší Safari) a navrh/strelbaData.js.
import sys, os, json, subprocess, tempfile, zlib
ZDE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, ZDE)
import numpy as np, dsp
from concurrent.futures import ProcessPoolExecutor
from dsp import SR
KOR = os.path.join(ZDE, '..', '..'); CIL = os.path.join(KOR, 'navrh', 'zvuk')
OPUS, MP3 = '80k', '48k'
MEZ = .05

def wav(p, x):
    import wave
    w = wave.open(p, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes()); w.close()

def udelej(jm):
    import recepty, recepty2; q = recepty.ZV[jm]; dsp.pouzite.clear(); l = []
    for i in range(q['v']):
        r = np.random.default_rng(zlib.crc32(f'{jm}{i}'.encode())); y = q['fn'](i, r.random)
        l.append(dsp.norm(y, dsp.db(-3)) if q['sm'] else dsp.hotovo(y, q['sat'], q['ostr'], q['spod']))
    return jm, l, dict(dsp.pouzite)

if __name__ == '__main__':
    koren = sys.argv[1]; dsp.slozka(koren); wd = next((a for a in sys.argv[2:] if '=' not in a), None); jen = next((a[4:].split(',') for a in sys.argv if a.startswith('jen=')), None)
    import recepty, recepty2; os.makedirs(CIL, exist_ok=True); prid = next((a[7:].split(',') for a in sys.argv if a.startswith('pridej=')), None)
    jmena = [j for j in recepty.ZV if (not jen or j in jen) and (not prid or recepty.ZV[j]['f'] in prid)]; hot, zdroje = {}, {}
    with ProcessPoolExecutor(4) as ex:
        for jm, l, p in ex.map(udelej, jmena):
            hot[jm] = l
            for k in p: zdroje.setdefault(k, set()).add(jm)
    if wd:
        os.makedirs(wd, exist_ok=True)
        for jm, l in hot.items():
            for i, x in enumerate(l): wav(f'{wd}/{jm}-{i}.wav', x)
    if jen: sys.exit()
    soub, data = {}, {}
    for jm in jmena: soub.setdefault(recepty.ZV[jm]['f'], []).append(jm)
    celk = [0, 0]
    for f, l in soub.items():
        # první zvuk začíná vždy v čase MEZ: podle něj si hra dorovná posun, který přidá dekodér
        kusy, t = [np.zeros(int(MEZ * SR))], MEZ
        for jm in l:
            q = recepty.ZV[jm]; c = []
            for x in hot[jm]:
                c.append([round(t, 4), round(len(x) / SR, 4)]); kusy.append(x)
                if q['sm']: kusy.append(x[:int(.03 * SR)]); z = np.zeros(int(MEZ * SR))  # přesah za smyčkou
                else: z = np.zeros(int(MEZ * SR))
                kusy.append(z); t += (len(x) + len(z) + (int(.03 * SR) if q['sm'] else 0)) / SR
            h = float(np.mean([dsp.hlas(x) for x in hot[jm]])); hl = [round(h - float(dsp.hlas(x)), 1) for x in hot[jm]]
            d = dict(f=f, s=c, g=round(q['L'] - h, 1), h=hl, o=q['o'], p=q['p'], mx=q['mx'])
            for k in ('oc', 'rad', 't', 'sm', 'd_', 'pr'):
                if q.get(k): d[k] = q[k]
            data[jm] = d
        y = np.concatenate(kusy); tmp = tempfile.mktemp('.wav'); wav(tmp, y)
        for k, (pr, arg) in enumerate((('ogg', ['-c:a', 'libopus', '-b:a', OPUS, '-vbr', 'on', '-application', 'audio', '-frame_duration', '20']), ('mp3', ['-c:a', 'libmp3lame', '-b:a', MP3, '-ar', '32000']))):
            c = f'{CIL}/{f}.{pr}'; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-map_metadata', '-1', *arg, c], check=True); celk[k] += os.path.getsize(c)
        os.remove(tmp)
    if prid:
        import re
        st = open(f'{KOR}/navrh/strelbaData.js', encoding='utf8').read(); st = st[st.index('STR=') + 4:].rstrip().rstrip(';'); st = re.sub(r'([{,])([a-z_]+):', r'\1"\2":', st); data = {**json.loads(st), **data}
    js = '// Zvuky střelby: kde v souboru navrh/zvuk/<f> která obměna začíná. Vyrábí nastroje/strelba/vyrob.py, neupravovat ručně.\n// s [začátek, délka] obměn, g zesílení dB, h dorovnání obměn dB, o dozvuk místa, p přednost, mx souběh, oc doznění dB, rad po řadě, t ladí s místem, sm smyčka, d_ ztišení hudby, pr mimo sběrnici palby (1 = předzvěst, palbu ztiší)\nexport const STR=' + json.dumps(data, separators=(',', ':')).replace('"f":', 'f:')
    for k in ('s', 'g', 'h', 'o', 'p', 'mx', 'oc', 'rad', 't', 'sm', 'd_', 'pr'): js = js.replace(f'"{k}":', k + ':')
    open(os.path.join(KOR, 'navrh', 'strelbaData.js'), 'w').write(js.replace('},', '},\n') + ';\n')
    json.dump({os.path.relpath(k, koren): sorted(v) for k, v in sorted(zdroje.items())}, open(os.path.join(tempfile.gettempdir() if not wd else wd, 'zdroje.json'), 'w'), ensure_ascii=False, indent=0)
    print('soubory', len(soub), 'zvuků', len(data), 'obměn', sum(len(d['s']) for d in data.values()), 'délka', round(sum(c[1] for d in data.values() for c in d['s']), 1), 's; opus', celk[0] // 1000, 'kB, mp3', celk[1] // 1000, 'kB')
