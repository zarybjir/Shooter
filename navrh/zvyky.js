// Zvyky: pravidla z posil za úroveň a z požehnání. Nejsou to procenta, každý mění, co se v souboji děje, a je to vidět. Stupeň drží G.zvyk[id] (1 nebo 2), účinky jsou háčky v C.Q jako u relikvií.
import{mira,sin,cos,atan2,hypot,min,max,R,los,D}from'./pomoc.js';import{ruch}from'./zvuk.js';
// [název, stupeň I, co přidá stupeň II, znak, barva]
export const ZVYK={
hrob:['Grave wages','Every burial fully charges the weapon in hand','Charges every weapon you carry','l_lec','#a9ecc2'],
pochod:['Marching fire','While you walk, every third shot is fired twice','Now every second shot','b_beh','#9defbf'],
koreny:['Planted feet','While you hold your stance, every third shot also drives an iron spike through everyone in line','Now every second shot','r_stoj','#c4d0e4'],
hlaven:['Hot barrel','After two seconds of steady fire your shots set the dead alight. Reloading cools the barrel','Now after one second','z_hori','#ff9a4a'],
rozlouc:['Parting shot','Every dodge fires the weapon in hand at the nearest enemy, free of ammo','Floating weapons fire too','d_vlk','#8fc8ff'],
dopad:['Heavy landing','A dodge ends in a shockwave that throws the dead back','It also stuns them','d_omr','#e2c294'],
cise:['Spare blood','Healing past full health is kept. Every 3 health become a shield against one hit','Now every 2 health','s_stit','#a9d8ff'],
dech:['Second wind','Once per fight, falling below a third of your health slows time, reloads everything and restores stamina','Also heals 5','r_zem','#6eeaff'],
zast:['Grudge','Whoever wounds you is marked for 8 s. Kill it in time and the lost health comes back','The marked take double damage','r_msta','#ff9ad0'],
zbytek:['Overkill','Damage left over from a kill leaps to the nearest enemy','Now it leaps up to three times','k_rych','#cfe6ff'],
amen:['Amen','After a spell, your next four shots are fired three abreast','Now the next eight shots','m_rez','#b9a2ff'],
sbor:['Choirmaster','A secondary attack makes floating weapons fire twice as fast for 4 s','Now for 8 s','a_ryc','#ffe3a0'],
dokonci:['Finish the job','A shovel strike kills any ordinary enemy below a third of its health','It also reloads the weapon in hand','z_slab','#d8c49a']};
export const ZV_M=2;
// popis volby v setkání, která zvyk naučí
export const ucZ=k=>`Learn a habit, ${ZVYK[k][0]}: ${ZVYK[k][1][0].toLowerCase()+ZVYK[k][1].slice(1)}`;
export function zvyky(C){
const u=k=>C.G.zvyk?.[k]||0,sl=()=>mira('rel',C.G.vi)*(1+C.stat('sila')/200),ziv=e=>!e.dead&&!(e.sn>0)&&!(e.nehm>0)&&!e.jam,kol=(o,r)=>C.G.foes.filter(e=>ziv(e)&&D(e,o)<r+e.r),boj=()=>C.G.boj&&!C.G.boj.kon;
return{
pohrbeno(){const G=C.G;if(!u('hrob')||!boj())return;const w=C.zb();if(w.zar<C.zarM(w)){w.zar=min(C.zarM(w),w.zar+C.zarC());w.zas=G.t;ruch('nabitoS');C.fx({k:'kruh',x:G.h.x,z:G.h.z,r0:2.6,r1:.4,t:.3,m:.3,c:'#a9ecc2'})}if(u('hrob')>1)for(const q of G.h.zbr)if(q!=w)q.zar=min(C.zarM(q),q.zar+C.zarC())},
vystrel(w){const G=C.G,h=G.h,t=G.t;h.hvT=t;if(!boj())return 1;
 if(u('pochod')&&!(h.stoj>0)&&(h.zPo=(h.zPo||0)+1)%(4-u('pochod'))==0)G.casy.push({t:.06,f:()=>C.salva(w,h.a,.95)});
 if(u('koreny')&&h.pevne&&(h.zKo=(h.zKo||0)+1)%(4-u('koreny'))==0){const a=h.a;G.moje.push({typ:'odr',w:null,s:null,duch:'#c4d0e4',x:h.x+sin(a),z:h.z+cos(a),y:1.2,vx:sin(a)*40,vz:cos(a)*40,d:4.2*sl(),r:.5,t:.45,m:.45,k:11,pr:99,od:0,nav:0,ret:0,hit:new Map});if(!C.sim)C.jiskry(h.x+sin(a),1.2,h.z+cos(a),5,'#dfe9f5',16,a,.3)}
 if(h.zvA>0&&t-(h.zvAt??-9)>.01){h.zvA--;h.zvAt=t;for(const q of[-.2,.2])C.salva(w,h.a+q,.7)}
 return 1},
zasah(e,b,kr,w){const h=C.G.h;if(u('hlaven')&&h.hor>=3-u('hlaven')&&w==C.zb()&&!b?.du&&!e.dead){e.oh=max(e.oh||0,3);e.oht=2.2;e.ohS=max(e.ohS||1,sl())}},
uskok(){const G=C.G,h=G.h;if(!u('rozlouc')||!boj())return;const c=C.cilOd(h.x,h.z,13);if(!c)return;const w=C.zb();C.salva(w,atan2(c.x-h.x,c.z-h.z),1);ruch(w.id);if(u('rozlouc')>1)for(const q of C.arz.letaji())if(q.dx!=null)C.salva(q,atan2(c.x-q.dx,c.z-q.dz),C.arz.sila()*1.6,{x:q.dx,z:q.dz})},
prebytek(n){const h=C.G.h;if(!u('cise')||!boj()||h.stit>0)return;if((h.zCi=(h.zCi||0)+n)<4-u('cise'))return;h.zCi=0;h.stit=1;ruch('nabitoS');C.fx({k:'kruh',x:h.x,z:h.z,r0:3,r1:.8,t:.35,m:.35,c:'#a9d8ff'})},
zraneni(d=1,sx,sz){const G=C.G,h=G.h;if(!boj())return;
 if(u('zast')&&sx!=null){const e=G.foes.filter(ziv).sort((a,b)=>hypot(a.x-sx,a.z-sz)-hypot(b.x-sx,b.z-sz))[0];if(e&&hypot(e.x-sx,e.z-sz)<9){e.zvM=G.t+8;e.zvH=(e.zvH||0)+d;ruch('klep')}}
 if(u('dech')&&!G.boj.zvD&&h.hp>0&&h.hp*3<h.mhp){G.boj.zvD=1;G.zl=max(G.zl,2);for(const w of h.zbr){w.nab=w.s.nab;w.pre=0}C.vy.vrat(999);if(u('dech')>1)C.lec(5);ruch('zlomek');C.fx({k:'kruh',x:h.x,z:h.z,r0:.5,r1:8,t:.5,m:.5,c:'#6eeaff'});C.ui.vzal('Second wind',true)}},
nasobek(e){return u('zast')>1&&e.zvM>C.G.t?2:1},
zabiti(e,a,o){const G=C.G,h=G.h;
 if(e.zvM>G.t&&e.zvH>0){const n=e.zvH;e.zvH=0;C.lec(n,1);C.fx({k:'kruh',x:h.x,z:h.z,r0:2.4,r1:.5,t:.3,m:.3,c:'#a9ecc2'});C.fx({k:'blesk',x:e.x,z:e.z,x2:h.x,z2:h.z,t:.2,m:.2,c:'#ff9ad0'});ruch('vezmi')}
 if(u('zbytek')&&!o.past&&!o.hrob&&!o.pohreb&&!o.tik){const n=o.zvN||0,z=min(-e.hp,e.max*1.5+2);if(z>.8&&n<(u('zbytek')>1?3:1)){const c=C.cilOd(e.x,e.z,8,e);if(c){C.fx({k:'blesk',x:e.x,z:e.z,x2:c.x,z2:c.z,t:.16,m:.16,c:'#cfe6ff'});G.casy.push({t:.05,f:()=>{if(ziv(c))C.zran(c,z,atan2(c.x-e.x,c.z-e.z),4,{ret:1,zvN:n+1})}})}}}},
kouzlo(){if(u('amen'))C.G.h.zvA=4*u('amen')},
special(){if(u('sbor'))C.G.h.dRy=max(C.G.h.dRy||0,4*u('sbor'))},
lopata(){const h=C.G.h;if(!u('dokonci')||!boj())return;let n=0;for(const e of kol(h,2.6))if(!e.boss&&!e.elit&&!e.klam&&e.st!='drz'&&e.hp<e.max*.34&&cos(atan2(e.x-h.x,e.z-h.z)-h.ska)>.2){n++;C.fx({k:'hvez',x:e.x,z:e.z,y:1.3,r:1.6,t:.12,m:.12,c:'#fff3d8',a:R()});C.zran(e,e.max*3,atan2(e.x-h.x,e.z-h.z),12,{lop:1,hrob:0})}if(n){ruch('udus');C.stopni(.05);if(u('dokonci')>1){const w=C.zb();w.nab=w.s.nab;w.pre=0}}},
boj(){const h=C.G.h;h.hor=0;h.zvA=0;h.zCi=0},
krok(dt){const G=C.G,h=G.h;
 if(u('hlaven')){const w=C.zb(),p=G.t-(h.hvT??-9)<max(.35,(w.s.kad||.2)*1.7)&&!(w.pre>0);h.hor=p?min(3,(h.hor||0)+dt):0;if(h.hor>=3-u('hlaven')&&!C.sim&&R()<dt*16)C.jiskry(h.x+sin(h.a)*1.1,1.25,h.z+cos(h.a)*1.1,1,'#ff9a4a',5,h.a,.9)}
 if(u('dopad')){const sk=h.sk>0;if(h.zvSk&&!sk&&boj()){ruch('lustr');C.otres(.45);C.fx({k:'kruh',x:h.x,z:h.z,r0:.5,r1:3.6,t:.26,m:.26,c:'#e2c294'});if(!C.sim)C.kour(h.x,.2,h.z,7,.6,['#8a7a66','#6a5c4c'],6);for(const e of kol(h,3)){C.zran(e,3.2*sl(),atan2(e.x-h.x,e.z-h.z),e.boss?0:15);if(u('dopad')>1&&!e.dead&&!e.boss&&!['lihen','varhanik'].includes(e.k)){e.st='omr';e.t=.9}}}h.zvSk=sk}},
// značka na tom, kdo hrdinu zranil
kresliZ(X,t,na){const G=C.G;for(const e of G.foes)if(e.zvM>G.t&&!e.dead&&na(e.x,e.z,1)){const q=1.1*(e.s||1);X.kruh.dej(e.x,.07,e.z,q,1,q,0,0,0,'#ff9ad0',.55+.35*sin(t*9));X.hvez.dej(e.x,2.5*(e.s||1),e.z,.4,1,.4,0,t*2,0,'#ff9ad0',1)}}}}
// co se nabízí: zvyky, které ještě nejsou na nejvyšším stupni
export const volneZ=G=>Object.keys(ZVYK).filter(k=>(G.zvyk?.[k]||0)<ZV_M);
