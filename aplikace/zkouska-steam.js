// Zkouška obrázků do Steamu na napodobené knihovně: node zkouska-steam.js. S cestou jen vytvoří napodobenou knihovnu (pro zkouska-sestaveni.sh).
const assert = require('node:assert'), fs = require('node:fs/promises'), os = require('node:os'), path = require('node:path');
const { obrazky } = require('./steam.js');
const t = (k, v) => Buffer.from(`\x01${k}\0${v}\0`), c = (k, v) => { const b = Buffer.alloc(4); b.writeUInt32LE(v); return Buffer.concat([Buffer.from(`\x02${k}\0`), b]) }, KONEC = Buffer.from([8]);
const z = (k, ...v) => Buffer.concat([Buffer.from(`\0${k}\0`), ...v, KONEC]);
const hra = (i, id, n) => z(i, c('appid', id), t('AppName', n), t('Exe', '"/x"'), z('tags', t('0', 'ž')));
async function uzivatel(kde, u, ...h) { const p = path.join(kde, 'userdata', u, 'config'); await fs.mkdir(p, { recursive: true }); await fs.writeFile(path.join(p, 'shortcuts.vdf'), Buffer.concat([z('shortcuts', ...h), KONEC])); return path.join(p, 'grid') }
(async () => {
  if (process.argv[2]) return void await uzivatel(process.argv[2], '123', hra(0, 2222222222, 'Jiná hra'), hra(1, 3456789012, 'Gravedigger'));
  const kde = await fs.mkdtemp(path.join(os.tmpdir(), 'steam-')), zdroj = path.join(__dirname, 'steam'), zapis = path.join(kde, 'steam.json'), dej = () => obrazky(zdroj, zapis, [path.join(kde, 'neni'), kde]);
  assert.equal(await dej(), 0, 'bez Steamu');
  let g = await uzivatel(kde, '1', hra(0, 2222222222, 'Jiná hra')); assert.equal(await dej(), 0, 'cizí hra');
  await uzivatel(kde, '1', hra(0, 2222222222, 'Jiná hra'), hra(1, 3456789012, 'Gravedigger.AppImage')); assert.equal(await dej(), 4);
  assert.deepEqual((await fs.readdir(g)).sort(), ['3456789012.jpg', '3456789012_hero.jpg', '3456789012_logo.png', '3456789012p.jpg']);
  assert.ok((await fs.readFile(path.join(g, '3456789012p.jpg'))).equals(await fs.readFile(path.join(zdroj, 'obal.jpg'))));
  await fs.rm(path.join(g, '3456789012p.jpg')); assert.equal(await dej(), 0, 'smazaný se nevrací');
  g = await uzivatel(kde, '2', hra(0, 3000000000, 'Gravedigger')); await fs.mkdir(g); await fs.writeFile(path.join(g, '3000000000p.png'), 'moje');
  await fs.mkdir(path.join(kde, 'userdata', '3', 'config'), { recursive: true }); await fs.writeFile(path.join(kde, 'userdata', '3', 'config', 'shortcuts.vdf'), 'vadný');
  assert.equal(await dej(), 3, 'vlastní obrázek zůstane'); assert.equal(await fs.readFile(path.join(g, '3000000000p.png'), 'utf8'), 'moje');
  await fs.rm(kde, { recursive: true }); console.log('obrázky do Steamu v pořádku');
})().catch(e => { console.error(e); process.exit(1) });
