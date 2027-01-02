// Obraz proměny a druhé fáze obrů: kusy stržené z původního těla (maska, závoj, pláty), jejich let a dopad, tlakové vlny vzduchu, řezy v podlaze a zvon, který spadne na Zvoníka.
// Kus drží na kosti nové postavy, dokud neodpadne, potom letí jako pevné těleso, dopadne naplocho a zůstane ležet do konce patra. Pravidla jsou v promena.js.
import{T}from'./jadro.js';import{vyska}from'./podzemi.js';import{D}from'./efekty.js';import{PLATY}from'./promena.js';import{ruch}from'./zvuk.js';
const{sin,cos,abs,min,max,PI,hypot,exp,atan2}=Math,R=Math.random;
// kosti původní sítě: 0 pánev, 1 trup, 2 hlava, 4–6 pravá paže, 7–9 levá, 10–12 levá noha, 13–15 pravá
const PR=[[4,'ArmR',-1],[5,'ElbowR',-1],[7,'ArmL',1],[8,'ElbowL',1]];
// co se z těla strhne: výběr trojúhelníků, kost, na které kus drží, a kdy odpadne; lat = látka, která se snáší
const KUSY={
 brez:{n:1,vyber:(j,x,y,z)=>j==2&&y>1.755&&z>.03&&abs(x)<.16?0:-1,k:[{b:'Head',t:1.1,mask:1}]},
 bvdo:{n:3,vyber:(j,x,y,z,O)=>j!=2?-1:z<O[2][2]-.02?2:x<0?0:1,k:[{b:'Head',t:1.0,lat:1},{b:'Head',t:1.02,lat:1},{b:'Head',t:1.05,lat:1}]},
 kat:{n:8,vyber:(j,x,y,z,O)=>({2:0,4:1,7:2,5:3,8:4})[j]??(j==1?z>O[1][2]?5:6:j==10||j==13?7:-1),
  k:[{b:'Head',t:PLATY[7]},{b:'ArmR',t:PLATY[0]},{b:'ArmL',t:PLATY[1]},{b:'ElbowR',t:PLATY[2]},{b:'ElbowL',t:PLATY[3]},{b:'Chest',t:PLATY[5]},{b:'Chest',t:PLATY[6]},{b:'Hips',t:PLATY[4]}]}};
const M=new T.Matrix4,N=new T.Matrix4,S_=new T.Matrix4,V=new T.Vector3,W=new T.Vector3,Q=new T.Quaternion,Q2=new T.Quaternion,X1=new T.Vector3;
export function promenaObraz(C,{X,sv,zare,ef,velci,best}){
let L=[],zk=null;
// poloha kusu na kosti nové postavy
function naKosti(v,q,bn){const b=v.mesh.skeleton,i=b.bones.findIndex(x=>x.name==bn),o=b.bones[i],k=q.mer,pa=PR.find(p=>p[1]==bn);M.copy(o.matrixWorld);
 if(pa){/* paže původního těla visí dolů, nová kostra je má v klidu rozpažené */const O=q.d.O[pa[0]];M.multiply(S_.makeScale(k,k,k)).multiply(N.makeRotationZ(pa[2]*PI/2)).multiply(N.makeTranslation(q.d.c[0]-O[0],q.d.c[1]-O[1],q.d.c[2]-O[2]));return M}
 return M.multiply(b.boneInverses[i]).multiply(N.makeTranslation(0,v.mesh.geometry.boundingBox.min.y,0)).multiply(S_.makeScale(k,k,k)).multiply(N.makeTranslation(...q.d.c))}
// Katovy pláty: výbuch žáru je odhodí do kruhu kolem něj, aby pod ním zůstalo volno a byl vidět postoj
function rozhod(e){const l=L.filter(q=>q.e==e);l.forEach((q,i)=>{const a=e.a+.4+i/l.length*6.283,r=(q.st==0?6.2:7)+i%2*1.5,t=.62;if(q.st==0)pust(q,e);let x=e.x+sin(a)*r,z=e.z+cos(a)*r;for(let n=0;n<6&&C.S.pev(x,z);n++){x+=(e.x-x)*.2;z+=(e.z-z)*.2}q.st=1;q.pol=q.dop=q.kl=0;q.v.set((x-q.p.x)/t,(vyska(z)+.3-q.p.y)/t+9*t,(z-q.p.z)/t);q.w.set((R()-.5)*12,(R()-.5)*8,(R()-.5)*12)})}
// začátek proměny: kusy se posadí na novou postavu
function nasad(e){const K=KUSY[e.k];zk=e;L=L.filter(q=>q.e!=e);if(!K)return;const d=velci.rozeber(e.k,K.vyber,K.n);if(!d)return;const v=best.ziv.get(e);if(!v||v.dr!=e.mdl)return;const mer=v.h/best.vyska(e.mdl);d.forEach((q,i)=>L.push({e,d:q,i,...K.k[i],mer,st:0,p:new T.Vector3,v:new T.Vector3,q:new T.Quaternion,s:1,w:new T.Vector3}))}
function pust(q,e){q.st=1;M.decompose(q.p,q.q,V);q.s=V.x;const a=e.a+(q.i*2.4)%6.28,v=q.lat?3.6:4+R()*2.5;q.v.set(sin(a)*v,q.lat?2.2:3.4+R()*2,cos(a)*v);q.w.set((R()-.5)*7,(R()-.5)*5,(R()-.5)*7);if(q.lat)q.w.multiplyScalar(.3);
 /* maska letí přesně tam, kde ji drží pravidla */if(q.mask&&e.msk){const t=.72;q.v.set((e.msk.x-q.p.x)/t,(vyska(e.msk.z)+.4-q.p.y)/t+9*t,(e.msk.z-q.p.z)/t);q.w.set(-7,2,3)}
 q.osa=q.d.ext.indexOf(min(...q.d.ext));q.dno=q.d.ext[q.osa]*q.s*(q.lat?.3:.8)}
function let_(q,dt){if(q.st!=1)return;const g=q.lat?4.2:18;q.v.y-=g*dt;if(q.lat){const f=exp(-1.6*dt);q.v.x*=f;q.v.z*=f;q.v.y=max(q.v.y,-2.1);q.p.x+=sin(C.cas0*3+q.i*2)*.9*dt}
 const x=q.p.x+q.v.x*dt,z=q.p.z+q.v.z*dt;if(!C.S.pev(x,z)||q.mask){q.p.x=x;q.p.z=z}else{q.v.x*=-.3;q.v.z*=-.3}q.p.y+=q.v.y*dt;const l=q.w.length();if(l>.01)q.q.premultiply(Q.setFromAxisAngle(V.copy(q.w).divideScalar(l),l*dt));
 const zem=vyska(q.p.z)+q.dno;if(q.p.y<zem+.6||q.pol){/* dosedá nejtenčí stranou k zemi */q.pol=1;V.set(0,0,0).setComponent(q.osa,1).applyQuaternion(q.q);if(V.y<0)V.negate();Q2.setFromUnitVectors(V,X1.set(0,1,0));Q.identity().slerp(Q2,min(1,dt*(q.lat?5:13)));q.q.premultiply(Q);q.w.multiplyScalar(exp(-dt*6))}
 if(q.p.y<zem){q.p.y=zem;if(q.v.y<-3&&!q.lat){q.v.y*=-.26;q.v.x*=.5;q.v.z*=.5;if(!q.dop){q.dop=1;ruch('kamen');C.otres(.25);C.kour(q.p.x,.15,q.p.z,7,.7,'#a3978a',5);C.jiskry(q.p.x,.3,q.p.z,6,'#ffd9a0',9)}}else{q.v.set(0,0,0);q.kl=(q.kl||0)+dt;if(q.kl>.7)q.st=2}}}
function kresli(dt,t){const G=C.G,e=G.prom,b=G.boss;if(e&&e.f2&&zk!=e&&best.ziv.get(e)?.dr==e.mdl)nasad(e);
 if(e?.k=='kat'&&e.pr&&e.pr.t>=e.pr.uder&&!e.pr.roz&&L.some(q=>q.e==e)){e.pr.roz=1;rozhod(e)}
 for(const q of L){const B=q.e,m=q.mask&&B.msk;
  if(q.st==0){const v=best.ziv.get(B);if(!v||!v.root.visible)continue;v.root.updateMatrixWorld(true);naKosti(v,q,q.b);q.d.dej(M);if(!B.pr||B.pr.t>=q.t)pust(q,B);continue}
  if(m&&q.st==2&&m.st!='zem'){/* maska letí zpátky nebo sedí na tváři */if(m.st=='let'){q.p.set(m.x,vyska(m.z)+1.2+min(3.4,m.t*9),m.z);q.q.premultiply(Q.setFromAxisAngle(V.set(1,0,0),dt*14))}else{const v=best.ziv.get(B);if(v){v.root.updateMatrixWorld(true);q.d.dej(naKosti(v,q,q.b));q.nas=1;continue}}}
  else if(m&&q.nas&&m.st=='zem'){q.nas=0;const v=best.ziv.get(B);if(v){naKosti(v,q,q.b);q.pol=q.dop=q.kl=0;pust(q,B)}}
  let_(q,dt);if(!C.na(q.p.x,q.p.z,3))continue;M.compose(q.p,q.q,V.set(q.s,q.s,q.s));if(q.lat&&q.pol)M.premultiply(S_.makeTranslation(0,q.p.y,0)).premultiply(N.makeScale(1,.35,1)).premultiply(S_.makeTranslation(0,-q.p.y*.35,0).multiply(N.makeTranslation(0,0,0)));q.d.dej(M,q.st==2&&!(m&&m.st!='zem'));
  // maska, kterou jde vrátit, svítí jako věc k použití
  if(m&&m.st=='zem'&&q.st==2&&!B.dead&&!B.klek)C.zarV?.(m.x,m.z,'#ffd9a0',3)}
 // tlakové vlny vzduchu: kupole ohýbá obraz a žene prach
 if(G.vzd?.length){for(const w of G.vzd){w.r+=w.v*dt;const u=min(1,w.r/w.m),s=(1-u*u)*w.s;vlna(w.x,w.z,w.r,s,w.s>.7?10:6)}G.vzd=G.vzd.filter(w=>w.r<w.m)}
 // Katovy řezy: černá spára, v ní doutná
 for(const r of b?.seky||[]){const x=r.x+sin(r.a)*r.l/2,z=r.z+cos(r.a)*r.l/2,n=min(1,r.t*4),l=r.l*n;X.cara.dej(x,.038,z,.62,1,l,0,r.a,0,'#050302',.95);X.zar.dej(x,.05,z,.55,1,l*.52,0,r.a,0,'#c2501a',.5+.14*sin(t*3+r.x));if(R()<dt*2.2){const q=R()*r.l;ef.p(D.uhlik,r.x+sin(r.a)*q,.1,r.z+cos(r.a)*q,0,.8,0,.9,.04,.015,'#ff8a3a',.9,-.4,.6,.5)}}
 // žár v hrudi a světlo kolem rozžhnutého těla
 if(b?.k=='kat'&&b.f2&&!b.dead){const p=b.pr,c=p?max(0,min(1,(p.t-p.uder)*5)):1,z=c*(b.st=='nap'?1.25:1)*(.85+.1*sin(t*5)+.05*sin(t*13));b.zhar=z*(b.klek>0?.35:1);sv.dej(b.x,b.z,9,'#ff7a30',.58*b.zhar);zare.dej(b.x,(b.y||0)+3.9,b.z,1.3,0,14,'#ffa060',.16*b.zhar,1);if(c&&R()<dt*16)ef.p(D.uhlik,b.x+(R()-.5)*1.4,1+R()*4.4,b.z+(R()-.5),0,1.4,0,1,.045,.018,'#ff9a4a',1,-.5,.8,.6)}
 if(b?.k=='zvoboss'&&!b.dead&&!(b.sn>0))zvonar(b,dt,t);
 // zabodnutá noha Vdovy, kterou jde useknout
 if(b?.uv&&!b.dead)C.zarV?.(b.uv.x,b.uv.z,'#ffe9c0',2.6)}
// ---------- Zvoník ----------
const lano=(ax,ay,az,bx,by,bz,r,c,pr=0,n=6,a=1)=>{let x=ax,y=ay,z=az;for(let i=1;i<=n;i++){const u=i/n,X2=ax+(bx-ax)*u,Y2=ay+(by-ay)*u-pr*sin(u*PI),Z2=az+(bz-az)*u;c==PROVAZ?C.F.lano.usek(x,y,z,X2,Y2,Z2,r*24):X.jisk.usek(x,y,z,X2,Y2,Z2,r,c,a);x=X2;y=Y2;z=Z2}};
const PROVAZ='#b8965a',H1=new T.Vector3;
function ruka(b,j,o){const v=best.ziv.get(b),h=v?.mesh.skeleton.bones.find(x=>x.name==j);if(!h||!v.root.visible)return null;v.root.updateMatrixWorld(true);o.setFromMatrixPosition(h.matrixWorld);o.y-=vyska(b.z);return o}
function zvonar(b,dt,t){const G=C.G,p=b.pr,S=C.S,sa=sin(b.a),ca=cos(b.a);
 // žoky, za kterými je ticho: před úderem za nimi zesvětlá klidné místo
 const bl=b.zt<1.45&&!p&&!b.klek?min(1,(1.45-b.zt)*3):0;if(bl>0&&b.st!='omr')for(const o of S.ob)if(o.typ=='zok'&&!o.pryc){const a=atan2(o.x-b.x,o.z-b.z);X.zar.dej(o.x+sin(a)*2.5,.05,o.z+cos(a)*2.5,2.3,1,2.3,0,0,0,'#a8d0f0',.5*bl);sv.dej(o.x+sin(a)*2,o.z+cos(a)*2,3.6,'#a8cdf0',.5*bl)}
 if(!b.f2||p&&p.t<.34){// provazy od rukou vzhůru do tmy
  for(const s of['R','L']){const h=ruka(b,'Hand'+s,H1);if(h)lano(h.x,h.y,h.z,b.x+(s=='R'?-.5:.5)*ca,17,b.z-1.5,.055,PROVAZ,-.25*sin(t*3)*(b.st=='zvoni'?1:.3),7,.95)}}
 if(p){/* zvon utržený z věže: stín roste, zvon dopadne na něj, tři klepnutí zevnitř a puká */const d=S.d.zvonT;if(p.t<p.uder){const u=min(1,max(0,(p.t-.35)/.6)),y=17*(1-u*u),k=[1.24,1.42,1.6].reduce((a,q)=>p.t>q?a+exp(-(p.t-q)*14):a,0);X.disk.dej(b.x,.05,b.z,1+4*u,1,1+4*u,0,0,0,'#020203',.25+.5*u);if(p.t>.35){const z=7.4;d.dej(b.x+.06*k*sin(t*70),y+1.08*z+.1*k,b.z,z,.02*k*sin(t*60),0,(1-u)*.25*sin(p.t*7)+.03*k*sin(t*55));d.it?.setXYZW(d.i-1,1.25,1.2,1.05,.05);if(p.t<.95)for(const s of[-1,1])lano(b.x+s*.2,y+8.4,b.z,b.x+s*1.2,y+13,b.z-1,.06,PROVAZ,.4,4)}}
  else if(!b.strepy){b.strepy=1;const d2={ext:[.62,.5,.3],c:[0,0,0],dej(m){const e=N.copy(m).elements;e[13]-=vyska(e[14]);S.d.kuZvon.m4(N)}};for(let i=0;i<5;i++){const a=i*1.257+.4,q={e:b,d:d2,i,st:1,p:new T.Vector3(b.x+sin(a)*2,vyska(b.z)+2.6+i%2*2,b.z+cos(a)*2),v:new T.Vector3(sin(a)*(5+R()*3),5+R()*3,cos(a)*(5+R()*3)),q:new T.Quaternion().setFromAxisAngle(V.set(0,1,0),a),s:3.1+R()*1.2,w:new T.Vector3((R()-.5)*8,(R()-.5)*5,(R()-.5)*8),osa:2};q.dno=.34*q.s*.8;L.push(q)}}}
 if(b.f2&&!p&&!b.dead){/* srdce v prasklém zvonu: s každou puklinou svítí víc */const z=.3+.2*(b.prask||0)+(b.st=='omr'&&b.t>1.2?.5:0)+.12*sin(t*6)+.4*(b.kyv||0);sv.dej(b.x+sa,b.z+ca,6,'#ffb46a',.45*z+.2);zare.dej(b.x+sa*1.5,(b.y||0)+4,b.z+ca*1.5,1.5,0,14,'#ff9a4a',.4*min(1.3,z),1)}
 // šlehy provazem
 for(const q of b.lana||[]){q.t+=dt;if(q.t<0||q.t>.42)continue;const h=ruka(b,'HandR',H1);if(!h)continue;const u=min(1,q.t/.1),z=q.t>.2?1-(q.t-.2)/.22:1,l=q.l*u*(q.zp?z:1),c=cos(q.a),s=sin(q.a);let x=h.x,y=h.y,w=h.z;for(let i=1;i<=12;i++){const k=i/12,o=(1-u)*1.6*sin(k*7)+.25*sin(k*9+t*40)*(1-k),X2=b.x+s*l*k+c*o+(h.x-b.x)*(1-k),Z2=b.z+c*l*k-s*o+(h.z-b.z)*(1-k),Y2=h.y*(1-k)**1.4+.3+1.4*(1-u)*sin(k*PI);C.F.lano.usek(x,y,w,X2,Y2,Z2,2.1-.7*k);x=X2;y=Y2;w=Z2}}
 for(const l of G.lah)if(l.typ=='lano'){const u=l.ob?l.t/l.m:0,y0=l.ob?.15:11*min(1,l.t/.22);if(l.ob||l.t<.22)lano(l.x-.5,15,l.z-3,l.x,y0,l.z,.08,PROVAZ,.5,7,l.ob?u:1)}}
// zlatá vlna jeho zvonu
const uder=v=>{const u=v.r/v.m,s=v.vzd*(1-u*u);vlna(v.x,v.z,v.r,s*1.25,16,'#ffe0a6');const h=C.G.h,a=atan2(h.x-v.x,h.z-v.z);/* hranu u hrdiny prozradí zvířený zlatavý prach */for(let i=-3;i<4;i++){const b=a+i*.9/max(2,v.r)*1.3,x=v.x+sin(b)*v.r,z=v.z+cos(b)*v.r;if(C.S.dl(x/2|0,z/2|0)>0)ef.p(D.jiskra,x,.2+R()*1.6,z,sin(b)*6,1+R()*2,cos(b)*6,.28+R()*.2,.05,.015,'#ffcf7a',1,5,1,0,0,.05)}};
// hrana tlakové vlny; c = barva kupole
function vlna(x,z,r,s,n,c='#e6ded0'){if(r<=0||s<=0)return;ef.vz.dej(x,.05,z,r,c,s*.75);ef.ch.dej(1,x,.5,z,r/.72,s*3.2,0,.92);if(r>1.8)ef.ch.dej(1,x,.5,z,(r-1.2)/.72,-s*1.6,0,.92);
 for(let i=0;i<n;i++){const b=i/n*6.283+r*2.3,X2=x+sin(b)*r,Z2=z+cos(b)*r;if(C.S.dl(X2/2|0,Z2/2|0)>0&&C.na(X2,Z2,1))ef.p(D.kour,X2,.18,Z2,sin(b)*3.2,.5+R()*.7,cos(b)*3.2,.45+R()*.4,.24,.9,'#a59b8a',.26*min(1,s),.1,2,.14,0,0,(R()-.5)*2)}}
return{kresli,vlna,uder,smaz(){L=[];zk=null}}}
