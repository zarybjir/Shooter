// Havran na obrazovce: sedí na rameni, letí na povel (havran.js) nebo pro relikvii (letHavrana.js). Vždy je to jeden a týž pták, hejno přidá jen klíčový uzel.
// Model a klipy kreslí spolecnik.js, tady se rozhoduje, kde zrovna je, a přidává se peří, stopa a krev.
import{kost}from'./jadro.js';import{D}from'./castice.js';import{spolecnik}from'./spolecnik.js';
const{sin,cos,PI,hypot,min,max,random:R}=Math,SV='#aebfe6';
const KLIP={vzlet:'Fly',odlet:'Fly',navrat:'Fly',sed:'Land'};
export function havranObraz(C,sc,F,X,stiny,prog){
const ef=()=>C.ef,sp=spolecnik(sc,stiny,prog),dr=new Map;
// pírka: lehká, padají pomalu a točí se
const peri=(x,y,z,n,v=3)=>{for(let i=ef().N(n);i--;){const a=R()*6.283,s=v*(.3+R());ef().p(D.ulomek,x,y,z,sin(a)*s,1+R()*2,cos(a)*s,.9+R()*.9,.055+R()*.05,.05,i%3?'#20283a':'#3b4763',1,2.2,2.4,.5,0,.05,(R()-.5)*9)}};
const zasah=(b,c,a)=>{const y=c.boss?1.8:c.mala?.5:1.3;peri(c.x,y,c.z,b.hl?11:4,4);for(let i=ef().N(b.hl?7:3);i--;){const q=a+(R()-.5)*1.3,v=4+R()*5;ef().p(D.kapka,c.x,y,c.z,sin(q)*v,1+R()*3,cos(q)*v,.4,.05,.03,C.S.S.krev||'#7a1418',1,14,1,0,0,.04)}ef().p(D.zasah,c.x,y,c.z,0,0,0,.14,.35,.75,SV,.55);ef().ch?.dej(1,c.x,y,c.z,.9,.3);if(b.hl)C.otres?.(.35,a)};
const krev=e=>{const y=e.mala?.5:1.2;for(let i=ef().N(4);i--;)ef().p(D.kapka,e.x+(R()-.5)*.3,y,e.z+(R()-.5)*.3,(R()-.5)*1.6,.6+R(),(R()-.5)*1.6,.6,.05,.035,C.S.S.krev||'#7a1418',1,12,.6,0,0,.03);C.skvrna(e.x+(R()-.5)*.5,e.z+(R()-.5)*.5,.35)};
const kradez=k=>{ef().p(D.zar,k.x,1.1,k.z,0,0,0,.18,.5,1,SV,.9);ef().jiskry?.(k.x,1.1,k.z,5,SV,8);peri(k.x,1.3,k.z,3,2)};
const dosed=r=>peri(r.x,r.y,r.z,3,1.2);
// náhradní kreslení, dokud se model nenačte nebo když selže
const stary=(v,t,rychle)=>{F.hav.dej(v.x,v.y-.1,v.z,1.25,0,v.a,0);for(const s of[-1,1])F.kri.m4(kost(null,v.x,v.y-.07,v.z,0,v.a+(s>0?0:PI),sin(t*(rychle?26:15))*.7,1.3))};
const put=(v,dt,klid,i,t)=>sp.kresli(v,dt,klid,i)||stary({...v,y:v.y??2.5},t,v.klip&&v.klip!='Fly'||v.let<1);
// F1 = první osoba, vid = hrdina je vidět
function kresli(dt,t,F1,vid){const G=C.G,h=G.h,V=G.vr;sp.skryj();
 // přílet nad padlého hrobníka (od Astry)
 if(G.stav=='smrt'&&!G.dvur){const u=min(1,h.mrt/1.62),q=(1-u)**2,x=h.x+.16*sin(h.a),z=h.z+.16*cos(h.a);sp.kresli({x:x-3*q,z:z-2*q,y:.52+3.1*q,a:.98,rameno:[x,.32,z,h.a+1.4]},dt,h.mrt>.95);return}
 // oslepeného obletuje peří
 if(G.um?.h_oci)for(const e of G.foes)if(e.slep>G.t&&!e.dead&&!(e.sn>0)){const a=t*7+e.x,y=e.mala?.75:e.boss?2.6:1.75;if((e.slT=(e.slT||0)-dt)<=0){e.slT=.07;ef().p(D.ulomek,e.x+sin(a)*.45,y,e.z+cos(a)*.45,cos(a)*3,.3,-sin(a)*3,.42,.07,.05,'#1a2030',1,.6,1.2,0,0,.05,9)}}
 if(V?.l.length){let i=1;for(const b of V.l){let q=dr.get(b);if(!q)dr.set(b,q=[]);const klip=b.st=='strem'?(b.T-b.t<.11?'Attack':'Dive'):b.st=='hod'?(b.t>b.T?'Attack':'Dive'):KLIP[b.st],na=C.havR&&!F1;
   put({x:b.x,y:b.y,z:b.z,a:b.a,naklon:max(-.52,min(.52,b.sk)),sklon:b.na*.45,klip,vel:b.hl?1.32:1.05,znovu:b.st=='hod',rameno:b.hl&&b.st=='sed'&&na?C.havR:null,rych:.3},dt,b.st=='sed'&&na,b.hl?0:i++,t);
   X.disk.dej(b.x,.028,b.z,.5+b.y*.06,1,.34+b.y*.05,0,b.a,0,'#05060a',.42/(1+b.y*.16));
   if(dt>0){q.push([b.x,b.y,b.z]);if(q.length>7)q.shift()}if(b.st=='strem'||b.st=='odlet'&&b.t<.14)for(let j=1;j<q.length;j++){const p=q[j-1],c=q[j];if(hypot(p[0]-c[0],p[2]-c[2])<3)ef().st.usek(...p,...c,(b.hl?.16:.1)*j/q.length,SV,.5*j/q.length)}
   if(b.ko)C.zare_.dej(b.x,b.y-.12,b.z,.2,0,14,'#ffe9b8',.9,1)}
  for(const b of dr.keys())if(!V.l.includes(b))dr.delete(b);return}
 dr.clear();const v=G.hav;
 if(v&&G.up.havran){v.rameno=C.havR;put(v,dt,!G.boj&&!F1&&!(h.sk>0),0,t);return}
 // na rameni; při úskoku vzlétne nad hrdinu
 const r=C.havR;if(!r||F1||!vid||!sp.hotov())return;const sk=h.sk>0;sp.kresli({x:sk?h.x:r[0],y:sk?3.1:r[1]+.19,z:sk?h.z:r[2],a:sk?h.a:r[3],rameno:r,hned:!sk&&!C.havS},dt,!sk,0);C.havS=sk}
return{predem:sp.predem,hotov:sp.hotov,kresli,zasah,krev,kradez,dosed,peri}}
