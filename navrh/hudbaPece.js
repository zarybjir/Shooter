// Pečení nahrávek: ve vedlejším vlákně počítá nástroje a ruchy a posílá hotová pole. Když vlákno nejde založit, volá stejnou funkci zvuk.js po kouskách sám.
import{upec}from'./hudbaNastroje.js';import{upecRuch}from'./hudbaRuchy.js';
export const uloha=([sk,k,i])=>sk=='ruch'?upecRuch(k,i):upec(sk,k,i);
if(typeof WorkerGlobalScope!='undefined'&&self instanceof WorkerGlobalScope)self.onmessage=e=>{for(const u of e.data){let r;try{r=uloha(u)}catch(q){r={x:[],chyba:String(q)}}self.postMessage({u,r},r.x.map(a=>a.buffer))}self.postMessage(0)};
