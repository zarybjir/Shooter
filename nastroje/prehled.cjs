// Přehled všeho, co v boji svítí: každou věc spustí na stejném místě a uloží z ní pás snímků ve skutečné velikosti herní kamery.
// node nastroje/prehled.cjs <port> <předpona> <sada> [volby jako klic=hodnota]
//  sada: zbrane, sekund, evo, evo2, kouzla, nepr, boss, boss2, pasti, palba, cas (i víc přes čárku)
//  jen=brok,revo  jen tyto věci; kde=0..6 a patro=n místo; kval=0..5; n=4 snímků na pás; w, h = výřez; lvl=úroveň útoku; fp=1 první osoba; rad=5 pásů na list
// Server musí běžet v kořeni repozitáře. Do <předpona><sada>_<číslo>.jpg přijdou listy po několika pásech.
const{chromium}=require(process.env.PLAYWRIGHT||'/opt/node-tools/node_modules/playwright'),fs=require('fs');
const[,,port,pre,sady,...z]=process.argv,V=Object.fromEntries(z.map(q=>q.split('=')));
(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
try{const p=await b.newPage({viewport:{width:+(V.vw||1280),height:+(V.vh||800)}});p.setDefaultTimeout(0);p.on('pageerror',e=>console.log('CHYBA',e.message,(e.stack||'').split('\n').slice(1,3).join('|')));p.on('console',m=>{if(/error|warn/.test(m.type())&&!/404|Driver/.test(m.text()))console.log(m.text().slice(0,900))});
await p.addInitScript(()=>{window.ZKUS=1});await p.goto(`http://localhost:${port}/navrh/index.html`);await p.waitForFunction(()=>window.hotovo,null,{timeout:120000});
await p.addScriptTag({url:`/nastroje/prehled.js?${Date.now()}`,type:'module'});await p.waitForFunction(()=>window.PREHLED);
for(const sada of sady.split(',')){const t0=Date.now(),s=await p.evaluate(([s,V])=>PREHLED.seznam(s,V),[sada,V]),rad=+(V.rad||5);let i=0;
 for(let j=0;j<s.length;j+=rad){const u=await p.evaluate(([s,l,V])=>PREHLED.list(s,l,V),[sada,s.slice(j,j+rad),V]);if(u.pozn)console.log(u.pozn);if(u.url){const f=`${pre}${sada}_${i++}.jpg`;fs.writeFileSync(f,Buffer.from(u.url.split(',')[1],'base64'));console.log(f,s.slice(j,j+rad).map(q=>Array.isArray(q)?q.join('/'):q).join(' '),((Date.now()-t0)/1000|0)+' s')}}}
}catch(e){console.log('SKRIPT',e.message.slice(0,1500))}finally{await b.close()}})();
