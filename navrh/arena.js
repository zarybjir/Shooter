// Síň bosse, která se během souboje mění (jen pravidla, kreslí ji arenaObraz.js): sloupy, které prasknou a spadnou, napnuté řetězy, proražená stěna a světla, která umí zhasnout.
// Sloup je dlaždice 6 (kryje před střelami i hákem). Seznam S.sloupyB patří patru: u souvislých ho dá plán (planKrypty.js), jinde ho síni postaví priprav() v době, kdy je tma.
// Pravidlo pro hráče je všude stejné: první náraz sloup naštípne, druhý ho shodí. Padá ve směru, kterým ho někdo strhl, a drtí všechny, i bosse.
// Co se v síni zničilo, drží G.arU jako obyčejné hodnoty, takže to přežije uložení. Naráz leží nejvýš STROP_S sloupů, zbylé jen praskají.
import{abs,sin,cos,atan2,hypot,PI,min,max,R,cl,mira,D}from'./pomoc.js';import{ruch}from'./zvuk.js';import{RADY_S}from'./bossFaze.js';
const MW=92;
// dos = kam dosáhne spadlý sloup, sir = polovina šířky, pad = jak dlouho padá, omr = jak dlouho boss po zásahu leží
export const SLOUP={dos:6.8,sir:1.15,pad:.72,omr:2.3,sila:.085},STROP_S=5,STROP_R=3;
export function arena(C){
let tm=null;// světla: {typ:'zhas'|'rozsvit'|'sero',x,z,t,v}
const stav=()=>{const G=C.G;return G.arU?.p===G.patro&&G.arU||(G.arU={p:G.patro,s:[],n:[],ret:[],d:null,v:[]})};
const sloupy=()=>{const m=C.G.mb;return m&&C.S.sloupyB?C.S.sloupyB.filter(s=>s.m==m.id):[]},stoji=()=>sloupy().filter(s=>s.st<2);
const dlazdice=(k,t)=>{const S=C.S;S.t[k]=t;S.data[k*4]=1;if(t==6)S.pilire.add(k);else S.pilire.delete(k);S.mapT.needsUpdate=true;S.zakO=null;S.visN=(S.visN||0)+1};
// ---------- sloupy ----------
function pridej(x,z,m){const S=C.S,k=S.i(x/2|0,z/2|0);dlazdice(k,6);const s={x,z,k,m,st:0,a:0,t:0,tr:0};S.sloupyB.push(s);return s}
// postaví sloupy tam, kde žádné nejsou (síň v hlubinách). Kolem sloupu musí zůstat volno, takže nikomu nezavře cestu.
function priprav(m){const G=C.G,S=C.S,h=G.h;if(G.rez!='kobka'||!m||S.sloupyB.some(s=>s.m==m.id))return;const U=stav();for(const[a,b]of RADY_S){const X=(m.x+a)/2|0,Z=(m.z+b)/2|0,x=X*2+1,z=Z*2+1;let ok=hypot(x-h.x,z-h.z)>2.6&&!S.ob.some(o=>hypot(o.x-x,o.z-z)<o.r+1.9);for(let j=-1;j<2&&ok;j++)for(let i=-1;i<2;i++){const k=S.i(X+i,Z+j);if(S.t[k]!=1||S.rm[k]!=m.id)ok=false}if(ok){pridej(x,z,m.id);U.n.push([x,z])}}S.pole(h.x,h.z,1)}
function praskni(s){if(s.st)return true;s.st=1;s.tr=.35;ruch('br_prask',s);if(!C.sim){C.fy.prach(s.x,s.z,.8);for(let i=0;i<5;i++)C.fy.kus('kuKamen',s.x+(R()-.5),1.5+R()*3.5,s.z+.6,(R()-.5)*4,1+R()*2,1+R()*3,.1+R()*.12,18)}return false}
// strhne sloup směrem a; kdo = boss, který za tím stojí. Vrátí nepravdu, když už jich leží dost.
function shod(s,a,o={}){const U=stav();if(s.st>1)return false;if(U.s.filter(q=>q[1]>1).length>=STROP_S){praskni(s);return false}s.st=2;s.a=a;s.t=-(o.za||0);s.pad=o.pad||SLOUP.pad;s.sila=o.sila??SLOUP.sila;U.s.push([s.k,3,+a.toFixed(3)]);ruch('br_pada',s);C.otres(.5);
 if(!o.tise)C.G.pruhy.push({x:s.x+sin(a)*.8,z:s.z+cos(a)*.8,a,l:SLOUP.dos-.8,w:SLOUP.sir*2,t:s.pad+(o.za||0),m:s.pad+(o.za||0),nab:0,nic:1});return true}
// sloup místo dlaždice: pahýl a tři bubny, mezi kterými se dá projít; do úzkého místa je hra udělá průchozí
function trosky(s,nove){const S=C.S,G=C.G;dlazdice(s.k,1);S.vid&&(S.vid[s.k]=1);S.rek({id:0},s.x,s.z,'sloupPa',{r:.8,hp:1e9,s:1,ry:s.a});const buben=(x,z,ry)=>S.rek({id:0},x,z,'sloupBu',{r:.68,hp:26,s:1,ry,plo:S.uzko(x,z,.68)?1:0});if(!nove)for(const[x,z,ry,k]of G.arU?.b||[]){if(k==s.k)buben(x,z,ry)}else for(const[i,l]of[2.3,3.9,5.6].entries()){const x=s.x+sin(s.a+(i-1)*.05)*l,z=s.z+cos(s.a+(i-1)*.05)*l;if(S.dl(x/2|0,z/2|0)!=1||S.mist(x,z)!=s.m||S.ob.some(o=>hypot(o.x-x,o.z-z)<o.r+.75))continue;buben(x,z,s.a+(i-1)*.22+(i==2?.3:0));S.ob.at(-1).sloup=s.k}S.ob=[...S.ob];if(nove)S.pole(G.h.x,G.h.z,1)}
function dopad(s){const G=C.G;G.merU?.('sloup padl');const h=G.h,b=G.boss;s.st=3;const sa=sin(s.a),ca=cos(s.a),v=(o,q)=>{const x=o.x-s.x,z=o.z-s.z,u=x*sa+z*ca;return u>.2&&u<SLOUP.dos+q*.5&&abs(x*ca-z*sa)<SLOUP.sir+q};
 ruch('br_dopad',s);C.otres(1.5);C.stopni(.06);C.fy.vlna(s.x+sa*3.5,s.z+ca*3.5,8,1);C.tlak(s.x+sa*3.5,.6,s.z+ca*3.5,1.2);if(!C.sim)for(let i=1;i<6;i++){C.fy.prach(s.x+sa*i*1.2,s.z+ca*i*1.2,1.1);C.fy.kus('kuKamen',s.x+sa*i*1.2,.6,s.z+ca*i*1.2,(R()-.5)*7,2+R()*3,(R()-.5)*7,.14+R()*.2,30)}
 for(const o of[...C.S.ob])if(o.hp<1e6&&v(o,o.r*.6))C.rozbij(o,30,s.a);
 for(const e of[...G.foes])if(!e.dead&&!(e.sn>0)&&!(e.klek>0)&&e.st!='kleci'&&v(e,e.r*.7)){if(e.boss){if(s.sila)drt(e,s.sila,s.a)}else C.zran(e,e.mala?1e5:e.max*.8,s.a,8,{past:1})}
 if(!G.prom&&v(h,.25))C.rana(h.x-sa,h.z-ca,5);trosky(s,1);for(const r of[...stav().ret])if(r.k===s.k)pretrhni(r)}
// boss pod sloupem: velká rána a dlouhé omráčení
function drt(e,sila,a,t=SLOUP.omr){if(e.dead||e.klek>0||C.G.prom)return;C.G.merU?.('boss pod sloupem');e.nehm=0;e.hk=null;e.rada=null;C.zran(e,e.max*sila,a,0,{past:1});if(e.dead||e.klek>0)return;e.st='omr';e.t=t;e.y=0;C.G.pruhy=C.G.pruhy.filter(p=>p.od!=e);ruch('zlomek');ruch('umir',e);C.otres(1.2);if(!C.sim)C.jiskry(e.x,3,e.z,24,'#e8dcc4',16);C.chvej?.(.8,.5,200)}
// stojící sloup, kterým prochází úsečka (hák, řetěz, tělo); nejbližší k jejímu začátku
function naCeste(ax,az,bx,bz,w=0){let b=null,q=1e9;const dx=bx-ax,dz=bz-az,l=dx*dx+dz*dz||1e-6;for(const s of stoji()){const t=cl(((s.x-ax)*dx+(s.z-az)*dz)/l,0,1);if(hypot(ax+dx*t-s.x,az+dz*t-s.z)<.95+w&&t<q){q=t;b=s}}return b}
const nejbliz=(o,do_=99,f)=>stoji().filter(s=>D(s,o)<do_&&(!f||f(s))).sort((a,b)=>D(a,o)-D(b,o))[0]||null;
// ---------- napnuté řetězy ----------
// kdo přes něj přejde, klopýtne; úskok ho přeskočí. Boss, který přes něj běží, upadne a řetěz praskne.
function napni(ax,az,bx,bz,k){const U=stav();if(hypot(bx-ax,bz-az)<3)return;U.ret.push({ax,az,bx,bz,k});if(U.ret.length>STROP_R)U.ret.shift();ruch('br_napne',{x:(ax+bx)/2,z:(az+bz)/2})}
function pretrhni(r){const U=stav(),i=U.ret.indexOf(r);if(i<0)return;U.ret.splice(i,1);ruch('br_praskne',{x:r.ax,z:r.az});if(!C.sim)for(let i=1;i<8;i++)C.jiskry(r.ax+(r.bx-r.ax)*i/8,1,r.az+(r.bz-r.az)*i/8,3,'#cdbfa8',9)}
const uCary=(r,o)=>{const dx=r.bx-r.ax,dz=r.bz-r.az,t=((o.x-r.ax)*dx+(o.z-r.az)*dz)/(dx*dx+dz*dz||1);return t<.06||t>.94?99:hypot(r.ax+dx*t-o.x,r.az+dz*t-o.z)};
function retezy(dt){const G=C.G,h=G.h,U=G.arU;if(U?.p!==G.patro||!U.ret.length||!G.boj||G.boj.kon)return;for(const r of[...U.ret]){if(h.sk<=0&&uCary(r,h)<.42){h.vx*=Math.exp(-26*dt);h.vz*=Math.exp(-26*dt);if(!(r.zv>G.t)){r.zv=G.t+.6;ruch('retez',h);r.ot=.4}}else if(h.sk>0&&uCary(r,h)<.42)r.ot=.4;r.ot=max(0,(r.ot||0)-dt);
  const e=G.boss;if(e&&!e.dead&&e.st=='beh'&&uCary(r,e)<e.r*.6){G.merU?.('boss přes řetěz');pretrhni(r);drt(e,.03,e.a,2.1);return}
  for(const f of G.foes)if(!f.boss&&!f.dead&&!(f.sn>0)&&f.st=='jde'&&!(f.y>.5)&&!(f.reT>G.t)&&uCary(r,f)<.4){f.reT=G.t+2.5;f.st='odd';f.t=.55;r.ot=.3}}}
// ---------- proražená stěna ----------
// severní stěna síně, ze které může boss vtrhnout: nad ní nic není, před ní je volno a hrdina ji má v záběru
function stena(m,h){const S=C.S;let b=null,q=1e9;for(let y=m.y0;y<=m.y1;y++)for(let x=m.x0+2;x<=m.x1-2;x++){const k=S.i(x,y);if(S.rm[k]!=m.id||S.t[k]!=1)continue;let ok=true;for(let i=-1;i<2&&ok;i++){const v=S.t[k-MW+i];if(v!=0&&v!=6||S.pilire.has(k-MW+i)||S.t[k+i]!=1||S.t[k+MW+i]!=1)ok=false}if(!ok)continue;const X=x*2+1,Z=y*2+1;if(S.ob.some(o=>hypot(o.x-X,o.z-Z-1)<o.r+1.9)||S.brany.some(g=>hypot(g.x-X,g.z-Z)<5))continue;const d=hypot(X-h.x,Z-h.z),w=abs(d-14)+abs(X-h.x)*.35+(d<6?30:0);if(w<q){q=w;b={x:X,z:Z}}}return b}
// zdi v otvoru se přestanou kreslit, dlaždice zůstane plná, takže ven nikdo nevyjde
function proraz(x,z,tise){const S=C.S,X=x/2|0,Z=(z/2|0)-1;for(let i=-1;i<2;i++){S.bourano.add(S.i(X+i,Z));S.otvoryB.add(S.i(X+i,Z))}if(!tise)stav().d=[x,z]}
// ---------- světla ----------
// násobek každého světla v síni; mimo souboj vždy 1
// světla patří jednomu běhu a patru: po smrti nebo na dvoře platí zase všechna naplno
const sv_=o=>{tm={...o,t:0,G:C.G,p:C.G.patro}},plati=()=>{if(tm&&(tm.G!==C.G||tm.p!==C.G.patro))tm=null;return tm};
const DOSAH=44,svit=(x,z)=>{if(!tm||!plati())return 1;const d=hypot(x-tm.x,z-tm.z);if(d>DOSAH)return 1;if(tm.typ=='zhas'){const r=34*(1-tm.t/tm.m);return d>r?max(0,1-(d-r)*.5)*1+0:1}if(tm.typ=='rozsvit'){const r=tm.t*26;return tm.v0+(tm.v-tm.v0)*cl((r-d)*.35,0,1)}return tm.v0+(tm.v-tm.v0)*min(1,tm.t/tm.m)};
// celková tma (0 až 1) pro hlavní světlo
const tma=()=>!plati()?0:tm.typ=='zhas'?min(1,tm.t/tm.m)*.92:(1-(tm.v0+(tm.v-tm.v0)*min(1,tm.t/tm.m)))*.9;
const zhasni=(x,z,m=1.3)=>sv_({typ:'zhas',x,z,m,v:0}),rozsvit=(x,z,v=1,m=1.2)=>sv_({typ:'rozsvit',x,z,m,v0:plati()?tm.typ=='zhas'?0:tm.v:1,v}),sero=(v,m=.8)=>{const s=C.G.mb||C.G.h;sv_({typ:'sero',x:s.x,z:s.z,m,v0:plati()?tm.typ=='zhas'?0:tm.v:1,v})};
// ---------- průběh ----------
function krok(dt){const G=C.G;if(plati()){tm.t+=dt;if(tm.typ=='rozsvit'&&tm.v>=1&&tm.t>2.6||!G.boss&&!G.boj&&tm.v<1&&tm.t>3)tm=null}for(const s of C.S.sloupyB||[]){if(s.tr>0)s.tr-=dt;if(s.st==2&&(s.t+=dt)>=s.pad)dopad(s)}retezy(dt);if(G.prom&&G.foes.some(f=>f.boss&&f.dead))G.prom=null}
// konec souboje: jak síň vypadá, si patro pamatuje i přes uložení
function zapis(){const U=stav();U.s=sloupy().filter(s=>s.st).map(s=>[s.k,s.st>1?3:1,+s.a.toFixed(3)]);U.b=C.S.ob.filter(o=>o.typ=='sloupBu').map(o=>[+o.x.toFixed(2),+o.z.toFixed(2),+o.ry.toFixed(2),o.sloup])}
// po načtení uložené hry: patro vzniklo znovu celé, zničené věci se do něj vrátí
function obnov(){const G=C.G,S=C.S,U=G.arU;tm=null;if(!U||U.p!==G.patro||!S.sloupyB)return;const m=G.mist?.find(m=>m.typ=='boss');if(!m||m.stav!='hotovo'){/* boj se neukládá: síň začne znovu celá */G.arU=null;return}for(const[x,z]of U.n||[])if(!S.sloupyB.some(s=>s.x==x&&s.z==z))pridej(x,z,m.id);for(const[k,st,a]of U.s){const s=S.sloupyB.find(s=>s.k==k);if(s&&s.st<2){s.st=st;s.a=a;if(st>1)trosky(s)}}if(U.d)proraz(U.d[0],U.d[1],1)}
const odloz=(t,x,z,a)=>{const v=stav().v;v.push([t,+x.toFixed(2),+z.toFixed(2),+a.toFixed(2)]);if(v.length>6)v.shift()};
return C.ar={stav,sloupy,stoji,priprav,praskni,shod,drt,naCeste,nejbliz,napni,pretrhni,uCary,stena,proraz,svit,tma,zhasni,rozsvit,sero,krok,obnov,zapis,odloz,pridej}}
