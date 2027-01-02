// Obraz síně, která se během souboje bosse mění: sloupy (celé, prasklé, padající), řetězy a hák, stěna, která se prohne, a světla zhaslá na příchod. Pravidla jsou v arena.js a reznik.js.
// Tvary jsou náhradní, než přijdou modely od ChatGPT (dokumentace/POZADAVKY_GRAFIKA.md). Sloup kreslí modelySveta.js pod jménem hrobSloup a hrobSloupP, soubor GLB téhož jména ho rovnou nahradí.
import{T,Kus,Dil,U}from'./jadro.js';import{leb}from'./stavby.js';import{MISTO}from'./mista.js';
const{sin,cos,abs,min,max,PI,hypot,exp,atan2,ceil}=Math;
const SV_=[1.45,1.42,1.36];// sloupy musí být shora čitelné i na nejnižší kvalitě
const K1='#8b8890',K2='#6f6c74',K3='#a19da2',K4='#57555d',ZE='#4a4a52',ZS='#77777f';
let sem=11;const R=()=>(sem=(sem*16807)%2147483647)/2147483647,j=v=>(R()-.5)*v;
// ---------- tvary ----------
function dolek(k){k.mat('kamen');k.kv(K4,[0,.16,0],[1.12,.16,1.12]);k.q(K2,[0,.44,0],[.98,.13,.98],0,0,0,.93);k.c(K3,.84,.96,.22,[0,.68,0],0,0,0,12)}
function drik(k,y0,y1){k.mat('kamen');k.c(K1,.7,.77,y1-y0,[0,(y0+y1)/2,0],0,0,0,12);for(let i=0;i<4;i++){const a=i*PI/2+PI/4;k.c(K3,.15,.17,y1-y0,[sin(a)*.74,(y0+y1)/2,cos(a)*.74],0,0,0,6)}}
const sloup=pr=>k=>{sem=11;k.hu*=.4;/* stojí jich osm a hrají i na telefonu */dolek(k);drik(k,.78,5.2);k.c(K3,.86,.8,.14,[0,2.08,0],0,0,0,12);for(let i=0;i<4;i++){const a=i*PI/2;leb(k,sin(a)*.76,1.8,cos(a)*.76,1.9,a)}k.mat('kamen');k.c(K3,1.0,.76,.5,[0,5.42,0],0,0,0,12);k.q(K2,[0,5.82,0],[1.1,.17,1.1]);k.kv(K1,[0,6.12,0],[.9,.15,.9]);
 if(pr){/* trhliny jdou šikmo kolem dříku, u paty chybí kus */k.mat('zeme');for(const[a0,y,s]of[[.2,1.0,1],[2.3,2.6,-1],[4.2,1.4,1],[5.4,3.2,-1]])for(let i=0;i<5;i++){const a=a0+i*.17*s,q=.775;k.kv('#0d0b0e',[sin(a)*q,y+i*.3+j(.08),cos(a)*q],[.045+R()*.03,.2,.07],[0,a,s*-.55+j(.3)])}k.mat('kamen');for(let i=0;i<9;i++){const a=R()*6.28,q=1.15+R()*.55;k.r([K1,K2,K4][i%3],[sin(a)*q,.1,cos(a)*q],[.12+R()*.16,.1+R()*.08,.12+R()*.12],0,0,0,0)}}};
export const SLOUPY_M={hrobSloup:sloup(0),hrobSloupP:sloup(1)};
// drobné věci síně; volá je svet.js, pahýl a buben kreslí jako ostatní předměty
export function arenaModely(sc,d){const m=(n,f,p,o={})=>{const k=new Kus({v:0});f(k);d[n]=new Dil(sc,k.hotovo(),p,o)};
 m('sloupPa',k=>{sem=23;dolek(k);drik(k,.78,1.35);for(let i=0;i<9;i++){const a=i*.7,q=.25+R()*.42;k.r([K1,K3,K2][i%3],[sin(a)*q,1.3+R()*.16,cos(a)*q],[.2+R()*.12,.12+R()*.24,.2+R()*.1],0,0,0,0)}k.mat('zeme').c('#141116',.5,.5,.05,[0,1.38,0],0,0,0,8)},6,{stavba:1});
 m('sloupBu',k=>{sem=31;k.mat('kamen');k.c(K1,.68,.7,1.35,[0,.62,0],[PI/2,0,0],0,0,12);for(let i=0;i<4;i++){const a=i*PI/2+PI/4;k.c(K3,.14,.15,1.3,[sin(a)*.68,.62+cos(a)*.68,0],[PI/2,0,0],0,0,6)}for(const s of[-1,1])for(let i=0;i<5;i++){const a=i*1.3+s;k.r([K2,K1,K4][i%3],[sin(a)*.34,.62+cos(a)*.34,s*.66],[.24,.24,.12+R()*.1],0,0,0,0)}for(let i=0;i<7;i++)k.r([K2,K4][i%2],[j(1.9),.08,j(1.9)],[.1+R()*.13,.08+R()*.06,.1+R()*.12],0,0,0,0)},16,{stavba:1});
 // čtyři oka řetězu podél osy Z, délka 1
 m('brRet',k=>{k.mat('kov');for(let i=0;i<4;i++)k.add(new T.TorusGeometry(.135,.05,4,8),i%2?ZS:ZE,[0,0,-.375+i*.25],i%2?[0,PI/2,0]:[PI/2,0,0],1,.85)},110,{bezStinu:1});
 m('brHak',k=>{k.mat('kov');k.t(ZS,.2,.075,[0,0,-.62],[PI/2,0,0],6.283,.85,0,10);k.h(ZS,[[0,0,-.42],[0,0,.1],[.06,0,.62],[.42,0,.86],[.72,0,.55],[.66,0,.18]],.1,.045,.85,0,12,6);k.c('#b9b3aa',0,.075,.34,[.63,0,.04],[-PI/2,0,0],.9,0,5);k.h(ZE,[[0,0,.05],[-.3,0,.3],[-.52,0,.12]],.07,.02,.85,0,6,5)},6)}
export function arenaObraz(C,{X,sv,ef}){const S=()=>C.S;let klic=null;
// řetěz mezi dvěma body s průvěsem, skutečné oko vedle oka
function retez(ax,ay,az,bx,by,bz,pr=0,z=1.25,vl=0){const D=S().d.brRet,l=hypot(bx-ax,by-ay,bz-az)+pr*.8,n=max(1,min(34,ceil(l/z)));let x=ax,y=ay,w=az;const px=(bz-az)/max(.1,l),pz=-(bx-ax)/max(.1,l);for(let i=1;i<=n;i++){const u=i/n,o=vl*sin(u*PI)*sin(u*9+C.cas0*34),X2=ax+(bx-ax)*u+px*o,Y2=max(.07,ay+(by-ay)*u-pr*sin(u*PI)),Z2=az+(bz-az)*u+pz*o,dx=X2-x,dy=Y2-y,dz=Z2-w,h=hypot(dx,dz),q=hypot(h,dy);D.dej((x+X2)/2,(y+Y2)/2,(w+Z2)/2,z*.92,-atan2(dy,h),atan2(dx,dz),0,z*.92,q*1.08);x=X2;y=Y2;w=Z2}}
const ruka=e=>[e.x+sin(e.a)*e.r*.8+cos(e.a)*1.1,3.1+(e.y||0),e.z+cos(e.a)*e.r*.8-sin(e.a)*1.1];
// omotaný kolem sloupu
const smycka=(x,z,y,r=1)=>{for(let n=0;n<2;n++)for(let i=0;i<6;i++){const a=i*PI/3,b=a+PI/3;retez(x+sin(a)*r,y+n*.34+i*.05,z+cos(a)*r,x+sin(b)*r,y+n*.34+i*.05+.05,z+cos(b)*r,0,1.05)}};
// úsečka, která zraňuje: řetěz kroužící kolem Řezníka
function cara(q){const n=q.nab>0;if(n){const u=.5+.5*sin(C.cas0*16);retez(q.ax,3.1,q.az,q.ax+(q.bx-q.ax)*.55,.35,q.az+(q.bz-q.az)*.55,.9,1.25,.12*u);S().d.brHak.dej(q.ax+(q.bx-q.ax)*.55,.2,q.az+(q.bz-q.az)*.55,1.5,0,atan2(q.bx-q.ax,q.bz-q.az),0)}else{retez(q.ax,2.4,q.az,q.bx,1.0,q.bz,.1,1.3,.1);S().d.brHak.dej(q.bx,1.0,q.bz,1.7,0,atan2(q.bx-q.ax,q.bz-q.az)+.5*(q.od?.sm||1),0);if(Math.random()<.5)C.kour(q.bx,.2,q.bz,1,.45,'#b8b0a4',2)}}
function hakE(e,t){const k=e.hk,D=S().d;if(!k||e.skr)return;const[x,y,z]=ruka(e);if(k.st=='sloup'){if(k.s&&k.s.st>1&&!k.obr&&!k.pad)return;const n=k.t%.5;retez(x,y,z,k.x+(x-k.x)/max(1,hypot(x-k.x,z-k.z)),1.9,k.z+(z-k.z)/max(1,hypot(x-k.x,z-k.z)),.25,1.25,k.t<.3?.25:.04+.1*max(0,.25-n));if(k.s?.st<2)smycka(k.x,k.z,1.6);return}
 const hy=k.st=='tah'?1.3:k.st=='zpet'?1.0:1.35,a=atan2(k.x-x,k.z-z);retez(x,y,z,k.x,hy,k.z,k.st=='let'?.35:k.st=='zpet'?.8:.1,1.25,k.st=='let'?.16:.05);D.brHak.dej(k.x,hy,k.z,1.7,0,a,k.st=='let'?k.t*14:0);if(k.st=='let')sv.dej(k.x,k.z,3.4,'#ffb060',.5)}
function kresli(dt,t,na){const G=C.G,s=S(),A=C.ar,U_=G.arU?.p===G.patro?G.arU:null,vi=(x,z)=>{const k=s.i(x/2|0,z/2|0);return s.plan?s.vis?.[k]>.03:!s.vid||s.vid[k]};
 // pod zavřenou střechou nejsou zvenku vidět
 if(!(s.plan?.strM!=null&&s.plan.st_<.02&&!C.fp))for(const q of s.sloupyB||[])if(q.st<3&&na(q.x,q.z,7)&&vi(q.x,q.z)){const n=q.st?'hrobSloupP':'hrobSloup';q.n=n;const pr=q.st<2?C.dom.zakryva(q,dt):1,u=q.st==2?max(0,q.t)/q.pad:0,tr=q.tr>0?sin(t*70)*.03*q.tr*3:0;C.ms.dej(n,q.x+tr,0,q.z,{a:q.st==2?q.a:0,rx:u*u*u*1.5+(q.st==2?.02*sin(t*50):0),rz:tr,pr,c:SV_});if(q.st==2&&u>0&&Math.random()<dt*40)C.kour(q.x,.4,q.z,2,.6,'#a59b8c',3);if(q.st==1&&Math.random()<dt*.5)C.kour(q.x+(Math.random()-.5),2+Math.random()*2,q.z+.7,1,.25,'#a59b8c',1)}
 if(U_){for(const r of U_.ret)if(na((r.ax+r.bx)/2,(r.az+r.bz)/2,9)){const k=r.k!=null&&r.k?.9:.12;retez(r.ax,.95,r.az,r.bx,k,r.bz,.16,1.25,(r.ot||0)*.5);if(k<.5)s.d.brHak.dej(r.bx,.14,r.bz,1.5,.4,atan2(r.bx-r.ax,r.bz-r.az),0);else for(let i=0;i<4;i++){const a=i*PI/2;retez(r.bx+sin(a)*.98,.95,r.bz+cos(a)*.98,r.bx+sin(a+PI/2)*.98,.95,r.bz+cos(a+PI/2)*.98,0,1.2)}}
  for(const[n,x,z,a]of U_.v)if(n=='hak'&&na(x,z,2)){s.d.brHak.dej(x,.12,z,1.7,0,a,0);let X0=x-sin(a)*1,Z0=z-cos(a)*1;for(let i=0;i<4;i++){const b=a+PI+.7*sin(i*1.9+1),X1=X0+sin(b)*1.05,Z1=Z0+cos(b)*1.05;retez(X0,.1,Z0,X1,.1,Z1);X0=X1;Z0=Z1}}}
 const b=G.boss;if(b?.hk&&!b.dead)hakE(b,t);
 // stěna se před průrazem prohýbá dovnitř: vlastní kusy zdi se posunou a mezi nimi se sype prach
 const p=b?.pr;if(p?.prichod&&p.st&&p.b&&p.t<p.uder){const Z=p.st.z-2;for(let i=-1;i<2;i++){const k=s.i(p.st.x/2+i|0,Z/2|0);s.bourano.add(k);const o=p.b*.17*(i?.6:1)+.35*exp(-(p.t-p.bT)*8);for(const w of(C.fp?s.zdiF:s.zdi))if((C.fp?w.x==p.st.x+i*2&&abs(w.z-Z)<1&&!w.a:w.i==k)&&s.d['z'+s.P+w.n])s.d['z'+s.P+w.n].dejB(w.x+i*.1*p.b,0,w.z+o,1,(w.a||0)+i*.05*p.b,C.fp?w.sy:1,w.c)}if(Math.random()<dt*26)C.kour(p.st.x+(Math.random()-.5)*4,1+Math.random()*4,p.st.z-.6,1,.4,'#a59b8c',2)}
}
// tma platí i pro hlavní světlo; volá se i na dvoře, ať si ho tam nikdo neodnese
function svetlo(){const s=S(),m=C.ar.tma();if(m>0||klic){const M=MISTO[s.P]?.klic;if(M){U.uKeyT.value.set(...M).multiplyScalar(1-.82*m);klic=m>0}}}
return{kresli,svetlo,cara,retez}}
