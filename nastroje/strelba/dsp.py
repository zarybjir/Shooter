# Zpracování nahrávek pro zvuky střelby: čtení, stříhání na náběh, ladění, filtry, skládání vrstev a závěrečné opracování.
import os, subprocess, numpy as np
from scipy import signal as S
SR = 48000
db = lambda v: 10 ** (v / 20)
_rej, _pam = {}, {}

def slozka(koren):
    """Projde složku s rozbalenými nahrávkami; soubor se pak hledá podle konce cesty."""
    for r, _, fs in os.walk(koren):
        for f in fs:
            if not f.startswith('._') and f.rsplit('.', 1)[-1].lower() in ('wav', 'ogg', 'mp3', 'flac', 'aif'):
                _rej[os.path.join(r, f)] = 1

def najdi(jm):
    j = jm.lstrip('/'); l = sorted(p for p in _rej if p.endswith(jm) or (j + '.' if '/' in j else '/' + j + '.') in p)
    if not l: raise SystemExit('chybí nahrávka ' + jm)
    return l[0]

pouzite = {}
def nacti(jm):
    p = najdi(jm); pouzite[p] = pouzite.get(p, 0) + 1
    if p not in _pam:
        r = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-'], capture_output=True).stdout
        x = np.frombuffer(r, np.float32).reshape(-1, 2).astype(np.float64)
        # hlasitější strana, ať se dvě různě vzdálené stopy neodečtou
        e = (x ** 2).sum(0); _pam[p] = x[:, int(e[1] > e[0] * 1.2)]
    return _pam[p]

def obalka(x, ms=1.):
    n = max(1, int(SR * ms / 1000)); return np.sqrt(np.convolve(x * x, np.ones(n) / n, 'same') + 1e-14)

def nabeh(x, prah=.16):
    e = obalka(x, .5); m = e.max(); i = int(np.argmax(e > m * prah)); return max(0, i - 24)

def filt(x, hp=0, lp=0, rad=2):
    if hp: x = S.sosfilt(S.butter(rad, hp, 'hp', fs=SR, output='sos'), x)
    if lp: x = S.sosfilt(S.butter(rad, min(lp, SR * .46), 'lp', fs=SR, output='sos'), x)
    return x

def zvon(x, f, g, q=1.):
    """Zvonový filtr: zdvih nebo útlum g dB kolem f."""
    A = 10 ** (g / 40); w = 2 * np.pi * f / SR; a = np.sin(w) / 2 / q; c = np.cos(w)
    return S.lfilter([1 + a * A, -2 * c, 1 - a * A], [1 + a / A, -2 * c, 1 - a / A], x)

def police(x, f, g, hor=1):
    A = 10 ** (g / 40); w = 2 * np.pi * f / SR; c = np.cos(w); a = np.sin(w) / 2 * np.sqrt(2); s = 2 * np.sqrt(A) * a; z = 1 if hor else -1
    b = [A * ((A + 1) + z * (A - 1) * c + s), -2 * A * z * ((A - 1) + z * (A + 1) * c), A * ((A + 1) + z * (A - 1) * c - s)]
    d = [(A + 1) - z * (A - 1) * c + s, 2 * z * ((A - 1) - z * (A + 1) * c), (A + 1) - z * (A - 1) * c - s]
    return S.lfilter(b, d, x)

def lad(x, pul):
    """Posun o půltóny přehráním rychleji nebo pomaleji."""
    if not pul: return x
    r = 2 ** (pul / 12); n = int(len(x) / r); y = filt(x, lp=20000 / r) if r > 1.05 else x
    return np.interp(np.arange(n) * r, np.arange(len(y)), y)

def dozni(x, t60, od=0):
    t = np.maximum(0, np.arange(len(x)) / SR - od); return x * 10 ** (-3 * t / t60)

def okraj(x, a=.0004, z=.02):
    x = x.copy(); n = min(len(x), max(1, int(a * SR))); x[:n] *= np.linspace(0, 1, n); m = min(len(x), max(1, int(z * SR))); x[-m:] *= np.cos(np.linspace(0, np.pi / 2, m)) ** 2; return x

def norm(x, v=1.): return x * (v / (abs(x).max() + 1e-12))

def kus(jm, t=None, d=.5, pul=0, hp=0, lp=0, g=0, nab=.0004, t60=0, drz=0, vyr=1, sat=0, obr=0, prah=.16):
    """Vrstva z nahrávky: t = odkud (None = první náběh), d délka, pul ladění, g hlasitost dB, nab náběh, t60 dohasnutí, sat nasycení, obr pozpátku."""
    x = nacti(jm)
    if t is None: i = nabeh(x, prah)
    else:
        i = int(t * SR) % max(1, len(x) - int(.1 * SR)); u = x[i:i + int(.12 * SR)]
        if vyr and len(u): i += nabeh(u, .3)
    x = x[i:i + int(d * 2 ** (pul / 12) * SR) + 8].copy()
    if len(x) < 64: raise SystemExit(f'{jm}: za koncem nahrávky')
    x = filt(lad(x, pul), hp, lp); x = norm(x)
    if sat: x = norm(np.tanh(x * sat))
    if t60: x = dozni(x, t60, drz)
    if obr: x = x[::-1]
    return okraj(x, nab, d * (.3 if t60 else .6)) * db(g)

def uder(f=90, f2=55, d=.14, g=0, k=2.2, nab=.0015):
    """Spodek rány: klesající tón s harmonickými, aby byl slyšet i z malého reproduktoru. Nikdy nehraje sám."""
    n = int(d * SR); t = np.arange(n) / SR; f_ = f2 + (f - f2) * np.exp(-t * 26); p = np.cumsum(f_) / SR * 2 * np.pi
    x = np.tanh(np.sin(p) * k) * np.exp(-t * 5.2 / d); return okraj(norm(x), nab, .02) * db(g)

def sloz(*v):
    """Součet vrstev [(čas, vrstva), ...]."""
    n = max(int(t * SR) + len(x) for t, x in v); y = np.zeros(n)
    for t, x in v: i = int(t * SR); y[i:i + len(x)] += x
    return y

def kvaha(x):
    x = S.lfilter([1.53512485958697, -2.69169618940638, 1.19839281085285], [1, -1.69065929318241, .73248077421585], x)
    return S.lfilter([1, -2, 1], [1, -1.99004745483398, .99007225036621], x)

def hlas(x, ms=50):
    """Nejhlasitějších ms milisekund v LUFS (stejná míra jako L v hudbaRuchy.js)."""
    k = kvaha(x) ** 2; n = min(len(k), int(SR * ms / 1000)); c = np.cumsum(np.concatenate([[0], k])); return -.691 + 10 * np.log10((c[n:] - c[:-n]).max() / n + 1e-14)

def pasma(x, P=((20, 120), (120, 400), (400, 2000), (2000, 5000), (5000, 16000)), d=.25):
    x = x[:int(d * SR)]; A = abs(np.fft.rfft(x * np.r_[np.ones(len(x) - len(x) // 8), np.linspace(1, 0, len(x) // 8)])) ** 2; f = np.fft.rfftfreq(len(x), 1 / SR); s = A[(f > 20) & (f < 16000)].sum() + 1e-20
    return [A[(f >= a) & (f < b)].sum() / s for a, b in P], (A * f)[f < 16000].sum() / s

def komp(x, prah=-14, pom=3, nab=.002, pov=.07):
    """Stlačení: dozvuk rány vytáhne k náběhu, bez něj zní skutečný výstřel na malém reproduktoru jako lusknutí."""
    e = obalka(x, 2) / (abs(x).max() + 1e-12); L = 20 * np.log10(e + 1e-9); z = np.minimum(0, (prah - L) * (1 - 1 / pom)); g = np.empty_like(z); a, b = np.exp(-1 / nab / SR), np.exp(-1 / pov / SR); s = 0.
    for i in range(0, len(z)):
        c = a if z[i] < s else b; s = c * s + (1 - c) * z[i]; g[i] = s
    return norm(x * 10 ** (g / 20))

def hotovo(x, sat=1.4, ostr=.3, spod=.25, sp=-1.5, mez=-52, hp=45):
    """Závěr: nasycení, omezení spodku na podíl spod, útlum pásma 2 až 5 kHz nad podíl ostr (unavuje), náběh na 2. milisekundě, ustřižení ticha, špička sp dB."""
    x = filt(x, hp=hp); x = norm(x)
    for _ in range(9):  # spodku jen tolik, kolik unese malý reproduktor; zbytek by jen ubíral místo tělu rány
        if pasma(x)[0][0] <= spod: break
        x = norm(police(x, 140, -2.4, 0))
    if sat: x = np.tanh(x * sat) / np.tanh(sat)
    for _ in range(4):
        b, _c = pasma(x)
        if b[3] <= ostr: break
        x = zvon(x, 3200, -3.2, .8)
    e = obalka(x, 4); m = e.max(); i = int(np.argmax(e > m * .05)); i = max(0, i - int(.002 * SR)); k = len(e) - int(np.argmax(e[::-1] > m * db(mez)));
    return norm(okraj(x[i:k], .0003, min(.05, (k - i) / SR * .25)), db(sp))

def smycka(x, d, pr=.25):
    """Nekonečná smyčka délky d s prolnutím konce do začátku."""
    n, m = int(d * SR), int(pr * SR); x = x[:n + m].copy(); u = np.linspace(0, np.pi / 2, m); y = x[:n].copy(); y[:m] = x[:m] * np.sin(u) + x[n:n + m] * np.cos(u); return y
