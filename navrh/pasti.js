// Zařízení, která spouští hráč, mu neublíží. Zraňují jen pily, ostny, jezírka a propasti.
// Zařízení v krajině: lustry, zvony, ohniště, děla, vozíky, portály, zrcadla, sloupy, páky, olej, pily a rituální svíce.
import{mira,abs,sin,cos,atan2,hypot,PI,min,max,R,exp,cl,uh,los,D}from'./pomoc.js';import{ruch}from'./zvuk.js';
export function pasti(C){
const sila=()=>mira('lop',C.G.vi)*(1+(C.G.up.zednik||0)),tady=v=>v.x!=null&&abs(v.x-C.G.h.x)<30&&abs(v.z-C.G.h.z)<24;
const drt=(x,z,r,d,o={})=>{const G=C.G;for(const e of[...G.foes])if(!e.dead&&hypot(e.x-x,e.z-z)<r+e.r){C.zran(e,d*sila()*(e.boss?1.4:1),atan2(e.x-x,e.z-z),o.k??12,{past:1});if(o.omr&&!e.dead&&!e.boss){e.st='omr';e.t=o.omr}}};
// pád lustru, skácení sloupu
const spadni=v=>{if(v.st)return;v.st=1;v.vy=0;ruch('retez');C.jiskry(v.x,v.y+1.5,v.z,10,'#ffb222',9)};
const skac=(v,a)=>{if(v.st)return;v.st=1;v.a=Math.round(a/(PI/4))*(PI/4);v.f=0;C.S.ob=C.S.ob.filter(o=>o!=v.ob);ruch('kamen');C.kour(v.x,.4,v.z,8,.8,['#6a65b0','#4a4588'],5)};
const zapal=v=>{if(v.hori>0)return;v.hori=4.5;ruch('plamen');C.svetlo(v.x,1,v.z,7,'#ff8a1a',.4)};
// úder lopatou: hit(o,d,dosah) říká, jestli je věc v máchnutí
function lopata(h,uv,ds,sh){const G=C.G;for(const v of C.S.zar){if(!tady(v)||sh.has(v)||v.x==null)continue;const d=D(v,h)-(v.ob?.r||.6);if(!uv(v,d,ds))continue;const a=h.ska;
  if(v.typ=='zvon'&&v.cd<=0){sh.add(v);zvon(v)}
  else if(v.typ=='delo'){sh.add(v);if(v.nab>0){v.nab--;v.cd=v.cd>0?v.cd:6;v.a=h.a;v.zp=1;const x=v.x+sin(v.a)*1.3,z=v.z+cos(v.a)*1.3;G.moje.push({typ:'delo',x,z,y:1.1,vx:sin(v.a)*30,vz:cos(v.a)*30,d:16*sila(),r:.55,t:1.2,m:1.2,k:18,pr:0,od:0,nav:0,ret:0,bum:2.8,hit:new Map});ruch('delo');C.otres(1.2,v.a);C.stopni(.05);C.kour(x,1.1,z,14,1,['#e8e0f0','#b8aed0','#8a8478'],8);C.svetlo(x,1.3,z,9,'#ffc060',.18);C.fx({k:'vys',x,z,y:1.2,r:2.6,t:.12,m:.12,c:'#ffd24a'})}else ruch('prazdno')}
  else if(v.typ=='vozik'&&v.v==0){sh.add(v);v.v=v.p>.5?-1:1;v.ry=0;v.hit=new Map;ruch('vozik');C.otres(.4,a)}
  else if(v.typ=='ohniste'&&!(v.cd>0)){sh.add(v);v.cd=9;ruch('plamen');for(let i=1;i<8;i++){const b=a+(R()-.5)*.7,l=.9+i*.75;G.ohne.push({x:v.x+sin(b)*l,z:v.z+cos(b)*l,t:2.6-i*.1,d:9})}C.kour(v.x+sin(a),1,v.z+cos(a),10,.6,['#ffe14a','#ff8a1a'],8)}
  else if(v.typ=='sloupP'&&!v.st){sh.add(v);if(--v.hp<=0)skac(v,a);else{ruch('kamen');v.tr=.25;C.jiskry(v.x,1.2,v.z,12,'#b9b4e8',12)}}
  else if(v.typ=='paka'&&v.cd<=0){sh.add(v);v.cd=4;v.on=!v.on;ruch('paka');for(const o of C.S.hroty)if(D(o,v)<12)o.f=1.95;for(const p of C.S.zar)if(p.typ=='pila'&&D(p,v)<16)p.st=4}
  else if(v.typ=='rsvice'&&!(v.hori>0)&&!v.hot){sh.add(v);svice(v)}
  else if(v.typ=='lustr'&&!v.st){sh.add(v);spadni(v)}
  else if(v.typ=='zrcadlo'){sh.add(v);v.a+=PI/4;ruch('cink')}}}
function zvon(v){const G=C.G;v.cd=14;v.kyv=1;ruch('zvon');C.otres(.9);C.fy.vlna(v.x,v.z,10,1);C.fx({k:'kruh',x:v.x,z:v.z,r0:1,r1:9,t:.45,m:.45,c:'#ffe08a'});C.fx({k:'kruh',x:v.x,z:v.z,r0:.5,r1:7,t:.6,m:.6,c:'#fff3d0'});C.tlak(v.x,1.5,v.z,1.2);C.me.zvukem(v.x,v.z,9);for(const k of G.kul)if(D(k,v)<9){k.t=0;C.jiskry(k.x,1.2,k.z,3,'#ffe08a',8)}for(const e of G.foes)if(!(e.sn>0)&&D(e,v)<9){if(e.boss||e.elit)e.t=max(e.t,.8);else{e.st='omr';e.t=1.6}C.zran(e,2*sila(),atan2(e.x-v.x,e.z-v.z),16,{past:1})}}
function svice(v){const G=C.G;v.hori=11;ruch('svice');C.svetlo(v.x,1.6,v.z,6,'#ffb04a',.4);const vs=C.S.zar.filter(q=>q.typ=='rsvice'&&q.sk==v.sk);if(vs.length&&vs.every(q=>q.hori>0)){for(const q of vs){q.hot=1;q.hori=1e9}ruch('tajna');C.tlak(v.x,1,v.z,1.4);for(const e of G.foes)if(!(e.sn>0)&&D(e,v)<18)C.zran(e,9*sila(),R()*6,8,{past:1});C.hodM(v.x,v.z,Math.round(12+G.vi*2));C.zar(100);C.ui.vzal('Candles lit',true)}}
// moje střela proletěla kolem / trefila zařízení; vrací true, když střelu pohltilo nebo otočilo
function strela(b,dt){const G=C.G;for(const v of C.S.zar){if(v.x==null||abs(v.x-b.x)>3||abs(v.z-b.z)>3)continue;const d=hypot(v.x-b.x,v.z-b.z);
  if(v.typ=='lustr'&&!v.st&&d<.8&&b.d>0){v.hp=(v.hp??3.5)-b.d;v.tr=.15;if(v.hp<=0)spadni(v)}
  else if(v.typ=='ohniste'&&d<1.05&&!b.hori&&!(v.cd>0)&&b.typ!='delo'){b.hori=1;C.kour(b.x,b.y,b.z,1,.3,'#ff8a1a',2)}
  else if(v.typ=='portal'&&d<.95&&!(b.pt>G.t)){const p=v.par;b.pt=G.t+.25;b.x=p.x+(b.x-v.x);b.z=p.z+(b.z-v.z);p.bl=v.bl=.2}
  else if(v.typ=='zrcadlo'&&d<.75&&!b.zr){b.zr=1;const c=C.cilOd(b.x,b.z,14),w=hypot(b.vx,b.vz),a=c?atan2(c.x-b.x,c.z-b.z):atan2(b.vx,b.vz)+PI-2*(atan2(b.vx,b.vz)-v.a);b.vx=sin(a)*w;b.vz=cos(a)*w;b.d*=1.6;b.t=max(b.t,.4);b.hit?.clear();v.bl=.18;ruch('cink');C.jiskry(b.x,1.3,b.z,6,'#bfe9ff',14)}
  else if(v.typ=='sloupP'&&!v.st&&d<.75&&b.d>=4){v.hp-=.5;if(v.hp<=0)skac(v,atan2(b.vx,b.vz))}
  else if(v.typ=='olej'&&b.hori&&d<v.r)zapal(v);else if(v.typ=='rsvice'&&b.hori&&d<.7&&!(v.hori>0)&&!v.hot)svice(v)}}
// nepřátelská střela: portál a zrcadlo
function cizi(k){const G=C.G;for(const v of C.S.zar){if(v.x==null||abs(v.x-k.x)>1.2||abs(v.z-k.z)>1.2)continue;if(v.typ=='portal'&&D(v,k)<.95&&!(k.pt>G.t)){const p=v.par;k.pt=G.t+.3;k.x=p.x+(k.x-v.x);k.z=p.z+(k.z-v.z);p.bl=v.bl=.2}else if(v.typ=='zrcadlo'&&D(v,k)<.75&&!k.sekera){k.t=0;v.bl=.18;C.odrazMoje(k);return}}}
function vybuch(x,z,r){for(const v of C.S.zar){if(v.x==null)continue;const d=hypot(v.x-x,v.z-z);if(d>r+.8)continue;if(v.typ=='lustr')spadni(v);else if(v.typ=='sloupP'&&!v.st){v.hp--;if(v.hp<=0)skac(v,atan2(v.x-x,v.z-z))}else if(v.typ=='olej')zapal(v);else if(v.typ=='vozik'&&v.v==0){v.v=v.p>.5?-1:1;v.hit=new Map}}}
function krok(dw,dh){const G=C.G,h=G.h,S=C.S;for(const v of S.zar){if(!tady(v))continue;v.t+=dw;v.cd-=dw;v.bl-=dw;v.tr-=dw;v.kyv=(v.kyv||0)*exp(-1.1*dw);
  if(v.typ=='lustr'&&v.st==1){v.vy+=34*dw;v.y-=v.vy*dw;if(v.y<=.35){v.y=.35;v.st=2;ruch('lustr');C.otres(1.2);C.stopni(.05);C.tlak(v.x,.5,v.z,1);drt(v.x,v.z,2.1,15,{k:10,omr:1});C.kour(v.x,.4,v.z,12,.9,['#b8b0a4','#a89cc0'],8);C.jiskry(v.x,.8,v.z,30,'#ffb222',22);C.skvrna(v.x,v.z,1.4,'#0c0808');for(let i=0;i<7;i++)G.ohne.push({x:v.x+cos(i*.9)*1.2,z:v.z+sin(i*.9)*1.2,t:2.4+R(),d:8});for(const o of S.zar)if(o.typ=='olej'&&D(o,v)<o.r+1.4)zapal(o);for(const o of[...S.ob])if(D(o,v)<1.8)C.rozbij(o,20)}}
  else if(v.typ=='sloupP'&&v.st==1){v.f+=dw*3.2;if(v.f>=1){v.st=2;ruch('lustr');C.otres(1.4);C.stopni(.05);for(let i=1;i<7;i++){const x=v.x+sin(v.a)*i*.95,z=v.z+cos(v.a)*i*.95;C.kour(x,.4,z,4,.8,['#b8b0a4','#8a86b8'],6);drt(x,z,.75,i==1?18:18,{k:12});for(const o of[...S.ob])if(hypot(o.x-x,o.z-z)<1)C.rozbij(o,20)}}}
  else if(v.typ=='delo'){if(v.nab<3&&v.cd<=0){v.nab++;v.cd=6}v.zp=(v.zp||0)*exp(-9*dw);if(D(v,h)<2.8)v.a+=uh(h.a-v.a)*min(1,dw*8)}
  else if(v.typ=='vozik'&&v.v){v.s=min(17,(v.s||3)+26*dw);v.x+=v.v*v.s*dw;if(R()<dw*30)C.jiskry(v.x-v.v,.2,v.z+(R()<.5?.4:-.4),2,'#ffb222',9);for(const e of[...G.foes])if(!e.dead&&!(e.sn>0)&&abs(e.z-v.z)<.85+e.r&&abs(e.x-v.x)<1.2+e.r&&!v.hit.has(e)){v.hit.set(e,1);C.zran(e,15*sila(),v.v>0?PI/2:-PI/2,24,{past:1});C.stopni(.04);C.otres(.6)}for(const o of[...S.ob])if(!o.zar&&abs(o.z-v.z)<1.1&&abs(o.x-v.x)<1.3)C.rozbij(o,20);if(v.v>0?v.x>=v.a1:v.x<=v.a0){v.x=v.v>0?v.a1:v.a0;v.p=v.v>0?1:0;v.v=0;v.s=0;ruch('kamen');C.otres(.7);C.jiskry(v.x,.6,v.z,18,'#ffb222',16)}}
  else if(v.typ=='portal'){if(D(v,h)<.85&&!(h.pt>G.t)&&G.stav=='hra'){const p=v.par;h.pt=G.t+.6;h.x=p.x;h.z=p.z;p.bl=v.bl=.35;ruch('portal');C.fx({k:'kruh',x:p.x,z:p.z,r0:.4,r1:2.6,t:.3,m:.3,c:'#8f6bff'});h.nez=max(h.nez,.25)}}
  else if(v.typ=='olej'){if(v.hori>0){v.hori-=dw;for(const e of G.foes)if(!(e.sn>0)&&!e.dead&&e.k!='lebka'&&D(e,v)<v.r){e.oh=max(e.oh||0,9);e.ohS=max(e.ohS||1,sila());e.oht=1.4}if(v.hori<=0)v.pryc=1}else if(G.ohne.some(o=>D(o,v)<v.r+.3))zapal(v)}
  else if(v.typ=='pila'){if(v.st>0||!G.boj){v.st-=dw}else{v.x+=v.sm*6.4*dw;if(v.x>v.a1){v.x=v.a1;v.sm=-1}if(v.x<v.a0){v.x=v.a0;v.sm=1}if(D(v,h)<1.15&&h.sk<=0)C.rana(v.x,v.z,4);for(const e of G.foes)if(!(e.sn>0)&&!e.dead&&!e.boss&&e.k!='lebka'&&D(e,v)<.9+e.r&&!(e.pl>G.t)){e.pl=G.t+.45;C.zran(e,5*sila(),atan2(e.x-v.x,e.z-v.z),13,{past:1});ruch('pila')}}}
  else if(v.typ=='rsvice'&&v.hori>0&&!v.hot)v.hori-=dw}
 if(S.zar.some(v=>v.pryc))S.zar=S.zar.filter(v=>!v.pryc)}
// ---------- obraz ----------
function kresli(sv,spr,na,za){const S=C.S,d=S.d,G=C.G,t=C.cas0;for(const v of S.zar){if(v.x==null||S.vid&&!S.vid[S.i((v.typ=='vozik'||v.typ=='pila'?(v.a0+v.a1)/2:v.x)/2|0,v.z/2|0)])continue;const koL=v.typ=='vozik'||v.typ=='pila';if(!na(koL?C.cx:v.x,v.z,6))continue;const tr=v.tr>0?sin(t*90)*.07:0;
  if(v.typ=='lustr'){if(v.st<2){const y=v.y-2.6,k=sin(t*1.3+v.x)*.05+tr;d.lustr.dej(v.x+k,y+.6,v.z,.78,k,t*.05,k);for(let i=0;i<3;i++)d.retez.dej(v.x+k*(1-i*.3),y+1.6+i*1.75,v.z,1);C.obt(v.x,v.z,1.9,14,'#ffffff',.55);if(G.boj||!v.st)C.X.kruh.dej(v.x,.03,v.z,2.1,1,2.1,0,0,0,'#ffc24a',v.st?.9:.08);sv.dej(v.x,v.z,6.2,'#ffb04a',.85+sin(t*9+v.x)*.05)}else d.lustr.dej(v.x,.3,v.z,1,.35,v.x,.22)}
  else if(v.typ=='zvon'){d.zvon.dej(v.x,0,v.z,1);d.zvonT.dej(v.x,2.42,v.z,1,sin(t*9)*(v.kyv||0)*.7,0,0);if(v.cd<=0)C.X.kruh.dej(v.x,.04,v.z,1.35+sin(t*3)*.05,1,1.35+sin(t*3)*.05,0,0,0,'#ffb222',.55)}
  else if(v.typ=='ohniste'){d.ohniste.dej(v.x,0,v.z,1);if(!(v.cd>0)){S.plam(za,v.x,1.45,v.z,.62,v.x);S.plam(za,v.x+.15,1.35,v.z+.1,.42,v.x+2);sv.dej(v.x,v.z,7,'#ff8a2a',1.25+sin(t*13+v.x)*.08)}}
  else if(v.typ=='delo'){d.delo.dej(v.x,0,v.z,1.05,0,v.a,0);d.delH.dej(v.x-sin(v.a)*(v.zp||0)*.4,.86,v.z-cos(v.a)*(v.zp||0)*.4,1.05,-.06,v.a,0);for(let i=0;i<3;i++)C.X.pip.dej(v.x-.36+i*.36,.05,v.z+1.05,.24,1,.24,0,PI/4,0,i<v.nab?'#ffb222':'#0a0614',.95);if(v.nab>0&&D(v,G.h)<2.8)C.X.pas.dej(v.x+sin(v.a)*5,.05,v.z+cos(v.a)*5,.12,1,8,0,v.a,0,'#ffb222',.6)}
  else if(v.typ=='vozik'){for(let x=v.a0-1;x<=v.a1+1;x+=2)d.kolej.dej(x,0,v.z,1);d.vozik.dej(v.x,sin(t*50)*.03*(v.v?1:0),v.z,1);if(!v.v)C.X.hvez.dej(v.x+(v.p>.5?-1.8:1.8),.4,v.z,.3,1,.3,0,0,0,'#ffb222',.7)}
  else if(v.typ=='portal'){d.portal.dej(v.x,0,v.z,.95);const q=1+(v.bl>0?v.bl*1.5:0);spr.dej(v.x,1.25,v.z+.02,1.02*q,t*1.6,14,'#8f6bff',.95,1,.8);spr.dej(v.x,1.25,v.z+.04,.85*q,-t*2.3,6,'#c9b0ff',.8,1,.78);spr.dej(v.x,1.25,v.z+.05,.5*q,t*3,6,'#ffffff',.7,1,.78);sv.dej(v.x,v.z+.4,5,'#8f6bff',.9*q)}
  else if(v.typ=='zrcadlo'){d.zrcadlo.dej(v.x,0,v.z,1,0,v.a,0);if(v.bl>0)spr.dej(v.x,1.3,v.z+.3,1.4,t*9,9,'#bfe9ff',1,1);sv.dej(v.x,v.z+.3,3,'#9fd8ff',.4+(v.bl>0?1:0))}
  else if(v.typ=='sloupP'){const o=!v.st?d.sloupP:v.st==1?d.sloupP:d.sloupL;o.dej(v.x+(v.st?0:tr),0,v.z,1,v.st==1?v.f*v.f*PI/2:0,v.st?v.a:0,0);const b=[[0,0,0,0],[.12,.42,.34,.5],[.32,.12,.46,.5],[.2,.34,.32,.5],[.8,.62,.6,.4],[.3,.16,.1,.5],[0,0,0,0]][S.P];o.it.setXYZW(o.i-1,...b)}
  else if(v.typ=='paka'){d.paka.dej(v.x,0,v.z,1);d.pakaR.dej(v.x,.5,v.z,1,0,0,v.on?.7:-.7);if(v.cd<=0)C.X.kruh.dej(v.x,.04,v.z,.85,1,.85,0,0,0,'#ffb222',.55)}
  else if(v.typ=='olej'){C.obt(v.x,v.z,v.r*1.15,8,v.hori>0?'#ff9a4a':'#3a2a20',.95,1.1);if(v.hori>0)for(let i=0;i<9;i++){const a=i*2.4,l=v.r*.85*Math.sqrt(i/9);S.plam(za,v.x+cos(a)*l,.25,v.z+sin(a)*l,.55*min(1,v.hori),i*3.1+v.x)}if(v.hori>0)sv.dej(v.x,v.z,v.r*2.6,'#ff7a1a',1.2)}
  else if(v.typ=='pila'){for(let x=v.a0;x<=v.a1;x+=2)d.pilaK.dej(x,0,v.z,1,0,PI/2,0);d.kotouc.dej(v.x,.62,v.z,1,PI/2,0,t*(v.st>0||!G.boj?0:22)*-(v.sm||1));C.X.kruh.dej(v.x,.05,v.z,1.05,1,1.05,0,0,0,'#ff3a2a',.5);if(!(v.st>0)&&G.boj&&R()<.4)C.jiskry(v.x,.12,v.z,1,'#ffc24a',8)}
  else if(v.typ=='rsvice'){d.rsvice.dej(v.x,0,v.z,1);if(v.hori>0){S.plam(za,v.x,1.72,v.z,.5*min(1,v.hori*.5+.2),v.x,v.hot?'#b44bff':'#ff8a1a');sv.dej(v.x,v.z,5.5,v.hot?'#c06bff':'#ffb04a',1);if(!v.hot)for(let i=0;i<11;i++)if(i<v.hori)C.X.pip.dej(v.x+sin(i*.571)*.75,.05,v.z+cos(i*.571)*.75,.12,1,.12,0,0,0,'#ffb222',1)}else C.X.kruh.dej(v.x,.04,v.z,.8,1,.8,0,0,0,'#ffb222',.5)}
}}
return{lopata,strela,cizi,vybuch,krok,kresli,zapal}}
