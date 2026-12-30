// Samočinné aktualizace. Nová verze se stáhne na pozadí a převezme se jen na úvodní obrazovce, nikdy uprostřed běhu.
// Soubor vkládá do stránky nastroje/web.py, při vývoji a v artefaktu tu není.
if('serviceWorker'in navigator){
 const uvod=()=>{const u=document.querySelector('#u'),v=document.querySelector('#uv');return u&&!u.hidden&&v?.hidden};
 let ceka=null,mel=!!navigator.serviceWorker.controller,hotovo=false;
 const zkus=()=>{if(ceka&&uvod())ceka.postMessage('prevezmi')};
 // první instalace stránku neobnovuje, výměna verze ano
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!mel){mel=true;return}if(!hotovo){hotovo=true;location.reload()}});
 const r=await navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>null);
 if(r){
  const sleduj=w=>{if(!w)return;const z=()=>{if(w.state=='installed'&&navigator.serviceWorker.controller){ceka=w;zkus()}};w.addEventListener('statechange',z);z()};
  sleduj(r.waiting);sleduj(r.installing);r.addEventListener('updatefound',()=>sleduj(r.installing));
  let kdy=0;const hledej=()=>{if(navigator.onLine===false||Date.now()-kdy<60000)return;kdy=Date.now();r.update().catch(()=>{})};
  kdy=Date.now();setInterval(hledej,15*60000);addEventListener('online',hledej);document.addEventListener('visibilitychange',()=>{if(!document.hidden)hledej()});
  setInterval(zkus,1500);
  navigator.storage?.persist?.().catch(()=>{})}}
