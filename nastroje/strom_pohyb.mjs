// Dá se po stromu dovedností dojít šipkami všude? Vypíše navazující uzly, na které nevede žádný směr, a uzly, odkud se nedá dojít na všechny: node nastroje/strom_pohyb.mjs $PWD/navrh
globalThis.localStorage={getItem:()=>null,setItem(){}};globalThis.matchMedia=()=>({matches:false,addEventListener(){}});globalThis.document={addEventListener(){},createElement:()=>({getContext:()=>null,style:{}})};globalThis.window=globalThis;globalThis.addEventListener=()=>{};
const D=process.argv[2];const{POCET,POZ,RODIC,DRUHA}=await import(D+'/stromTvar.js');const{krokS}=await import(D+'/stromPohyb.js');
const SM=[[1,0],[-1,0],[0,1],[0,-1]],DI=[[1,1],[1,-1],[-1,1],[-1,-1]];const krok=(k,x,y)=>{for(const[a,b]of SM)krokS(0,a,b);return krokS(k,x,y)};
let chybi=[],n=0;for(let k=0;k<POCET;k++)for(const r of RODIC[k])for(const[a,b]of[[k,r],[r,k]]){n++;const t=SM.map(d=>krok(a,...d)),u=DI.map(d=>krok(a,...d));if(!t.includes(b))chybi.push([a,b,'rozdíl',(POZ[b][0]-POZ[a][0]).toFixed(0),(POZ[b][1]-POZ[a][1]).toFixed(0),u.includes(b)?'šikmo ano':'ani šikmo'].join(' '))}
console.log('spojení',n,'nedosažitelných šipkou',chybi.length);console.log(chybi.slice(0,60).join('\n'));
let sp=0;for(let s=0;s<POCET;s++){const v=new Set([s]),f=[s];for(const k of f)for(const d of SM){const t=krok(k,...d);if(!v.has(t)){v.add(t);f.push(t)}}if(v.size!=POCET)sp++}console.log('uzlů, ze kterých se nedá dojít všude:',sp);
