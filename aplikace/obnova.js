// Aktualizace hry přímo z větve main na GitHubu. Bez Pages, Actions i přihlášení.
// Každá verze má vlastní složku a přepne se na ni až po stažení a kontrole všech souborů.
const fs = require('node:fs/promises'), path = require('node:path'), { createHash } = require('node:crypto');
const REPO = 'zarybjir/Shooter', SLOZKA = 'navrh/';
const otisk = b => createHash('sha1').update(`blob ${b.length}\0`).update(b).digest('hex'); // stejný otisk jako v gitu
const je = p => fs.access(p).then(() => true, () => false);

class Obnova {
  // koren: kam se verze ukládají, pribalena: hra dodaná s aplikací
  constructor(koren, pribalena, { fetch: f = fetch, api = 'https://api.github.com', raw = 'https://raw.githubusercontent.com' } = {}) {
    Object.assign(this, { koren, pribalena, f, api, raw });
    this.stav = { verze: null, predchozi: null, spatne: [] };
  }
  async nacti() {
    try { Object.assign(this.stav, JSON.parse(await fs.readFile(path.join(this.koren, 'stav.json'), 'utf8'))) } catch {}
    if (this.stav.verze && !await je(path.join(this.slozka(), 'index.html'))) { this.stav.verze = this.stav.predchozi = null; await this.uloz() }
  }
  async uloz() {
    await fs.mkdir(this.koren, { recursive: true });
    const p = path.join(this.koren, 'stav.json');
    await fs.writeFile(p + '.n', JSON.stringify(this.stav)); await fs.rename(p + '.n', p);
  }
  slozka(v = this.stav.verze) { return v ? path.join(this.koren, v.sha) : this.pribalena }
  popis() { const v = this.stav.verze; return v ? `${v.datum}-${v.sha.slice(0, 7)}` : 'bundled' }
  async json(cesta, ms) {
    const r = await this.f(`${this.api}/repos/${REPO}/${cesta}`, { headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'gravedigger' }, signal: AbortSignal.timeout(ms) });
    if (!r.ok) throw new Error(`${cesta}: ${r.status}`);
    return r.json();
  }
  // vrátí připravenou novou verzi, nebo null
  async stahni(hlas = () => {}) {
    const c = await this.json('commits/main', 6000), sha = c.sha;
    if (!/^[0-9a-f]{40}$/.test(sha)) throw new Error('neplatná verze');
    if (sha == this.stav.verze?.sha || this.stav.spatne.includes(sha)) return null;
    const t = await this.json(`git/trees/${sha}?recursive=1`, 10000);
    if (t.truncated) throw new Error('neúplný seznam souborů');
    const soub = t.tree.filter(x => x.type == 'blob' && x.path.startsWith(SLOZKA)).map(x => ({ p: x.path.slice(SLOZKA.length), sha: x.sha, n: x.size }));
    if (!soub.some(x => x.p == 'index.html')) throw new Error('v main chybí hra');
    const verze = { sha, datum: c.commit.committer.date.slice(0, 10) }, cil = this.slozka(verze), tmp = cil + '.n';
    const mame = this.slozka(), chybi = [];
    for (const x of soub) {
      const d = path.join(tmp, x.p);
      if (!path.resolve(d).startsWith(path.resolve(tmp) + path.sep)) throw new Error('neplatná cesta');
      await fs.mkdir(path.dirname(d), { recursive: true });
      let hotovo = false; // z přerušeného stahování, nebo beze změny z nynější verze
      for (const z of [d, path.join(mame, x.p)]) { const b = await fs.readFile(z).catch(() => null); if (b && otisk(b) == x.sha) { if (z != d) await fs.writeFile(d, b); hotovo = true; break } }
      if (!hotovo) chybi.push(x);
    }
    const celkem = chybi.reduce((s, x) => s + x.n, 0) || 1; let mam = 0;
    const pracuj = async () => {
      for (let x; x = chybi.shift();) {
        const r = await this.f(`${this.raw}/${REPO}/${sha}/${SLOZKA}${x.p.split('/').map(encodeURIComponent).join('/')}`, { signal: AbortSignal.timeout(60000) });
        if (!r.ok) throw new Error(`${x.p}: ${r.status}`);
        const b = Buffer.from(await r.arrayBuffer());
        if (otisk(b) != x.sha) throw new Error(`${x.p}: nesedí obsah`);
        await fs.writeFile(path.join(tmp, x.p), b); mam += x.n; hlas(mam / celkem);
      }
    };
    await Promise.all(Array.from({ length: 6 }, pracuj));
    await fs.rm(cil, { recursive: true, force: true }); await fs.rename(tmp, cil);
    return verze;
  }
  async prepni(verze) {
    this.stav.predchozi = this.stav.verze; this.stav.verze = verze; await this.uloz();
    const nech = new Set([verze.sha, this.stav.predchozi?.sha]);
    for (const n of await fs.readdir(this.koren)) if (/^[0-9a-f]{40}(\.n)?$/.test(n) && !nech.has(n)) await fs.rm(path.join(this.koren, n), { recursive: true, force: true });
  }
  // verze se nespustila: zpět na předchozí (nebo dodanou) a tuhle už nestahovat. Vrací false, když není kam couvnout.
  async vrat() {
    if (!this.stav.verze) return false;
    this.stav.spatne = [...this.stav.spatne, this.stav.verze.sha].slice(-20);
    this.stav.verze = this.stav.predchozi; this.stav.predchozi = null; await this.uloz(); return true;
  }
}
module.exports = { Obnova, otisk };
