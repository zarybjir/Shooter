// Obrázky hry v knihovně Steamu. Steam je bere ze složky userdata/<uživatel>/config/grid, jméno souboru je číslo hry ze shortcuts.vdf.
// Seznam her se jen čte. Obrázek nastavený hráčem zůstane a každé hře se doplňuje jen jednou, takže smazaný se nevrací.
const fs = require('node:fs/promises'), path = require('node:path'), os = require('node:os'), { crc32 } = require('node:zlib');
const OBRAZKY = [['obal.jpg', 'p'], ['siroky.jpg', ''], ['pozadi.jpg', '_hero'], ['logo.png', '_logo']], PRIPONY = ['.png', '.jpg', '.jpeg', '.webp'];
const je = p => fs.access(p).then(() => true, () => false);
const koreny = () => process.env.GRAVEDIGGER_STEAM ? [process.env.GRAVEDIGGER_STEAM] : process.platform == 'win32'
  ? [path.join(process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)', 'Steam')]
  : ['.local/share/Steam', '.steam/steam', '.var/app/com.valvesoftware.Steam/.local/share/Steam'].map(p => path.join(os.homedir(), p));

// binární VDF: 0 vnořený záznam, 1 text, 2 číslo, 7 dlouhé číslo, 8 konec
function cti(b, s = { i: 0 }) {
  const v = Object.create(null), text = () => { const j = b.indexOf(0, s.i); if (j < 0) throw new Error('neúplný seznam her'); const t = b.toString('utf8', s.i, j); s.i = j + 1; return t };
  while (s.i < b.length) {
    const t = b[s.i++]; if (t == 8) break;
    const k = text().toLowerCase();
    if (t == 0) v[k] = cti(b, s); else if (t == 1) v[k] = text();
    else if (t == 2) { v[k] = b.readUInt32LE(s.i); s.i += 4 } else if (t == 7) s.i += 8; else throw new Error('neznámý seznam her');
  }
  return v;
}
async function hry(kde) {
  const z = new Map;
  for (const k of kde) for (const u of await fs.readdir(path.join(k, 'userdata')).catch(() => [])) {
    try {
      const p = await fs.realpath(path.join(k, 'userdata', u, 'config', 'shortcuts.vdf'));
      for (const h of Object.values(cti(await fs.readFile(p)).shortcuts || {})) if (/gravedigger/i.test(h.appname || '')) {
        const c = h.appid || (crc32((h.exe || '') + h.appname) | 0x80000000) >>> 0, slozka = path.join(path.dirname(p), 'grid'); z.set(path.join(slozka, '' + c), slozka);
      }
    } catch {} // tenhle uživatel nemá vlastní hry nebo je seznam nečitelný
  }
  return z;
}
// zdroj: složka s obrázky, zapis: soubor s hrami, které už je dostaly. Vrací počet doplněných obrázků.
async function obrazky(zdroj, zapis, kde = koreny()) {
  let hotove = []; try { hotove = JSON.parse(await fs.readFile(zapis, 'utf8')) } catch {}
  if (!Array.isArray(hotove)) hotove = [];
  let n = 0;
  for (const [zaklad, slozka] of await hry(kde)) {
    if (hotove.includes(zaklad)) continue;
    await fs.mkdir(slozka, { recursive: true });
    for (const [s, dodatek] of OBRAZKY) {
      if ((await Promise.all(PRIPONY.map(e => je(zaklad + dodatek + e)))).includes(true)) continue;
      const cil = zaklad + dodatek + path.extname(s);
      await fs.writeFile(cil + '.n', await fs.readFile(path.join(zdroj, s))); await fs.rename(cil + '.n', cil); n++;
    }
    hotove.push(zaklad); await fs.writeFile(zapis, JSON.stringify(hotove));
  }
  return n;
}
module.exports = { obrazky };
