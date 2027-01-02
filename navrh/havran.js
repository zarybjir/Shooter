// Havran (větev Raven ve stromu, uzly 65 až 72): sedí na rameni a na povel hráče střemhlav zaútočí na zaměřeného nepřítele. Sám od sebe nikdy.
// Tady jsou jen pravidla a dráha letu, kreslí ho havranObraz.js. Relikvie Raven (letHavrana.js) je tentýž pták: klove sám dál a povel ho na chvíli převezme. Stav je v G.vr: {cd, cdM, l: letící ptáci}; prázdné l = sedí na rameni a dá se poslat.
// Pták: st vzlet (z ramene) → strem (střemhlav na cíl) → odlet (stoupá od cíle) → navrat (ke hrdinovi, krouží nad ním) → sed (dosedá). Mrchožrout má navíc hod (hostina u padlého).
import{sin,cos,atan2,hypot,min,max,PI,R,D,uh,abs,mira}from'./pomoc.js';import{ruch}from'./zvuk.js';
export const CDH=7,KROUZ=3.3;const ZV=1.3;
export function havran(C){
const um=k=>C.G.um[k]||0,sl=()=>mira('rel',C.G.vi)*(1+C.stat('sila')/200),
 st=()=>C.G.vr||(C.G.vr={cd:0,cdM:CDH,l:[],n:0}),jde=e=>e&&!e.dead&&!(e.sn>0)&&!(e.nehm>0)&&!e.klam&&!e.jam&&!e.mir;
// místo na levém rameni
const rameno=h=>{const a=h.a;return{x:h.x+cos(a)*.3*ZV-sin(a)*.1,y:(C.fp?1.5:1.72*ZV)+(h.y||0),z:h.z-sin(a)*.3*ZV-cos(a)*.1}};
// koho: zaměřený, jinak nejbližší ve směru, kam hrdina míří; přes překážky havran vidí, do neodkryté místnosti ne
function koho(h,krom){const G=C.G,S=C.S,c=C.zm?.cil;if(!krom&&jde(c)&&D(c,h)<17)return c;let b=null,q=1e9;for(const e of G.foes){if(!jde(e)||krom?.has(e))continue;const d=D(e,h);if(d>15)continue;const vi=S.vidi(h.x,h.z,e.x,e.z);if(!vi&&S.vid?.[S.i(e.x/2|0,e.z/2|0)]===0)continue;const v=d+(krom?0:abs(uh(atan2(e.x-h.x,e.z-h.z)-h.a))*4)+(vi?0:7);if(v<q){q=v;b=e}}return b}
const ptak=(o,c,hl)=>({x:o.x,y:o.y,z:o.z,vx:0,vy:0,vz:0,a:C.G.h.a,na:0,sk:0,st:'vzlet',t:0,T:.2,x0:o.x,y0:o.y,z0:o.z,c,hl,k:0,f:C.G.vr.n++%7});
const faze=(b,s,T=0)=>{b.st=s;b.t=0;b.T=T;b.x0=b.x;b.y0=b.y;b.z0=b.z};
const strem=b=>{const c=b.c;faze(b,'strem',max(.24,hypot(c.x-b.x,c.z-b.z)/(b.hl?21:19)))};
// kdo už jen krouží nad hrdinou nebo dosedá, dá se poslat rovnou ze vzduchu
const volny=()=>st().l.every(b=>['navrat','sed'].includes(b.st));
function posli(){const G=C.G,h=G.h,V=st();if(!um('h_let')||G.stav!='hra')return false;if(!G.boj||G.boj.kon)return false;if(!volny()||V.cd>0){ruch('prazdno');return false}
 const c=koho(h);if(!c){C.ui.vzal('No target in range');return false}
 V.cd=V.cdM=CDH*(um('m_rych')?.8:1);const ven=V.l[0];V.l=[ptak(ven?{x:ven.x,y:ven.y,z:ven.z}:G.up.havran&&G.hav?{x:G.hav.x,y:G.hav.y??2.48,z:G.hav.z}:rameno(h),c,1)];V.zab=0;ruch('havran');G.vrN=(G.vrN||0)+1;C.kr.dov('havran');
 if(um('kl_hej')){const u=new Set([c]);for(let i=0;i<5;i++){let e=koho(h,u);if(e)u.add(e);else e=[...u][i%u.size];const a=i*2*PI/5+R()*.8,b=ptak({x:h.x+sin(a)*7,y:6.5+R()*1.5,z:h.z+cos(a)*7},e,0);b.T=.12+i*.07;b.a=a+PI;V.l.push(b)}}
 return true}
// zásah: rána a účinek podle větve
function udar(b){const G=C.G,c=b.c,a=atan2(c.x-b.x0,c.z-b.z0),n=b.hl?1:.5;if(!jde(c))return;
 const nap=c.st=='nap';c.haT=G.t+3;C.zran(c,9*n*sl()*(b.k?.7:1),a,b.hl?6:3,{past:1});ruch('havranU',c);
 if(!C.sim)C.hao?.zasah(b,c,a);
 if(c.dead)return;
 if(um('h_oci')){const T=(c.boss?1.2:3)*(b.hl?1:.5);c.slep=max(c.slep||0,G.t+T);if(!c.boss&&(nap||c.mala)&&!['lihen','varhanik'].includes(c.k)){c.st='omr';c.t=.5}}
 if(um('h_trh')){c.htr=G.t+5;c.htd=max(c.htd||0,1.3*n*sl())}}
// padl nepřítel: místo pro hostinu a odměna za dotaženou ránu
function padl(e){const G=C.G,V=G.vr;if(!um('h_let'))return;(G.vrM||(G.vrM=[])).push({x:e.x,z:e.z,t:G.t});if(G.vrM.length>12)G.vrM.shift();
 if(V&&um('h_rych')&&e.haT>G.t&&V.cd>0){V.cd=0;if(!V.zab){V.zab=1;ruch('havran')}}}
function krok(I,dh,dw){const G=C.G,h=G.h;if(!um('h_let')){if(G.vr)G.vr.l=[];return}const V=st();V.cd=max(0,V.cd-dh);
 if(I.havran)posli();
 // rozedraná rána krvácí po půl vteřinách
 for(const e of G.foes)if(e.htr>G.t&&!e.dead&&(e.htT=(e.htT||0)-dw)<=0){e.htT=.5;C.zran(e,e.htd*.5,0,0,{past:1,tik:1});if(!C.sim&&!e.dead)C.hao?.krev(e)}
 if(!V.l.length)return;const klid=!G.boj||G.boj.kon;
 for(const b of V.l){b.t+=dh;const ox=b.x,oy=b.y,oz=b.z;
  // skok hrdiny na jiné místo (schody, vedlejší patro): havran letí s ním
  if(hypot(b.x-h.x,b.z-h.z)>24){if(!b.hl){b.pryc=1;continue}const r=rameno(h);b.x=r.x;b.y=r.y+2;b.z=r.z;b.vx=b.vy=b.vz=0;faze(b,'navrat')}
  if(b.st=='vzlet'){if(b.hl){const q=min(1,b.t/b.T);b.y=b.y0+(C.fp?.3:1.5)*q*(2-q);b.x=b.x0+sin(h.a)*.5*q;b.z=b.z0+cos(h.a)*.5*q}if(b.t>=b.T)strem(b)}
  else if(b.st=='strem'){if(!jde(b.c)){const q=b.hl||b.k<1?C.cilOd(b.x,b.z,7):null;if(q){b.c=q;strem(b)}else faze(b,'navrat')}else{const c=b.c,q=min(1,b.t/b.T),s=q*q*(1.6-.6*q),y=c.boss?1.7:c.mala?.5:1.25;b.x=b.x0+(c.x-b.x0)*s;b.z=b.z0+(c.z-b.z0)*s;b.y=b.y0+(y-b.y0)*q*q+sin(q*PI)*.55;
    if(q>=1){udar(b);b.k++;const u=atan2(c.x-b.x0,c.z-b.z0);b.vx=sin(u)*9;b.vz=cos(u)*9;b.vy=7;faze(b,'odlet',.34)}}}
  else if(b.st=='odlet'){const q=Math.exp(-2.4*dh);b.vx*=q;b.vz*=q;b.vy+=(3-b.vy)*min(1,dh*4);b.x+=b.vx*dh;b.y+=b.vy*dh;b.z+=b.vz*dh;if(b.t>=b.T){let d=null;if(b.hl&&um('h_dva')&&b.k<2&&!klid){let q=7;for(const e of G.foes)if(jde(e)&&e!=b.c){const l=D(e,b);if(l<q){q=l;d=e}}}if(d){b.c=d;strem(b)}else{const m=b.hl&&um('h_mrc')&&(G.vrM||[]).filter(m=>G.t-m.t<8&&hypot(m.x-b.x,m.z-b.z)<9).sort((p,q)=>hypot(p.x-b.x,p.z-b.z)-hypot(q.x-b.x,q.z-b.z))[0];if(m){G.vrM=G.vrM.filter(q=>q!=m);b.m=m;faze(b,'hod',.3)}else faze(b,'navrat')}}}
  else if(b.st=='hod'){const q=min(1,b.t/b.T),s=q*(2-q);b.x=b.x0+(b.m.x-b.x0)*s;b.z=b.z0+(b.m.z-b.z0)*s;b.y=b.y0+(.25-b.y0)*q*q;if(b.t>=b.T+.55){C.vy.vrat(30);G.vrJ=(G.vrJ||0)+1;if(G.vrJ%3==0)C.lec(1);C.fx({k:'duse',x:b.x,z:b.z,y:.2,t:.6,m:.6,s:.7});ruch('leci');b.vy=6;faze(b,'navrat')}}
  else if(b.st=='navrat'){// krouží nad hrdinou, dokud není zase připravený
   if(!b.hl){b.vy+=(6-b.vy)*min(1,dh*3);const u=atan2(b.x-h.x,b.z-h.z);b.vx+=(sin(u)*13-b.vx)*min(1,dh*3);b.vz+=(cos(u)*13-b.vz)*min(1,dh*3);if(b.t>1.1)b.pryc=1}
   else{const u=G.cas*2.1,tx=h.x+sin(u)*2.3,tz=h.z+cos(u)*2.3,l=hypot(tx-b.x,tz-b.z),v=min(l*4.5,15),q=min(1,dh*7);b.vx+=((tx-b.x)/(l||1)*v-b.vx)*q;b.vz+=((tz-b.z)/(l||1)*v-b.vz)*q;b.vy+=(max(-6,min(6,(KROUZ-b.y)*4))-b.vy)*q;if(b.ko&&hypot(b.x-h.x,b.z-h.z)<3){C.hodM(h.x,h.z,b.ko);ruch('mince');b.ko=0}if(G.up.havran&&b.t>.25){/* má i relikvii: dál klove sám */Object.assign(G.hav||(G.hav={}),{x:b.x,y:b.y,z:b.z,a:b.a,cd:.8,let:1,ponor:0});b.pryc=1}else if((V.cd<=.3||klid)&&hypot(b.x-h.x,b.z-h.z)<3.4)faze(b,'sed',.3)}
   b.x+=b.vx*dh;b.y+=b.vy*dh;b.z+=b.vz*dh}
  else if(b.st=='sed'){const r=rameno(h),q=min(1,b.t/b.T),s=q*q*(3-2*q);b.x=b.x0+(r.x-b.x0)*s;b.y=b.y0+(r.y-b.y0)*s+sin(q*PI)*.25;b.z=b.z0+(r.z-b.z0)*s;if(q>=1){b.pryc=1;if(klid)V.cd=0;if(!C.sim)C.hao?.dosed(r)}}
  // zloděj: cestou bere nepřátelům střely ze vzduchu, za každou přinese minci
  if(b.hl&&um('h_kra')&&!b.pryc&&(b.ko||0)<4&&G.kul.length){const k=G.kul.find(k=>k.r<.75&&!k.ukr&&hypot(k.x-b.x,k.z-b.z)<1.9);if(k){G.kul=G.kul.filter(q=>q!=k);b.ko=(b.ko||0)+1;if(!C.sim)C.hao?.kradez(k)}}
  // natočení podle skutečného pohybu
  if(dh>0){const vx=(b.x-ox)/dh,vy=(b.y-oy)/dh,vz=(b.z-oz)/dh,v=hypot(vx,vz);if(v>.6){const d=uh(atan2(vx,vz)-b.a),q=min(1,dh*(b.st=='strem'?16:9));b.a+=d*q;b.sk+=(max(-.9,min(.9,-d*1.4))-b.sk)*min(1,dh*8)}b.na+=(atan2(-vy,max(v,1.5))-b.na)*min(1,dh*12)}}
 V.l=V.l.filter(b=>!b.pryc)}
// pro ukazatel: připravenost 0 (právě letěl) až 1, co je za stav
const ma=()=>!!um('h_let'),leti=()=>!!C.G.vr?.l.length,cd=()=>{const V=C.G.vr;return V&&(V.cd>0||!volny())?max(.02,V.cd/V.cdM):0};
return{krok,volny,posli,padl,ma,leti,cd,zbyva:()=>C.G.vr?.cd||0}}
