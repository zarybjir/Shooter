// Způsob pohybu nepřátel (pravidla): rozběh a brzdění podle váhy, plížení před prvním útokem, trhavý běh, kroužení, skoky obloukem a přeskok nízké hráze.
// Rozhodování a útoky jsou v nepratele.js, tady se jen upraví rychlost a výška. Předzvěsti se nezkracují.
import{sin,cos,abs,min,max,hypot,PI,R,uh,cl}from'./pomoc.js';import{ruch}from'./zvuk.js';import{dup}from'./kroky.js';
// jak rychle se druh rozběhne a otočí (1/s); 16 je skoro hned, 3 je vozka
export const VAHA={krysa:15,drobek:10,pes:7.5,kostra:9,netopyr:6.5,nafouk:5,strel:9,doktor:5,mnich:5,zvonik:3.6,pavouk:12,duch:4.5,reznik:4.5,rakvar:4,jezdec:5,mimik:6,rybar:7,plavec:8,solna:6,havir:5,topic:4.5,odlitek:7,potap:3.6,zenich:8,nevesta:5,novic:8,vazac:9,svicnik:5};
// výška skoku při útoku
const SKOK={pes:.95,krysa:.6,plavec:.5};
// kdo se k hrdinovi plíží, dokud ho nenapadl: podíl rychlosti a nejdelší doba
const PLIZ={drobek:[.5,1.9],krysa:[.55,1.1],pes:[.45,1.8],kostra:[.5,1.5],strel:[.6,1.2],vazac:[.5,2],plavec:[.55,1.6],novic:[.65,1.2]};
// kdo přeskočí nízkou hráz (dlaždice 9)
const PRES=new Set(['drobek','krysa','pes','kostra','plavec','vazac','pavouk']);
export function chovani(C){
const prach=(e,n=5,s=.5)=>{if(!C.sim)C.kour(e.x,.12,e.z,n,s,['#8a8074','#5d564d'],4)};
dup.f=(x,z,t,e)=>{if(C.sim||hypot(x-C.G.h.x,z-C.G.h.z)>16)return;C.kour(x,.08,z,e.boss?4:2,t*.62,['#8a8074','#5d564d'],1.6+t)};
// přeskok: za hrází musí být podlaha bez překážky, po celé dráze nesmí být zeď
function preskoc(e,a,d){const S=C.S,dl=(x,z)=>S.dl(x/2|0,z/2|0);for(const u of[0,.45,-.45]){const b=a+u,X=sin(b),Z=cos(b);let hr=0,cil=0;for(let l=.5;l<4.6;l+=.25){const q=dl(e.x+X*l,e.z+Z*l);if(q==9){if(l>1.9&&!hr)return false;hr=l}else if(q==1||q==2){if(hr&&l>hr+.8){cil=l;break}}else break}
  if(!cil||cil>d+1.5)continue;const x=e.x+X*cil,z=e.z+Z*cil;if(S.pev(x,z)||S.blizko(x,z).some(o=>!o.plo&&hypot(o.x-x,o.z-z)<o.r+.6)||C.G.jamy?.some(j=>hypot(j.x-x,j.z-z)<2))continue;
  e.st='pres';e.pr=1;e.t=e.nt=.3+cil*.075;e.x0=e.x;e.z0=e.z;e.tx=x;e.tz=z;e.a=b;e.vx=e.vz=0;prach(e,3,.35);if(!C.sim)ruch('uskok',e);return true}return false}
// let přes hráz: vrátí pravdu, dokud letí
function let_(e,dt){if(e.st!='pres')return false;const p=1-max(0,e.t)/e.nt;e.vx=(e.tx-e.x0)/e.nt;e.vz=(e.tz-e.z0)/e.nt;e.wx=e.vx;e.wz=e.vz;e.y=sin(p*PI)*1.15;if(e.t<=0){e.x=e.tx;e.z=e.tz;e.y=0;e.vx*=.3;e.vz*=.3;e.wx=e.wz=0;e.st='jde';e.t=max(.25,e.t+.25);prach(e,6,.55)}return true}
// úprava po rozhodnutí umělé inteligence
function styl(e,dt,d,a,c,pred){const G=C.G,k=e.k;
 // skok: oblouk po dobu útoku, dopad s prachem a doklouznutím
 const h=SKOK[k];if(e.st=='utok'){if(pred!='utok')e.ud=max(.05,e.t);if(h){e.y=sin(cl(1-e.t/e.ud,0,1)*PI)*h}}
 else if(pred=='utok'&&(h||k=='drobek')&&e.st!='drz'){prach(e,e.mala?3:6,e.mala?.35:.55);e.vx*=.5;e.vz*=.5}
 if(k=='netopyr'){let y=1.5+sin(e.f*.35)*.18;if(e.st=='nap')y=1.6+.95*min(1,1.5*(1-e.t/e.nt));else if(e.st=='utok')y=.85+min(1.5,max(0,d-.6)*.42);e.yv=(e.yv??y)+(y-(e.yv??y))*min(1,dt*(e.st=='utok'?16:7));e.y=e.yv;if(e.st=='nap'){/* před střemhlavým letem couvne a nabere výšku */const q=1.5*(1-min(1,2*(1-e.t/e.nt)));e.wx-=sin(e.a)*q;e.wz-=cos(e.a)*q}return}
 // zvoník se před úderem nadhodí a dopadne přesně, když vyjde vlna
 if(k=='zvonik'){if(e.st=='nap'&&e.ut!='noty'){const q=.34;e.y=e.t<q?sin((1-max(0,e.t)/q)*PI)*.62:0}else{if(pred=='nap'&&e.ut!='noty'&&e.y>=0){prach(e,8,.7)}e.y=0}}
 if(e.st!='jde'||e.boss)return;
 // plížení: houf, který si hrdiny právě všiml, se sune nízko a pomalu, pak se rozběhne
 const P=PLIZ[k];if(P){if(G.t-(e.pliP??-9)>1.5&&!e.roz)e.pliT=null;e.pliP=G.t;if(e.pliT==null){e.pliT=d>5.2?P[1]*(.55+.45*R()):0;e.pliH=e.hp}
  if(e.pliT>0){e.pliT-=dt;/* pod palbou se neplíží */if(G.moje.length&&d<13)e.pliT=min(e.pliT,.2);if(d<4.4||e.hp<e.pliH-.01||c.vi&&G.t-(G.utT??-9)<.3&&d<7||e.zur>G.t)e.pliT=0;if(e.pliT>0){e.pli=1;e.wx*=P[0];e.wz*=P[0];e.t=max(e.t,.12);return}e.roz=.9}}
 e.pli=0;if(e.roz>0){e.roz-=dt;e.wx*=1.3;e.wz*=1.3;return}
 const w=hypot(e.wx,e.wz);if(w<.2)return;
 let m=1;const f=(e.cyk=(e.cyk??R()*3)+dt);
 if(k=='krysa'){/* přískoky: kus proběhne a strne; dál od hrdiny se drží zdi */const q=f%.58;m=q<.4?1.38:.12;if(d>6.5&&q<.4){const S=C.S,b=Math.atan2(e.wx,e.wz);for(const s of[1,-1]){const X=sin(b+s*PI/2),Z=cos(b+s*PI/2);if(S.pev(e.x+X*2.2,e.z+Z*2.2)&&!S.pev(e.x+X*1.1,e.z+Z*1.1)){e.wx+=X*w*.35;e.wz+=Z*w*.35;break}}}}
 else if(k=='drobek'){const q=f%.95;m=d>2.6?q<.7?1.2:.35:1}
 else if(k=='kostra'){/* přešlapování šermíře: krok vpřed, krok zpět, chvilku počká */if(d<6.2){const q=sin(f*5.2);m=.62+.62*max(0,q);const r=sin(f*2.1)*1.3;e.wx+=sin(a)*r;e.wz+=cos(a)*r}}
 else if(k=='pavouk'){m=f%.52<.34?1.4:.15}
 else if(k=='mnich'){/* šourá se, občas se najednou rozběhne */const q=f%4.6;m=q>3.7?2.1:.72;e.beh_=q>3.7?1:0}
 else if(k=='zvonik')m=.8+.4*abs(sin(f*2.6));
 else if(k=='doktor')m=.75+.5*max(0,sin(f*6.3));
 e.wx*=m;e.wz*=m;
 if(PRES.has(k)&&(e.prT=(e.prT??R()*.3)-dt)<=0){e.prT=.25;if(d>2.6&&!e.su&&e.vi)preskoc(e,a,d)}}
// kdo přišel o skok uprostřed letu (omráčení, mráz), spadne na zem
function pad(e,dt){if(e.y>0&&(SKOK[e.k]||e.pr||e.k=='zvonik'&&e.st!='nap')&&!['utok','pres','drz','let'].includes(e.st)){e.y=max(0,e.y-9*dt);if(!e.y)e.pr=0}}
return{styl,let_,pad,prach}}
