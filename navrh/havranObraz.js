// Kreslení letícího havrana (pravidla jsou v havran.js). Dokud není model od Astry (modely/havran.glb, zadání v dokumentace/HAVRAN_MODEL.md),
// skládá se z dílů hrobníkova havrana a z rozevřených křídel. Dokud letí, na rameni nesedí (pohyb.js).
import{T,Kus,Dil,kost}from'./jadro.js';import{TELO_D}from'./hrobnik.js';import{D}from'./castice.js';import{Z}from'./efekty.js';import{nacti}from'./bestiar.js';
const{sin,cos,min,max,PI,hypot,random:R}=Math,PER='#1b2130',PEL='#2c3549',SV='#aebfe6',mix=(a,b,t)=>a+(b-a)*t;
// plocha viditelná z obou stran
const obe=(k,c,f,nu,nv)=>{k.pl(c,f,nu,nv);k.pl(c,(u,v)=>{const p=f(1-u,v);return[p[0],p[1]-.003,p[2]]},nu,nv)};
// vnitřní část křídla: od ramene k zápěstí, letky u odtokové hrany
function vnitrni(k,s){k.lt='plst';k.mat('latka');obe(k,PER,(u,v)=>{const x=.27*v,l=.052+.03*sin(v*PI*.8),t=-.135-.014*Math.abs(sin(v*PI*6));return[s*x,.022*sin(u*PI)*(1-.4*v),s>0?mix(t,l,u):mix(l,t,u)]},6,22);obe(k,PEL,(u,v)=>{const x=.265*v,l=.05+.03*sin(v*PI*.8),t=-.05-.01*Math.abs(sin(v*PI*9));return[s*x,.008+.024*sin(u*PI)*(1-.4*v),s>0?mix(t,l,u):mix(l,t,u)]},5,26)}
// vnější část: sedm ručních letek roztažených jako prsty
function vnejsi(k,s){k.lt='plst';k.mat('latka');obe(k,PEL,(u,v)=>{const x=.12*v,l=.066-.05*v,t=-.14+.05*v;return[s*x,.012*sin(u*PI),s>0?mix(t,l,u):mix(l,t,u)]},4,5);
 for(let i=0;i<7;i++){const a=-.16+i*.235,l=.37-.021*i-(i==0?.05:0),w=.021+.002*i,ca=cos(a),sa=sin(a);obe(k,i%2?PEL:PER,(u,v)=>{const q=(u-.5)*2*w*(1-.55*v**3)*(v>.93?.55:1),r=.05+l*v,x=ca*r+sa*q,z=.03-.012*i-sa*r+ca*q;return[s*x,-.002*i+.03*v*v,s>0?z:.06-.024*i-2*sa*r-z]},3,7)}}
const D_=f=>{const k=new Kus({hu:1});f(k);return k.hotovo()};
export const havranDily=sc=>({havT:new Dil(sc,D_(k=>TELO_D.hav(k)),7,{post:1}),havG:new Dil(sc,D_(k=>TELO_D.havH(k)),7,{post:1}),havIL:new Dil(sc,D_(k=>vnitrni(k,1)),7,{post:1}),havIP:new Dil(sc,D_(k=>vnitrni(k,-1)),7,{post:1}),havOL:new Dil(sc,D_(k=>vnejsi(k,1)),7,{post:1}),havOP:new Dil(sc,D_(k=>vnejsi(k,-1)),7,{post:1})});
export function havranObraz(C,sc,F,X,stiny,prog){
const ef=()=>C.ef,dr=new Map;let make=null,nac=null;const vlez=[];
// model se zkusí načíst jednou předem; když chybí, tiše zůstanou díly
const predem=()=>nac||(nac=nacti('havran').then(m=>{make=m;const v=m();pripoj(v);v.root.visible=v.stin.visible=false;prog?.(v);vlez.push(v)}).catch(()=>{}));
const pripoj=v=>{sc.add(v.root);stiny?.()?.add(v.stin);/* skutečná velikost: 66 cm od zobáku k ocasu */const q=v.mesh.geometry.boundingBox;v.m=.66/max(.1,q.max.z-q.min.z)};
// pírka: lehká, padají pomalu a točí se
const peri=(x,y,z,n,v=3)=>{for(let i=ef().N(n);i--;){const a=R()*6.283,s=v*(.3+R());ef().p(D.ulomek,x,y,z,sin(a)*s,1+R()*2,cos(a)*s,.9+R()*.9,.055+R()*.05,.05,i%3?'#20283a':'#3b4763',1,2.2,2.4,.5,0,.05,(R()-.5)*9)}};
const zasah=(b,c,a)=>{const y=c.boss?1.8:c.mala?.5:1.3;peri(c.x,y,c.z,b.hl?11:4,4);for(let i=ef().N(b.hl?7:3);i--;){const q=a+(R()-.5)*1.3,v=4+R()*5;ef().p(D.kapka,c.x,y,c.z,sin(q)*v,1+R()*3,cos(q)*v,.4,.05,.03,C.S.S.krev||'#7a1418',1,14,1,0,0,.04)}ef().p(D.zasah,c.x,y,c.z,0,0,0,.14,.4,.9,SV,.8);ef().ch?.dej(1,c.x,y,c.z,.9,.3);if(b.hl)C.otres?.(.35,a)};
const krev=e=>{const y=e.mala?.5:1.2;for(let i=ef().N(4);i--;)ef().p(D.kapka,e.x+(R()-.5)*.3,y,e.z+(R()-.5)*.3,(R()-.5)*1.6,.6+R(),(R()-.5)*1.6,.6,.05,.035,C.S.S.krev||'#7a1418',1,12,.6,0,0,.03);C.skvrna(e.x+(R()-.5)*.5,e.z+(R()-.5)*.5,.35)};
const kradez=k=>{ef().p(D.zar,k.x,1.1,k.z,0,0,0,.18,.5,1,SV,.9);ef().jiskry?.(k.x,1.1,k.z,5,SV,8);peri(k.x,1.3,k.z,3,2)};
const dosed=r=>peri(r.x,r.y,r.z,3,1.2);
// jeden pták: m matice těla, mávnutí podle stavu
function pozice(b,t,dt){let q=dr.get(b);if(!q)dr.set(b,q={f:b.f,ma:1,sl:0,h:[]});q.n=1;const dv=b.st=='strem'?min(1,b.t/b.T*1.5):0,hod=b.st=='hod'&&b.t>b.T,ry=b.st=='vzlet'||b.st=='odlet'?25:b.st=='sed'?22:b.st=='navrat'?9:13;q.f+=dt*ry*(1-dv*.9);const A=b.st=='vzlet'||b.st=='odlet'?1:b.st=='sed'?.9:hod?.12:.5+.25*sin(t*1.3+b.f);q.ma+=(A*(1-dv)-q.ma)*min(1,dt*12);q.sl+=((hod?1:dv*.85)-q.sl)*min(1,dt*(dv?16:9));return q}
function dily(b,q,t){const s=1.29*(b.hl?1.2:1.02),fl=sin(q.f)*q.ma,fv=sin(q.f-.9)*q.ma,hod=b.st=='hod'&&b.t>b.T,kl=hod?.5+.35*max(0,sin(t*17)):0,m=kost(null,b.x,b.y-.13*s-fl*.05,b.z,b.na*.85+kl,b.a,b.sk,s),ti=[.62,.72,1,.16];
 F.havT.m4(m,...ti,b.z);F.havG.m4(kost(m,0,.172,.062,b.st=='strem'?-.25:.25-b.na*.5,hod?0:.25*sin(t*2+b.f),0),...ti,b.z);
 for(const p of[1,-1]){const iM=kost(m,p*.03,.155,.03,0,p*q.sl*1.05,p*(.08+fl*.75)),oM=kost(iM,p*.255,.006,.012,0,p*q.sl*.75,p*(.05+fv*.6));F[p>0?'havIL':'havIP'].m4(iM,...ti,b.z);F[p>0?'havOL':'havOP'].m4(oM,...ti,b.z)}}
function model(b,i,dt){let v=vlez[i];if(!v){v=make();pripoj(v);vlez[i]=v}const k={vzlet:'Fly',strem:b.T-b.t<.12?'Attack':'Dive',odlet:'Fly',navrat:'Fly',hod:b.t>b.T?'Attack':'Dive',sed:'Land',klid:'Idle'}[b.st],a=v.actions[k]||v.actions.Fly;if(a!==v.action){v.action?.fadeOut(.09);a.reset().fadeIn(v.action?.09:.001).play();v.action=a;if(k=='Land'||k=='Dive'){a.setLoop(T.LoopOnce,1);a.clampWhenFinished=true}}v.mix.update(min(dt,.06));v.root.visible=v.stin.visible=true;v.fr=1;v.root.scale.setScalar(v.m*1.35*(b.hl?1.15:1));v.root.rotation.set(b.na*.85,b.a,b.sk,'YXZ');v.root.position.set(b.x,b.y+(C.vyska_?.(b.z)||0),b.z)}
function kresli(dt,t){const G=C.G,V=G.vr;for(const v of vlez){v.root.visible=v.stin.visible=false}for(const q of dr.values())q.n=0;
 // oslepeného obletuje peří
 if(G.um?.h_oci)for(const e of G.foes)if(e.slep>G.t&&!e.dead&&!(e.sn>0)){const a=t*7+e.x,y=e.mala?.75:e.boss?2.6:1.75;if((e.slT=(e.slT||0)-dt)<=0){e.slT=.07;ef().p(D.ulomek,e.x+sin(a)*.45,y,e.z+cos(a)*.45,cos(a)*3,.3,-sin(a)*3,.42,.07,.05,'#1a2030',1,.6,1.2,0,0,.05,9)}}
 if(!V?.l.length){dr.clear();return}let i=0;
 for(const b of V.l){const q=pozice(b,t,dt);X.disk.dej(b.x,.028,b.z,.5+b.y*.06,1,.34+b.y*.05,0,b.a,0,'#05060a',.42/(1+b.y*.16));if(make)model(b,i++,dt);else dily(b,q,t);
  // stopa při střemhlavém letu
  if(dt>0){q.h.push([b.x,b.y,b.z]);if(q.h.length>7)q.h.shift()}if(b.st=='strem'||b.st=='odlet'&&b.t<.14)for(let j=1;j<q.h.length;j++){const p=q.h[j-1],c=q.h[j];if(hypot(p[0]-c[0],p[2]-c[2])<3)ef().st.usek(...p,...c,(b.hl?.16:.1)*j/q.h.length,SV,.5*j/q.h.length)}
  if(b.ko)C.zare_.dej(b.x,b.y-.12,b.z,.2,0,14,'#ffe9b8',.9,1)}
 for(const[b,q]of dr)if(!q.n)dr.delete(b)}
return{predem,kresli,zasah,krev,kradez,dosed,peri}}
