// Pocit ze zbraně: kop kamery, vibrace, zastavení obrazu a brzda nepřítele podle síly výstřelu a zásahu, dokonalé přebití a poslední rána.
// Jedno místo pro všechny zbraně, ať se dá cit ladit najednou. Obraz kopu čte obraz.js přes `posun`, pravidla volá hra.js.
import{ruch}from'./zvuk.js';import{sin,cos,min,max}from'./pomoc.js';
// kop: o kolik se obraz odrazí proti výstřelu (v jednotkách světa), vib: [silný motor, slabý motor, ms]
const KOP={brok:[.42,.75,.45,90],revo:[.26,.45,.55,60],samo:[.045,.16,.38,34],kuse:[.2,.35,.3,70],kadi:[.24,.4,.35,80],puska:[.72,1,.7,150],svice:[.02,.05,.16,40],hromn:[.13,.18,.6,45],zebro:[.14,.25,.3,50],roj:[.03,.06,.3,40],pila:[.2,.4,.6,80],pist:[.24,.5,.25,110],lebk:[.24,.5,.35,90],slzy:[.13,.2,.45,45],dvoj:[.11,.26,.42,38],harp:[.26,.5,.35,80],flas:[.1,.18,.2,50],kosa:[.16,.35,.3,70],hreb:[.1,.28,.5,36],cep:[.1,.3,.2,80],zvek:[.18,.45,.3,120],mozd:[.4,.8,.4,130],luk:[.2,.35,.4,70],lucr:[.012,0,.12,40],flin:[.05,.12,.34,34],cibu:[.09,.2,.2,50],sekr:[.14,.35,.3,55],bic:[.16,.3,.5,60],zalm:[.04,.08,.22,40],ladi:[.1,.12,.6,60],mec:[.09,.24,.42,45],palc:[.34,.85,.4,150],srpy:[.035,.1,.38,30]};
// okno dokonalého přebití: kde v přebíjení leží a jak je dlouhé (vteřiny, u krátkých přebití podíl)
const OKNO_OD=.56,OKNO_T=.2,OKNO_MIN=.2;
export const okno=w=>{const P=w.s.pre,d=max(OKNO_T/P,OKNO_MIN);return[OKNO_OD,min(.92,OKNO_OD+d)]};
export function pocit(C){
const P={x:0,z:0,vx:0,vz:0};let strP=0,zT=-9,uT=-9;
// Jedna salva může v témže kroku vyvolat výstřel, několik zásahů i zabití.
// Ovladač přepisuje předchozí příkaz, proto spojíme maxima obou motorů.
let pulz=null;
function otres(s,w,ms){
 if(C.sim||!C.chvej)return;
 if(pulz){pulz.s=max(pulz.s,s);pulz.w=max(pulz.w,w);pulz.ms=max(pulz.ms,ms);return}
 const g=C.G;
 pulz={s,w,ms};
 queueMicrotask(()=>{const v=pulz;pulz=null;if(C.G===g)C.chvej?.(v.s,v.w,v.ms)});
}
const kopni=(a,v)=>{if(C.sim||C.klid||!C.otr)return;const q=v*C.otr*17;P.vx+=sin(a)*q;P.vz+=cos(a)*q;const m=Math.hypot(P.vx,P.vz);if(m>17){P.vx*=17/m;P.vz*=17/m}};
// pružina kamery; volá se jednou za snímek s časem snímku
function posun(dt){dt=min(.05,dt);for(let i=0;i<2;i++){const d=dt/2;P.vx+=(-300*P.x-26*P.vx)*d;P.vz+=(-300*P.z-26*P.vz)*d;P.x+=P.vx*d;P.z+=P.vz*d}return P}
// výstřel: kop proti směru a vibrace podle zbraně. sil 1 = běžná rána, víc = poslední nebo nabitá
function vystrel(w,a,sil=1){const k=KOP[w.id];if(!k)return;kopni(a+Math.PI,k[0]*(.7+.3*sil));if(C.G.t-uT>.03||sil>1){uT=C.G.t;otres(min(1,k[1]*sil),min(1,k[2]*sil),Math.round(k[3]*(sil>1?1.4:1)))}}
// zásah, který nepřítel přežil. q podíl zdraví, kr kritický. Brzda: trefený na chvíli zpomalí, těžkého a bosse jen málo nebo vůbec.
function zasah(e,q,a,kr,o){const G=C.G;if(o.tik)return;if(!e.boss&&!(e.ranN>G.t)){e.ranT=G.t+min(.26,.07+q*.5);e.ranS=e.elit?.75:.42}
 if((q<=.1&&!kr)||G.t-zT<.05&&!kr)return;zT=G.t;otres(min(.8,.2+q*1.4),kr?.9:.4,kr?90:45)}
// Směr kopnutí určuje zbraň. Společný zásah skupiny má jedinou krátkou pauzu.
// Okno běží od první oběti, aby ho automatická palba neprodlužovala bez konce.
let smT=-9,smN=0,smMax=0;
function smrt(e,a,o){
 const G=C.G;if(o?.tik||e.klam)return;
 if(G.t<smT||G.t-smT>=.09){smT=G.t;smN=0;smMax=0}
 const q=e.rD||.3;
 smMax=max(smMax,(e.boss||e.elit) ? .085 :e.mala?.018:.034+min(.03,q*.03));
 const navic=min(3,smN++)*.005;
 C.stopni(smMax>=.085?smMax:min(.065,smMax+navic));
 otres(e.boss||e.elit?1:e.mala?.25:.6,e.mala?.3:.6,e.boss||e.elit?180:e.mala?35:80)
}
// násobek rychlosti nepřítele po ráně
const brzda=e=>e.ranT>C.G.t?e.ranS:1;
// dokonalé přebití: stisk střelby v okně. Jeden pokus na přebití, minutí nic nestojí, jen se čeká dál.
function prebiti(w,I){const G=C.G,nov=I.str&&!strP;strP=I.str?1:0;if(!(w.pre>0)){w.pkT=0;return false}if(!nov||w.pkT||w.s.pre<.3)return false;const p=1-w.pre/w.s.pre;if(p<.12)return false;w.pkT=1;const[a,b]=okno(w);if(p<a||p>b){w.pkZ=G.t;ruch('prazdno');C.chvej?.(0,.25,30);return false}
 w.pre=0;w.nab=w.s.nab;w.dok=1;w.pkO=G.t;h_();return true}
const h_=()=>{const G=C.G;G.dokN=(G.dokN||0)+1;ruch('nabitoS');C.chvej?.(.7,.8,110);C.svetlo(G.h.x,1.2,G.h.z,3,C.zb().s.bar,.14)};
// násobek rány: nabitý zásobník po dokonalém přebití a poslední rána zásobníku
const posledni=w=>w.nab==0&&w.s.nab>=3&&w.s.nab<=30&&!w.s.tah;
function rana(w){return(w.dok?1.2:1)*(posledni(w)?1.6:1)}
return{vystrel,zasah,smrt,posun,brzda,prebiti,rana,posledni,okno,kopni}}
