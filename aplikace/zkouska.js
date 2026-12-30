// Zkouška aktualizací proti napodobenině GitHubu: node zkouska.js (jen Node, bez Electronu)
const assert = require('node:assert'), fs = require('node:fs/promises'), os = require('node:os'), path = require('node:path');
const { Obnova, otisk } = require('./obnova.js');
const A = 'a'.repeat(40), B = 'b'.repeat(40), C = 'c'.repeat(40), D = 'd'.repeat(40);
(async () => {
  const kde = await fs.mkdtemp(path.join(os.tmpdir(), 'hra-')), prib = path.join(kde, 'prib'); await fs.mkdir(prib);
  await fs.writeFile(path.join(prib, 'index.html'), 'v0'); await fs.writeFile(path.join(prib, 'velky.js'), 'stejný');
  const verze = { [A]: { 'index.html': 'v1', 'velky.js': 'stejný', 'lib/a b.js': 'x' }, [B]: { 'index.html': 'v2', 'velky.js': 'stejný' }, [C]: { 'index.html': 'v3', '../../zly': 'x' }, [D]: { 'index.html': 'v4', 'druhy.js': 'd' } };
  let main = A, stazeno = [], kaz = '', sit = true;
  const f = async u => {
    if (!sit) throw new Error('bez sítě'); u = new URL(u);
    const j = x => new Response(JSON.stringify(x));
    if (u.pathname.endsWith('/commits/main')) return j({ sha: main, commit: { committer: { date: '2026-12-30T10:00:00Z' } } });
    const t = u.pathname.match(/git\/trees\/(\w+)/); if (t) return j({ truncated: false, tree: [{ type: 'blob', path: 'SPEC.md', sha: 'x', size: 1 }, ...Object.entries(verze[t[1]]).map(([p, s]) => ({ type: 'blob', path: 'navrh/' + p, sha: otisk(Buffer.from(s)), size: s.length }))] });
    const [, , , sha, , ...p] = u.pathname.split('/').map(decodeURIComponent), n = p.join('/'); stazeno.push(n);
    return new Response(verze[sha][n] + (n == kaz ? '!' : ''));
  };
  const nova = async () => { const o = new Obnova(path.join(kde, 'verze'), prib, { fetch: f }); await o.nacti(); return o }, cti = o => fs.readFile(path.join(o.slozka(), 'index.html'), 'utf8');
  let o = await nova(); assert.equal(await cti(o), 'v0');
  await o.prepni(await o.stahni()); assert.equal(await cti(o), 'v1'); assert.deepEqual(stazeno.sort(), ['index.html', 'lib/a b.js']);
  o = await nova(); assert.equal(await cti(o), 'v1'); assert.equal(await o.stahni(), null); assert.match(o.popis(), /^2026-12-30-aaaaaaa$/);
  main = B; kaz = 'index.html'; await assert.rejects(o.stahni(), /nesedí obsah/); assert.equal(await cti(await nova()), 'v1');
  kaz = ''; stazeno = []; await o.prepni(await o.stahni()); assert.equal(await cti(o), 'v2'); assert.deepEqual(stazeno, ['index.html']);
  assert.equal(await o.vrat(), true); assert.equal(await cti(o), 'v1'); assert.equal(await o.stahni(), null, 'vadná verze se znovu nestahuje');
  main = C; await assert.rejects(o.stahni(), /neplatná cesta/);
  main = D; kaz = 'druhy.js'; await assert.rejects(o.stahni()); kaz = ''; stazeno = []; await o.prepni(await o.stahni()); assert.ok(!stazeno.includes('index.html'), 'přerušené stahování navazuje'); assert.equal(await cti(o), 'v4');
  sit = false; await assert.rejects((await nova()).stahni()); assert.equal(await cti(await nova()), 'v4');
  await fs.rm(path.join(o.slozka(), 'index.html')); assert.equal(await cti(await nova()), 'v0', 'poškozené úložiště spustí dodanou hru');
  await fs.rm(kde, { recursive: true }); console.log('aktualizace v pořádku');
})().catch(e => { console.error(e); process.exit(1) });
