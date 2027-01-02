// Relikvie na těle hrobníka: která má model, kde ho nosí a co má přednost. Nejvýš MAX najednou, každé místo jen jednou, vzácnější dřív, při shodě dřív nalezená.
// Kreslí se jen hotové modely (modely/zbrane/vybava_*.glb), které jsou v modely/seznam.json. Zbylé řádky čekají na model, jejich zadání je v dokumentace/POZADAVKY_GRAFIKA.md.
// Nic se neukládá: seznam se odvodí z G.rel, takže po načtení běhu sedí sám. Pravidla hry tohle nečtou.
import{kost}from'./jadro.js';import{RE}from'./relikvie.js';import{seznamModelu}from'./zbraneGlb.js';
const{sin,cos,min,max,exp,abs}=Math;
export const MAX=5;
// místa: b kost (tr trup, pan pánev, hl hlava), bod na ní, natočení [rx,ry,rz], v = věc visí (počátek modelu nahoře) a houpe se
export const MISTA_V={
 klobouk:{b:'hl',p:[0,.212,-.03],r:[-.12,0,0]},
 rameno:{b:'tr',p:[.1,.2,-.205],r:[.06,Math.PI,0],v:1},
 hrud:{b:'tr',p:[.015,.365,.2],r:[-.05,0,0],v:1},
 bokP:{b:'pan',p:[-.255,.11,.0],r:[0,-1.45,0],v:1},
 bokL:{b:'pan',p:[.285,.1,.09],r:[0,1.35,0],v:1},
 zada:{b:'tr',p:[0,.2,-.27],r:[.06,Math.PI,0],v:1}};
// relikvie → [model, místa podle obliby]; víc relikvií smí sdílet jeden model
export const NOSI={
 trn:['koruna','klobouk'],duse:['lampa','bokP','bokL'],bludicka:['lampa','bokP','bokL'],prsteny:['prsteny','hrud'],puklina:['zvon','rameno'],provazZ:['zvon','rameno'],umiracek:['zvon','rameno'],
 // modely ještě nejsou
 kapuce:['opratka','klobouk'],kohout:['pero','klobouk'],hromnicka:['svice','klobouk'],namesic:['svice','klobouk'],knotek:['svice','klobouk'],kotva:['kotva','zada'],stit:['nahrobek','zada'],hak:['hak','bokL','bokP'],jed:['maska','bokL','bokP'],
 mesec:['mesec','bokL','bokP'],sul:['mesec','bokL','bokP'],zlom:['hodiny','bokL','bokP'],hodinky:['hodinky','hrud'],hodinar:['hodinky','hrud'],zpevnik:['kniha','bokP','bokL'],zapis:['kniha','bokP','bokL'],svatba:['stuha','rameno']};
let SEZ=null;seznamModelu.then(s=>SEZ=s);
const cena=k=>(RE[k][3]?4:RE[k][2]);// trofej bosse, prokletá, vzácná, běžná
// co hrdina nese: [[místo, jméno modelu]…]; ma(jm) řekne, jestli model existuje
export function vyber(rel,ma){const o={},uz=new Set;let n=0;for(const k of[...new Set(rel)].filter(k=>NOSI[k]&&RE[k]).map((k,i)=>[k,i]).sort((a,b)=>cena(b[0])-cena(a[0])||a[1]-b[1]).map(q=>q[0])){if(n>=MAX)break;const[m,...l]=NOSI[k],jm='vybava_'+m,kam=l.find(q=>!o[q]);if(!kam||uz.has(jm)||!ma(jm))continue;o[kam]=jm;uz.add(jm);n++}return Object.entries(o)}
// ---------- kreslení ----------
const stav=new WeakMap;// podle animace hrdiny: výběr a houpání
// j = kosti z postava(), A = animace, put(jméno, matice)
export function nos(G,A,j,dt,put,klid,mira){if(!SEZ||!G.rel?.length)return;let s=stav.get(A);if(!s)stav.set(A,s={n:-1,l:[],x:0,z:0,vx:0,vz:0});const po=G.rel.at(-1);if(s.r!==G.rel||s.n!=G.rel.length||s.po!=po){s.r=G.rel;s.n=G.rel.length;s.po=po;s.l=vyber(G.rel,q=>SEZ.has(q))}if(!s.l.length)return;
 // houpání: věc zaostává za tělem a pohupuje se krokem; x dopředu, z do strany
 if(klid)s.x=s.z=0;else{const d=min(.05,dt),f=A.f*2*Math.PI,cx=-.05*max(-4,min(5,A.vz||0))+.1*sin(f*2)*A.w,cz=.05*max(-4,min(4,A.vx||0))+.09*sin(f)*A.w;for(let i=0;i<2;i++){const h=d/2;s.vx+=((cx-s.x)*70-s.vx*5)*h;s.vz+=((cz-s.z)*70-s.vz*5)*h;s.x+=s.vx*h;s.z+=s.vz*h}}
 for(const[kde,jm]of s.l){const M=MISTA_V[kde],b=j[M.b];if(!b)continue;if(!M.v){put(jm,kost(b,...M.p,...M.r));continue}
  // naklání se jen od těla: ven z kabátu smí, dovnitř ne
  const ry=M.r[1],ven=s.x*cos(ry)+s.z*sin(ry),bok=-s.x*sin(ry)+s.z*cos(ry),q=kost(b,...M.p,0,ry,0);put(jm,kost(kost(q,0,0,0,M.r[0]-max(.0,min(.55,ven+.05)),0,max(-.45,min(.45,bok))),0,-mira(jm),0))}}
