// Hroby a jámy: hrob jde vykopat třemi údery lopaty, zůstane po něm jáma. Do ní padají nepřátelé a dalším úderem je hrdina zasype.
// Uvězněný nepřítel zůstává v G.foes s e.jam a zamrzlým e.sn, takže na něj nic nemíří a sám neútočí.
import{sin,cos,atan2,hypot,PI,min,max,R,round,D}from'./pomoc.js';import{ruch}from'./zvuk.js';import{vyska}from'./podzemi.js';import{U}from'./jadro.js';import{kresliJamu,kresliHlinu,krokHlina,hazej}from'./hlina.js';
const MISTO=6,RJ=1.12,DUCH='#a9ecc2';
// kolik místa nepřítel v jámě zabere
const vaha=e=>e.mala?1:3,plno=j=>j.p.reduce((s,e)=>s+vaha(e),0);
export function jamy(C){
const hlina=['#4a3c2e','#3a3028','#54463a'];
// hroby rozmístěné po patře: dva blízko nádvoří, ostatní dál, vždy s volným místem kolem
function osad(){
 const G=C.G,S=C.S,{cx,cz}=S.K,l=[];G.jamy=[];
 const jde=(x,z,od)=>{
  const i=x/2|0,j=z/2|0;
  for(let b=-1;b<2;b++)for(let a=-1;a<2;a++)if(S.dl(i+a,j+b)!=1)return false;
  // na schodech by obrys jámy zmizel pod stupni
  if(vyska(z-3)!=vyska(z+3)||hypot(x-cx,z-cz)<9.6)return false;
  return S.dosah(x,z)&&!S.ob.some(o=>hypot(o.x-x,o.z-z)<o.r+1.9)&&!S.zar.some(o=>o.x!=null&&hypot(o.x-x,o.z-z)<3)&&!G.body.some(o=>hypot(o.x-x,o.z-z)<5)&&!l.some(o=>hypot(o[0]-x,o[1]-z)<od);
 };
 for(let n=0;n<8;n++)for(let g=0;g<160;g++){
  const u=R()*2*PI,r=n<2?11+R()*7:16+R()*48,x=(((cx+sin(u)*r)/2|0)+.5)*2,z=(((cz+cos(u)*r*.75)/2|0)+.5)*2;
  if(!jde(x,z,g<110?11:7))continue;
  l.push([x,z]);S.rek({id:0},x,z,'hrob');break;
 }
 S.ob=[...S.ob];S.hrobM=S.ob.filter(o=>o.typ=='hrob');
}
// poslední úder otevře hrob; vrací jámu
function otevri(o){const G=C.G,S=C.S,j={x:o.x,z:o.z,p:[],t:0,m:1};S.ob=S.ob.filter(q=>q!=o);G.jamy.push(j);return j}
function vlez(e,j,t){
 const G=C.G;e.jam=j;e.vx=e.vz=e.kx=e.kz=0;e.st='jde';e.t=.4;e.y=0;e.zl=0;e.sn0=1;e.sn=.8;j.p.push(e);j.t=j.m=max(j.t,t);
 const u=j.p.length*2.4,r=e.mala?.42:.12;e.x=j.x+sin(u)*r;e.z=j.z+cos(u)*r*1.5;
 // rozběhnutý útok pádem končí
 for(const p of G.pruhy)if(p.od==e&&!p.ho){p.ho=1;p.t=-9}for(const p of G.pap)if(p.od==e)p.t=0;
}
// nepřítel u jámy: horda do ní spadne sama, těžší jen odhozený nebo omráčený
function chytni(e,dt,od){
 const G=C.G;if(!G.jamy.length||e.jam||e.boss||e.elit||e.k=='lihen'||e.jamN>G.t)return false;
 for(const j of G.jamy){
  const dx=j.x-e.x,dz=j.z-e.z,d=hypot(dx,dz);if(d>2.5||plno(j)+vaha(e)>MISTO)continue;
  const hoz=od>3||e.st=='omr'||e.st=='odd';
  if(d<RJ&&(e.mala||hoz)){vlez(e,j,e.mala?6:4.5);ruch('hrob');C.kour(e.x,.3,e.z,6,.7,hlina,5);return true}
  // odhozeného směrem k jámě kraj stáhne dovnitř
  if(od>3&&e.kx*dx+e.kz*dz>0){e.kx+=dx/d*42*dt;e.kz+=dz/d*42*dt}
 }
 return false;
}
// z otevřeného hrobu lezou ti, co v něm leželi
function vylez(j,n){for(let i=0;i<n;i++)vlez(C.nepr('drobek',j.x,j.z,1),j,4.2)}
// úder lopatou do jámy s nepřáteli
function zasyp(j){
 const G=C.G,S=C.S,p=j.p.filter(e=>!e.dead),n=p.length,v=plno(j);if(!n)return;
 j.pryc=1;G.jamy=G.jamy.filter(q=>q!=j);
 for(const e of p){e.jam=null;e.sn=0;C.smrt(e,0,{pad:1,hrob:1,past:1})}
 S.rek({id:0},j.x,j.z,'hrob',{prazdny:1});S.ob=[...S.ob];G.h.sh.add(S.ob.at(-1));G.pohr=(G.pohr||0)+n;
 C.zar(min(60,8*v));C.hodM(j.x,j.z,n+(v>3?2:0));
 ruch('hrob');ruch('rakev');if(v>3)ruch('tajna');C.stopni(.05+.01*v);C.otres(.5+.1*v);
 C.kour(j.x,.5,j.z,14,1.3,hlina,6);C.skvrna(j.x,j.z,1.5,'#0c0808');C.svetlo(j.x,1.2,j.z,7,DUCH,.4);
 if(!C.sim)hazej(G,j.x,j.z,34,{v:2.4,vy:5,y:.2,s:1.3});
 for(let i=0;i<n;i++)C.fx({k:'duse',x:j.x+sin(i*2.4)*.6,z:j.z+cos(i*2.4)*.8,y:.2,t:.9,m:.9,s:p[i].s});
 // víc pohřbených najednou zvedne zem a srazí okolí, třeba do další jámy
 if(v>2){const r=2.6+.3*v;C.fx({k:'kruh',x:j.x,z:j.z,r0:.8,r1:r,t:.35,m:.35,c:DUCH});C.tlak(j.x,.5,j.z,.7);
  for(const e of[...G.foes])if(!e.dead&&!(e.sn>0)&&D(e,j)<r+e.r)C.zran(e,1.6*v*(1+.15*G.vi),atan2(e.x-j.x,e.z-j.z),13,{past:1})}
 C.ui.vzal(`Buried ${n}`,v>3);
}
// lopata: vrací true, když úder patřil jámě
function lopata(h,uv,ds){for(const j of[...C.G.jamy])if(j.p.length&&!h.sh.has(j)&&uv(j,D(j,h)-RJ,ds)){h.sh.add(j);zasyp(j)}}
// hrdina jámu obchází, úskokem ji přeskočí
function kraj(h,dt){if(h.sk>0)return;for(const j of C.G.jamy){const dx=h.x-j.x,dz=h.z-j.z,d=hypot(dx,dz)||.01,l=RJ+.3;if(d<l){const s=min(l-d,dt*14);const u=h.vx*dz-h.vz*dx>0?1:-1,k=max(0,-(h.vx*dx+h.vz*dz)/d)*.6*dt*u;h.x+=dx/d*s+dz/d*k;h.z+=dz/d*s-dx/d*k}}}
// dotyk: lopata si sama najde jámu s nepřáteli nebo hrob na dosah
function cil(h){const j=C.G.jamy.find(j=>j.p.length&&D(j,h)<3.5);return j||(C.G.foes.some(e=>!e.dead&&!(e.sn>0)&&D(e,h)<2.6)?null:C.S.blizko(h.x,h.z).find(o=>o.typ=='hrob'&&!o.prazdny&&D(o,h)<3.2))}
function krok(dw){
 const G=C.G,h=G.h;krokHlina(G,dw);
 for(const j of G.jamy){
  j.p=j.p.filter(e=>!e.dead);if(!j.p.length){j.t=0;continue}
  j.t-=dw;
  // čím méně času zbývá, tím výš se škrábou
  j.p.forEach((e,i)=>e.sn=1-min(.72,.32+.36*(1-j.t/j.m)+.05*sin(G.t*7+i*2)));
  if(j.t>0)continue;
  const a=atan2(h.x-j.x,h.z-j.z);j.p.forEach((e,i)=>{const u=a+(i-(j.p.length-1)/2)*.8;e.jam=null;e.jamN=G.t+3;e.sn0=1;e.sn=.4;e.x=j.x+sin(u)*(RJ+.75);e.z=j.z+cos(u)*(RJ+.75);C.S.srazka(e,min(.95,e.r))});
  j.p=[];ruch('hrob');C.kour(j.x,.4,j.z,8,.9,hlina,6);
 }
}
// hlína od rýče letí za hrdinu a do stran
function odhod(o){if(!C.sim)hazej(C.G,o.x,o.z,18,{v:3.2,vy:4.6,y:.3,s:.9})}
return{odhod,osad,otevri,chytni,vylez,lopata,kraj,cil,krok}}
// jáma s nepřáteli má zelený obrys, který se se zbývajícím časem stahuje
export function kresliJamy(C,sv,X,t,na){
 const{G,S}=C;let n=0;
 // podlaha se vyřízne u osmi nejbližších jam
 for(const j of G.jamy)if(n<8&&na(j.x,j.z,4))U.uJam.value[n++].set(j.x,j.z);U.uJamN.value=n;kresliHlinu(C,S,na);
 for(const j of G.jamy)if(na(j.x,j.z,4)){
  kresliJamu(C,S,j,sv);
  if(!j.p.length)continue;
  const z=max(0,j.t/j.m),q=1.65+1.1*z,b=z<.35?.65+.35*sin(t*22):.8;
  X.kruh.dej(j.x,.09,j.z,q,1,q,0,0,0,DUCH,b);X.kruh.dej(j.x,.08,j.z,1.6,1,1.6,0,0,0,DUCH,.45);sv.dej(j.x,j.z,4.4,DUCH,.55*b);
 }
}
