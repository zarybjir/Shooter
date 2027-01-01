// Čtyři skutečně průchozí brány. Šířka pilíře odpovídá jednomu políčku mapy.
import {Kus,Dil} from './jadro.js';import{MISTO}from'./mista.js';
const {sin,cos,PI}=Math,sv='#aca291',tm='#696368',zl='#a7874c',oc='#36343a';
export const brany=[[0,-9,0],[0,9,PI],[15,0,-PI/2],[-15,0,PI/2]];
export function zaklady(t,w,cx,cz){
 const pilire=new Set;
 for(const [x,z,r] of brany)for(const s of [-5,5]){
  const i=Math.floor((cz+z-s*sin(r))/2)*w+Math.floor((cx+x+s*cos(r))/2);
  t[i]=6;pilire.add(i);
 }
 return pilire;
}
function pilir(k){
 k.mat('zdivo').q(tm,[0,.21,0],[1,.21,1]);
 k.q('#847d79',[0,1.56,0],[.74,1.2,.74]);
 for(const [y,r,d] of [[.44,.95,.08],[.57,.82,.055],[2.65,.84,.065],[2.81,.95,.1]])
  k.mat('kamen').q(sv,[0,y,0],[r,d,r]);
 for(const s of [-1,1])for(const t of [-1,1]){
  const x=.704*s,z=.704*t;
  k.c(sv,.153,.17,2.1,[x,1.59,z],0,0,0,7);
  for(const y of [.65,2.52])k.c(tm,.212,.226,.14,[x,y,z],0,0,0,7);
 }
 for(const s of [-1,1]){
  k.znak=2;
  k.q('#aeada4',[0,1.577,s*.758],[.51,.91,.036]);k.znak=0;
  for(const t of [-1,1])k.q(sv,[t*.507,1.58,s*.81],[.032,.94,.045]);
  for(let i=0;i<5;i++){
   const h=.14+.26*(.5+.5*cos(i*7.9)),x=(i-2)*.178,z=s*.91;
   k.mat('kost').c('#ecce98',.048,.058,h,[x,.525+h*.5,z],0,0,0,5);
   k.b('#ffbd56',[x,.6+h,z],[.033,.084,.031],0,0,1,2);
  }
  k.mat('kamen');
 }
}
function vrchol(k){
 k.mat('zdivo').q('#847f7e',[0,4.87,0],[.67,2,.67]);
 for(const y of [2.98,4.27,5.93,6.18,6.9])k.mat('kamen').q(sv,[0,y,0],[.87,.074,.87]);
 for(const s of [-1,1])for(const t of [-1,1]){
  const x=.675*s,z=.675*t;
  k.c(sv,.106,.157,4.1,[x,4.94,z],0,0,0,6);
  k.q(tm,[x,7.44,z],[.143,.47,.143]);
  k.c(sv,.0,.235,1.41,[x,8.48,z],0,0,0,5);
  for(let i=0;i<3;i++)k.c(sv,.15,.197,.09,[x,7.64+.29*i,z],0,0,0,5);
 }
 k.mat('strecha').c('#514e56',.016,.944,3.8,[0,8.94,0],[0,.785,0],0,0,4);
 k.mat('kov').q(oc,[0,10.96,0],[.038,.55,.038]).q(zl,[0,11.18,0],[.253,.043,.045]);
 for(const s of [-1,1]){
  k.mat('kov').q(zl,[0,5.83,.931*s],[.855,.032,.032]);
  k.mat('latka');k.znak=4;
  k.pl('#a51b26',(u,v)=>[(u-.5)*1.22,5.79-v*(2.91-.33*Math.abs(2*u-1)+.086*cos(41*u)),s*(.95+.061*sin(u*15+v*3)+.21*v*v)],24,14);
  k.znak=0;
 }
}
function klenba(k){
 // Oblouk z jednotlivých klenáků se střídáním hloubky a s vnitřním žebrem.
 for(const s of [-1,1]){
  const bod=(t,r,z)=>[s*((8.3+r)*cos(t*1.03)-4.28),3.12+(5.45+r)*sin(t*1.03),z];
  k.mat('kamen');
  for(let i=0;i<15;i++){
   const a=(i+.018)/15,b=(i+.982)/15;
   const body=[bod(a,0,0),bod(a,.77,0),bod(b,.77,0),bod(b,0,0)].map(p=>p.slice(0,2));
   k.e([sv,'#918781','#a29483'][i%3],body,1.04+.04*sin(i*11),[0,0,-.52]);
  }
  for(const z of [-.56,.56])for(const r of [.03,.68])
   k.h(tm,Array.from({length:17},(_,i)=>bod(i/16,r,z)),.091,.089,0,0,18,4);
  for(let i=0;i<7;i++){
   const [x,y]=bod((i+.5)/8,.72,0),h=1.77-.18*i;
   k.c(sv,.002,.148,h,[x,y+h/2,0],0,0,0,5);
   k.q(tm,[x,y+.06,0],[.149,.124,.197]);
  }
  k.mat('kov').h(oc,[[s*3.94,4.15,0],[s*3.22,4.82,0],[s*2.39,5.46,0],[s*1.03,7.28,0]],.039,.044,1,0,12,4);
  for(let i=0;i<6;i++)k.t(zl,.084,.016,[s*3.19,4.77-i*.124,0],[0,i%2*1.25,0],6.283,1,0,7);
  k.c(oc,.186,.103,.15,[s*3.19,3.77,0],0,1,0,6);
  for(let j=0;j<6;j++){
   const a=j*PI/3;
   k.c(zl,.013,.024,.33,[s*3.19+sin(a)*.142,3.98,cos(a)*.142],0,1,0,5);
  }
  k.c(oc,.09,.204,.123,[s*3.19,4.17,0],0,1,0,6);
  k.c('#66e9fa',.128,.128,.26,[s*3.19,3.96,0],0,0,1,6);
 }
 k.mat('kamen').t(tm,1.03,.168,[0,6.85,0],0,6.283,0,0,32);
 k.mat('sklo');k.znak=3;
 k.pl('#997077',(u,v)=>[v*cos(u*2*PI),6.85+v*sin(u*2*PI),0],56,4);
 k.znak=0;
 for(const s of [-1,1])k.mat('kov').t(zl,.93,.039,[0,6.85,s*.113],0,6.283,1,0,32);
}
// Kameny v úpatí zdí, prasklé desky, úzké čepele suché trávy.
function sut(k){
 let seed=903;const r=()=>((seed=seed*16807%2147483647)/2147483647);
 for(let i=0;i<14;i++){
  const w=.04+r()**3*.25;
  k.mat('kamen').r(i%2?tm:sv,[r()*1.84-.92,.012,r()*.51],[w,w*.54,w*.74],[r(),r(),r()],0,0,0,.33);
 }
 for(let i=0;i<38;i++){
  const x=r()*1.8-.9,z=r()*.34,h=.12+r()**2*.46,dx=(r()-.5)*.51;
  k.mat('rostl').pl(i%2?'#766744':'#485137',(u,v)=>[x+dx*v*v+(u-.5)*.038*(1-v),v*h,z+v*.12],2,2);
 }
}
export function ambit(sc,d){
 for(const [n,f,m] of [['patka',pilir,8],['vezBrany',vrchol,8],['oblouk',klenba,4],['sut',sut,104],['venec',venec,1],['housti',housti,132],['zvonice',zvonice,40],['koruna',koruna,8]]){
  const k=new Kus({v:0,hu:.85});f(k);d[n]=new Dil(sc,k.hotovo(),m,{stavba:true,bezStinu:n=='sut'||n=='housti'});
 }
}
export function nadvori(S,fp,nb,sv,t,spr){
 const {cx,cz}=S.K,d=S.d;
 for(const [a,b,r] of brany){
  const X=cx+a,Z=cz+b;
  if(!nb(X,Z,9))continue;
  if(fp){
   d.oblouk.dej(X,0,Z,1,0,r);
   spr.dej(X,6.85,Z,2.4,0,14,'#5794ec',.13,1);
   for(const j of [-3.19,3.19]){
    const ax=X+j*cos(r),az=Z-j*sin(r);
    spr.dej(ax,3.97,az,1.41,0,14,'#41e4ff',.23+.05*cos(t*2+j),1);
    sv.dej(ax,az,4.65,'#37c4e7',.47,3.95);
   }
  }
  for(let i=0;i<13;i++){
   const u=(i*.618+t*.061)%1,w=i*29.31+i*i*.78+t*.52,px=X+3.68*cos(w),pz=Z+2.32*sin(w);
   spr.dej(px,.14+u*2.66,pz,.042+.076*u,w,14,'#7bf3ec',.61*sin(PI*u),1);
  }
  for(const s of [-1,1]){
   const x=X+s*5*cos(r),z=Z-s*5*sin(r);
   d.patka.dej(x,0,z,1,0,r);
   if(fp)d.vezBrany.dej(x,0,z,1,0,r);else d.koruna.dej(x,0,z);
   for(const j of [-1,1]){
    d.sut.dej(x,0,z+j*1.01,1,0,j>0?0:PI);
    sv.dej(x+j*sin(r)*1.12,z+j*cos(r)*1.12,3.75,'#ff8530',.87+.09*sin(t*7+x),.93);
   }
  }
 }
}

// Místní generátor nemění náhodné pořadí vln ani kořisti.
function nahoda(z){return ()=>((z=z*16807%2147483647)/2147483647)}
function venec(k){
 const r=nahoda(752);
 for(let i=0;i<64;i++){
  const a=2*PI*i/64,b=a+PI/64;
  const h=.025+r()*.053;
  k.mat('kamen').q(i%3?'#747579':'#aca492',[6.56*sin(b),-.043,6.56*cos(b)],[.306,h+.041,.216],[r()*.085,b,r()*.118-.059]);
  if(i%3==0)k.mat('kov').q(zl,[6.56*sin(b),h+.009,6.56*cos(b)],[.091,.011,.09],[0,b+.785,0],1);
  if(i%5==1)continue;
  const t=a+.012;
  for(let n=0;n<6;n++){
   const x=(6.79+r()*.49)*sin(t),z=(6.79+r()*.49)*cos(t);
   const v=.03+r()**3*.114;
   k.mat('kamen').r(n%2?tm:'#9a9280',[x,0,z],[v,v*.78,v*.83],[r(),r(),r()],0,0,0,.24);
  }
 }
}
function housti(k){
 const r=nahoda(9031);
 for(let i=0;i<9;i++){
  const x=r()*1.5-.75,z=r()-.5;
  for(let l=0;l<9;l++){
   const a=r()*PI*2,w=.02+r()*.046,h=.08+r()*.44;
   k.mat('rostl').pl(['#80906d','#9e865d','#666a41','#544331'][l%4],(u,v)=>{
    const d=h*(v*v*.85+.16),b=(u-.5)*w*(1.-v);
    return [x+d*cos(a)-b*sin(a),h*v*(1-.29*v),z+d*sin(a)+b*cos(a)];
   },2,3);
  }
  if(i%3==1)k.mat('kamen').r(tm,[x,-.013,z],[.227,.14,.19],[r(),r(),r()],0,0,0,.38);
 }
}
// Nad zdmi vyrůstají opěráky a věže s prořezanou zvonicí.
function zvonice(k){
 k.mat('zdivo').q('#78777a',[0,3.01,0],[.74,2.1,.74]);
 for(const y of [2.67,4.76,5.04,7.23]){
  k.mat('kamen').q(sv,[0,y,0],[.87,.07,.87]);
  k.q(tm,[0,y-.126,0],[.795,.062,.795]);
 }
 for(const s of [-1,1])for(const j of [-1,1]){
  const x=s*.651,z=j*.651;
  k.mat('zdivo').q('#82776d',[x,4.64,z],[.117,2.62,.117]);
  k.c(sv,.02,.203,1.67,[x,8.064,z],0,0,0,6);
  for(const y of [5.26,6.66,7.42])k.q(sv,[x,y,z],[.16,.07,.16]);
  for(let i=0;i<2;i++){
   const p=(a,b)=>i?[x,b,a*j]:[s*a,b,z];
   k.h(sv,[p(.651,6.26),p(.537,6.57),p(.301,6.91),p(0,7.13)],.092,.07,0,0,5,4);
   k.mat('kov').q(oc,p(.317,3.71),i?[.039,.685,.14]:[.14,.685,.039],0,1);
   k.mat('sklo').q('#d58942',i?[x*1.164,3.71,.317*j]:[s*.317,3.71,z*1.164],i?[.019,.574,.068]:[.068,.574,.019],0,0,.55);
   k.mat('kamen');
  }
 }
 k.mat('kov').c(zl,.116,.425,.65,[0,6.13,0],0,1,0,9);
 k.c(oc,.034,.034,.77,[0,6.802,0],0,1,0,5);
 k.mat('strecha').c('#494955',0,1.19,3.55,[0,9.066,0],[0,PI/4,0],0,0,4);
 k.mat('kov').q(oc,[0,10.94,0],[.044,.54,.044]).q(zl,[0,11.06,0],[.26,.04,.05]);
}
function koruna(k){
 k.mat('kamen').c('#91877a',.73,.866,.24,[0,3.02,0],0,0,0,8);
 k.mat('kov').t(zl,.603,.049,[0,3.17,0],[PI*.5,0,0],6.283,1,0,15);
 k.mat('sklo').c('#73c3d1',.018,.296,.459,[0,3.381,0],0,0,.5,6);
 for(let i=0;i<8;i++){
  const x=sin(i*PI*.25)*.613,z=cos(i*PI*.25)*.613;
  k.mat('kov').c(zl,.003,.097,i%2?.436:.283,[x,3.281,z],0,1,0,5);
 }
}
export function okoli(S,fp,nb,cx,cz){
 const d=S.d;
 if(!S.kb&&nb(S.K.cx,S.K.cz,8))d.venec.dej(S.K.cx,0,S.K.cz);
 const x0=Math.floor(cx/2),z0=Math.floor(cz/2),r=fp?16:12;
 for(let j=z0-r;j<=z0+r;j++)for(let i=x0-r;i<=x0+r;i++){
  const n=S.dl(i,j),v=((i*1163+j*2789+i*j*109)%997)/997,x=i*2+1,z=j*2+1;
  if(!n||!nb(x,z,3))continue;
  // na hrobech a kolem jam tráva neroste
  if(n==1&&S.hrobM?.some(o=>Math.abs(o.x-x)<2.4&&Math.abs(o.z-z)<3))continue;
  if(n==6&&fp&&v<.162&&!S.pilire.has(S.i(i,j))&&!S.opory.has(S.i(i,j))&&!S.schranky.has(S.i(i,j))){
   d.zvonice.dej(x,0,z,1,0,0,0,.78+v*3,1);
  }
  if(n!=1||!S.kb&&Math.hypot(x-93,z-31)<11)continue;
  const a=Math.hypot(x-S.K.cx,z-S.K.cz);
  if(!S.kb&&a<6.45)continue;
  if(!S.kb&&a<8.7&&v<.65||v<.064*(MISTO[S.P]?.trsy??1)||v<(S.plan?.16:.27)&&S.P==0&&S.tem[S.i(i,j)]==1)
   d.housti.dej(x,0,z,.54+v,0,i+j,0,fp?1:.64,.84);
 }
}
