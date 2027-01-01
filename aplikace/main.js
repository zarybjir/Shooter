// Okno hry. Hru podává z vlastní adresy hra://, aby postup v localStorage přežil každou aktualizaci.
const { app, BrowserWindow, ipcMain, net, powerMonitor, protocol, session } = require('electron');
const path = require('node:path'), fs = require('node:fs/promises');
const { Obnova } = require('./obnova.js'), { obrazky } = require('./steam.js');
const ADRESA = 'hra://gravedigger/', TYPY = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.webp': 'image/webp', '.png': 'image/png' };
if (process.env.GRAVEDIGGER_DATA) app.setPath('userData', process.env.GRAVEDIGGER_DATA); // pro zkoušky
if (!app.requestSingleInstanceLock()) app.quit();
protocol.registerSchemesAsPrivileged([{ scheme: 'hra', privileges: { standard: true, secure: true, supportFetchAPI: true } }]);
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
app.commandLine.appendSwitch('ignore-gpu-blocklist');
app.commandLine.appendSwitch('force_high_performance_gpu');
app.commandLine.appendSwitch('enable-webgl-developer-extensions'); // hra si změří skutečný čas grafiky a podle něj volí kvalitu
const PO = +process.env.GRAVEDIGGER_PO || 15 * 60000; // jak často se za běhu ptá na novou verzi
let okno, ob, slozka, ceka = null, hleda = false, kdy = 0;
const log = (...a) => console.log('[hra]', ...a), cekej = ms => new Promise(r => setTimeout(r, ms));

async function podej(req) {
  const u = new URL(req.url), p = path.join(slozka, decodeURIComponent(u.pathname == '/' ? '/index.html' : u.pathname));
  if (!path.resolve(p).startsWith(path.resolve(slozka) + path.sep)) return new Response('', { status: 403 });
  try {
    let b = await fs.readFile(p);
    if (p.endsWith('index.html')) b = b.toString('utf8').replace('</head>', `<meta name="verze" content="${ob.popis()}"></head>`);
    return new Response(b, { headers: { 'Content-Type': TYPY[path.extname(p)] || 'application/octet-stream', 'Cache-Control': 'no-store' } });
  } catch { return new Response('', { status: 404 }) }
}
const ve = kod => okno.webContents.executeJavaScript(kod).catch(() => undefined);
// spustí nynější verzi; když se nerozběhne (chyba ve skriptu, pád, nebo minuta ticha), vrátí se k předchozí
async function spust() {
  slozka = ob.slozka(); log('spouštím', ob.popis());
  let pad = false; const spadla = () => pad = true; okno.webContents.once('render-process-gone', spadla);
  let chyba = 0; const hlaska = e => { if (!chyba && e.level == 'error' && /^Uncaught/.test(e.message)) { chyba = Date.now(); log(e.message) } }; okno.webContents.on('console-message', hlaska);
  const uklid = () => { if (!okno.isDestroyed()) { okno.webContents.off('render-process-gone', spadla); okno.webContents.off('console-message', hlaska) } };
  await okno.loadURL(ADRESA).catch(() => pad = true);
  for (let i = 0; i < 240 && !pad && !(chyba && Date.now() - chyba > 6000); i++) { if (await ve('!!window.hotovo')) { uklid(); log('běží'); return true } await cekej(250) }
  uklid();
  if (okno.isDestroyed()) return false;
  if (await ob.vrat()) { log('verze se nespustila, vracím předchozí'); return spust() }
  return false;
}
async function hledej(hlas) {
  if (hleda || ceka) return ceka; hleda = true; kdy = Date.now();
  try { ceka = await ob.stahni(hlas) } catch (e) { log('aktualizace:', e.message) } finally { hleda = false }
  return ceka;
}
// novou verzi převezme jen na úvodní obrazovce, nikdy uprostřed běhu
let prepina = false;
async function prevezmi() {
  if (!ceka || prepina || okno.isDestroyed()) return;
  if (!await ve(`(()=>{const u=document.querySelector('#u'),v=document.querySelector('#uv');return !!u&&!u.hidden&&!!v&&v.hidden})()`)) return;
  prepina = true; const v = ceka; ceka = null;
  try { await ob.prepni(v); await spust() } finally { prepina = false }
}
app.whenReady().then(async () => {
  ob = new Obnova(path.join(app.getPath('userData'), 'verze'), app.isPackaged ? path.join(process.resourcesPath, 'hra') : path.join(__dirname, '..', 'navrh'),
    { fetch: (u, o) => net.fetch(u, o), api: process.env.GRAVEDIGGER_API, raw: process.env.GRAVEDIGGER_RAW });
  await ob.nacti();
  protocol.handle('hra', podej); session.defaultSession.setSpellCheckerEnabled(false);
  okno = new BrowserWindow({ fullscreen: !process.env.GRAVEDIGGER_OKNO, width: 1280, height: 800, backgroundColor: '#0a0807', autoHideMenuBar: true, icon: path.join(__dirname, 'ikona.png'), webPreferences: { preload: path.join(__dirname, 'preload.js'), backgroundThrottling: false, spellcheck: false } });
  okno.removeMenu();
  okno.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  okno.webContents.on('will-navigate', (e, u) => { if (!u.startsWith(ADRESA)) e.preventDefault() });
  okno.webContents.on('before-input-event', (e, k) => { if (k.type == 'keyDown' && k.key == 'F11') okno.setFullScreen(!okno.isFullScreen()) });
  await okno.loadFile('nacitani.html');
  obrazky(path.join(__dirname, 'steam'), path.join(app.getPath('userData'), 'steam.json')).then(n => n && log('obrázky do Steamu:', n), e => log('obrázky do Steamu:', e.message));
  // stahování smí start zdržet nejvýš 20 s, potom doběhne na pozadí
  const v = await Promise.race([hledej(p => ve(`t.textContent='Downloading update';p.style.width='${p * 100 | 0}%'`)), cekej(20000)]);
  if (v) { ceka = null; await ob.prepni(v) }
  prepina = true; await spust(); prepina = false;
  setInterval(prevezmi, 2000);
  setInterval(() => session.defaultSession.flushStorageData(), 10000); // Steam umí hru ukončit bez varování
  setInterval(() => { if (Date.now() - kdy > PO) hledej() }, Math.min(60000, PO));
  powerMonitor.on('resume', () => setTimeout(() => hledej(), 8000)); // po probuzení se nejdřív připojí Wi-Fi
});
app.on('second-instance', () => okno?.focus());
app.on('window-all-closed', () => app.quit());
app.on('before-quit', () => session.defaultSession.flushStorageData());
for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => app.quit());
ipcMain.on('konec', () => app.quit());
