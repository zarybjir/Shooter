// Epitafy: kdo pohřbí těžšího nepřítele, vezme si po něm malou schopnost. Nese nejvýš tři, čtvrtý vytlačí nejstarší, vydrží do konce patra.
// Stupeň II dá strážce, nepřítel pohřbený zaživa v jámě a dva stejné dohromady. EPI = [název, stupeň I, stupeň II]. Klíč je druh nepřítele (E v nepratele.js), znak je ep_ a klíč.
// Háčky se volají na stejných místech jako schopnosti stromu (umeni.js), hra.js je k nim přidá. Seznam nesených je v G.epi: [{k,r}], poslední je nejnovější.
import{mira,sin,cos,atan2,hypot,PI,min,max,R,D,uh,abs,cl}from'./pomoc.js';import{ruch}from'./zvuk.js';import{Kresby,T}from'./jadro.js';import{IK}from'./ikony_data.js';import{videl}from'./ulozeni.js';
export const EPI={
kostra:['Riposte','The first shovel strike after a dodge lunges and hits twice as hard.','The first shovel strike after a dodge lunges, hits three times as hard and gives back stamina.'],
strel:['Steady aim','Stand still for a second and the next shot looses an arrow through everyone in line.','Stand still for a moment and the next shot looses two arrows through everyone in line.'],
pes:['Bite','A dodge bites everyone you pass.','A dodge bites hard and gives back stamina for each kill.'],
doktor:['House call','Each burial leaves smoke that heals you and sickens the dead.','Each burial leaves a large cloud that heals you and sickens the dead.'],
vdova:['Needlework','Each kill leaves a needle in the air, up to 6. A dodge sends them all.','Each kill leaves two needles in the air, up to 12. A dodge sends them all.'],
reznik:['Cleaver','Each shovel strike throws a cleaver that comes back.','Each shovel strike throws three cleavers that come back.'],
mnich:['Turning light','Hold your stance and a beam sweeps around you.','Hold your stance and two beams sweep around you.'],
plivac:['Burrow','A dodge ends with a burst of earth under the crowd.','A dodge ends with a large burst of earth that stuns.'],
mimik:['Loose change','Every coin you pick up bites the nearest enemy.','Every coin you pick up bites two enemies.'],
zvonik:['Passing bell','Each burial rings out and stuns everyone nearby.','Each burial rings out, stuns for longer and clears shots.'],
duch:['Second outline','After a dodge the dead lose sight of you for a second. Ready every 4 s.','After a dodge the dead lose sight of you for two seconds. Ready every 3 s.'],
jezdec:['Trample','Run for a second and you throw the small ones aside.','Run for a second and you throw anyone but bosses aside.'],
pavouk:['Web','Reloading leaves a web at your feet that holds the dead.','Reloading leaves a wide web that nearly stops the dead.'],
varhanik:['Last chord','A secondary attack is followed by a wall of notes.','A secondary attack is followed by walls of notes ahead and behind.'],
rakvar:['Lid','A coffin lid stops one attack from the front every 6 s.','A coffin lid stops one attack from the front every 3 s.'],
rybar:['Lure','Fallen enemies draw the small ones to them until they rise or are buried.','Fallen enemies draw everyone but guardians to them.'],
plavec:['Front crawl','Shovel strikes come in threes. The second and third are quick and free.','Shovel strikes come in fives. All but the first are quick and free.'],
solna:['Turned back','Enemies you are not looking at move half as fast.','Enemies you are not looking at barely move.'],
havir:['Canary','A canary interrupts an enemy about to attack, every 6 s.','A canary interrupts an enemy about to attack, every 3 s.'],
topic:['Embers','A shovel hit throws three burning coals over the crowd.','A shovel hit throws six burning coals over the crowd.'],
odlitek:['Hardened','Once per fight, falling below 40% health makes you untouchable for 3 s.','Once per fight, falling below 60% health makes you untouchable for 4 s and burns everyone close.'],
novic:['Kneel','Hold your fire for 2 s and you heal 1 health a second, up to 8 per fight.','Hold your fire for 1 s and you heal 1 health a second, up to 14 per fight.'],
vazac:['Rope','Every 6 s the crowd around you is roped and dragged together.','Every 4 s the crowd around you is roped, dragged together and stunned.'],
svicnik:['Vigil light','Each burial leaves a candle. In its light you take 40% less damage.','Each burial leaves a candle. In its wide light you take 60% less damage.']};
export const NEJV=3,EPB='#a9ecc2';
const KS=Object.keys(EPI);
export function epitafy(C){
const e_=k=>C.G.epi?.find(q=>q.k==k)?.r||0,sl=()=>mira('rel',C.G.vi)*(1+C.stat('sila')/200),boj=()=>C.G.boj&&!C.G.boj.kon,
 zive=(o,r)=>C.G.foes.filter(e=>!e.dead&&!(e.sn>0)&&!(e.nehm>0)&&!e.klam&&D(e,o)<r+e.r),
 omr=(e,t)=>{if(e.dead||e.boss||e.jam||e.k=='lihen'||e.k=='varhanik')return;e.t=max(e.st=='omr'?e.t:0,t);e.st='omr';if(!['lebka','netopyr'].includes(e.k))e.y=0},
 kr=(z,x,y,r,m,c,a=1)=>{if(!C.sim)C.ef.kresba(z,x,y,r,m,c,a)};
// vezme epitaf; stejný povýší na II a posune mezi nejnovější
function vezmi(k,r=1){const G=C.G;if(!EPI[k])return;const l=G.epi||(G.epi=[]),nejv=NEJV+(G.epM||0),i=l.findIndex(q=>q.k==k);if(i>=0){r=min(2,l[i].r+1);l.splice(i,1)}l.push({k,r});const ven=l.length>nejv?l.shift():null;G.epN=(G.epN||0)+1;const nov=G.zkus?0:videl('ep',k);
 ruch('napz');C.ui.epi?.(G,k);if(nov)C.ui.oznam?.('ep_'+k,EPI[k][0],EPI[k][r]);C.ui.vzal(`${EPI[k][0]}${r>1?' II':''}${ven?`, ${EPI[ven.k][0]} is gone`:''}`,r>1)}
const Q={
uskok(){const G=C.G,h=G.h;h.eBit=new Set;h.eKon=1;if(e_('kostra'))h.eRip=1.4;
 if(e_('duch')&&!((h.eDu||0)>G.t)){const r=e_('duch');h.eDu=G.t+(r>1?3:4);h.skryt=max(h.skryt||0,r>1?2.1:1.15);C.fx({k:'duch',x:h.x,z:h.z,t:.9,m:.9,c:'#dff0ff',a:h.a})}
 if(e_('vdova')&&h.eJe>0){const l=zive(h,14).sort((a,b)=>D(a,h)-D(b,h));for(let i=0;i<h.eJe;i++){const u=i*6.283/h.eJe+(h.eT||0)*2,x=h.x+sin(u)*1.2,z=h.z+cos(u)*1.2,c=l[i%max(1,l.length)],a=c?atan2(c.x-x,c.z-z):u;G.moje.push({typ:'',w:null,s:null,duch:'#bfe6ff',x,z,y:1.3,vx:sin(a)*31,vz:cos(a)*31,d:4.2*sl(),r:.3,t:.7,m:.7,k:3,pr:1,od:0,nav:3,ret:0,hit:new Map})}h.eJe=0;ruch('jehla')}},
behemUskoku(){const h=C.G.h,r=e_('pes');if(r)for(const e of zive(h,.8))if(!h.eBit?.has(e)){h.eBit?.add(e);C.zran(e,(r>1?12:7)*sl(),h.sa,7);if(!C.sim)C.jiskry(e.x,1,e.z,8,'#e8dcc8',12);ruch('zasah');if(e.dead&&r>1)C.vy.vrat(10)}},
lopata(){const G=C.G,h=G.h,r=e_('kostra');h.eTop=0;h.eLop=1;if(r&&h.eRip>0){h.eRip=0;h.eLop=r>1?3:2;h.vx+=sin(h.ska)*17;h.vz+=cos(h.ska)*17;h.nez=max(h.nez,.12);if(r>1)C.vy.vrat(14);ruch('kosa');C.fx({k:'sek_',x:h.x,z:h.z,x2:h.x+sin(h.ska)*4,z2:h.z+cos(h.ska)*4,y:1.1,t:.2,m:.2,c:'#e8eef8',w:.3})}
 const p=e_('plavec');if(p){const n=(h.ePl||0)+1,m=p>1?5:3;if(n<m&&(n==1||h.ePlT>0)||n==1){h.ePl=n;h.scd*=.42;h.ePlT=.9}else h.ePl=0;if(n>=m){h.ePl=0}}
 const c=e_('reznik');if(c){const w=C.zb();for(const o of c>1?[-.42,0,.42]:[0]){const a=h.ska+o;G.moje.push({typ:'sekr',w,s:w.s,ne:1,x:h.x+sin(a),z:h.z+cos(a),y:1.2,vx:sin(a)*25,vz:cos(a)*25,d:4.6*sl()*(1+C.stat('lopata')/300),r:.55,t:.3,m:.3,k:4,pr:99,od:0,nav:0,ret:1,bum:0,mrak:0,hit:new Map})}}},
lopN(){return C.G.h.eLop||1},
// kolikrát méně stojí akce výdrž
cenaV(k){const h=C.G.h;return k=='lopata'&&e_('plavec')&&h.ePl>1&&h.ePlT>0?0:1},
hitLop(e){const h=C.G.h,r=e_('topic');if(r&&!h.eTop){h.eTop=1;for(let i=0;i<r*3;i++){const a=h.ska+(R()-.5)*1.5,l=2.6+R()*3.4,x=h.x+sin(a)*l,z=h.z+cos(a)*l;C.G.casy.push({t:.18+i*.05,f:()=>{C.vybuch(x,z,1.1,2.6*sl(),{c:'#ff9a50'});C.G.ohne.push({x,z,t:1.5,d:4})}})}}},
zabiti(e,a,o){const h=C.G.h,r=e_('vdova');if(r&&!o.lop&&!e.klam)h.eJe=min(r>1?12:6,(h.eJe||0)+r)},
vystrel(w){const G=C.G,h=G.h,r=e_('strel');if(r&&h.stoj>(r>1?.6:1)&&!((h.eSi||0)>G.t)&&boj()){h.eSi=G.t+1.5;for(const o of r>1?[-.07,.07]:[0]){const a=h.a+o;G.moje.push({typ:'sip',w:null,s:C.zb().s,x:h.x+sin(a),z:h.z+cos(a),y:1.25,vx:sin(a)*58,vz:cos(a)*58,d:8.5*sl(),r:.42,t:.5,m:.5,k:11,pr:99,od:0,nav:0,ret:0,bum:0,mrak:0,hit:new Map})}ruch('kuse');C.otres(.3,h.a+PI)}return 1},
prebito(w){const G=C.G,h=G.h,r=e_('pavouk');if(r&&w==C.zb()&&boj()){const l=G.eSit||(G.eSit=[]);l.push({x:h.x,z:h.z,r:r>1?3.7:2.7,p:r>1?.12:.38,t:5});if(l.length>4)l.shift();ruch('flas2')}},
special(){const G=C.G,h=G.h,r=e_('varhanik');if(r)G.casy.push({t:.35,f:()=>{ruch('varhany');for(const s of r>1?[1,-1]:[1]){const a=h.a+(s<0?PI:0);for(let i=-4;i<5;i++)G.moje.push({typ:'vlna',w:null,s:C.zb().s,x:h.x+cos(a)*i*1.15,z:h.z-sin(a)*i*1.15,y:1,vx:sin(a)*14,vz:cos(a)*14,d:4.5*sl(),r:.7,t:.9,m:.9,k:9,pr:99,od:0,nav:0,ret:0,bum:0,mrak:0,hit:new Map})}}})},
zraneni(){const G=C.G,h=G.h,r=e_('odlitek');if(r&&!h.eOdl&&h.hp>0&&h.hp<h.mhp*(r>1?.6:.4)){h.eOdl=1;h.inv=max(h.inv,r>1?4:3);C.tlak(h.x,1,h.z,1);ruch('kamen');C.ui.vzal('Hardened');if(r>1)for(const e of zive(h,5)){e.oh=max(e.oh||0,7);e.ohS=max(e.ohS||1,sl());e.oht=3}}},
obrana(){const G=C.G,r=e_('svicnik');return r&&(G.eSv||[]).some(q=>D(q,G.h)<q.r)?(r>1?.4:.6):1},
// zásah zepředu zachytí víko rakve
blok(sx,sz){const G=C.G,h=G.h,r=e_('rakvar');if(!r||(h.eVi||0)>G.t||abs(uh(atan2(sx-h.x,sz-h.z)-(C.fp?C.yaw:h.a)))>1.05)return false;h.eVi=G.t+(r>1?3:6);h.inv=max(h.inv,.45);ruch('rakev');C.otres(.5);const a=atan2(sx-h.x,sz-h.z);C.kour(h.x+sin(a)*.8,1.1,h.z+cos(a)*.8,5,.5,['#6a4a30','#3f2718'],5);return true},
pohrbeno(n,c){const G=C.G;if(!c)return;const{x,z}=c;let r=e_('zvonik');if(r){ruch('zvon');C.fx({k:'kruh',x,z,r0:.6,r1:9,t:.45,m:.45,c:'#cfe6ff'});for(const e of zive({x,z},9))omr(e,r>1?2.3:1.3);if(r>1)G.kul=G.kul.filter(k=>hypot(k.x-x,k.z-z)>9)}
 if(r=e_('doktor')){const l=G.eDy||(G.eDy=[]);l.push({x,z,r:r>1?4.4:3.1,t:6,k:0});if(l.length>3)l.shift()}if(r=e_('svicnik')){const l=G.eSv||(G.eSv=[]);l.push({x,z,r:r>1?5.4:4});if(l.length>3)l.shift()}},
mince(){const G=C.G,h=G.h,r=e_('mimik');if(!r||!boj())return;const l=zive(h,11).sort((a,b)=>D(a,h)-D(b,h)).slice(0,r);for(const c of l){C.fx({k:'sek_',x:h.x,z:h.z,x2:c.x,z2:c.z,y:1.1,t:.14,m:.14,c:'#e8dcc8',w:.1});C.zran(c,3.4*sl(),atan2(c.x-h.x,c.z-h.z),3)}},
// návnada: kam se nepřítel nechá odlákat
vabi(e){const r=e_('rybar');if(!r||e.boss||e.elit||!e.mala&&r<2)return null;const l=C.G.mrt;if(!l?.length)return null;let b=null,q=7;for(const c of l)if(!c.pryc){const d=D(c,e);if(d<q){q=d;b=c}}return b},
// násobek rychlosti nepřítele
brzda(e){let m=1;const G=C.G,h=G.h,r=e.boss?0:e_('solna');if(r&&!(e.st=='nap'||e.st=='utok')&&abs(uh(atan2(e.x-h.x,e.z-h.z)-(C.fp?C.yaw:h.a)))>1.25)m*=r>1?.15:.5;if(G.eSit?.length&&!e.boss)for(const s of G.eSit)if(D(s,e)<s.r){m*=s.p;break}return m},
boj(){const h=C.G.h;h.eOdl=0;h.eLe=0;h.eRo=3;h.eKa=2;h.eJe=0},
krok(dt,dw){const G=C.G,h=G.h;h.eT=(h.eT||0)+dt;h.eRip=max(0,(h.eRip||0)-dt);h.ePlT=(h.ePlT||0)-dt;if(h.ePlT<=0)h.ePl=0;const b=boj();if(b&&!h.eBj){h.eBj=1;Q.boj()}else if(!b&&h.eBj){h.eBj=0;G.eDy=[];G.eSv=[];G.eSit=[]}
 let r;if(h.eKon&&h.sk<=0){h.eKon=0;if((r=e_('plivac'))&&b){const q=r>1?3.2:2.3;ruch('hrob');C.otres(.35);C.kour(h.x,.2,h.z,12,.9,['#4a3c2e','#3a3028'],7);C.fx({k:'kruh',x:h.x,z:h.z,r0:.4,r1:q,t:.22,m:.22,c:'#c8a884'});for(const e of zive(h,q)){C.zran(e,(r>1?8:5)*sl(),atan2(e.x-h.x,e.z-h.z),13);if(r>1)omr(e,.8)}}}
 if(!b)return;
 if(r=e_('mnich')){if(h.pevne){h.eMa=(h.eMa??h.a)+dw*2.3;if((h.eMt=(h.eMt||0)-dw)<=0){h.eMt=.1;for(let i=0;i<r;i++){const a=h.eMa+i*PI;let l=.6;while(l<8.5&&!C.S.pev(h.x+sin(a)*l,h.z+cos(a)*l))l+=.4;C.fx({k:'paprsek',x:h.x+sin(a)*.6,z:h.z+cos(a)*.6,x2:h.x+sin(a)*l,z2:h.z+cos(a)*l,t:.12,m:.12,c:'#cfe0ff',w:.26});for(const e of zive(h,l)){const x=e.x-h.x,z=e.z-h.z;if(x*sin(a)+z*cos(a)>0&&abs(x*cos(a)-z*sin(a))<e.r+.45)C.zran(e,2*sl(),a,1)}}}}else h.eMa=null}
 if((r=e_('jezdec'))&&(h.eBe=hypot(h.vx,h.vz)>4.5?(h.eBe||0)+dt:0)>1)for(const e of zive(h,.55)){if(e.boss||e.st=='drz'||!e.mala&&r<2||e.eTr>G.t)continue;e.eTr=G.t+.6;C.zran(e,(e.mala?5:7)*sl(),atan2(e.x-h.x,e.z-h.z),e.elit?8:17);ruch('kosti');C.otres(.2)}
 if((r=e_('havir'))&&(h.eKa=(h.eKa||0)-dw)<=0){const c=zive(h,11).filter(e=>!e.boss&&!e.mala&&e.st=='nap'&&e.t>.12).sort((a,b)=>a.t-b.t)[0];if(c){h.eKa=r>1?3:6;omr(c,.9);for(const p of G.pruhy)if(p.od==c&&!p.ho){p.ho=1;p.t=-9}C.fx({k:'sek_',x:h.x,z:h.z,x2:c.x,z2:c.z,y:1.6,t:.24,m:.24,c:'#eef2a8',w:.16});C.jiskry(c.x,1.7,c.z,9,'#eef2a8',9);ruch('duh')}}
 if((r=e_('novic'))&&h.klid>(r>1?1:2)&&h.hp<h.mhp&&(h.eLe||0)<(r>1?14:8)&&(h.eLt=(h.eLt||0)-dw)<=0){h.eLt=1;h.eLe=(h.eLe||0)+1;C.lec(1)}
 if((r=e_('vazac'))&&(h.eRo=(h.eRo||0)-dw)<=0){const l=zive(h,10).filter(e=>!e.boss&&e.k!='lihen'&&!['lebka','netopyr'].includes(e.k)).sort((a,b)=>D(a,h)-D(b,h)).slice(0,7);if(l.length>2){h.eRo=r>1?4:6;const x=l.reduce((s,e)=>s+e.x,0)/l.length,z=l.reduce((s,e)=>s+e.z,0)/l.length;for(const e of l){const a=atan2(x-e.x,z-e.z),d=hypot(x-e.x,z-e.z),v=min(28,d*7);e.kx+=sin(a)*v;e.kz+=cos(a)*v;if(r>1)omr(e,.9);C.fx({k:'blesk',x,z,x2:e.x,z2:e.z,t:.2,m:.2,c:'#e8d8b0'})}ruch('retez')}}
 for(const s of G.eSit||[])s.t-=dw;if(G.eSit?.length)G.eSit=G.eSit.filter(s=>s.t>0);
 for(const s of G.eDy||[]){s.t-=dw;if((s.k-=dw)<=0){s.k=.8;if(D(s,h)<s.r)C.lec(1,1);for(const e of zive(s,s.r)){e.mo=min(12,(e.mo||0)+2.4);e.ohS=max(e.ohS||1,sl())}}if(!C.sim&&R()<dw*16){const a=R()*6.283,l=Math.sqrt(R())*s.r;C.kour(s.x+sin(a)*l,.3,s.z+cos(a)*l,1,.7,['#9ad8a8','#6a9a80'],1)}}if(G.eDy?.length)G.eDy=G.eDy.filter(s=>s.t>0)}};
// ---------- obraz ----------
let L=null;const atlas=l=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle='#fff';l.forEach((k,i)=>{x.save();x.translate(i%4*128+14,(i>>2)*128+14);x.scale(100/512,100/512);x.shadowColor='#000';x.shadowBlur=26;x.fill(new Path2D(IK['ep_'+k]||IK[k]||''),'evenodd');x.restore()});const t=new T.CanvasTexture(c);t.flipY=true;t.generateMipmaps=true;return t};
const znaky=()=>L||(L=[0,16].map(i=>new Kresby(C.sc,atlas([...KS,'lopata'].slice(i,i+16)),14,{ro:9,svit:1,vzdy:1})));
// znak nad ležícím mrtvým: co po něm zůstane, když ho hráč pohřbí. Bílý povýší nesený epitaf.
function kresli(sv,X,na,t){const G=C.G,l=znaky();for(const c of G.mrt||[]){const i=KS.indexOf(c.k);if(i<0||!na(c.x,c.z,2))continue;const ma=e_(c.k),y=C.fp?1.9:2.7,q=.62+.03*sin(t*4+c.x);l[i>>4].dej(c.x,y,c.z,q*(C.fp?.8:1.15),0,i%16,ma==1?'#ffffff':EPB,ma>1?.45:1,.6);if(c.el||ma==1)X.kruh.dej(c.x,.06,c.z,1.42,1,1.42,0,0,0,'#ffffff',.5)}
 // klečící boss: hrob pod ním, čas do vstání a lopata nad hlavou
 const B=G.boss;for(const e of[B,B?.druh])if(e&&!e.dead&&(e.klek>0||e.st=='kleci'&&e.druh&&!e.pul)){const r=e.r+1.7,p=e.klek>0?e.klek/e.klekM:1,b=.75+.25*sin(t*9);X.disk.dej(e.x,.04,e.z,r*.92,1,r*.92,0,0,0,'#040304',.8);X.kruh.dej(e.x,.06,e.z,r,1,r,0,0,0,EPB,.45*b);for(let i=0;i<28;i++)if(i/28<p){const a=i/28*2*PI;X.pip.dej(e.x+sin(a)*r,.07,e.z+cos(a)*r,.3,1,.3,0,a,0,EPB,b)}l[KS.length>>4].dej(e.x,C.fp?2.4:e.s*2+1.2,e.z,1.15*b+.15,0,KS.length%16,'#ffffff',1,.6);sv.dej(e.x,e.z,r*2,EPB,.8)}
 for(const k of l)k.konec();
 for(const s of G.eSv||[])if(na(s.x,s.z,6)){X.kruh.dej(s.x,.05,s.z,s.r,1,s.r,0,0,0,'#ffe2b0',.13);C.S.d.svicen?.dej(s.x+.6,0,s.z+.3,.55,0,s.x,0);sv.dej(s.x,s.z,s.r*1.5,'#ffd9a0',.75)}
 for(const s of G.eDy||[])if(na(s.x,s.z,6)){X.kruh.dej(s.x,.05,s.z,s.r,1,s.r,0,0,0,EPB,.4*min(1,s.t));sv.dej(s.x,s.z,s.r,EPB,.35)}
 for(const s of G.eSit||[])if(na(s.x,s.z,4))for(const[u,v,r]of[[1,1,0],[1,-1,PI/2],[-1,-1,PI],[-1,1,-PI/2]])C.S.ob_?.dej(s.x+u*s.r/2,.02,s.z+v*s.r/2,s.r/2,r,7,'#dfe8f0',min(1,s.t)*.9,.35);
 const h=G.h;for(let i=0;i<(h.eJe||0);i++){const u=i*6.283/h.eJe+(h.eT||0)*2,x=h.x+sin(u)*1.2,z=h.z+cos(u)*1.2;C.ef.st.usek(x-sin(u)*.25,1.3,z-cos(u)*.25,x+sin(u)*.3,1.3,z+cos(u)*.3,.07,'#bfe6ff',.8)}
 if(e_('rakvar')&&!((h.eVi||0)>G.t)&&boj()&&!C.fp){const a=h.a;X.oblouk.dej(h.x+sin(a)*.2,.5,h.z+cos(a)*.2,.95,1,.95,0,a-PI/2,0,'#c8a884',.4)}}
// rozhraní pro ostatní: dej(druh, silný), ma(druh) = 0, 1 nebo 2, seznam nesených, zahod(druh)
C.ep={dej:(k,silny)=>vezmi(k,silny?2:1),ma:e_,zahod(k){const G=C.G;G.epi=(G.epi||[]).filter(q=>q.k!=k);C.ui.epi?.(G)},seznam:()=>C.G.epi||[],kresli};
return Q}
