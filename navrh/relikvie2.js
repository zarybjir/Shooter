// Relikvie, které mění pravidla. Každá poslouchá společné události (zásah, zabití, pohřbení, úskok, výbuch, mince, ztráta zdraví, kouzlo, přebití) a sama nějakou další vyvolá,
// takže se spouštějí navzájem. Konkrétní kombinace jsou v dokumentace/KOMBINACE.md. jde(k,n) brání zahlcení: účinek smí nastat nejvýš n-krát za vteřinu.
import{mira,sin,cos,atan2,hypot,PI,min,max,R,los,D,floor,uh}from'./pomoc.js';import{ruch}from'./zvuk.js';import{kouzli}from'./magie.js';
export const RE2={
dvojrakev:['Twin coffin','Every burial also buries the nearest body or pit',2],umiracek:['Passing bell rope','Burying someone casts your first spell for free',2],vino:['Grave wine','Every burial doubles the damage of the magazine in hand',1],usta:['Open mouth','A pit explodes when you fill it, once for everyone inside',1],cibulky:['Snowdrops','Burials leave bulbs that burst under the next one to pass',1],nahrobky:['Restless headstones','Every burial raises a headstone that shoots at the dead for 25 s',2],hladhrob:['Hungry pit','Open pits drag the small dead in',1],propadlina:['Loose floor','Your explosions sometimes open a grave',1],nedopsane:['Unfinished business','The fallen you do not bury rise as five skulls that hunt for you',2],
mincokul:['Coin shot','Coins flying to you strike everyone in their way',1],uplatek:['Bribe','A hit takes coins instead of health. The price grows during a fight',2],mesec:['Heavy purse','Every 40 coins you carry add one lead coin to each shot',2],pokladnicka:['Collection box','Reloading is instant and costs a coin, as long as you have one',2],kocici:['Fool’s gold','Coins on the ground blow up under the dead',1],lichvar:['Usurer’s scale','Picking up coins charges your weapon',1],
inkoust:['Red ink','Spells cost 2 health instead of time',3],zpevnik:['Choirbook','A spell cast within 5 s of the last one is twice as strong, up to sixteen times',2],namesic:['Sleepwalker’s candle','Your spells cast themselves every 4 s. You no longer do',3],
dluznik:['Promissory note','Wounds are paid off over several seconds. A kill forgives a part, a burial forgives the rest',2],bolest:['Shared pain','Whenever you lose health, the nearest enemy loses many times as much',2],prebytek:['Overflowing cup','Healing you do not need flies at the dead',1],knotek:['Candle end','Standing in your own fire heals you',1],plice:['Drowned lungs','No stamina. Every action takes 1 health, every fifth kill gives one back',3],zrcadlov:['Black mirror','Every shot repeats. So does every hit on you, unless you dodge the second one',3],
hodinar:['Stopped hands','Shots hang in the air while time is slow, then fly on twice as hard',2],stinek:['Second shadow','After a dodge your shadow stays behind and fires with you',2],boty:['Muddy boots','Dodging through the dead marks them. The next shovel strike hits all of them, wherever they are',1],zpatecni:['Return to sender','Shots you graze turn around',2],maska:['Death mask','Stand still and strike nobody, and the dead take you for one of theirs',1],
hrebiky:['Coffin nails','Whoever is knocked into a wall is nailed there for 3 s and takes half again as much damage',1],rozbuska:['Blasting cap','Executions explode, and the blast stuns',2],magnetovec:['Lodestone','Everything you fire turns toward the last enemy you struck with the shovel',1],brousek:['Whetstone','Deflecting an attack releases your secondary attack, once every 5 s',2],
hlavicka:['Rolling heads','A critical kill sends the head into the next enemy, and it always crits',1],skrinka:['Music box','Every fiftieth hit plays the tune. Everyone near you has to dance',1],dratek:['Puppet wire','Every tenth hit calls three ghosts to fire at the same target with full strength',1],spreh:['Harness','Every third shot also strikes your target from behind',2],kapsy:['Loose pockets','Dodging with half a magazine or less throws the rest out at once and reloads',2],
alembik:['Alembic','An enemy that burns, freezes and rots at once bursts and passes it all on',2],struna:['Bell string','The string on the floor cuts the dead who cross it',1],schranka:['Empty reliquary','Every third relic you find brings another one along',2],kohout:['Rooster','A hall cleared without a scratch gives its reward twice',2]};
const abs=Math.abs;
export function relikvie2(C){const u=k=>C.G.up[k]||0,sil=()=>mira('rel',C.G.vi)*(1+(C.G.st.sila||0)/200),ziv=e=>!e.dead&&!(e.sn>0)&&!(e.nehm>0)&&!e.klam,kol=(o,r)=>C.G.foes.filter(e=>ziv(e)&&D(e,o)<r+e.r),
 jde=(k,n)=>{const G=C.G,l=G.lim||(G.lim={}),q=l[k]||(l[k]={t:-9,n:0});if(G.t-q.t>1||G.t<q.t){q.t=G.t;q.n=0}return q.n++<n},
 omr=(e,t)=>{if(e.dead||e.boss||e.jam||['lihen','varhanik','lebka'].includes(e.k))return;e.t=max(e.st=='omr'?e.t:0,t);e.st='omr'},
 str=(x,z,a,d,o={})=>C.G.moje.push({typ:'',w:null,s:null,duch:'#cfe6ff',x,z,y:1.2,vx:sin(a)*28,vz:cos(a)*28,d,r:.3,t:.8,m:.8,k:3,pr:0,od:0,nav:0,ret:0,hit:new Map,...o}),
 ztrata=n=>{const G=C.G;if(!u('bolest')||!G.boj||!jde('bolest',8))return;const c=C.cilOd(G.h.x,G.h.z,14);if(!c)return;C.fx({k:'blesk',x:G.h.x,z:G.h.z,x2:c.x,z2:c.z,t:.18,m:.18,c:'#d8b0ff'});C.zran(c,n*3.2*sil(),atan2(c.x-G.h.x,c.z-G.h.z),6)};
return{ztrata,
uskok(){const G=C.G,h=G.h;if(u('kapsy')&&G.boj){const w=C.zb();if(w.nab>0&&w.nab<=w.s.nab/2&&!(w.pre>0)){const n=min(16,w.nab);for(let i=0;i<n;i++)G.casy.push({t:i*.022,f:()=>C.salva(w,h.a+(R()-.5)*.55,.8)});w.nab=0;w.pre=w.s.pre}}if(u('stinek')&&G.boj)G.stinS={x:h.x,z:h.z,a:h.a,t:2.4}},
behemUskoku(){const G=C.G,h=G.h;if(u('boty'))for(const e of kol(h,.9))if(!(e.zna>G.t)){e.zna=G.t+9;C.fx({k:'kruh',x:e.x,z:e.z,r0:.3,r1:1.2,t:.25,m:.25,c:'#cfe6ff'})}},
otreni(k){if(u('zpatecni')&&k.vx!=null&&k.t>0&&!k.sekera&&jde('zpatecni',6)){k.t=0;C.odrazMoje(k)}return 1},
lopata(){const G=C.G,h=G.h;if(u('boty'))for(const e of G.foes)if(ziv(e)&&e.zna>G.t){e.zna=0;C.fx({k:'blesk',x:h.x,z:h.z,x2:e.x,z2:e.z,t:.14,m:.14,c:'#cfe6ff'});C.Q.hitLop(e);C.zran(e,5.4*sil()*(1+C.stat('lopata')/100),atan2(e.x-h.x,e.z-h.z),12,{lop:1})}},
hitLop(e){if(u('magnetovec'))C.G.magE=e},
poprava(e){if(u('rozbuska')&&e&&jde('rozbuska',6)){const{x,z}=e;C.vybuch(x,z,2.7,6*sil(),{c:'#e8dcc0'});for(const f of kol({x,z},2.9))omr(f,1.3)}},
pohrbeno(n,c){const G=C.G,h=G.h;if(!c)return;const{x,z}=c;
 if(u('vino'))C.zb().vino=1;if(u('usta')&&c.jama)for(let i=0;i<min(n,4);i++)G.casy.push({t:.12+i*.14,f:()=>C.vybuch(x+(R()-.5)*i,z+(R()-.5)*i,3,7*sil(),{c:'#a9ecc2'})});
 if(u('cibulky')){const w=C.zb();for(let i=0;i<min(n+1,4);i++){const a=i*1.9+R(),l=1.2+R();C.zj.zasad(w,w.s,x,z,x+sin(a)*l,z+cos(a)*l,8*sil(),{ne:1,t:12,bum:2})}}
 if(u('nahrobky')){const l=G.nah||(G.nah=[]);l.push({x,z,t:25,k:.4});if(l.length>10)l.shift()}
 if(u('dan'))C.hodM(x,z,4*min(n,3));
 if(u('dluznik'))h.dl=0;
 if(u('umiracek')&&G.boj&&jde('umiracek',2))G.casy.push({t:.1,f:()=>kouzli(C,0)});
 if(u('dvojrakev')&&!c.dr){const m=(G.mrt||[]).filter(q=>!q.pryc&&q!=c).sort((a,b)=>D(a,c)-D(b,c))[0],j=G.jamy.filter(j=>j.p.length).sort((a,b)=>D(a,c)-D(b,c))[0];if(m&&(!j||D(m,c)<D(j,c))){m.dr=1;G.casy.push({t:.12,f:()=>{if(!m.pryc)C.mr.pohrbi(m)}})}else if(j){j.dr=1;G.casy.push({t:.12,f:()=>{if(G.jamy.includes(j)&&j.p.length)C.jam.zasyp(j)}})}}},
// neležel dost dlouho: místo nepřítele vyletí lebky; true = nevstane
vstane(c){if(!u('nedopsane'))return false;for(let i=0;i<5;i++){const a=i*1.257;str(c.x,c.z,a,4.2*sil(),{typ:'lebka',s:undefined,vx:sin(a)*13,vz:cos(a)*13,r:.45,t:2.6,m:2.6,nav:8,bum:1.6})}ruch('lebk');C.kour(c.x,.4,c.z,8,.8,'#cfe6d8',4);return true},
vybuch(x,z,r,d,o){const G=C.G;if(!u('propadlina')||o.zly||o.dv||r<1.4||!G.boj||R()>.13||!jde('propadlina',1))return;const S=C.S;if(S.dl(x/2|0,z/2|0)!=1||hypot(x-G.h.x,z-G.h.z)<2||G.jamy.some(j=>hypot(j.x-x,j.z-z)<3.2)||S.blizko(x,z).some(o=>hypot(o.x-x,o.z-z)<o.r+1.2))return;const v=G.jamy.filter(j=>j.um);if(v.length>3){const j=v.find(j=>!j.p.length);if(!j)return;G.jamy=G.jamy.filter(q=>q!=j)}C.jam.otevri({x,z}).um=1;ruch('hrob');C.kour(x,.3,z,10,1,['#4a3c2e','#3a3028'],6)},
mince(n){const G=C.G;if(u('lichvar')&&G.boj)C.zar(1.6*n);if(u('dan'))C.zkus(n*.8)},
// rána, kterou hrdina zaplatí mincemi
uhrad(k){const G=C.G,h=G.h;h.zrU=k;if(!u('uplatek'))return false;const c=Math.round((5+(G.upl||0))*(1+.5*max(0,(G.hlub||1)-1)));if(G.mince<c)return false;G.mince-=c;G.upl=(G.upl||0)+3;h.inv=.7;ruch('mince');C.jiskry(h.x,1.2,h.z,14,'#e8d8a8',12);C.ui.mince(G);return true},
kouzlo(){const G=C.G,h=G.h;if(u('inkoust')){h.hp=max(1,h.hp-2);C.ui.zdravi(G);ztrata(2)}if(u('zpevnik')){h.zpN=G.t<(h.zpT||0)?min(3,(h.zpN||0)+1):0;h.zpT=G.t+5}},
kouzS(){const h=C.G.h;return u('zpevnik')&&C.G.t<(h.zpT||0)?2**((h.zpN||0)+1):1},
zraneni(d=1){const G=C.G,h=G.h;ztrata(d);if(u('dluznik')&&d>1){h.hp+=d-1;h.dl=(h.dl||0)+d-1}
 if(u('zrcadlov')&&!h.zrc){const k=h.zrU||3;G.casy.push({t:.65,f:()=>{if(h.hp<=0||!G.boj)return;h.zrc=1;h.inv=0;C.rana(h.x+sin(h.a),h.z+cos(h.a),k);h.zrc=0}})}},
// léčení nad plné zdraví
prebytek(n){const G=C.G,h=G.h;if(!u('prebytek')||!G.boj)return;h.pb=(h.pb||0)+n;if(h.pb<1||!jde('prebytek',10))return;const c=C.cilOd(h.x,h.z,13);if(!c)return;str(h.x,h.z,atan2(c.x-h.x,c.z-h.z),h.pb*4.5*sil(),{duch:'#a9ecc2',nav:9,r:.4,t:1.3,m:1.3});h.pb=0},
zed(e){if(u('hrebiky')&&!e.boss){omr(e,3);e.hrv=C.G.t+3;C.jiskry(e.x,1.2,e.z,8,'#c2cfda',9)}},
nasobek(e,b){const G=C.G;let m=1;if(e.hrv>G.t)m*=1.5;if(u('dalek')){const l=b&&b.w&&!b.pohyb?(b.m-b.t)*hypot(b.vx,b.vz):D(e,G.h);m*=1+.11*max(0,l-3.5)}return m},
zasah(e,b,kn){const G=C.G,h=G.h;h.mkT=G.t+1.5;
 if(u('skrinka')&&(G.skN=(G.skN||0)+1)%50==0&&jde('skrinka',1)){ruch('valcik');C.fx({k:'kruh',x:h.x,z:h.z,r0:.6,r1:9,t:.5,m:.5,c:'#e8d0ff'});for(const f of kol(h,9))omr(f,2.6)}
 if(u('dratek')&&!b?.du&&(G.drN=(G.drN||0)+1)%10==0&&jde('dratek',4))for(let i=0;i<3;i++)G.casy.push({t:.05+i*.06,f:()=>{if(!e.dead)C.duc.vypal(C.zb(),1/.6,i,atan2(e.x-h.x,e.z-h.z))}})},
zabiti(e,a,o){const G=C.G,h=G.h;
 if(u('dluznik')&&h.dl>0)h.dl=max(0,h.dl-Math.ceil(h.dl*.1));if(u('plice')&&(G.plN=(G.plN||0)+1)%5==0)C.lec(1,1);
 if(u('sklad')&&(G.sdN=(G.sdN||0)+1)%3==0){const w=C.zb();if(!(w.pre>0))w.nab++}
 if(u('nozdra')&&D(e,h)<4.4+e.r&&!o.puk&&jde('nozdra',7)){const{x,z}=e;G.casy.push({t:.07,f:()=>C.vybuch(x,z,1.9,3.4*sil())})}
 if(u('hlavicka')&&o.krit&&jde('hlavicka',9)){const c=C.cilOd(e.x,e.z,11,e);if(c)str(e.x,e.z,atan2(c.x-e.x,c.z-e.z),5*sil(),{typ:'lebka',s:undefined,kr:1,r:.5,nav:6,bum:0,t:1,m:1})}},
vystrel(w){const G=C.G,h=G.h;let m=1;if(w.vino)m*=2;
 if(u('klid')&&h.klid>.6){const n=min(8,floor(h.klid*2));for(let i=1;i<=n;i++)G.casy.push({t:i*.055,f:()=>C.salva(w,h.a,.75)})}
 if(u('zrcadlov'))G.casy.push({t:.1,f:()=>C.salva(w,h.a,m*.9)});
 if(u('stinek')&&G.stinS){const q=G.stinS;G.casy.push({t:.05,f:()=>{const c=C.cilOd(q.x,q.z,13);C.salva(w,c?atan2(c.x-q.x,c.z-q.z):h.a,.85,{x:q.x,z:q.z})}})}
 if(u('mesec')&&!((h.msT||0)>G.t)){h.msT=G.t+.13;const n=min(14,floor(G.mince/40));for(let i=0;i<n;i++)str(h.x+sin(h.a),h.z+cos(h.a),h.a+(R()-.5)*(.2+n*.05),2.2*sil(),{duch:'#e8d8a8',r:.26,t:.5,m:.5})}
 if(u('spreh')&&(h.spN=(h.spN||0)+1)%3==0){const c=C.cil(h.a,.5);if(c){const a=atan2(c.x-h.x,c.z-h.z),x=c.x+sin(a)*(c.r+1.6),z=c.z+cos(a)*(c.r+1.6);if(!C.S.pev(x,z))G.casy.push({t:.08,f:()=>C.salva(w,atan2(c.x-x,c.z-z),1,{x,z})})}}
 return m},
prebito(w){w.vino=0},
silaS(){const w=C.zb();return u('hromnicka')?1+(w.pren||0):1},
special(){const w=C.zb();w.pren=0},
boj(){const G=C.G;G.upl=0;G.h.dl=G.h.dl||0},
konec(cisto){const G=C.G;if(u('kohout')&&cisto&&G.mb)G.mb.x2=1;G.nah=[];G.stinS=null},
vzato(k){const G=C.G;if(!u('schranka')||k=='schranka')return;if((G.scN=(G.scN||0)+1)%3)return;const r=C.obch.relikvie();G.casy.push({t:.4,f:()=>C.ui.vzal('The reliquary was not empty',true)});C.obch.vezmi({typ:'relikv',k:r})},
krok(dt,dw){const G=C.G,h=G.h,b=G.boj&&!G.boj.kon;
 if(h.dl>0&&(h.dlT=(h.dlT||0)-dt)<=0){h.dlT=.5;const n=Math.ceil(h.dl/8);h.dl-=n;if(h.hp>n){h.hp-=n;ztrata(n);C.ui.zdravi(G)}else if(b){h.dl=0;h.inv=0;const z=G.up.dluznik;G.up.dluznik=0;C.rana(h.x,h.z,1);G.up.dluznik=z}}
 if(G.stinS){G.stinS.t-=dt;if(!C.sim&&R()<dt*30)C.fx({k:'duch',x:G.stinS.x,z:G.stinS.z,t:.2,m:.2,c:'#a8c4ff',a:G.stinS.a});if(G.stinS.t<=0)G.stinS=null}
 if(u('hromnicka'))for(const w of h.zbr)if(w.zar>=C.zarM(w)-.5)w.pren=min(2,(w.pren||0)+dt/9);
 if(!b)return;
 if(u('maska')&&h.stoj>.8&&h.klid>.6&&!((h.mkT||0)>G.t))h.skryt=max(h.skryt||0,.25);
 if(u('pokladnicka'))for(const w of h.zbr)if(w.pre>0&&G.mince>0&&jde('pokladnicka',9)){G.mince--;w.pre=0;w.nab=w.s.nab;C.Q.prebito(w);if(w==C.zb()){ruch('nabito');C.ui.mince(G)}}
 if(u('namesic')&&(h.nmT=(h.nmT??2)-dw)<=0){h.nmT=4;kouzli(C,R()*2|0)}
 if(u('brousek')&&G.odr>(h.odB??G.odr)&&!((h.brT||0)>G.t)){h.brT=G.t+5;C.sa.pal(C.zb(),.6)}h.odB=G.odr;
 if(u('mincokul')||u('kocici')){let p=0;for(const m of G.minc){if(!(m.n>0)||p++>90)continue;if(m.sber&&u('mincokul')){for(const e of G.foes)if(ziv(e)&&abs(e.x-m.x)<2&&hypot(e.x-m.x,e.z-m.z)<e.r+.45&&!(m.za||(m.za=new Set)).has(e)){m.za.add(e);C.zran(e,(2.2+.6*min(m.n,20))*sil(),atan2(h.x-m.x,h.z-m.z),2)}}
  else if(u('kocici')&&m.kl&&!m.vb&&!m.sber)for(const e of G.foes)if(ziv(e)&&abs(e.x-m.x)<2&&hypot(e.x-m.x,e.z-m.z)<e.r+.35&&jde('kocici',7)){m.vb=1;C.vybuch(m.x,m.z,1.9,4*sil(),{c:'#e8d8a8'});break}}}
 if(u('hladhrob'))for(const j of G.jamy)for(const e of G.foes)if(e.mala&&ziv(e)){const d=D(e,j);if(d<5.4&&d>.4){e.kx+=(j.x-e.x)/d*30*dw;e.kz+=(j.z-e.z)/d*30*dw}}
 if(u('nahrobky')&&G.nah){for(const q of G.nah){q.t-=dw;q.k-=dw;if(q.k<=0){q.k=.95;const c=C.cilOd(q.x,q.z,12);if(c){str(q.x,q.z,atan2(c.x-q.x,c.z-q.z),3*sil(),{duch:'#a9ecc2'});if(!C.sim)C.svetlo(q.x,1,q.z,2.5,'#a9ecc2',.12)}}}G.nah=G.nah.filter(q=>q.t>0)}
 if(u('magnetovec')&&G.magE){const m=G.magE;if(m.dead||!G.foes.includes(m))G.magE=null;else for(const b of G.moje)if(b.w&&!b.pohyb&&!b.zp&&!b.let&&!b.hx){const v=hypot(b.vx,b.vz),a=atan2(b.vx,b.vz),q=max(-9*dt,min(9*dt,uh(atan2(m.x-b.x,m.z-b.z)-a)));b.vx=sin(a+q)*v;b.vz=cos(a+q)*v}}
 if(u('hodinar')){const st=G.zl>0;for(const b of G.moje){if(!b.w||b.pohyb||b.zp||b.let)continue;if(st){if(b.hx==null&&b.m-b.t>.012){b.hx=b.vx;b.hz=b.vz;b.vx*=.001;b.vz*=.001}if(b.hx!=null)b.t+=dt}else if(b.hx!=null){b.vx=b.hx;b.vz=b.hz;b.hx=null;b.d*=2}}}
 if((h.r2T=(h.r2T||0)-dw)<=0){h.r2T=.2;
  if(u('knotek')&&G.ohne.some(o=>D(o,h)<1.1))C.lec(.25,1);
  if(u('struna')&&G.snura)for(const e of G.foes)if(ziv(e)&&!(e.stT>G.t)){for(let i=0;i<G.snura.length;i+=2){const p=G.snura[i];if(abs(p.x-e.x)<e.r+.6&&abs(p.z-e.z)<e.r+.6){e.stT=G.t+.4;C.zran(e,3.4*sil(),R()*6,1);C.jiskry(e.x,.3,e.z,4,'#f4ead0',8);break}}}
  if(u('alembik'))for(const e of G.foes)if(ziv(e)&&e.oh>0&&(e.mr>.12||e.zm>0)&&e.mo>.4&&!(e.alT>G.t)&&jde('alembik',5)){const{x,z}=e;e.alT=G.t+3;e.oh=0;e.mo=0;e.mr=0;C.vybuch(x,z,2.8,9*sil(),{c:'#d8b0ff'});for(const f of kol({x,z},4.4)){if(f==e)continue;f.oh=max(f.oh||0,4);f.oht=3;f.mo=max(f.mo||0,4);f.ohS=max(f.ohS||1,sil());C.stavy(f,{e_mraz:2},1)}}}}}}
