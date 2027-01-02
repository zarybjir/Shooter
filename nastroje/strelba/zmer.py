# Změří vyrobené WAV (vyrob.py s druhou složkou) a namaluje spektrogramy. python3 -I zmer.py <složka WAV> [obrázek.png] [jen=a,b] [ref=soubor.wav:čas,...]
import sys, os, re, wave, numpy as np; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import dsp, recepty, recepty2
SR = dsp.SR
def cti(p): w = wave.open(p); return np.frombuffer(w.readframes(w.getnframes()), '<i2') / 32768
def nabeh(x):
    e = dsp.obalka(x, .25); i = int(np.argmax(e > e.max() * .6)); j = int(np.argmax(e > e.max() * .06)); return (i - j) / SR * 1000
def otisk(x):
    """Zvukový otisk: 24 pásem × 6 úseků v dB, pro porovnání zbraní mezi sebou."""
    f = np.geomspace(60, 12000, 25); o = []
    for a, b in ((0, .02), (.02, .05), (.05, .1), (.1, .2), (.2, .4), (.4, .8)):
        y = x[int(a * SR):int(b * SR)]; y = np.r_[y, np.zeros(max(0, int((b - a) * SR) - len(y)))]; A = abs(np.fft.rfft(y * np.hanning(len(y)), 65536)) ** 2 / len(y); k = np.fft.rfftfreq(65536, 1 / SR); o.append([A[(k >= f[i]) & (k < f[i + 1])].mean() for i in range(24)])
    o = 10 * np.log10(np.array(o) + 1e-9); return np.maximum(o - o.max(), -60)
def otisk2(x):
    """Jemný otisk: 48 pásem × 11 úseků do 1,3 s v dB. Pozná i výšku tónu a rytmus, podle něj se porovnávají zvuky událostí."""
    f = np.geomspace(70, 11000, 49); o = []; T = (0, .025, .06, .11, .17, .24, .33, .44, .58, .76, 1., 1.3)
    for a, b in zip(T, T[1:]):
        y = x[int(a * SR):int(b * SR)]; y = np.r_[y, np.zeros(max(0, int((b - a) * SR) - len(y)))]; A = abs(np.fft.rfft(y * np.hanning(len(y)), 65536)) ** 2 / len(y); k = np.fft.rfftfreq(65536, 1 / SR); o.append([A[(k >= f[i]) & (k < f[i + 1])].mean() for i in range(48)])
    o = 10 * np.log10(np.array(o) + 1e-9); return np.maximum(o - o.max(), -50)
def rozdil(a, b, mez=-36):
    """Průměrný rozdíl dvou jemných otisků v dB, jen tam, kde aspoň jeden z nich zní: společné ticho krátkých zvuků se nepočítá za podobnost."""
    q = np.maximum(a, b) > mez; return abs(a - b)[q].mean()
def spektro(x, W=230, H=150, d=.6):
    x = np.r_[np.zeros(480), x, np.zeros(SR)][:int(d * SR)]; n = 1024; h = len(x) // W; f = np.geomspace(50, 16000, H); k = np.fft.rfftfreq(4096, 1 / SR); I = np.zeros((H, W))
    for i in range(W): y = x[i * h:i * h + n]; y = np.r_[y, np.zeros(n - len(y))]; A = 20 * np.log10(abs(np.fft.rfft(y * np.hanning(n), 4096)) + 1e-4); I[:, i] = np.interp(f, k, A)[::-1]
    I = np.clip((I - I.max() + 62) / 62, 0, 1); return np.stack([np.clip(I * 2.2 - .5, 0, 1), np.clip(I * 1.7 - .8, 0, 1), np.clip(np.sin(I * np.pi) * .6 + (I > .9) * .5, 0, 1)], -1) * 255
if __name__ == '__main__':
    d = sys.argv[1]; png = next((a for a in sys.argv[2:] if a.endswith('.png')), None); jen = next((a[4:].split(',') for a in sys.argv if a.startswith('jen=')), None); O, obr = {}, []
    for jm, q in recepty.ZV.items():
        if jen and jm not in jen: continue
        l = [cti(f'{d}/{jm}-{i}.wav') for i in range(q['v'])]; b = np.mean([dsp.pasma(x)[0] for x in l], 0); c = [dsp.pasma(x)[1] for x in l]; ot = [otisk(x) for x in l]; O[jm] = np.mean(ot, 0)
        ob = np.mean([abs(ot[i] - ot[i - 1]).mean() for i in range(len(l))]) if len(l) > 1 else 0
        print(f"{jm:9s} {len(l)}x d{np.mean([len(x) / SR for x in l]):5.2f}s  L{q['L']:6.1f} zes{q['L'] - np.mean([dsp.hlas(x) for x in l]):6.1f}  špička{max(20 * np.log10(abs(x).max()) for x in l):5.1f}  náběh{np.mean([nabeh(x) for x in l]):5.1f}ms  těžiště{np.mean(c):6.0f} ({min(c):.0f}-{max(c):.0f})  pásma " + ' '.join(f'{v * 100:3.0f}' for v in b) + f'  obměny {ob:4.1f}dB')
        obr.append((jm, l[0]))
    if not jen:
        import json; z = [k for k in O if k in json.loads('["brok","revo","samo","kuse","kadi","puska","hromn","zebro","roj","pila","pist","lebk","slzy","dvoj","harp","flas","kosa","hreb","cep","zvek","mozd","luk","flin","cibu","sekr","bic","zalm","ladi"]')]; p = sorted((abs(O[a] - O[b]).mean(), a, b) for i, a in enumerate(z) for b in z[:i]); print('nejpodobnější zbraně:', [(round(x, 1), a, b) for x, a, b in p[:10]], 'medián', round(p[len(p) // 2][0], 1))
    for a in sys.argv:
        if a.startswith('ref='):
            for q in a[4:].split(','): f, t = q.rsplit(':', 1); dsp.slozka(os.environ['NAHRAVKY']) if not dsp._rej else 0; x = dsp.nacti(f); x = x[int((float(t) - .01) * SR):][:SR]; obr.append(('ref ' + f, x / abs(x).max())); print('ref', f, [round(v * 100) for v in dsp.pasma(x[480:])[0]], round(dsp.pasma(x[480:])[1]))
    if png:
        from PIL import Image, ImageDraw
        n = 6; W, H = 234, 166; I = Image.new('RGB', (W * n, H * -(-len(obr) // n)), (20, 20, 24)); D = ImageDraw.Draw(I)
        for i, (jm, x) in enumerate(obr): X, Y = i % n * W, i // n * H; I.paste(Image.fromarray(spektro(x).astype('uint8')), (X + 2, Y + 14)); D.text((X + 4, Y + 1), jm, fill=(255, 255, 255))
        I.save(png)
