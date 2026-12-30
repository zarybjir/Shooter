// Obsluha na pozadí: drží celou hru uloženou v zařízení (jede i bez internetu) a stahuje nové verze.
// Co se stihlo stáhnout a sedí otiskem, zůstane pro další pokus. VERZE a SOUBORY doplní nastroje/web.py. Nová verze se uloží celá, nebo vůbec, takže se nikdy nesmíchají staré a nové soubory.
const VERZE='@@VERZE@@',SOUBORY=@@SOUBORY@@,JMENO='hrobnik-'+VERZE,KOREN=new URL('./',self.location).href;
const otisk=async b=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('');
async function stahni(){
 const c=await caches.open(JMENO),fronta=Object.entries(SOUBORY);
 // nezměněné soubory se vezmou z předchozí verze, stahuje se jen rozdíl
 const stare=[];for(const k of await caches.keys())if(k.startsWith('hrobnik-')&&k!=JMENO)stare.push(await caches.open(k));
 const jeden=async([cesta,sha])=>{
  const url=KOREN+cesta;
  for(const s of [c,...stare]){const r=await s.match(url);if(r&&await otisk(await r.clone().arrayBuffer())==sha){if(s!=c)await c.put(url,r);return}}
  const r=await fetch(url+'?v='+VERZE,{cache:'no-store'});if(!r.ok)throw new Error(cesta+' '+r.status);
  const b=await r.arrayBuffer();if(await otisk(b)!=sha)throw new Error('jiný obsah: '+cesta);
  await c.put(url,new Response(b,{headers:{'Content-Type':r.headers.get('Content-Type')||'application/octet-stream'}}))};
 await Promise.all(Array.from({length:6},async()=>{while(fronta.length)await jeden(fronta.shift())}))}
self.addEventListener('install',e=>e.waitUntil(stahni()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('hrobnik-')&&k!=JMENO)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('message',e=>{if(e.data=='prevezmi')self.skipWaiting()});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!='GET'||!u.href.startsWith(KOREN)||u.search.startsWith('?v='))return;
 e.respondWith((async()=>{const c=await caches.open(JMENO),r=await c.match(e.request.mode=='navigate'?KOREN+'index.html':u.origin+u.pathname);return r||fetch(e.request)})())});
