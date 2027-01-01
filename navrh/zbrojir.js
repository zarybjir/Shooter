// Zbraně se zvláštní střelbou (cep, zvek, mozd, lucr, cibu, bic, zalm, hreb, sekr, ladi, flin): pravidla základního i sekundárního útoku a kreslení jejich střel.
// salva[typ] vystřelí, pohyb vede střely po vlastní dráze (b.pohyb), zasah[typ] přidá účinek k běžnému zásahu, druhe dodá sekundární útoky do specialy.js.
import{sin,cos,atan2,hypot,PI,min,max,R,los,D,uh,abs}from'./pomoc.js';import{ruch}from'./zvuk.js';import{Z}from'./efekty.js';import{D as C_}from'./castice.js';
export function zbrojir(C){
const zivy=e=>!e.dead&&!(e.sn>0)&&!(e.nehm>0),kr=(...a)=>{if(!C.sim)C.ef.kresba(...a)},
 omr=(e,t)=>{if(e.dead||e.boss||e.jam||['lihen','varhanik'].includes(e.k))return;e.t=max(e.st=='omr'?e.t:0,t);e.st='omr';if(!['lebka','netopyr'].includes(e.k))e.y=0},
 // zásah bez střely: stejné násobky a účinky jako u střely
 uder=(e,w,s,d,a,k,pc=s.pc)=>{const kn=w.prvK||R()<s.krit||C.G.h.krit>0,zm=e.zm>0;w.zasT=C.G.t;const st0=C.strz;C.strz={w,du:w!=C.zb()};C.zran(e,d*(kn?C.kritS(s):1)*C.Q.nasobek(e)*C.nasS(e,s),a,k,{krit:kn,sp:s.sp});C.strz=st0;C.poZasahu(e,s,w,kn,zm);if(!C.sim)C.ruk.dopad(w,e.x,1.2,e.z,a,kn);if(!e.dead)C.ucinky(e,w,s,pc,a);return kn},
 // cíl ve směru míření; zdi ho nezakryjí, když pres
 vyber=(x,z,a,dos,sir,pres,krom)=>{let b=null,q=1e9;for(const e of C.G.foes){if(!zivy(e)||krom?.has(e))continue;const d=hypot(e.x-x,e.z-z),u=abs(uh(atan2(e.x-x,e.z-z)-a));if(d>dos+e.r||u>sir)continue;const v=d+u*5-(e==C.zm?.cil?20:0);if(v<q&&(pres||C.S.vidi(x,z,e.x,e.z))){q=v;b=e}}return b},
 // délka paprsku ke zdi
 delka=(x,z,a,l)=>{let t=.4;while(t<l&&!C.S.pev(x+sin(a)*t,z+cos(a)*t))t+=.35;return min(t,l)},
 stred=b=>b.vl?.dx!=null?{x:b.vl.dx,z:b.vl.dz}:C.G.h;
// ---------- základní útoky ----------
const paprsek=(w,s,x,z,a,l0,r,d,m,o={})=>{const l=delka(x,z,a,l0),G=C.G,zas=[];for(const e of G.foes){if(!zivy(e))continue;const dx=e.x-x,dz=e.z-z,p=dx*sin(a)+dz*cos(a),q=abs(dx*cos(a)-dz*sin(a));if(p>0&&p<l+e.r&&q<e.r+r)zas.push([p,e])}zas.sort((p,q)=>p[0]-q[0]);for(const[,e]of zas.slice(0,o.vse?99:1+s.pr)){
  // čím déle světlo na cíli leží, tím víc pálí
  e.svN=(G.t-(e.svT??-9)<.4?e.svN||0:0)+s.kad*(s.rz?2:1);e.svT=G.t;uder(e,w,s,d*m*(1+2*min(1,e.svN/1.3)),a,s.k);if(o.omr)omr(e,o.omr)}
 return l};
const salva={
cep(w,s,a,x,z,m,od,zad){if(zad)m*=.7;for(let i=0;i<s.ks;i++)C.kulka(w,s,x,z,a,{d:s.d*m,pohyb:'kolem',orb:a-1.1+i*2*PI/s.ks+(zad?1.57:0),Rk:s.dos,vl:od?w:null,pruch:1,pr:99,od:0,ret:0,nav:0,bum:0,mrak:0,ob:(s.kad>.45?1:1.25)});if(!od)ruch('vrceni')},
kruh(w,s,a,x,z,m,od,zad){const G=C.G,po=!od&&w.nab<=0;if(zad)return void G.prst.push({x,z,r:.4,rm:s.dos*.7,v:s.v,d:s.d*m*.6,k:s.k,w,s,hit:new Set});for(let i=0;i<s.ks;i++)G.casy.push({t:i*.13,f:()=>G.prst.push({x:od?w.dx:G.h.x,z:od?w.dz:G.h.z,r:.4,rm:s.dos*(po?1.35:1),v:s.v,d:s.d*m*(po?1.8:1),k:s.k*(po?1.5:1),w,s,hit:new Set,omr:po?.8:0,vel:po})});if(po)ruch('zvon')},
mina(w,s,a,x,z,m){const G=C.G,krom=new Set;for(let i=0;i<s.ks;i++){const e=vyber(x,z,a,s.dos,.8,1,krom)||(i?vyber(x,z,a,s.dos,.8,1):null);let tx,tz;if(e){krom.add(e);tx=e.x+(e.wx||0)*.4+(i?(R()-.5)*1.6:0);tz=e.z+(e.wz||0)*.4+(i?(R()-.5)*1.6:0)}else{const l=min(7,s.dos)+i;tx=x+sin(a+i*.3)*l;tz=z+cos(a+i*.3)*l}hod(w,s,x,z,tx,tz,s.d*m,s.bum)}},
svit(w,s,a,x,z,m,od){for(let i=0;i<s.ks;i++){let b=a+(s.ks>1?((i+.5)/s.ks-.5)*s.roz:0);const e=vyber(x,z,b,s.dos,.1+.035*s.nav);if(e)b=atan2(e.x-x,e.z-z);const l=paprsek(w,s,x,z,b,s.dos,s.r,s.d,m);C.fx({k:'paprsek',x,z,x2:x+sin(b)*l,z2:z+cos(b)*l,t:.12,m:.12,c:s.bar,w:(od?.6:1)*s.r*.55});if(!od&&!C.sim)C.svetlo(x+sin(b)*l*.6,1.2,z+cos(b)*l*.6,4,s.bar,.1)}},
cibule(w,s,a,x,z,m,od){const G=C.G,l=G.moje.filter(b=>b.typ=='cibule'&&b.w==w&&!b.ne),n=od?6:12;for(let i=0;i<=l.length+s.ks-1-n;i++)if(l[i])l[i].t=min(l[i].t,.01);
 for(let i=0;i<s.ks;i++){const e=vyber(x,z,a,s.dos,.6),q=e?max(1.2,hypot(e.x-x,e.z-z)-.4):s.dos*.75,b=a+(s.ks>1?((i+.5)/s.ks-.5)*.9:0),d=delka(x,z,b,q);zasad(w,s,x,z,x+sin(b)*d,z+cos(b)*d,s.d*m,{t:od?7:s.t})}},
list(w,s,a,x,z,m,od){const G=C.G,l=G.moje.filter(b=>b.typ=='list'&&b.cek);if(l.length>20)l[0].t=0;for(let i=0;i<s.ks;i++)stranka(w,s,a+i,s.d*m,{vl:od?w:null})},
bic(w,s,a,x,z,m,od){for(let i=0;i<s.ks;i++)slehni(w,s,x,z,a+(s.ks>1?((i+.5)/s.ks-.5)*s.roz:0),s.dos,s.d*m)}};
function hod(w,s,x,z,tx,tz,d,bum,o={}){const l=hypot(tx-x,tz-z),T=.34+l*.034;C.kulka(w,s,x,z,0,{typ:'mina',vx:(tx-x)/T,vz:(tz-z)/T,d,t:T,m:T,let:1,pohyb:'let',bum,pr:0,od:0,ret:0,nav:0,mrak:0,lh:1.6+l*.22,...o});kr(Z.vlna,tx,tz,bum,T,s.bar,.45)}
function zasad(w,s,x,z,tx,tz,d,o={}){const T=.3;C.kulka(w,s,x,z,0,{typ:'cibule',vx:(tx-x)/T,vz:(tz-z)/T,d,r:.3,rz:s.r,leti:T,pohyb:'cibule',let:1,pr:0,od:0,ret:0,nav:0,mrak:0,...o});const b=C.G.moje.at(-1);b.m=b.t}
function stranka(w,s,a,d,o={}){const G=C.G;C.kulka(w,s,G.h.x,G.h.z,a,{typ:'list',d,cek:1,pohyb:'list',pruch:1,orb:a+G.moje.length*2.4,Rk:1.45+R()*.5,od:0,ret:0,bum:0,mrak:0,...o})}
function slehni(w,s,x,z,a,L,d,o={}){const l=delka(x,z,a,L);for(const e of[...C.G.foes]){if(!zivy(e))continue;const dx=e.x-x,dz=e.z-z,p=dx*sin(a)+dz*cos(a),q=abs(dx*cos(a)-dz*sin(a));if(p<-.2||p>l+e.r||q>e.r+s.r)continue;const kon=p>L-1.7;uder(e,w,s,d*(kon?2:1),a,kon?6:s.k);if(kon)omr(e,.35)}
 const x2=x+sin(a)*l,z2=z+cos(a)*l;C.fx({k:'sek_',x,z,x2,z2,y:1.15,t:.17,m:.17,c:s.bar,w:.13});C.fx({k:'hvez',x:x2,z:z2,y:1.15,r:1,t:.1,m:.1,c:s.bar,a:R()});if(!C.sim)for(let i=0;i<4;i++)C.jiskry(x+sin(a)*l*(.4+i*.2),1.1,z+cos(a)*l*(.4+i*.2),2,s.bar,7)}
// ---------- dráhy ----------
function pohyb(b,dt){const G=C.G,s=b.s;
 if(b.pohyb=='let'){b.x+=b.vx*dt;b.z+=b.vz*dt}
 else if(b.pohyb=='cibule'){if(b.leti>0){b.leti-=dt;b.x+=b.vx*dt;b.z+=b.vz*dt;if(b.leti<=0){b.let=0;b.vx=b.vz=0;b.r=b.rz;b.zas_=1;ruch('udus');if(!C.sim)C.kour(b.x,.2,b.z,2,.3,'#5a4634',3)}}}
 else if(b.pohyb=='kolem'){const c=stred(b),p=1-b.t/b.m;b.orb+=dt*2*PI/b.m*(b.ob||1);const q=b.Rk*min(1,.35+p*4),x=c.x+sin(b.orb)*q,z=c.z+cos(b.orb)*q;b.vx=(x-b.x)/dt;b.vz=(z-b.z)/dt;if(b.ohen&&(b.oT=(b.oT||0)-dt)<0){b.oT=.09;G.ohne.push({x,z,t:1.6,d:6})}}
 else if(b.pohyb=='list'){if(b.cek){const c=stred(b);b.orb+=dt*4.6;b.cas=(b.cas||0)+dt;const q=b.Rk*(b.sir||1),x=c.x+sin(b.orb)*q,z=c.z+cos(b.orb)*q;b.vx=(x-b.x)*14;b.vz=(z-b.z)*14;
   if(b.stit)for(const k of G.kul)if(k.t>0&&!k.sekera&&hypot(k.x-b.x,k.z-b.z)<k.r+.4){k.t=0;b.t=0;C.jiskry(b.x,1.2,b.z,5,s.bar,9);break}
   if(b.cas>(b.nej||.22)){const e=C.cilOd(b.x,b.z,s.dos);if(e&&!(e.lsT>G.t)){e.lsT=G.t+.05;b.cek=0;b.pruch=0;b.t=1.3;const a=atan2(e.x-b.x,e.z-b.z);b.vx=sin(a)*s.v;b.vz=cos(a)*s.v;b.pohyb=null;b.hit.clear()}}}}}
// ---------- zvláštní zásahy ----------
const vytrhni=(e,w,s,n,q=1)=>{e.hreby=0;const{x,z}=e;C.zran(e,s.d*n*.95*q*C.Q.nasobek(e),R()*6.28,6,{krit:1,sp:s.sp});ruch('kosti');if(!C.sim){C.ruk.rozstrik(C_.ulomek,x,1.2,z,R()*6,6.28,12,9,s.bar,.07,.05,20,.5);kr(Z.paprsky,x,z,1.7,.25,s.bar,.9)}};
const zasah={
hreb(e,b){if(e.dead)return;e.hreby=(e.hreby||0)+1;if(e.hreby>=(b.s.hr||6))vytrhni(e,b.w,b.s,e.hreby)},
ton(e,b,d){const G=C.G;e.lad=G.t+(b.dl||5);if(b.ozv_)return;let n=0;for(const f of G.foes)if(f!=e&&f.lad>G.t&&zivy(f)&&hypot(f.x-e.x,f.z-e.z)<10&&n++<6){C.zran(f,d*(b.s.rez||.45),0,0,{sp:b.s.sp});C.fx({k:'blesk',x:e.x,z:e.z,x2:f.x,z2:f.z,t:.09,m:.09,c:b.s.bar})}}};
// sekera, která doletěla, zůstane ležet, dokud ji přebíjení nezavolá zpátky
function poloz(b){const G=C.G;if(!b.w)return;let{x,z}=b;G.seky.push({x,z,a:atan2(b.vx,b.vz),w:b.w,s:b.s,d:b.d,t:G.t});if(G.seky.length>30)zavolej(G.seky.shift())}
function zavolej(q,m=1){C.G.moje.push({typ:'sekr',w:q.w,s:q.s,x:q.x,z:q.z,y:1.2,vx:0,vz:0,d:q.d*(q.s.zpt||1)*m,r:.55,k:-5,t:1.4,m:1.4,zp:1,pr:99,od:0,ret:0,nav:0,bum:0,mrak:0,hit:new Map})}
// flašinet se roztáčí, dokud hraje
const toc=w=>w.s.toc?1-.7*(w.toc||0):1;
function krok(dt,dw){const G=C.G,h=G.h;h.enk=max(0,(h.enk||0)-dt);
 for(const w of h.zbr)if(w.s.toc)w.toc=h.enk>0&&w==C.zb()?1:max(0,min(1,(w.toc||0)+(G.t-(w.tkS??-9)<.35?dt/2.6:-dt)));
 for(const q of G.prst){q.r+=q.v*dt;const l=G.foes;for(const e of[...l])if(zivy(e)&&!q.hit.has(e)){const d=D(e,q);if(d<q.r+e.r&&d>q.r-1.6){q.hit.add(e);if(!C.S.vidi(q.x,q.z,e.x,e.z))continue;uder(e,q.w,q.s,q.d,atan2(e.x-q.x,e.z-q.z),q.k);if(q.omr)omr(e,q.omr)}}if(q.smaz)G.kul=G.kul.filter(k=>k.sekera||abs(D(k,q)-q.r)>.9)}if(G.prst.length)G.prst=G.prst.filter(q=>q.r<q.rm);
 if(G.seky.length){const z=G.seky.filter(q=>q.w.pre>0||!h.zbr.includes(q.w)||G.t-q.t>10);if(z.length){G.seky=G.seky.filter(q=>!z.includes(q));for(const q of z)zavolej(q);ruch('zebro')}}
 // déšť šípů
 for(const q of G.dest||[]){q.t-=dw;q.k-=dw;while(q.k<=0){q.k+=.045;const a=R()*6.283,l=q.r*Math.sqrt(R()),e=R()<.45?los(G.foes.filter(e=>zivy(e)&&D(e,q)<q.r)):null,x=e?e.x:q.x+sin(a)*l,z=e?e.z:q.z+cos(a)*l;C.fx({k:'sip_',x,z,t:.18,m:.18,c:q.s.bar});for(const e of G.foes)if(zivy(e)&&hypot(e.x-x,e.z-z)<e.r+.7){C.zran(e,5.2*q.s.ur,0,2,{sp:q.s.sp});if(!e.dead){C.ucinky(e,q.w,q.s,.3,0);if(q.L>2)C.stavy(e,{e_mraz:2},.8)}}}}if(G.dest?.length)G.dest=G.dest.filter(q=>q.t>0);
 // otáčivé světlo
 const v=h.majak;if(v){v.t-=dt;v.a+=dt*2*PI*v.n/v.m;for(let i=0;i<v.p;i++){const a=v.a+i*PI,l=delka(h.x,h.z,a,v.l);for(const e of[...G.foes]){if(!zivy(e)||(e.mjT||0)>G.t)continue;const dx=e.x-h.x,dz=e.z-h.z,p=dx*sin(a)+dz*cos(a);if(p>0&&p<l+e.r&&abs(dx*cos(a)-dz*sin(a))<e.r+.9){e.mjT=G.t+.3;C.zran(e,13*v.s.ur,a,8,{krit:1,sp:v.s.sp});if(!e.dead)C.ucinky(e,v.w,v.s,1.2,a);if(v.L>2)omr(e,1)}}C.fx({k:'paprsek',x:h.x+sin(a),z:h.z+cos(a),x2:h.x+sin(a)*l,z2:h.z+cos(a)*l,t:.035,m:.035,c:v.s.bar,w:.42})}if(v.t<=0)h.majak=null}}
// ---------- sekundární útoky ----------
const druhe=({zive,bl,po,K,smaz})=>({
hreb(w,s,h,L,c){const T=L>1?3:2;ruch('zabod');ruch('delo');C.otres(.9);C.tlak(h.x,1,h.z,.8);kr(Z.vlna,h.x,h.z,9,.45,c);for(const e of zive())if(D(e,h)<9.5){C.zran(e,11*s.ur,atan2(e.x-h.x,e.z-h.z),2);if(e.dead)continue;omr(e,T);C.fx({k:'sip_',x:e.x,z:e.z,t:.2,m:.2,c});kr(Z.paprsky,e.x,e.z,1.3,.4,c,.7);if(L>2)e.hreby=min(5,(e.hreby||0)+3);if(L>4)po(T*.9,()=>{if(!e.dead)vytrhni(e,w,s,max(4,e.hreby||0),1.3)})}},
cep(w,s,h,L,c){const n=L>4?2:1,T=L>1?6:4;ruch('vrceni');ruch('retez');for(let i=0;i<n;i++)K(w,s,h.x,h.z,h.a,{typ:'cep',d:5.4*s.ur,r:1.35,t:T,m:T,pohyb:'kolem',orb:h.a+i*PI,ob:T*1.35,Rk:3.6*(L>2?1.33:1),pruch:1,pr:99,od:0,ret:0,nav:0,bum:0,mrak:0,k:12,opak:.4,ohen:L>3?1:0,obr:1})},
zvek(w,s,h,L,c){const n=L>1?8:6;for(let i=0;i<n;i++)po(i*.2,()=>{ruch(i%2?'zvonek':'zvon');C.tlak(h.x,1,h.z,.5);C.otres(.4);C.G.prst.push({x:h.x,z:h.z,r:.4,rm:4+i*1.25,v:22,d:4.6*s.ur,k:9,w,s,hit:new Set,omr:L>4?.8:0,smaz:L>2,vel:1})})},
mozd(w,s,h,L,c){const n=[0,8,12,12,12,18][L],u=new Map;for(let i=0;i<n;i++)po(i*.09,()=>{const e=zive().sort((a,b)=>(u.get(a)||0)-(u.get(b)||0)||D(a,h)-D(b,h))[0];if(e)u.set(e,(u.get(e)||0)+1);const a=R()*6.283,q=e?R()*1.1:2+R()*5,x=(e||h).x+sin(a)*q,z=(e||h).z+cos(a)*q;ruch('kadi');hod(w,s,h.x,h.z,x,z,6*s.ur,2.1*(L>2?1.25:1),{ne:1,nes:L>3?1:0})})},
luk(w,s,h,L,c){const G=C.G,m=()=>{const e=zive().sort((a,b)=>zive().filter(f=>D(f,b)<4).length-zive().filter(f=>D(f,a)<4).length)[0];return e?{x:e.x,z:e.z}:{x:h.x+sin(h.a)*5,z:h.z+cos(h.a)*5}},l=G.dest||(G.dest=[]);ruch('kuse');const p=m();l.push({...p,r:4.4,t:L>1?3:2,k:0,s,w,L});kr(Z.vlna,p.x,p.z,4.4,.6,c,.7);if(L>4){const e=zive().filter(e=>D(e,p)>5)[0];const q=e?{x:e.x,z:e.z}:{x:p.x+4,z:p.z};l.push({...q,r:4.4,t:3,k:0,s,w,L});kr(Z.vlna,q.x,q.z,4.4,.6,c,.7)}},
lucr(w,s,h,L,c){const n=L>4?2:1;h.majak={a:h.a-.5,t:.9*n,m:.9*n,n:n*1.08,l:11*(L>1?1.3:1),p:L>3?2:1,s,w,L};ruch('paprsek')},
flin(w,s,h,L,c){const T=[0,4,5,5,7,7][L];h.enk=T;w.toc=1;w.nab=w.s.nab;w.pre=0;ruch('varhany');if(L>2||L>4)for(let i=1;i<T/.14;i++)po(i*.14,()=>{if(C.zb()!=w)return;const a=h.a;if(L>4)for(const o of[-1.57,1.57])K(w,s,h.x,h.z,a+o+(R()-.5)*.2,{nav:3});K(w,s,h.x,h.z,a+(R()-.5)*.5,{nav:7})})},
cibu(w,s,h,L,c){const n=L>1?14:10;for(let k=0;k<(L>4?2:1);k++)for(let i=0;i<n;i++){const a=i/n*6.283+k*.2,r=k?5:2.9,d=delka(h.x,h.z,a,r);zasad(w,s,h.x,h.z,h.x+sin(a)*d,h.z+cos(a)*d,7*s.ur,{ne:1,t:9,mrak:L>2?1.2:0})}ruch('flas');ruch('hod')},
sekr(w,s,h,L,c){const n=L>1?14:10,v=q=>{ruch('zebro');for(let i=0;i<n;i++)K(w,s,h.x,h.z,i/n*6.283+q*.2,{d:6.4*s.ur,t:.36,m:.36,pr:99,ret:0,k:6,r:.55});po(.4,()=>{for(let i=0;i<n;i++){const a=i/n*6.283+q*.2,l=delka(h.x,h.z,a,s.v*.36);zavolej({x:h.x+sin(a)*l,z:h.z+cos(a)*l,w,s:{...s,zpt:1},d:6.4*s.ur},L>2?2:1)}ruch('zebro')})};v(0);if(L>4)po(.55,()=>v(1))},
bic(w,s,h,L,c){const r=8*(L>1?1.3:1);ruch('sek');ruch('retez');C.otres(.6,h.a);const l=zive().filter(e=>D(e,h)<r&&(L>3||abs(uh(atan2(e.x-h.x,e.z-h.z)-h.a))<1.1));kr(Z.vlna,h.x,h.z,r*.8,.4,c);for(const e of l){const a=atan2(h.x-e.x,h.z-e.z),d=D(e,h);C.fx({k:'sek_',x:h.x,z:h.z,x2:e.x,z2:e.z,y:1.1,t:.25,m:.25,c,w:.1});if(!e.boss){const v=min(46,max(0,d-1.6)*9);e.kx+=sin(a)*v;e.kz+=cos(a)*v}C.zran(e,12*s.ur,a,0);if(!e.dead){omr(e,L>2?2.4:1.4);C.ucinky(e,w,{...s,e_hak:0},1,a)}}if(L>4)po(.45,()=>{ruch('parir');C.tlak(h.x,1,h.z,1);kr(Z.paprsky,h.x,h.z,4,.3,c);for(const e of zive())if(D(e,h)<3.6)C.zran(e,22*s.ur,atan2(e.x-h.x,e.z-h.z),14,{krit:1,sp:s.sp})})},
zalm(w,s,h,L,c){const n=L>1?30:20;ruch('tajna');for(let i=0;i<n;i++){stranka(w,s,i*6.283/n*2.4,s.d*1.9,{ne:1,sir:1.3+i%3*.45,nej:.7+i*.03,stit:L>2,pr:s.pr+(L>4?2:0),orb:i/n*6.283,t:6})}},
ladi(w,s,h,L,c){const G=C.G,l=zive();ruch('zvonek');kr(Z.vlna,h.x,h.z,10,.5,c);for(const e of l){e.lad=G.t+6;C.fx({k:'blesk',x:h.x,z:h.z,x2:e.x,z2:e.z,t:.3,m:.3,c})}for(let k=0;k<(L>1?2:1);k++)po(.45+k*.4,()=>{ruch('zvon');ruch('krystal');C.tlak(h.x,1,h.z,1);C.otres(.7);const z=zive().filter(e=>e.lad>G.t),q=1+min(1,z.length*.06);for(const e of z){C.zran(e,13*s.ur*q*(L>2?1.3:1)*(k?.7:1),atan2(e.x-h.x,e.z-h.z),6,{sp:s.sp});kr(Z.paprsky,e.x,e.z,1.6,.3,c,.8);if(!e.dead){if(L>4)omr(e,1.4);C.ucinky(e,w,s,.8,0)}}})}});
// ---------- kreslení ----------
const tvar=new Set(['hreb','cep','mina','cibule','list','sekr','ton']);
// vrací true, když střelu nakreslil
function kresliS(b,t,X,F,P,sv,zare){if(!tvar.has(b.typ))return false;const a=atan2(b.vx,b.vz),s=b.s,c=s.bar,p=1-b.t/(b.m||1);
 if(b.typ=='hreb'){F.hrebik.dej(b.x,b.y,b.z,1.1,0,a,t*20);C.ef.st.usek(b.x-sin(a)*1.1,b.y,b.z-cos(a)*1.1,b.x,b.y,b.z,.1,c,.6,1)}
 else if(b.typ=='cep'){const m=stred(b),q=b.obr?1:.42,y=b.obr?1.3:1.15;F.kadi2.dej(b.x,y,b.z,q,t*5,b.orb,0);const x0=m.x+sin(b.orb)*.5,z0=m.z+cos(b.orb)*.5,n=b.obr?9:7;for(let i=0;i<n;i++){const u=(i+.5)/n,v=(i+1)/n-.02;X.usk.usek(x0+(b.x-x0)*(u-.5/n),1.2+(y-1.2)*u,z0+(b.z-z0)*(u-.5/n),x0+(b.x-x0)*v,1.2+(y-1.2)*v,z0+(b.z-z0)*v,i%2?.05:.09,'#9a9488',.8)}
  const o=b.orb-.5,r=hypot(b.x-m.x,b.z-m.z);C.ef.st.usek(m.x+sin(o)*r,y,m.z+cos(o)*r,b.x,y,b.z,b.obr?.7:.3,c,.45,1);X.zar.dej(b.x,.05,b.z,b.obr?3:1.6,1,b.obr?3:1.6,0,0,0,c,.5);sv.dej(b.x,b.z,b.obr?6:3.6,c,.5);if(R()<.5)C.kour(b.x,y,b.z,1,b.obr?.5:.24,'#b8a8b0',1)}
 else if(b.typ=='mina'){const y=1.2*(1-p)+4*b.lh*p*(1-p);if(!C.fp||D(b,C.G.h)>2.2)F.kul.dej(b.x,y,b.z,C.fp?.22:.3,t*9,a,0);const u=max(0,p-.12),y0=1.2*(1-u)+4*b.lh*u*(1-u);C.ef.st.usek(b.x-b.vx*.12*b.m,y0,b.z-b.vz*.12*b.m,b.x,y,b.z,.2,c,.7,1);X.kruh.dej(b.x+b.vx*b.t,.05,b.z+b.vz*b.t,b.bum*(1-.25*p),1,b.bum*(1-.25*p),0,0,0,c,.5);X.zar.dej(b.x,.05,b.z,1.1,1,1.1,0,0,0,'#000000',.2)}
 else if(b.typ=='cibule'){const l=b.leti>0?1-b.leti/.3:1,q=b.leti>0?.5:.75+.25*min(1,(b.m-b.t-.3)*4)+.04*sin(t*5+b.x*3);F.cibule.dej(b.x,b.leti>0?1.2*(1-l)+sin(l*PI)*.9:0,b.z,q,0,b.x*3+b.z,0);if(!(b.leti>0)){X.zar.dej(b.x,.05,b.z,1.7,1,1.7,0,0,0,c,.32+.12*sin(t*4+b.z));sv.dej(b.x,b.z,2.6,c,.3)}}
 else if(b.typ=='list'){F.list.dej(b.x,b.y+.12*sin(t*6+b.orb*3),b.z,.75*b.r/.3,b.cek?.35*sin(t*9+b.orb):1.2,b.cek?b.orb+1.57:a,b.cek?.5:t*14);zare.dej(b.x,b.y,b.z,.34,0,14,c,.32,1);if(!b.cek)C.ef.st.usek(b.x-sin(a)*1.4,b.y,b.z-cos(a)*1.4,b.x,b.y,b.z,.2,c,.6,1)}
 else if(b.typ=='sekr'){const q=1.35*b.r/.42;P.hrob.sekr.dej(b.x,b.y,b.z,min(1.9,q),PI/2,t*24*(b.zp?-1:1),0);X.zar.dej(b.x,.05,b.z,1.2,1,1.2,0,0,0,c,.45);C.ef.st.usek(b.x-sin(a)*1.2,b.y,b.z-cos(a)*1.2,b.x,b.y,b.z,.24,c,b.zp?.8:.45,1)}
 else{const q=.34+p*.5;for(const o of[0,.5]){const x=b.x-sin(a)*o,z=b.z-cos(a)*o;X.oblouk.dej(x,1.2,z,q*(1-o*.4),1,q*(1-o*.4),0,a-PI/2,0,c,.95-o)}zare.dej(b.x,1.2,b.z,.4,0,14,c,.6,1)}
 return true}
function kresli(X,F,P,sv,zare,na,t){const G=C.G;for(const q of G.prst){const u=q.r/q.rm,a=(1-u*u)*.5;X.prsten.dej(q.x,.5,q.z,q.r,1,q.r,0,0,0,q.s.bar,a);if(q.vel)X.prsten.dej(q.x,.9,q.z,max(.1,q.r-.5),1,max(.1,q.r-.5),0,0,0,q.s.bar,a*.6);X.prsten.dej(q.x,.06,q.z,q.r*.97,1,q.r*.97,0,0,0,q.s.bar,a*.5);sv.dej(q.x,q.z,q.r+2,q.s.bar,.4*a)}
 for(const q of G.seky)if(na(q.x,q.z)){P.hrob.sekr.dej(q.x,.3,q.z,1.3,-2.3,q.a,.25);X.zar.dej(q.x,.05,q.z,1,1,1,0,0,0,q.s.bar,.35)}
 for(const f of G.fx)if(f.k=='sip_'){const p=1-f.t/f.m,y=6*(1-p);C.ef.st.usek(f.x+.5*(1-p),y+1.8,f.z-.6*(1-p),f.x,y,f.z,.16,f.c,.9,1);if(!f.ef&&p>.6){f.ef=1;kr(Z.vlna,f.x,f.z,.8,.2,f.c,.6)}}
 // hřeby v nepřátelích a rozeznělí nepřátelé
 for(const e of G.foes){if(!(e.hreby>0||e.lad>G.t)||e.sn>0||!na(e.x,e.z))continue;for(let i=0;i<min(6,e.hreby||0);i++){const a=i*2.4+e.x;F.hrebik.dej(e.x+sin(a)*e.r*.75,(.7+i%3*.35)*(e.s||1),e.z+cos(a)*e.r*.75,1,.2,a+PI,0)}if(e.lad>G.t)sv.dej(e.x,e.z,2.4,'#7ef0e8',.5+.2*sin(t*22+e.x))}
 // natahovaný luk
 const h=G.h,q=h.tah;if(q>.05&&C.zb().s.tah&&!C.fp){const r=1.7-1*min(1,q);zare.dej(h.x+sin(h.a)*r,1.25,h.z+cos(h.a)*r,.25+.4*q,0,14,C.zb().s.bar,.25+.6*q,1)}}
return{salva,zasad,pohyb,zasah,poloz,toc,krok,druhe,kresliS,kresli}}
