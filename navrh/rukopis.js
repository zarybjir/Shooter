// Rukopis zbraní: každá má vlastní odstín, ústí, stopu a dopad. Pravidla se tu nemění, jen se kreslí.
// Barvy se vyhýbají červené a zlaté (ty patří útokům nepřátel), závěr obrazu je nepřelije do barev místa.
import{R,sin,cos,hypot,min,max,PI}from'./pomoc.js';import{D}from'./castice.js';import{Z}from'./efekty.js';
export function rukopis(C){let tD=0;const E=()=>C.ef,F1=()=>C.fp,p=(...a)=>C.ef.p(...a),N=n=>C.ef.N(n);
const rozstrik=(ty,x,y,z,a,sir,n,v,c,s0,s1,g=14,L=.35)=>{for(let i=N(n);i--;){const b=a+(R()-.5)*sir,q=v*(.4+R()*.8);p(ty,x,y,z,sin(b)*q,R()*v*.32,cos(b)*q,L*(.6+R()*.8),s0*(.7+R()*.6),s1,c,1,g,1.3,0,0,.034,(R()-.5)*14)}};
// ---------- ústí ----------
const USTI={
brok(u,a,c,k){E().usti(u,a,1.1,c,0);rozstrik(D.jiskra,u.x,u.y,u.z,a,1.1,14,20,c,.03,.01);for(let i=N(4);i--;){const b=a+(R()-.5)*.9,v=3+R()*3;p(D.kour,u.x,u.y,u.z,sin(b)*v,.6,cos(b)*v,.6+R()*.4,.25*k,1.1*k,'#a59a90',.34*k,-.3,2.6,.1,0,0,2)}},
revo(u,a,c,k){p(D.zar,u.x+sin(a)*.2,u.y,u.z+cos(a)*.2,0,0,0,.07,.6*k,1*k,c,.8);p(D.ohen,u.x+sin(a)*.4*k,u.y,u.z+cos(a)*.4*k,sin(a)*9,0,cos(a)*9,.13,.3*k,.5*k,'#ffb06a',.9,0,3);p(D.kour,u.x,u.y,u.z,sin(a)*1.2,1.5,cos(a)*1.2,.9,.1*k,.5*k,'#b8b0ac',.4*k,-.5,1.5,.5)},
samo(u,a,c,k){p(D.zar,u.x+sin(a)*.1,u.y,u.z+cos(a)*.1,0,0,0,.05,.5*k,.8*k,c,.8);if(R()<.4)p(D.jiskra,u.x,u.y,u.z,sin(a)*14,1,cos(a)*14,.16,.02,.01,c,1,10,1,0,0,.03)},
kuse(u,a,c){rozstrik(D.ulomek,u.x,u.y,u.z,a+PI,2.4,4,4,'#8a6a48',.05,.04,18,.5);E().kresba(Z.vlna,u.x,u.z,.9,.16,c,.5)},
kadi(u,a,c,k){for(let i=N(5);i--;)p(D.kour,u.x,u.y,u.z,sin(a)*2+(R()-.5)*2,.6+R(),cos(a)*2+(R()-.5)*2,.7+R()*.4,.2*k,.9*k,'#8a5aa0',.5*k,-.4,2.4,.3,0,0,2);p(D.zar,u.x,u.y,u.z,0,0,0,.12,.6*k,1*k,c,.7)},
puska(u,a,c,k){p(D.zar,u.x+sin(a)*.3,u.y,u.z+cos(a)*.3,0,0,0,.14,1.4*k,2.4*k,c,1);for(const s of[-1,1])rozstrik(D.jiskra,u.x,u.y,u.z,a+s*1.5,.35,9,17,c,.05,.01,5,.3);E().kresba(Z.paprsky,u.x,u.z,2.4*k,.24,c,.8);E().ch.dej(1,u.x,u.y,u.z,1.6*k,.8);for(let i=N(4);i--;)p(D.kour,u.x,u.y,u.z,(R()-.5)*5,.4,(R()-.5)*5,.8,.3*k,1.2*k,'#a8b4bc',.3*k,-.2,2.6,.1,0,0,1)},
zebro(u,a,c){rozstrik(D.kour,u.x,u.y,u.z,a,1,3,3,'#d8ccb4',.12,.45,0,.5)},
roj(u,a,c,k){p(D.zar,u.x,u.y,u.z,0,0,0,.06,.4*k,.6*k,c,.6);rozstrik(D.kapka,u.x,u.y,u.z,a,1.6,1.5,6,c,.03,.03,12,.4)},
pila(u,a,c,k){rozstrik(D.jiskra,u.x,u.y,u.z,a+1.4,.7,10,16,'#ff9a3a',.035,.01);E().kresba(Z.vlna,u.x,u.z,1.3,.2,c,.7)},
pist(u,a,c,k){for(let i=0;i<3;i++)E().kresba(Z.vlna,u.x+sin(a)*i*.8,u.z+cos(a)*i*.8,1.2+i*.7,.3,c,.9,i*.04);E().ch.dej(1,u.x+sin(a),u.y,u.z+cos(a),1.8*k,.9)},
lebk(u,a,c,k){for(let i=0;i<2;i++)p(D.duch,u.x,u.y,u.z,sin(a)*3+(R()-.5)*2,1,cos(a)*3+(R()-.5)*2,.45,.2*k,.34*k,c,.9,0,1,.3,0,.3);p(D.zar,u.x,u.y,u.z,0,0,0,.1,.7*k,1.1*k,c,.7)},
slzy(u,a,c,k){rozstrik(D.led,u.x,u.y,u.z,a,1.1,7,9,'#d8f6ff',.08,.03,12,.35);p(D.zar,u.x,u.y,u.z,0,0,0,.09,.6*k,1.1*k,c,.7)},
dvoj(u,a,c,k,c2){p(D.zar,u.x+sin(a)*.15,u.y,u.z+cos(a)*.15,0,0,0,.06,.6*k,.95*k,c,.8);const h=C.G.h;p(D.zar,h.x-sin(a)*.8,1.25,h.z-cos(a)*.8,0,0,0,.06,.5*k,.8*k,c2,.8)},
harp(u,a,c,k){rozstrik(D.kapka,u.x,u.y,u.z,a,.9,8,9,c,.045,.04,18,.5);E().kresba(Z.vlna,u.x,u.z,1.1,.2,c,.6)},
flas(u,a,c){rozstrik(D.kapka,u.x,u.y,u.z,a,1.2,5,6,c,.04,.04,18,.5)},
hreb(u,a,c,k){p(D.zar,u.x,u.y,u.z,0,0,0,.06,.5*k,.8*k,c,.7);rozstrik(D.jiskra,u.x,u.y,u.z,a,.5,3,15,c,.026,.01,8,.2)},
cep(u,a,c){E().kresba(Z.vlna,C.G.h.x,C.G.h.z,1.6,.2,c,.4)},
zvek(u,a,c,k){p(D.zar,u.x,u.y,u.z,0,0,0,.14,.7*k,1.4*k,c,.7);E().ch.dej(1,u.x,u.y,u.z,1.3*k,.7)},
mozd(u,a,c,k){E().usti(u,a,1.2,c,0);for(let i=N(6);i--;)p(D.kour,u.x,u.y,u.z,sin(a)*2+(R()-.5)*3,2+R()*2,cos(a)*2+(R()-.5)*3,.8+R()*.4,.3*k,1.2*k,'#a59a90',.4*k,-.3,2.4,.2,0,0,2)},
luk(u,a,c,k){rozstrik(D.jiskra,u.x,u.y,u.z,a,.4,5,18,c,.03,.01,6,.2);E().kresba(Z.vlna,u.x,u.z,1,.16,c,.5)},
lucr(u,a,c,k){p(D.zar,u.x,u.y,u.z,0,0,0,.1,.7*k,.9*k,c,.5)},
flin(u,a,c,k){p(D.zar,u.x+sin(a)*.1,u.y,u.z+cos(a)*.1,0,0,0,.05,.5*k,.8*k,c,.8);if(R()<.5)p(D.jiskra,u.x,u.y,u.z,sin(a)*14,1,cos(a)*14,.16,.02,.01,c,1,10,1,0,0,.03)},
cibu(u,a,c){rozstrik(D.kapka,u.x,u.y,u.z,a,1.2,4,5,'#5a4634',.05,.04,18,.5)},
sekr(){},bic(){},
zalm(u,a,c,k){p(D.zar,u.x,u.y,u.z,0,0,0,.1,.5*k,.9*k,c,.6)},
ladi(u,a,c,k){for(let i=0;i<2;i++)E().kresba(Z.vlna,u.x+sin(a)*i*.6,u.z+cos(a)*i*.6,.9+i*.5,.2,c,.7,i*.03);p(D.zar,u.x,u.y,u.z,0,0,0,.08,.5*k,.9*k,c,.7)},
mec(){},palc(){},srpy(){},kosa(){},svice(){},hromn(u,a,c,k){p(D.zar,u.x,u.y,u.z,0,0,0,.08,.7*k,1.2*k,c,.9);rozstrik(D.jiskra,u.x,u.y,u.z,a,2.4,6,12,c,.03,.01,4,.2)}};
function usti(w,u,a){if(C.sim)return;USTI[w.id](u,a,w.s.bar,F1()?.3:1,w.s.bar2)}
// ---------- stopa jednoduchých střel ----------
// dl délka, r šířka, k krytí; ostatní zbraně mají vlastní tvar střely
const STOPA={brok:[1.5,.17],revo:[6.5,.2],samo:[1.5,.13],dvoj:[2.6,.16]};
function stopa(b,X,zare){const l=b.m-b.t;if(!(l>=0)||b.zp)return;const id=b.w?.id,q=STOPA[id]||[3.2,.15],s=b.s,v=hypot(b.vx,b.vz)||1,f=F1(),d=min(l*v,q[0]),u=b.odpal&&l<.065&&C.usti?.id===id&&C.usti.fp==f?C.usti:null,c=b.duch||(b.typ=='odr'?'#ffd060':b.hori?'#ff8a1a':s?(id=='dvoj'&&b.odpal===false?s.bar2:s.bar):'#ffb34e'),x=u?.x??b.x-b.vx/v*d,z=u?.z??b.z-b.vz/v*d,y=u?.y??b.y,r=q[1]*(f?.42:1)*(b.duch?1.4:1)*max(1,b.r/.24)**.6;
 C.ef.st.usek(x,y,z,b.x+b.vx/v*.12,b.y,b.z+b.vz/v*.12,r*1.6,c,1.15,1);if(id=='revo')C.ef.st.usek(x,y,z,b.x,b.y,b.z,r*.35,'#ffffff',.9);zare.dej(b.x,b.y,b.z,r*2.2,0,14,c,.55,1)}
// ---------- dopad ----------
const sek=(x,y,z,a,l,c,r=.14)=>{const u=a+PI/2;C.fx({k:'sek_',x:x-sin(u)*l,z:z-cos(u)*l,x2:x+sin(u)*l,z2:z+cos(u)*l,y,t:.16,m:.16,c,w:r})};
const DOPAD={
brok(x,y,z,a,c,k){p(D.zasah,x,y,z,0,0,0,.12,.4*k,.75*k,c,.8);rozstrik(D.jiskra,x,y,z,a+PI,1.8,4,10,c,.03,.01)},
revo(x,y,z,a,c,k,kr){p(D.zasah,x,y,z,0,0,0,.16,.6*k,(kr?1.3:.95)*k,c,1);rozstrik(D.jiskra,x,y,z,a,.5,kr?12:6,20,c,.035,.01,16,.28);if(kr)E().kresba(Z.paprsky,x,z,1.25,.18,c,.8)},
samo(x,y,z,a,c,k){p(D.zar,x,y,z,0,0,0,.07,.35*k,.6*k,c,.9);if(R()<.5)rozstrik(D.jiskra,x,y,z,a+PI,1.6,2,9,c,.025,.01)},
kuse(x,y,z,a,c,k){C.fx({k:'sek_',x:x-sin(a)*.6,z:z-cos(a)*.6,x2:x+sin(a)*2.4,z2:z+cos(a)*2.4,y,t:.2,m:.2,c,w:.16});rozstrik(D.ulomek,x,y,z,a,.7,5,9,'#d8c8a4',.07,.05,20,.5)},
kadi(x,y,z,a,c,k){p(D.zar,x,y,z,0,0,0,.1,.6*k,k,c,.8)},
puska(x,y,z,a,c,k){p(D.zar,x,y,z,0,0,0,.13,.9*k,1.7*k,c,1);E().kresba(Z.vlna,x,z,2.2,.26,c,.9);rozstrik(D.jiskra,x,y,z,a,.8,12,22,c,.045,.01,14,.35)},
svice(){},hromn(){},
zebro(x,y,z,a,c,k){rozstrik(D.ulomek,x,y,z,a,2,5,7,'#f0e2c4',.09,.06,20,.55);p(D.zasah,x,y,z,0,0,0,.12,.4*k,.8*k,c,.7)},
roj(x,y,z,a,c,k){rozstrik(D.kapka,x,y,z,a,6,3,5,c,.04,.04,16,.5)},
pila(x,y,z,a,c,k){rozstrik(D.jiskra,x,.8,z,a+1.5,.6,9,17,'#ff9a3a',.035,.01,18,.4);if(R()<.4)p(D.zasah,x,.8,z,0,0,0,.1,.4*k,.7*k,c,.8)},
pist(x,y,z,a,c,k){E().kresba(Z.vlna,x,z,1.7,.3,c,.8);p(D.zar,x,y,z,0,0,0,.12,.5*k,k,c,.6)},
lebk(x,y,z,a,c,k){for(let i=0;i<2;i++)p(D.duch,x,y,z,(R()-.5)*3,1.5,(R()-.5)*3,.6,.18*k,.3*k,c,.9,0,1,.4,0,.3)},
slzy(x,y,z,a,c,k){rozstrik(D.led,x,y,z,a+PI,2.2,6,8,'#d8f6ff',.09,.03,18,.45);p(D.zar,x,y,z,0,0,0,.1,.4*k,.8*k,c,.7);if(R()<.35)E().kresba(Z.mraz,x,z,.9,1.3,c,.6)},
dvoj(x,y,z,a,c,k,kr,c2){p(D.zasah,x,y,z,0,0,0,.12,.35*k,.7*k,R()<.5?c:c2,.9)},
harp(x,y,z,a,c,k){rozstrik(D.kapka,x,y,z,a+PI,1.4,10,10,c,.055,.05,20,.6);p(D.zasah,x,y,z,0,0,0,.14,.5*k,k,c,.9)},
flas(){},mozd(){},cibu(){},
hreb(x,y,z,a,c,k){rozstrik(D.jiskra,x,y,z,a+PI,1.4,3,11,c,.03,.01);p(D.zasah,x,y,z,0,0,0,.09,.25*k,.5*k,c,.8)},
cep(x,y,z,a,c,k){sek(x,y,z,a,1,c,.2);rozstrik(D.jiskra,x,y,z,a,1.2,7,14,c,.035,.01,16,.35);p(D.zasah,x,y,z,0,0,0,.14,.5*k,1.1*k,c,.9)},
zvek(x,y,z,a,c,k){p(D.zar,x,y,z,0,0,0,.1,.4*k,.8*k,c,.6)},
luk(x,y,z,a,c,k,kr){C.fx({k:'sek_',x:x-sin(a)*.7,z:z-cos(a)*.7,x2:x+sin(a)*2.2,z2:z+cos(a)*2.2,y,t:.18,m:.18,c,w:.16});rozstrik(D.ulomek,x,y,z,a,.6,kr?8:4,10,'#e2d8b8',.06,.04,20,.45);if(kr)E().kresba(Z.paprsky,x,z,1.7,.25,c,.8)},
lucr(x,y,z,a,c,k){if(R()<.6)p(D.zar,x,y,z,0,0,0,.09,.35*k,.65*k,c,.7);if(R()<.35)p(D.uhlik,x,y,z,(R()-.5)*2,2+R()*2,(R()-.5)*2,.5,.04,.01,c,1,0,.8,.4)},
flin(x,y,z,a,c,k){p(D.zar,x,y,z,0,0,0,.07,.35*k,.6*k,c,.9);if(R()<.4)rozstrik(D.jiskra,x,y,z,a+PI,1.6,2,9,c,.025,.01)},
sekr(x,y,z,a,c,k){sek(x,y,z,a+(R()-.5),1.1,c,.18);rozstrik(D.jiskra,x,y,z,a+PI,1.4,6,13,c,.035,.01,14,.32)},
bic(x,y,z,a,c,k){sek(x,y,z,a+PI/2,.8,c,.12);p(D.zasah,x,y,z,0,0,0,.11,.4*k,.8*k,c,.8)},
zalm(x,y,z,a,c,k){rozstrik(D.ulomek,x,y,z,a,2.4,4,5,'#f2ecd8',.09,.07,6,.7);p(D.zar,x,y,z,0,0,0,.09,.35*k,.7*k,c,.7)},
ladi(x,y,z,a,c,k){E().kresba(Z.vlna,x,z,1.4,.26,c,.8);p(D.zar,x,y,z,0,0,0,.1,.4*k,.75*k,c,.7)},
// nablízko: krátký řez přes tělo a krev po směru seku, palice tupě rozhodí úlomky
mec(x,y,z,a,c,k,kr){sek(x,y,z,a+(R()-.5)*.9,kr?1.1:.75,c,.07);rozstrik(D.kapka,x,y,z,a,1.1,(kr?8:4)*(k<1?.5:1),8,C.S.S.krev,.042,.03,20,.45);rozstrik(D.jiskra,x,y,z,a+PI/2,.5,kr?6:2,14,c,.022,.008,14,.2)},
srpy(x,y,z,a,c,k,kr){sek(x,y,z,a+(R()<.5?.8:-.8),.5,c,.05);rozstrik(D.kapka,x,y,z,a,1.5,(kr?5:2)*(k<1?.6:1),6.5,C.S.S.krev,.034,.026,20,.4)},
palc(x,y,z,a,c,k,kr){rozstrik(D.ulomek,x,y*.8,z,a,1.6,kr?9:5,8,'#cfc6b2',.07,.045,22,.55);rozstrik(D.kour,x,y*.7,z,a,1.4,3,3,'#9a9286',.18*k,.6*k,0,.5)},
kosa(x,y,z,a,c,k){sek(x,y,z,a+(R()-.5)*1.2,1.5,c,.22);rozstrik(D.jiskra,x,y,z,a+PI/2,.6,6,15,c,.035,.01,14,.3)}};
function dopad(w,x,y,z,a,kr){if(C.sim||C.ef.cs.t-tD<.012&&C.ef.cs.t>=tD)return;tD=C.ef.cs.t;DOPAD[w.id](x,y,z,a,w.s.bar,F1()?.4:1,kr,w.s.bar2)}
// ---------- nástup sekundárního útoku ----------
function nastup(w,x,z){if(C.sim)return;if(w.s.mel){/* nablízko: nádech prachu a odlesk čepele místo run a kruhů */C.nabO.lesk(C.G.h,w,16);for(let i=N(10);i--;){const a=R()*6.283;p(D.kour,x+sin(a)*1.3,.15,z+cos(a)*1.3,-sin(a)*3,.5+R(),-cos(a)*3,.35+R()*.3,.12,.42,'#a59b8a',.28,0,2,.1,0,0,2)}E().ch.dej(1,x,.8,z,1.6,.6);return}const c=w.s.bar,k=F1()?.35:1;E().kresba(Z.runa,x,z,2.3,.7,c,1);E().kresba(Z.vlna,x,z,3.2,.34,c,1);p(D.zar,x,1.2,z,0,0,0,.16,1.4*k,2.6*k,c,.8);for(let i=N(16);i--;){const a=i*.393+R()*.3;p(D.jiskra,x+sin(a)*2.2,.4+R()*1.4,z+cos(a)*2.2,-sin(a)*9,1,-cos(a)*9,.22,.035,.01,c,1,0,1,0,0,.04)}for(let i=N(12);i--;){const a=R()*6.283;p(D.uhlik,x+sin(a)*1.1,.2,z+cos(a)*1.1,sin(a)*.6,2+R()*3,cos(a)*.6,.6+R()*.5,.06,.02,c,1,0,.8,.4)}}
return{usti,stopa,dopad,nastup,rozstrik}}
