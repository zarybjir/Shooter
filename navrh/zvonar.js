// Zvoník: obr, který od posledního pohřbu nepustil provaz. Zvon bije v pevném rytmu (tři klepnutí a úder) a úder je tlaková vlna přes celou síň.
// Před vlnou se hrdina schová za žok vlny, proskočí ji úskokem, nebo ji v dobu odrazí lopatou (je zlatá). Ve druhé fázi má zvon v těle: bije rychleji i během útoků, žoky rozráží a tři vrácené údery zvon v hrudi rozevřou.
import{abs,sin,cos,atan2,hypot,PI,min,max,R,cl,uh,los,D,mira}from'./pomoc.js';import{ruch}from'./zvuk.js';
export const EZ={zvoboss:{hp:640,r:1.2,v:2.9,s:2.1,boss:1,u:5,arm:.1,n:'Toller'}};
// doba mezi údery v první a druhé fázi a časy tří klepnutí před úderem
export const DOBA=[5.6,4.5],KLEPY=[1.35,.9,.45];
export function zvonarAI(C,F){const{toc,jdi,vol,nap,odd,lah,pruh,trhliny,faze,cara}=F;
// ---------- žoky vlny: tlumí zvuk, stojí v síni od začátku ----------
function zoky(x,z){const G=C.G,S=C.S,m=G.mb,cx=m?.x??x,cz=m?.z??z,g=R()*6.283;let n=0;for(let i=0;i<60&&n<4;i++){const a=g+n*1.571+(R()-.5)*.5*(1+i*.03),l=6+R()*3.5,q=C.vArene(cx+sin(a)*l,cz+cos(a)*l,1.7);if(S.dl(q[0]/2|0,q[1]/2|0)!=1||S.blizko(q[0],q[1]).some(o=>!o.plo&&hypot(o.x-q[0],o.z-q[1])<o.r+1.3)||D({x:q[0],z:q[1]},G.h)<2.4||S.ob.some(o=>o.typ=='zok'&&hypot(o.x-q[0],o.z-q[1])<5))continue;S.rek({id:0},q[0],q[1],'zok',{r:.95,hp:1e6,s:1,ry:R()*3});n++}S.ob=[...S.ob];if(!C.sim)for(const o of S.ob)if(o.typ=='zok')C.kour(o.x,.3,o.z,5,.7,'#b8ab94',4)}
const roztrhni=o=>{if(o.pryc)return;o.hp=.1;C.rozbij(o,9);ruch('udus');C.kour(o.x,.8,o.z,12,1,['#d8ccb4','#c0b49c'],5)};
// stojí mezi zdrojem zvuku a hrdinou žok? q = o kolik širší je jeho stín
const kryt=(w,h)=>{const dx=h.x-w.x,dz=h.z-w.z,l=hypot(dx,dz);if(l<.5)return null;return C.S.ob.find(o=>{if(o.typ!='zok'||o.pryc)return false;const u=((o.x-w.x)*dx+(o.z-w.z)*dz)/l;return u>0&&u<l&&l-u<5.2&&abs((o.x-w.x)*dz-(o.z-w.z)*dx)/l<o.r+.42})};
// ---------- úder ----------
function bij(e,sila=1,x=e.x,z=e.z){const G=C.G;G.vlny.push({x,z,r:e.r*.7,v:10.5,m:34,h:0,u:4,vzd:sila,od:e});e.kyv=1.5*sila;ruch('zv_uder',{i:e.f2?1:0,gain:sila<1?.7:1});C.otres(.9*sila);C.fy.vlna(x,z,12,sila);C.tlak(x,1.6,z,1.1*sila);for(const m of G.mrt||[])m.t=max(.7,m.t-1)}
// vlna dorazila k hrdinovi: 1 = vyřízeno bez zranění
function vlna(w){const G=C.G,h=G.h,e=w.od;const b=atan2(w.x-h.x,w.z-h.z);
 if(h.sek<.24&&abs(uh(b-h.ska))<1.5){w.h=1;G.odr++;C.zar(18);C.vy.vrat(24);ruch('parir');ruch('zvonek');C.stopni(.1);C.otres(.6,b);C.fx({k:'hvez',x:h.x+sin(b),z:h.z+cos(b),y:1.3,r:1.7,t:.14,m:.14,c:'#fff',a:R()});C.jiskry(h.x+sin(b),1.3,h.z+cos(b),20,'#fff3b0',22,b,.9);
  if(e&&!e.dead&&!e.klek)G.casy.push({boss:1,t:min(.5,D(e,h)/26),f:()=>{if(e.dead||e.klek||e.prom||G.prom)return;C.vzduch(e.x,e.z,6,.7);ruch('zv_prask',{i:e.f2?min(2,e.prask||0):0});C.zran(e,8*mira('lop',G.vi),b,0,{past:1});e.kyv=1.6;e.prask=(e.prask||0)+1;
   if(e.f2&&e.prask>=3){e.prask=0;e.otv=1;e.st='omr';e.t=4;e.y=0;ruch('lustr');C.otres(1.3);C.ui.vzal('The bell is open',true)}else{if(!['let','beh'].includes(e.st)){e.st='omr';e.t=.9}if(e.f2)C.ui.vzal(['One crack','Two cracks'][e.prask-1]||'One crack')}}});return 1}
 const o=kryt(w,h);if(o){w.h=1;o.tres=.2;if(!(G.zkT>G.t)){G.zkT=G.t+.3;ruch('udus')}C.kour(o.x,.9,o.z,6,.7,'#cfc4ae',4);return 1}
 return 0}
// rytmus běží pořád, i když Zvoník útočí; stojí jen za omráčení, kleku a proměny
function krok(dt){const G=C.G,e=G.boss;if(!e||e.k!='zvoboss'||e.dead||e.klek>0||G.prom||e.sn>0||G.stav!='hra')return;e.kyv=(e.kyv||0)*Math.exp(-1.7*dt);if(e.zt==null)e.zt=3.4;if(e.st=='omr'){e.zt=max(e.zt,1.6);return}if(e.otv)e.otv=0;
 const t0=e.zt;e.zt-=dt;
 // v první fázi za provaz tahá: během klepání stojí
 if(!e.f2){if(e.st=='jde'&&e.zt<1.38&&e.zt>.3){e.st='zvoni';e.t=e.nt=e.zt+.35}else if(e.zt<1.38&&['nap','utok','let'].includes(e.st))e.zt=t0}
 for(const[i,q]of KLEPY.entries())if(t0>=q&&e.zt<q){ruch('zv_klep',{i});e.klN=i+1;e.klT=G.t;e.kyv=max(e.kyv,.35+.15*i);C.otres(.12+.05*i)}
 if(e.zt<=0){e.klN=0;e.udN=(e.udN||0)+1;bij(e);if(e.f2&&e.udN%2==0)G.casy.push({boss:1,t:.62,f:()=>{if(!e.dead&&!e.klek&&e.st!='omr'&&!G.prom)bij(e,.8)}});e.zt=DOBA[e.f2?1:0]}}
// ---------- útoky ----------
const AI={zvoboss(e,dt,d,a){const G=C.G,h=G.h;if(e.hp<e.max*(e.pf||.5)&&!e.f2)return faze(e);if(!e.zoky){e.zoky=1;zoky(e.x,e.z)}
 if(e.novy2){e.novy2=0;e.prask=0;e.zt=2.4;e.ak='kyvadlo'}
 if(e.st=='zvoni'){toc(e,a,dt,3);if(e.t<=0)vol(e,.25);return}
 if(e.st=='jde'){toc(e,a,dt,5);if(d>4.6)jdi(e,a);if(e.t<0&&(e.f2||e.zt>4)){const l=(e.f2?['hlava','kyvadlo','slehy','stah','brich']:['slehy','stah','brich','lana']).filter(q=>q!=e.ak&&q!=e.nez&&!(q=='brich'&&d>10));e.ak=los(l);e.i=0;e.a=a;
   if(e.ak=='slehy')for(let i=0;i<3;i++)pruh(e.x,e.z,a+[-.34,.34,0][i],13,1.5,.5+i*.3,{od:e,nab:i*.3});
   if(e.ak=='stah')pruh(e.x,e.z,a,12.5,1.5,.78*1.3/1.6,{od:e,zl:1,nic:1});
   if(e.ak=='hlava')pruh(e.x,e.z,a,18,2.9,.8*1.3/1.6,{od:e,nic:1});
   nap(e,{slehy:.62,stah:.78,brich:.55,lana:.7,hlava:.8,kyvadlo:.6}[e.ak],0,e.ak=='stah',e.ak)}return}
 if(e.st=='nap'){if(!['stah','hlava','slehy'].includes(e.ak))toc(e,a,dt,e.t>.18?8:0);if(e.t>0)return;
  if(e.ak=='slehy'){ruch('bic');e.lanaT=G.t;e.lana=[-.34,.34,0].map((q,i)=>({a:e.a+q,t:-i*.3*1.6,l:13}));e.st='odd';e.t=1.9}
  else if(e.ak=='stah'){const dx=h.x-e.x,dz=h.z-e.z,p=dx*sin(e.a)+dz*cos(e.a),q=abs(dx*cos(e.a)-dz*sin(e.a));ruch('bic');e.lana=[{a:e.a,t:0,l:12.5,zp:1}];if(p>0&&p<12.5&&q<1.05&&h.sk<=0){const v=C.uder(e);if(v=='par')return;if(v=='zas'){const b=atan2(e.x-h.x,e.z-h.z);h.vx=sin(b)*40;h.vz=cos(b)*40;e.ak='brich';e.i=1;nap(e,.5,0,false,'brich');return}}odd(e,1)}
  else if(e.ak=='brich'){e.st='let';e.t=e.nt=.78;e.x0=e.x;e.z0=e.z;[e.tx,e.tz]=C.vArene(h.x+h.vx*.25,h.z+h.vz*.25,1.6);lah('skok',e.tx,e.tz,.78/1.6,{r:3.3,nic:1});ruch('uskok')}
  else if(e.ak=='lana'){const g=R()*6.283;for(let i=0;i<8;i++){const b=g+i*2.4,l=i?1.6+i*.55:0;lah('lano',h.x+h.vx*.2+sin(b)*l,h.z+h.vz*.2+cos(b)*l,.5+i*.11,{r:1.25})}ruch('nit');odd(e,1.2)}
  else if(e.ak=='hlava'){e.st='beh';e.t=1.15;e.zas=0;ruch('boss')}
  else{e.st='kyv';e.t=9;e.vk=0;e.i=0;e.va=e.a;ruch('retez')}return}
 if(e.st=='let'){const p=1-max(0,e.t)/e.nt;e.x=e.x0+(e.tx-e.x0)*p;e.z=e.z0+(e.tz-e.z0)*p;e.y=sin(p*PI)*3.2;e.nehm=.05;if(e.t<=0){e.y=0;e.nehm=0;C.otres(1.6);C.stopni(.05);ruch('vybuch');C.kour(e.x,.2,e.z,20,1.2,'#b8b0a4',10);if(D(e,h)<3.3)C.rana(e.x,e.z,e.u);C.fy.vlna(e.x,e.z,8,1);if(e.f2){for(const o of[...C.S.ob])if(o.typ=='zok'&&D(o,e)<3.4)roztrhni(o);trhliny(e,e.x,e.z,R()*6,4,4)}odd(e,1)}return}
 // útok zvonem místo hlavy: co trefí, to rozezní
 if(e.st=='beh'){e.wx=sin(e.a)*17;e.wz=cos(e.a)*17;if(R()<dt*30)C.kour(e.x,.3,e.z,1,.7,'#b8b0a4',3);if(!e.zas&&d<e.r+.8){e.zas=1;C.rana(e.x,e.z,e.u)}const o=C.S.ob.find(o=>o.typ=='zok'&&!o.pryc&&D(o,e)<e.r+o.r+.5);if(o){roztrhni(o);e.st='omr';e.t=1.7;C.otres(.8);return}if(e.nz==1&&e.t<.95){C.otres(1.5);C.stopni(.06);ruch('lustr');bij(e,1);e.zt=max(e.zt,2.6);e.st='omr';e.t=1.5}else if(e.t<=0)odd(e,.9);return}
 // srdce zvonu na řetězu: tři rozmachy ze strany na stranu, pokaždé o kus dál
 if(e.st=='kyv'){e.vk+=dt;const T=1.02,n=min(3,e.vk/T|0),u=e.vk/T-n,s=e.i%2?-1:1;if(n>=3){odd(e,1.1);return}if(n>e.i){e.i=n;e.va=e.a+cl(uh(a-e.a),-.9,.9);e.a=e.va;ruch('sek')}toc(e,e.va,dt,6);const z=u<.42,q=z?-1.35:-1.35+2.7*cl((u-.42)/.5,0,1),b=e.va+q*(n%2?-1:1),l=4.6+n*1.1,x=e.x+sin(b)*l,Z=e.z+cos(b)*l;e.kyU=b;e.kyL=l;if(!z&&!e.kyZ)ruch('retez');e.kyZ=!z;
  cara(e,1,{typ:'retez',ax:e.x+sin(b)*e.r*.8,az:e.z+cos(b)*e.r*.8,bx:x,bz:Z,w:.28,u:4,nab:z?1:0});cara(e,2,{typ:'srdceZ',ax:x-.05,az:Z,bx:x+.05,bz:Z,w:1.05,u:5,nab:z?1:0});if(!z)for(const o of[...C.S.ob])if(o.typ=='zok'&&hypot(o.x-x,o.z-Z)<o.r+.9)roztrhni(o);return}}};
return{AI,krok,vlna,kryt,bij,zoky}}
