// Řezník (brez), boss Krypt: příchod, tři fáze, hák na řetězu a konec. Fáze, váhy a tempo jsou data v bossFaze.js, sloupy, řetězy a světla dělá arena.js, proměnu do druhého modelu a masku promena.js, obraz arenaObraz.js.
// I. loví: sekáček, hák, rozběh. Hák uvízne ve sloupu a naštípne ho. II. bourá: naštípnutý sloup, za který ho hráč naláká, spadne na něj; po zemi zůstávají napnuté řetězy, přes které sám upadne.
// III. bez klece: rychlejší, útoky navazují ve třech známých pořadích a po každém zůstane déle odkrytý. Maska vrácená lopatou mu zavře hubu.
import{abs,sin,cos,atan2,hypot,PI,min,max,R,cl,uh,D}from'./pomoc.js';import{ruch}from'./zvuk.js';import{ul,uloz}from'./ulozeni.js';
import{PRICHOD,zaloz,prechod,dal,vyber,rada,faze}from'./bossFaze.js';
// hák: rychlost letu, dosah, poloměr, jak dlouho před hodem už nemění směr
export const SMYK=7.9;// dosah řetězu, když s ním točí dokola
export const HAK={v:25,l:15.5,r:.62,pevny:.34};
export function reznik(C,F){const{toc,jdi,vol,nap,odd,pruh,kul,misto,trhliny,cara,PM}=F,AR=C.ar,sl=s=>({x:s.x,z:s.z});
const ruka=e=>[e.x+sin(e.a)*e.r*.8+cos(e.a)*1.1,e.z+cos(e.a)*e.r*.8-sin(e.a)*1.1],uvolni=e=>{e.hk=null;if(e.hkP){e.hkP.ho=1;e.hkP.t=-9;e.hkP=null}};
const volnaCesta=e=>{const h=C.G.h;return C.S.vidi(e.x,e.z,h.x,h.z)||!!AR.naCeste(e.x,e.z,h.x,h.z)};
// ---------- příchod ----------
// Světla zhasnou od kraje, ze tmy je slyšet řetěz, stěna se třikrát prohne a povolí. Od druhého setkání ho úskok přeskočí. nazev() ukáže jméno, až je koho vidět.
function prichod(e,m,nazev){const G=C.G,h=G.h,P=PRICHOD[e.k];AR.priprav(m);const w=AR.stena(m,h),x=w?w.x:cl(h.x,m.x-8,m.x+8),z=w?w.z:m.z-4,ven=w?z-2.6:z;Object.assign(e,{x,z:ven,a:0,skr:1,y:0,sn:0,sn0:1});AR.zhasni((h.x+m.x)/2,(h.z+m.z)/2,1.25);const v=ul.prom?.['pr_'+e.k]||0,cek=e.t;
 if(!C.sim&&!G.zkus){(ul.prom||(ul.prom={}))['pr_'+e.k]=v+1;uloz();if(v==1)C.ui.vzal('Dodge to skip')}
 const jednou=(q,t0,t)=>t0<q&&t>=q;
 PM.obrad(e,{m:P.m,uder:P.uder,v,prichod:1,zm:2.6,zv:16,/* obr u vzdálené stěny se musí vejít i s hlavou */st:w?{x,z}:null,dej(e,p,t0,t){for(const q of[.4,.85,1.25,1.6])if(jednou(q,t0,t))ruch('br_tah',q>1.2?{x,z}:undefined);for(const q of[.1,.45,.8,1.1])if(jednou(q,t0,t))ruch('br_svice');
  for(const[i,q]of[.95,1.4,1.8].entries())if(jednou(q,t0,t)){p.b=i+1;p.bT=q;ruch('br_stena',{x,z});C.otres(.35+.25*i);if(!C.sim){C.fy.prach(x,z-.4,.9+.4*i);for(let j=0;j<4+i*2;j++)C.fy.kus('kuCihla',x+(R()-.5)*4,1+R()*4,z-.5,(R()-.5)*2,R()*2,1.5+R()*3,.12+R()*.1,40)}}
  if(jednou(p.uder,t0,t)){e.skr=0;if(w)AR.proraz(x,z);ruch('br_proraz',{x,z});C.stopni(.1);C.otres(1.9);C.fy.vlna(x,z+1,12,1);C.tlak(x,1.6,z+.5,1.6);C.svetlo(x,2.6,z+.6,11,'#ffb684',.5);if(!C.sim){C.fy.zrit(x,z-.3);for(let j=0;j<22;j++)C.fy.kus(j%3?'kuCihla':'kuKamen',x+(R()-.5)*4.4,.6+R()*4.6,z-.3,(R()-.5)*7,1+R()*4,4+R()*9,.16+R()*.26,60)}nazev?.();const d=D(h,{x,z:z+1});if(d<4.5){const a=atan2(h.x-x,h.z-z-.1);h.vx+=sin(a)*16;h.vz+=cos(a)*16}}
  if(t>p.uder){const u=min(1,(t-p.uder)/.55);e.z=ven+(z+2.4-ven)*(1-(1-u)**2);e.a+=uh(atan2(h.x-e.x,h.z-e.z)-e.a)*.05;e.run=u<1?1:0}
  if(jednou(p.uder+.42,t0,t))ruch('pr_brez_rev');if(jednou(p.uder+.62,t0,t)){C.otres(1.1);C.fy.vlna(e.x,e.z,7,.7);AR.rozsvit(x,z,.74)}},
  kon(e){if(e.skr)e.skr=0;if(w)AR.proraz(x,z);e.x=x;e.z=z+2.4;AR.rozsvit(x,z,.74);e.st='jde';e.t=max(.45,cek)/* rozespalý a zdrženlivý boss chvíli počká */}})}
// ---------- přechod do druhé fáze: strhne nejbližší sloup a ostatní popraskají ----------
function strzeni(e){const h=C.G.h;uvolni(e);dal(e);const s=AR.nejbliz(e,16),x0=e.x,z0=e.z;if(s)e.a=atan2(s.x-e.x,s.z-e.z);
 PM.obrad(e,{m:2.05,uder:1.15,v:1,dej(e,p,t0,t){const u=q=>t0<q&&t>=q;if(u(.05))ruch('pr_brez_rev');if(s&&t<p.uder){e.st='nap';e.ut='hak';e.nt=1.1;e.t=1.1-min(1.05,t);e.a+=uh(atan2(s.x-e.x,s.z-e.z)-e.a)*.12}
   if(s&&u(.45)){ruch('sek');e.hk={st:'sloup',x:s.x,z:s.z,s,t:0,obr:1}}if(u(.6)||u(.85)){ruch('retez');C.otres(.4);if(s)AR.praskni(s)}
   if(u(p.uder)){e.st='odd';e.t=9;e.hk=null;C.otres(1.6);C.stopni(.08);ruch('boss');C.fy.vlna(e.x,e.z,16,1);if(s){/* padá stranou od hrdiny i od něj */const b=atan2(s.x-e.x,s.z-e.z),q=uh(atan2(h.x-s.x,h.z-s.z)-b)>0?-1:1,a=b+q*1.35;AR.shod(s,a,{tise:1,pad:.55});const o=AR.nejbliz(s,15,o=>o!=s);if(o)C.G.casy.push({boss:1,t:.7,f:()=>AR.napni(s.x,s.z,o.x,o.z,o.k)})}for(const o of AR.stoji())AR.praskni(o)}},
  kon(e){uvolni(e);e.st='jde';e.t=.5;e.ak=''}})}
// ---------- hák ----------
// dokud letí, Řezník stojí odkrytý. Trefí hrdinu: přitáhne ho a sekne (zlaté). Odražený lopatou se vrátí do něj. Zasekne se ve sloupu: drží.
function hod(e){const[x,z]=ruka(e);uvolni(e);e.hk={st:'let',x,z,x0:x,z0:z,vx:sin(e.a)*HAK.v,vz:cos(e.a)*HAK.v,l:0,t:0};e.st='odd';e.t=9;ruch('sek');ruch('br_hod',e)}
// řetěz se obtočil kolem sloupu: napoprvé ho jen naštípne a Řezník se chvíli nemůže hnout, naštípnutý sloup si strhne na hlavu
function zatni(e,s){C.G.merU?.('ve sloupu');e.hk={st:'sloup',x:s.x,z:s.z,s,t:0,pr:s.st};e.st='odd';e.t=1.55;e.rada=null;ruch('br_zasek',s);ruch('retez',s);C.otres(.5);if(!C.sim)C.jiskry(s.x,1.6,s.z,16,'#e8d6b8',13);e.hk.sh=!!AR.praskni(s)}
function krokHaku(e,dt){const G=C.G,h=G.h,k=e.hk;k.t+=dt;
 if(k.st=='let'){const n=Math.ceil(HAK.v*dt/.35);for(let i=0;i<n;i++){k.x+=k.vx*dt/n;k.z+=k.vz*dt/n;k.l+=HAK.v*dt/n;const s=AR.stoji().find(s=>hypot(s.x-k.x,s.z-k.z)<1.15);if(s){zatni(e,s);return}
   if(C.S.pev(k.x,k.z)){k.st='zed';k.t=0;e.t=1.0;ruch('br_zasek',k);ruch('cink',k);C.jiskry(k.x,1.2,k.z,14,'#e8d6b8',12);return}
   const d=hypot(h.x-k.x,h.z-k.z);if(d<HAK.r+.3&&!k.ot){if(h.sk>0){k.ot=1;C.otreni(k);continue}e.zl=1;const v=C.uder(e);if(v=='par'){G.merU?.('hák odražen');/* hák letí zpátky do něj */k.st='zpet';k.t=0;k.od=1;e.t=max(e.t,1.5);return}if(v=='zas'){G.merU?.('hák trefil');k.st='tah';k.t=0;ruch('retez',h);C.otres(.5);return}k.ot=1}
   if(k.l>HAK.l){k.st='zpet';k.t=0;e.t=.55;ruch('cink',k);return}}}
 else if(k.st=='tah'){/* přitahuje; úskok řetěz setřese */if(h.sk>0){k.st='zpet';k.t=0;e.t=.7;C.otreni(k);return}const a=atan2(e.x-h.x,e.z-h.z),d=D(e,h);k.x=h.x;k.z=h.z;if(d>e.r+2.1&&k.t<.55){h.vx=sin(a)*19;h.vz=cos(a)*19}else{uvolni(e);e.a=a+PI;e.ak='sek';e.i=2;nap(e,.5,5.4,true);return}}
 else if(k.st=='zpet'){const[x,z]=ruka(e),a=atan2(x-k.x,z-k.z),d=hypot(x-k.x,z-k.z),v=(k.od?30:22)*dt;if(d<=v+.5){if(k.od){ruch('lustr');C.otres(.7);C.jiskry(e.x,2.6,e.z,20,'#ffe7b8',14);e.nehm=0;C.zran(e,e.max*.03,a,0,{past:1});if(!(e.klek>0)&&e.st=='omr')e.t=max(e.t,1.5)}e.hk=null;if(e.st=='odd')e.t=min(e.t,.6)}else{k.x+=sin(a)*v;k.z+=cos(a)*v}}
 else if(k.st=='zed'){if(k.t>.8){k.st='zpet';k.t=0}}
 else if(k.st=='sloup'&&!k.obr){/* škubne jednou, podruhé táhne celou vahou */e.a+=uh(atan2(k.x-e.x,k.z-e.z)-e.a)*min(1,dt*9);if(k.t>.55&&!k.c){k.c=1;k.s.tr=.3;ruch('retez',k);C.otres(.35)}
  if(k.t>1.0&&!k.d){k.d=1;if(k.sh&&k.s.st<2){const a=atan2(e.x-k.s.x,e.z-k.s.z);ruch('boss');if(AR.shod(k.s,a,{pad:.62,sila:0})){k.pad=1;e.t=3;
    /* hlavice letí po řetězu a dopadne na něj, i když je dál, než kam sloup dosáhne */G.casy.push({boss:1,t:.62,f:()=>{if(e.dead||e.klek>0||G.prom)return;uvolni(e);AR.drt(e,.085,a)}})}}else{ruch('zlomek');C.jiskry(k.x,1.6,k.z,10,'#e8d6b8',10)}}
  if(k.t>1.5&&!k.pad){k.st='zpet';k.t=0;if(e.st=='odd')e.t=.45}}}
// ---------- výběr a začátek útoku ----------
const kdy=e=>({nahak:()=>volnaCesta(e),vidi:()=>C.S.vidi(e.x,e.z,C.G.h.x,C.G.h.z),maloPsu:()=>C.G.foes.length<9,
 // sloup, který jde strhnout na hrdinu: stojí blízko něj a Řezník na něj dosáhne
 sloupU:()=>!!naHrdinu(e),volnyKruh:()=>!!kruh(e)});
// kudy roztočit řetěz, aby se k hrdinovi dostal dřív než ke sloupu: [směr, o kolik radiánů před hrdinou začít]; když to nejde ani z jedné strany, útok se nevybere
function kruh(e){const h=C.G.h,a=atan2(h.x-e.x,h.z-e.z);let b=null;for(const sm of[e.sm,-e.sm]){let v=2.2;for(const s of AR.stoji()){const q=D(s,e);if(q>SMYK+1)continue;const u=uh(a-atan2(s.x-e.x,s.z-e.z))*sm;if(u>-.25)v=min(v,u-1.5/max(1.5,q))}if(v>1.15&&(!b||v>b[1]+.3))b=[sm,v]}return b}
function naHrdinu(e){const h=C.G.h;if(C.G.arU?.s.length>=4)return null;return AR.nejbliz(h,6.2,s=>{const d=D(s,e);return d>5&&d<16&&D(s,h)>1.6&&abs(uh(atan2(h.x-s.x,h.z-s.z)-atan2(e.x-s.x,e.z-s.z)))<2})}
function zacni(e,k,a){const G=C.G,h=G.h;e.ak=k;e.i=0;G.merU?.(k);
 if(k=='hak'){e.a=a;nap(e,.82,0,true,'hak');e.hkP={x:e.x,z:e.z,a,l:HAK.l,w:1.35,t:e.t,m:e.t,nab:0,zl:1,nic:1,od:e};G.pruhy.push(e.hkP);ruch('retez',e)}
 else if(k=='smyk'){const q=kruh(e);if(q)e.sm=q[0];e.a=a;nap(e,.8,0,false,'hak');e.va=a-(q?.[1]??1.3)*e.sm;ruch('retez',e)}
 else if(k=='strhni'){const s=naHrdinu(e);if(!s){vol(e,.2);return}e.a=atan2(s.x-e.x,s.z-e.z);e.cilS=s;nap(e,.5,0,false,'hak')}
 else if(k=='beh')nap(e,e.fz>2?.52:.7,0,false);else if(k=='sek')nap(e,.55,5.8,false);else if(k=='hod')nap(e,.5,0,true);
 else if(k=='skus')nap(e,.58,6,true,'skus');else if(k=='skok2')nap(e,e.fz>2&&e.radN?.44:.55,0,false,'skok2');else nap(e,.5,0,false)}
// konec útoku: naváže další z pořadí, po posledním zůstane odkrytý
function hotovo(e,t,a){if(e.rada?.length&&e.msk?.st!='nas'){e.radN=(e.radN||0)+1;const k=e.rada.shift();e.n++;zacni(e,k,a)}else{const r=e.radN;e.radN=0;e.rada=null;odd(e,r?1.45:t)}}
// ---------- chování ----------
function ai(e,dt,d,a,c){const G=C.G,h=G.h;if(!e.fz)zaloz(e);const p=prechod(e);if(p){if(p=='promena'){uvolni(e);dal(e);e.pf=.02;PM.zacni(e)}else strzeni(e);return}
 const K=faze(e),m=e.msk,nas=m?.st=='nas';
 // strhne si masku a odhodí ji
 if(nas&&e.st=='jde'&&m.t>7.5){const b=a+PI/2*e.sm,q=C.vArene(e.x+sin(b)*5,e.z+cos(b)*5);m.st='zem';m.x=q[0];m.z=q[1];m.t=0;m.od=1;ruch('lustr');ruch('vrceni');C.otres(.7);zacni(e,'skok2',a);return}
 // třetí fáze: žere mrtvé, dokud mu v tom někdo nezabrání pohřbem nebo maskou
 if(e.st=='zrat'){const m=e.jidlo;if(m.pryc){e.st='omr';e.t=1.7;ruch('vrceni');return}const b=atan2(m.x-e.x,m.z-e.z),l=hypot(m.x-e.x,m.z-e.z);toc(e,b,dt,10);if(l>e.r+.9){jdi(e,b,7.2);m.t=max(m.t,.6)}else{m.t=max(m.t,.6);e.vk+=dt;if(R()<dt*20)C.kour(m.x,.5,m.z,1,.4,'#6a1016',3);if(e.vk>1.15){m.pryc=1;e.hp=min(e.max*.36,e.hp+e.max*.05);ruch('kosti');ruch('leci');C.ui.vzal('He has eaten');odd(e,.8)}}if((e.zrT-=dt)<=0)odd(e,.5);return}
 if(e.fz>2&&e.st=='jde'&&e.t<.4&&!nas&&!e.novy2&&!(e.zrO>G.t)){const m=(G.mrt||[]).filter(m=>!m.pryc&&D(m,e)<16).sort((x,y)=>D(x,e)-D(y,e))[0];if(m){e.zrO=G.t+9;e.st='zrat';e.jidlo=m;e.vk=0;e.zrT=5;ruch('vrceni');return}}
 if(e.st=='jde'){toc(e,a,dt,8);e.t-=dt*(K.pauza-1);if(d>4.2)jdi(e,c.sm,e.v*K.rych);if(e.t<0||d<4.8&&e.t<.35){if(K.rady&&!nas){e.novy2=0;e.rada=rada(e);e.radN=0;if(e.rada[0]=='skus'&&d>8)e.rada.unshift('skok2');zacni(e,e.rada.shift(),a)}else{const k=vyber(e,d,kdy(e));k?zacni(e,k,a):vol(e,.3)}}return}
 if(e.ak=='skus'){if(e.st=='nap'){toc(e,a,dt,e.t>.16?11:0);if(e.t<=0){e.st='utok';e.t=.3;ruch('vrceni')}return}
  e.wx=sin(e.a)*18;e.wz=cos(e.a)*18;if(!e.zas&&d<e.r+1.3){e.zas=1;const v=C.uder(e);if(v=='par'){e.rada=null;e.radN=0;return}if(v=='zas'){e.hp=min(e.max*.36,e.hp+e.max*.025);ruch('leci');C.ui.vzal('He has eaten')}e.t=min(e.t,.08)}if(e.t<=0)hotovo(e,1,a);return}
 if(e.ak=='skok2'){if(e.st=='nap'){toc(e,a,dt,12);if(e.t<=0){e.st='let';e.t=e.nt=.82;e.x0=e.x;e.z0=e.z;[e.tx,e.tz]=C.vArene(h.x+h.vx*.3,h.z+h.vz*.3,1.6);C.G.lah.push({typ:'skok',x:e.tx,z:e.tz,t:.82,m:.82,r:3,nic:1});ruch('uskok')}return}
  if(e.st=='let'){const p=1-max(0,e.t)/e.nt;e.x=e.x0+(e.tx-e.x0)*p;e.z=e.z0+(e.tz-e.z0)*p;e.y=sin(p*PI)*4.6;e.nehm=.05;if(e.t<=0){e.y=0;e.nehm=0;C.otres(1.4);C.stopni(.05);ruch('vybuch');C.kour(e.x,.2,e.z,18,1.2,'#b8b0a4',10);if(D(e,h)<3)C.rana(e.x,e.z,e.u);trhliny(e,e.x,e.z,R()*6,4,3);C.fy.vlna(e.x,e.z,7,1);/* dopad vedle sloupu ho zboří směrem od něj */const s=AR.nejbliz(e,3.4);if(s)AR.praskni(s)&&AR.shod(s,atan2(s.x-e.x,s.z-e.z),{pad:.9});hotovo(e,1.1,a)}return}}
 if(e.st=='nap'){
  if(e.ak=='hak'){/* míří za hrdinou, v poslední chvíli už jen drží směr */if(e.t>HAK.pevny)toc(e,a,dt,7);const p=e.hkP;if(p){p.x=e.x+sin(e.a)*e.r*.8;p.z=e.z+cos(e.a)*e.r*.8;p.a=e.a;p.t=max(.06,e.t+.06);/* pruh končí u sloupu, za kterým je bezpečno */const X=p.x+sin(e.a)*HAK.l,Z=p.z+cos(e.a)*HAK.l,s=AR.naCeste(p.x,p.z,X,Z,.1);p.l=s?max(1,hypot(s.x-p.x,s.z-p.z)-.9):HAK.l}if(e.t<=0)hod(e);return}
  if(e.ak=='smyk'){e.a+=uh(e.va-e.a)*min(1,dt*6);if(e.t>0){const[x,z]=ruka(e);cara(e,1,{typ:'hakR',ax:x,az:z,bx:e.x+sin(e.va)*SMYK,bz:e.z+cos(e.va)*SMYK,w:.5,u:4,nab:1});return}e.st='utok';e.t=2.15;e.zas=0;ruch('sek');return}
  if(e.ak=='strhni'){const s=e.cilS;if(e.t>0){if(s&&e.t<.3&&!e.hk){e.hk={st:'sloup',x:s.x,z:s.z,s,t:0,obr:1};ruch('retez',s)}return}if(s&&s.st<2){/* hrdina má víc než vteřinu na to, aby z pruhu odešel */const b=atan2(h.x+h.vx*.25-s.x,h.z+h.vz*.25-s.z);if(AR.shod(s,b,{za:.45,pad:.8})){e.st='odd';e.t=1.7;G.casy.push({boss:1,t:1.25,f:()=>{if(e.hk?.obr)e.hk=null;if(!e.dead&&!e.klek&&!G.prom&&D(e,s)>4){const a=atan2(e.x-s.x,e.z-s.z),l=min(11,D(e,s)-1.5);AR.napni(s.x,s.z,s.x+sin(a)*l,s.z+cos(a)*l,0)}}});return}}e.hk=null;odd(e,.6);return}
  toc(e,a,dt,e.t>.2?9:0);if(e.t>0)return;
  if(e.ak=='beh'){e.st='beh';e.t=1.6;ruch('boss');return}
  if(e.ak=='sek'){e.i++;const v=d<5.8&&abs(uh(a-e.a))<1.2?C.uder(e):0;if(v=='par')return;const x=e.x+sin(e.a)*2.2,z=e.z+cos(e.a)*2.2;ruch('vybuch');C.otres(.5);C.kour(x,.2,z,6,.7,'#b8b0a4',7);trhliny(e,x,z,e.a,e.fz>1?4:3,e.i>2?6:4);if(e.i<3&&v!='zas')/* kdo ránu schytal, nedostane hned další */{e.kx+=sin(a)*13;e.kz+=cos(a)*13;nap(e,.5,5.8,e.i==2)}else{C.fy.vlna(x,z,6,1);odd(e,1)}return}
  if(e.ak=='hod'){for(let i=0;i<3;i++)kul('sekac',e,e.a+(i-1)*.32,16,{r:.55,t:2.2,vel:1,vr:.7,zl:i%2==0});ruch('sek');odd(e,1.1);return}
  for(let i=0;i<2;i++){const m=misto();C.nepr('pes',m[0],m[1],.6+i*.1)}vol(e,.7);return}
 // řetěz nataženou rukou kolem dokola; sloup ho chytí a omotá se kolem něj
 if(e.st=='utok'&&e.ak=='smyk'){const v=2.75*e.sm*dt,L=SMYK;e.va+=v;e.a=e.va;const X=e.x+sin(e.va)*L,Z=e.z+cos(e.va)*L,s=AR.stoji().find(s=>{const q=D(s,e);return q<L+.6&&abs(uh(atan2(s.x-e.x,s.z-e.z)-e.va))*q<1.1});if(s){zatni(e,s);e.t=2;e.hk.sh=true;return}
  const[x,z]=ruka(e);cara(e,1,{typ:'hakR',ax:x,az:z,bx:X,bz:Z,w:.5,u:4,nab:0});if(e.t<=0)odd(e,1);return}
 if(e.st=='beh'){e.wx=sin(e.a)*16.5;e.wz=cos(e.a)*16.5;if(R()<dt*30)C.kour(e.x,.3,e.z,1,.7,'#b8b0a4',3);if(!e.zas&&d<e.r+.75){e.zas=1;C.rana(e.x,e.z,e.u)}
  const s=AR.nejbliz(e,e.r+1.35,s=>cos(uh(atan2(s.x-e.x,s.z-e.z)-e.a))>.3);if(s){/* sloup ho zastaví natvrdo; naštípnutý vezme s sebou */C.otres(1.5);C.stopni(.07);ruch('zlomek');C.G.merU?.('náraz do sloupu');if(AR.praskni(s))AR.shod(s,e.a+uh(atan2(s.x-e.x,s.z-e.z)-e.a)*.5,{pad:.85});e.rada=null;e.radN=0;e.st='omr';e.t=2;return}
  if(e.nz==1&&e.t<1.2){C.otres(1.4);C.stopni(.05);C.fy.vlna(e.x,e.z,8,1);ruch('vybuch');trhliny(e,e.x,e.z,e.a+PI,3,3);for(const v of C.S.zar)if(v.typ=='lustr'&&!v.st&&D(v,e)<7)v.hp=.1;e.rada=null;e.radN=0;e.st='omr';e.t=1.35}else if(e.t<=0)hotovo(e,.7,a);return}}
// ---------- každý krok: hák, klečení, konec ----------
let pos=null;
function krok(dt){const G=C.G,e=G.boss;AR.krok(dt);if(pos&&pos.G!=G)pos=null;
 if(e?.k=='brez'&&!e.dead){if(e.klek>0){if(!e.klN){/* pustí, co držel, a okolí ztichne */e.klN=1;uvolni(e);const a=e.a+.6;AR.odloz('hak',e.x+sin(a)*2.6,e.z+cos(a)*2.6,a+1.2);ruch('br_pusti',e);ruch('retez',e);AR.sero(.3,1);e.ticho=1;for(const f of G.foes)if(f!=e&&!f.dead&&!f.boss){f.st='omr';f.t=e.klek+1}}pos={G,x:e.x,z:e.z}}
  else{if(e.klN){e.klN=0;e.ticho=0;AR.rozsvit(e.x,e.z,.74)}pos=null;if(e.hk){if(G.prom||e.st=='omr'&&e.hk.st!='zpet'&&e.hk.st!='sloup'){if(!e.hk.obr)e.hk=null}else krokHaku(e,dt)}else if(e.hkP&&e.st!='nap'){e.hkP.ho=1;e.hkP.t=-9;e.hkP=null}}}
 else if(pos){/* pohřbený: od jeho hrobu se po síni znovu rozhoří světla */AR.zapis();AR.rozsvit(pos.x,pos.z,1);ruch('zvonek');pos=null}}
return C.rz={ai,krok,zacni,prichod,strzeni,zatni,hod,ma:k=>!!PRICHOD[k],odBrany:k=>PRICHOD[k]?.odBrany||0}}
