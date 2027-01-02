// Chování a kreslení velkých dominant (rozmístění je v domPlan.js): kadidelnice, kterou jde strhnout, varhany s pohyblivými píšťalami a párou, světlo rozbité rozety a otevírání sarkofágů.
// Jako ostatní mechanismy nezraní hrdinu, nepřátele ano ({past:1}). Poloha kadidelnice i pára jdou jen podle času hry, takže na snímcích nezávisí.
import{T,Kus,Dil,Plocha}from'./jadro.js';import{D as C_}from'./castice.js';import{ruch}from'./zvuk.js';import{mira,abs,sin,cos,atan2,hypot,PI,min,max,exp,R,los,round,floor}from'./pomoc.js';import{MIRY_SV}from'./modelyMiry.js';
const CYK=5.4,NAD=1.1,PARA=1.7;// varhany: perioda, nádech (píšťaly se chvějí, mřížky syčí) a výron páry
// devatenáct píšťal: [x, z, délka, poloměr, výška paty], pořadí = výška tónu
const PI_=[];for(const[x,w,n,h,y]of[[0,1.15,5,1.42,4.75],[-2.05,.85,3,1.05,3.98],[2.05,.85,3,1.05,3.98],[-3.9,.95,4,1.25,4.36],[3.9,.95,4,1.25,4.36]])for(let i=0;i<n;i++){const u=i-(n-1)/2;PI_.push([x+u*w*1.7/n,-.2-.12*(i%2),h-abs(u)*.14,.9+.25*(1-abs(u)/n),y])}
// varhany ze souboru píšťaly už mají, pohyblivé jim stojí po stranách ve dvou stoupajících řadách
const PI_G=[];for(const s of[-1,1])for(let i=0;i<5;i++)PI_G.push([s*(3.75+i*.36+.1*(i%2)),-.5+.55*(i%2),1.95-i*.24,1.05-.05*i,.05]);
export function dominanty(C){
const S=C.S,sila=()=>mira('lop',C.G.vi)*(1+(C.G.up.zednik||0)),zar=t=>S.zar.filter(v=>v.typ==t),hr=()=>C.G.h;
const dil=(n,f,p,o={stavba:1})=>{const k=new Kus({v:0});f(k);S.d[n]=new Dil(S.sc,k.hotovo(),p,o)};
// Plochá mosazná intarzie. Jeden sdílený díl, bez záře a vrženého stínu.
dil('chrKruhObru',k=>{
 k.mat('kov');
 for(const r of [6.8,7.23,9.95,10.25,10.75]){
  const sir=r===10.75?.105:.065;
  k.add(new T.RingGeometry(r-sir,r,96),'#a38959',[0,0,0],[-PI/2,0,0],1,.56,0)
 }
 const zn=new T.PlaneGeometry(1,1);
 for(let i=0;i<24;i++){
  const a=i*PI/12;
  k.add(zn,i%2?'#88785d':'#c3a166',[8.6*sin(a),0,8.6*cos(a)],[-PI/2,0,a],[.12,i%2?.88:2.52,1],.52,0)
 }
},2,{stavba:1,bezStinu:1});
dil('varhMriz',k=>{k.mat('kov');k.t('#6a6058',1.0,.08,[0,.05,0],[PI/2,0,0],6.283,.8,0,20);k.mat('kamen').c('#050405',.98,.98,.03,[0,.02,0],0,0,0,16);k.mat('kov');for(let i=-3;i<4;i++)k.q('#4a4440',[i*.26,.05,0],[.035,.03,Math.sqrt(.9-(i*.26)**2)],0,.7)},8);
// řetěz z pár velkých článků: napnutých kusů jsou přes síň desítky, drobný řetěz ze stavby.js by stál desítky tisíc trojúhelníků
dil('retezO',k=>{k.mat('kov');for(let i=0;i<6;i++)k.add(new T.TorusGeometry(.17,.05,3,7),i%2?'#5a5458':'#6c6468',[0,.15+i*.3,0],[0,i%2*1.57,0],[.72,1.15,1],.8)},110);
S.d.sarkofagV={dej(x,y,z,s,rx,a,rz){C.ms.dej('sarkofag',x,y,z,{a,s,rz})},konec(){}};
// ---------- rozeta: barevná skla promítnutá na podlahu a šikmé paprsky ----------
const SKLO=`uniform float a_;float h_(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
 // hluboká skla: modrá a fialová, málo zelené a jantaru; kde sklo chybí, dopadá bledé měsíční světlo
 vec3 sk(float i,float s){float h=h_(vec2(i,s)),c=h_(vec2(i+7.,s*3.1));if(h<.52)return vec3(.62,.76,1.04);return c<.42?vec3(.02,.15,1.75):c<.76?vec3(.55,.0,1.35):c<.89?vec3(.0,.62,.34):vec3(1.0,.5,.0);}
 vec3 okno(vec2 q){float r=length(q),a=atan(q.y,q.x);if(r>1.)return vec3(0.);float n=mod(a+6.2832,6.2832)/.5236,i=floor(n),f=abs(fract(n)-.5)*2.;vec3 me=vec3(.62,.76,1.04),c=me*smoothstep(.10,.085,r);
  float n6=mod(a+6.2832,6.2832)/1.0472;c+=sk(floor(n6),1.)*smoothstep(.14,.16,r)*smoothstep(.30,.27,r)*smoothstep(1.,.9,abs(fract(n6)-.5)*2.);
  // vylomený klín: jen měsíc a stín zbytků žeber
  if(a>.35&&a<1.5&&r>.33)return c+me*1.15*smoothstep(.34,.42,r)*smoothstep(.93,.88,r)*(1.-.8*smoothstep(.07,.03,abs(fract(n+.5)-.5))*smoothstep(.62,.5,r));
  c+=sk(i,2.)*smoothstep(.34,.36,r)*smoothstep(.56,.53,r)*smoothstep(.96,.8,f);
  float b=(i+.5)*.5236;vec2 m=q-.71*vec2(cos(b),sin(b));c+=sk(i,3.)*smoothstep(.145,.125,length(m));
  c+=sk(i*2.+step(.5,fract(n)),4.)*smoothstep(.62,.64,r)*smoothstep(.91,.88,r)*smoothstep(.155,.175,length(m))*smoothstep(.97,.9,f);return c;}`;
const secti=p=>{const m=p.mt;m.blending=T.CustomBlending;m.blendSrc=T.SrcAlphaFactor;m.blendDst=T.OneFactor;m.blendSrcAlpha=T.ZeroFactor;m.blendDstAlpha=T.OneFactor;m.depthTest=true;return p};
// okno násobí to, co na podlaze už je: kružba vrhá stín, skla tónují. Dlažba zůstane čitelná a postavy na ztmavené podlaze vystoupí.
const nasob=p=>{const m=secti(p).mt;m.blendSrc=T.DstColorFactor;m.blendDst=T.ZeroFactor;return p};
const promit=nasob(new Plocha(S.sc,new T.PlaneGeometry(1,1).rotateX(-PI/2),3,{ro:1.6,h:SKLO,f:'vec2 q=(vU-.5)*2.;q.y=-q.y;q+=.004*vec2(sin(q.y*23.),cos(q.x*19.));float e=.009+.014*smoothstep(-1.,1.,q.y);vec3 c=(okno(q)*2.+okno(q+vec2(e,0.))+okno(q-vec2(e,0.))+okno(q+vec2(0.,e))+okno(q-vec2(0.,e)))/6.;float kr=smoothstep(1.06,.94,length(q));gl_FragColor=vec4(mix(vec3(1.),vec3(.15,.17,.22)+c,kr*vT.a),1.);'}));
const paprsky=secti(new Plocha(S.sc,new T.PlaneGeometry(1,1).translate(0,.5,0),8,{ro:7.5,h:SKLO+'float s1(float x){return .5+.5*sin(x);}',f:'float u=vU.x,v=vU.y;float w=u*9.+vS_;vec3 c=sk(floor(w),5.)*smoothstep(0.,.25,fract(w))*smoothstep(1.,.7,fract(w));c=mix(c*.14,vec3(.13,.16,.23),.6);float a=smoothstep(0.,.25,u)*smoothstep(1.,.75,u)*smoothstep(0.,.3,v)*smoothstep(1.02,.8,v)*(.6+.4*s1(u*31.+uCas*.22+vS_)*s1(u*13.-uCas*.13));gl_FragColor=vec4(c*vT.rgb*a,vT.a);'}));
// ---------- kadidelnice ----------
const poloha=(v,t=C.G.t)=>{const u=(v.am??1)*v.A*sin(t*.92+v.f)+(v.nak||0),d=sin(u)*v.L;return{u,x:v.x+(v.osa?0:d),z:v.z+(v.osa?d:0),y:2.35+((v.vel||1)>1.4?.3:0)+(1-cos(u))*v.L+(v.y||0)}};
function strhni(v){if(v.st)return;const p=poloha(v);v.st=1;v.px=p.x;v.pz=p.z;v.y0=p.y;v.vy=0;v.u0=p.u;ruch('retez',v);ruch('lustr',v);C.otres(.5);C.jiskry(p.x,p.y+5,p.z,16,'#ffc27a',12)}
function dopad(v){const G=C.G,x=v.px,z=v.pz;v.st=2;v.y0=0;ruch('lustr',v);ruch('vybuch',v);C.otres(1.5);C.stopni(.06);C.tlak(x,.5,z,1.3);C.fy.prach(x,z,2.6);C.fy.vlna(x,z,9,1);C.pl?.hluk?.(x,z,9);
 for(const e of[...G.foes]){if(e.dead||e.sn>0)continue;const d=hypot(e.x-x,e.z-z);if(d<2.6+.8*(v.vel||1)+e.r){C.zran(e,(d<1.8+e.r?24:15)*sila()*(e.boss?1.3:1),atan2(e.x-x,e.z-z),14,{past:1});if(!e.dead&&!e.boss){e.st='omr';e.t=1.4}}}
 for(const o of[...S.ob])if(o.hp<1e6&&!o.zar&&hypot(o.x-x,o.z-z)<3)C.rozbij(o,20);
 // žhavé uhlíky se rozsypou a chvíli hoří
 for(let i=0;i<11;i++){const a=i*.571,r=1.1+(i%3)*.75;G.ohne.push({x:x+sin(a)*r,z:z+cos(a)*r,t:2.4+(i%4)*.3,d:8})}C.jiskry(x,.8,z,34,'#ff9a3a',20);S.ob.push({m:0,x,z,typ:'_',r:.65+.4*(v.vel||1),hp:1e9,ry:0,s:1,zar:v});S.ob=[...S.ob]}
function strela(b){if(!(b.d>0))return;for(const v of S.zar)if(v.typ=='kadid'&&!v.st&&abs(v.x-b.x)<9&&abs(v.z-b.z)<9){const p=poloha(v);if(hypot(p.x-b.x,p.z-b.z)>1.1+.4*(v.vel||1)||v.zas===b)continue;v.zas=b;v.hp-=b.d;v.tr=.18;v.nak=(v.nak||0)+.02*(v.osa?Math.sign(b.vz):Math.sign(b.vx));ruch('cink',v);C.jiskry(p.x,2.6,p.z,6,'#ffb054',10);if(v.hp<=0)strhni(v)}}
function vybuch(x,z,r){for(const v of S.zar)if(v.typ=='kadid'&&!v.st){const p=poloha(v);if(hypot(p.x-x,p.z-z)<r+1)strhni(v)}}
// ---------- varhany ----------
// hrají, když je hrdina blízko, a naplno od chvíle, kdy je cesta k bossovi otevřená nebo boss stojí
const faze=()=>C.G.t%CYK;
function krokV(v,dw){const G=C.G,h=hr(),d=hypot(h.x-v.x,h.z-v.z-4),cil=d<22?(C.pl?.otevreno?.()||G.boss?1:.6):d<34&&G.boss?.7:0;v.hr=(v.hr||0)+(cil-(v.hr||0))*min(1,dw*1.3);const f=faze(),hraje=v.hr>.3;if(!hraje){v.kol=null;return}
 const k=floor(G.t/CYK);if(v.nad!==k&&f<NAD){v.nad=k;if(v.nadT=f<.3)ruch('sykot',v)}
 if(f>=NAD&&v.kol!==k){v.kol=k;ruch('varhany',v);C.otres(.22*v.hr);}
 if(f<NAD||f>NAD+PARA)return;if((v.zr=(v.zr||0)-dw)<=0){v.zr=.34;for(const[x,z]of v.dir)for(const e of[...G.foes])if(!e.dead&&!(e.sn>0)&&hypot(e.x-x,e.z-z)<1.7+e.r)C.zran(e,4.5*sila()*(e.boss?.6:1),atan2(e.x-x,e.z-z),9,{past:1})}
 // hrdinu pára jen odtlačí
 for(const[x,z]of v.dir){const a=atan2(h.x-x,h.z-z),l=hypot(h.x-x,h.z-z);if(l<1.55&&h.sk<=0){h.x+=sin(a)*6.5*dw;h.z+=cos(a)*6.5*dw;S.srazka(h,.38)}}}
function krok(dw){const G=C.G,h=hr();for(const v of S.zar){if(v.typ=='varh')krokV(v,dw);else if(v.typ=='kadid'){if(v.tr>0)v.tr-=dw;if(v.nak)v.nak*=exp(-.5*dw);if(v.st==1){v.vy+=30*dw;v.y0-=v.vy*dw;if(v.y0<=.05)dopad(v)}}}}
// ---------- sarkofágy ----------
const klic=o=>C.G.patro+':'+(o.x|0)+','+(o.z|0);
// po načtení uloženého běhu zůstanou rozbité sarkofágy rozbité
function obnov(){const s=new Set(C.G.sark||[]);if(!s.size)return;for(const o of S.ob)if(o.vn&&s.has(klic(o)))S.rozb.push({x:o.x,z:o.z,a:o.ry});S.ob=S.ob.filter(o=>!(o.vn&&s.has(klic(o))))}
function otevri(o){const G=C.G,x=o.x,z=o.z;(S.rozb||(S.rozb=[])).push({x,z,a:o.ry});(G.sark||(G.sark=[])).push(klic(o));ruch('kamen',o);ruch('rakev',o);C.otres(.5);C.fy.prach(x,z,1.4);C.pl?.hluk?.(x,z,4);
 if(o.vn=='c')C.hodM(x,z,round(4+G.vi*.7+R()*3));else if(o.vn=='s')G.veci.push({typ:'moc',k:'srdce',x,z,y:.45,f:0,t:18});
 else if(o.vn=='m'&&!(G.prvni==1&&!G.patro)){const m=G.mist?.[max(0,S.mist(x,z))],k=los(G.patro?['kostra','kostra','strel','duch']:['kostra','kostra','drobek']);C.kour(x,.6,z,8,.9,['#8a8090','#5a5468'],4);const n=k=='drobek'?3:1;for(let i=0;i<n;i++){const e=C.nepr(k,x+sin(i*2.1)*.5*(n>1),z+cos(i*2.1)*.5*(n>1),.5);if(m)e.zon=m.id;e.kl=1}if(m&&C.pl?.jede?.())C.pl.zacniZ(m)}}
// ---------- obraz ----------
const TMP=[new T.Matrix4,new T.Matrix4],E=new T.Euler,Q=new T.Quaternion,V1=new T.Vector3,V2=new T.Vector3(1,1,1);
function kresli(sv,X,na,zare,t,dt){const P=S.plan,G=C.G,vi=(x,z)=>!S.vis||!P||S.vis[S.i(x/2|0,z/2|0)]>.03,ef=C.ef;
 for(const q of S.rozb||[])if(na(q.x,q.z,4))C.ms.dej('sarkofag_rozbity',q.x,0,q.z,{a:q.a});
 for(const v of S.zar){if(v.typ=='kadid'){if(!na(v.x,v.z,9)||!vi(v.x,v.z))continue;const s=.74*(v.vel||1);
   if(v.st==2){C.ms.dej('kadidelnice_obri',v.px,-.1,v.pz,{s,rz:1.15,a:v.f});if((v.ut=(v.ut??6)-dt)>0){sv.dej(v.px,v.pz,7,'#ff7a2a',.9*min(1,v.ut/2));if(R()<dt*9)ef.p(C_.kour,v.px,.8,v.pz,.1,.8,0,1.8,.4,1.2,'#6a625c',.2,0,.5,.3)}continue}
   const p=v.st?{x:v.px,z:v.pz,y:v.y0,u:v.u0*.5}:poloha(v),h=MIRY_SV.kadidelnice_obri.v*s,tr=v.tr>0?sin(t*80)*.03:0,u=p.u+tr;
   // zakrývá hrdinu nebo nepřítele? Kadidelnice visí, na obraze leží severně od svého stínu
   const kr=C.fp?0:[G.h,...G.foes].some(e=>abs(e.x-p.x)<.5+s*1.35&&p.z-e.z>p.y*.6-.6&&p.z-e.z<(p.y+h)*.82+.5);v.pr=(v.pr??1)+((kr?.3:1)-(v.pr??1))*min(1,dt*7);
   // závěs je nahoře: otočí se kolem bodu ve výšce kruhu
   Q.setFromEuler(E.set(v.osa?-u:0,0,v.osa?0:u));TMP[0].compose(V1.set(p.x,p.y,p.z),Q,V2.set(s,s,s));C.ms.m4('kadidelnice_obri',TMP[0],{pr:v.pr});V2.set(1,1,1);
   if(!v.st){const dx=v.osa?0:-sin(u),dz=v.osa?-sin(u):0,c=cos(u);const rs_=.9*(v.vel||1)**.8;for(let i=0;i<5;i++){const l=h-.1+i*1.8*rs_;S.d.retezO.dej(p.x+dx*l,p.y+c*l,p.z+dz*l,rs_,v.osa?-u:0,0,v.osa?0:u)}}
   /* žhavá záře kolem oken: shora je zakrývá stříška */{const g=.8+.2*sin(t*5+v.f);zare.dej(p.x,p.y+h*.3,p.z+.3*s,2.5*s,0,14,'#ff7a22',.55*g*v.pr,1);zare.dej(p.x,p.y+h*.12,p.z+.9*s,1.5*s,0,14,'#ffb050',.5*g*v.pr,1);if(!C.sim&&R()<dt*9*s)ef.p(C_.uhlik,p.x+(R()-.5)*2*s,p.y+h*.25,p.z+(R()-.5)*2*s,(R()-.5)*.6,-.4,(R()-.5)*.6,1.1+R()*.6,.05,.02,'#ffa040',1,1.6)}sv.dej(p.x,p.z,8.5*(v.vel||1)**.6,'#ff8a34',1.05+.1*sin(t*7+v.f),2.2);if(!C.sim&&R()<dt*7)ef.p(C_.kour,p.x+(R()-.5)*.7,p.y+h*.55,p.z+(R()-.5)*.5,-cos(t*.92+v.f)*(v.osa?0:.7),.35,-cos(t*.92+v.f)*(v.osa?.7:0),2.6,.35,1.25,'#8d8680',.17*v.pr,0,.4,.25,0,0,.3)}
  else if(v.typ=='varh'){if(!na(v.x,v.z,13)||!vi(v.x,v.z))continue;const hr_=v.hr||0,f=faze(),s=P?.varh?.sta,pr=s?.pr??1,hra=f>NAD&&f<CYK-.5?1:0,nadech=f<NAD?f/NAD:0;
   // píšťaly: při nádechu se chvějí, při hraní jdou po tónech nahoru a dolů
   (C.ms.ma('varhany')?PI_G:PI_).forEach(([x,z,l,r,y0],i)=>{const tk=floor(t*3.2),no=hra&&((tk*7+i*5)%18<6)?1:0;v.pi=v.pi||[];v.pi[i]=(v.pi[i]||0)+(no-(v.pi[i]||0))*min(1,dt*9);const y=y0+hr_*(v.pi[i]*.7+nadech*.05*sin(t*60+i));C.ms.dej('varhany_pistala',v.x+x,y,v.z+z,{s:[r,l,r],pr});if(!C.sim&&no&&hr_>.4&&R()<dt*2.2)ef.p(C_.kour,v.x+x,y+l*4,v.z+z,(R()-.5)*.3,1.6+R(),.1,1.5,.22,.95,'#cfd2d6',.2*hr_,0,.9,.3)});
   sv.dej(v.x,v.z+2.2,9,'#ffb060',1.15+.35*hr_*hra,4.2);for(const q of[-1,1])sv.dej(v.x+q*4.2,v.z+2.4,5,'#ffa850',.7,3.4);
   for(const[x,z]of v.dir){S.d.varhMriz.dej(x,0,z,1);if(hr_>.3&&nadech>0)zare.dej(x,.25,z,1.5*nadech,0,14,'#ffd9a0',.35*nadech,1);if(hr_>.3&&f>NAD&&f<NAD+PARA){const k=1-(f-NAD)/PARA;sv.dej(x,z,3.6,'#dfe6ee',.5*k);if(!C.sim)for(let i=ef.N(dt*52);i--;){const a=R()*6.28,q=R()*.9;ef.p(C_.kour,x+sin(a)*q,.15,z+cos(a)*q,sin(a)*.5,5.5*(.5+k)+R()*2,cos(a)*.5,.55+R()*.4,.3,1.15,'#e4e8ec',.34,0,1.6,.3)}}}}}
 // obří řetězy napnuté přes síň (P.retezy: odkud, kam, průvěs)
 if(P?.retezy&&vi(P.boss_.x,P.boss_.z)&&na(P.boss_.x,P.boss_.z,30))for(const[x0,y0,z0,x1,y1,z1,pv]of P.retezy){const f=u=>[x0+(x1-x0)*u,y0+(y1-y0)*u-pv*4*u*(1-u)+.06*sin(t*.7+u*9),z0+(z1-z0)*u],L=hypot(x1-x0,y1-y0,z1-z0),n=Math.ceil(L/4.6);for(let i=0;i<n;i++){const a=f(i/n),b=f((i+1)/n),dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],l=hypot(dx,dy,dz);S.d.retezO.dej(a[0],a[1],a[2],2.7,Math.acos(dy/l),atan2(dx,dz),0,l/1.72)}}
 if(P?.kruhyObru)for(const {x,z,r} of P.kruhyObru){
  if(vi(x,z)&&na(x,z,r))S.d.chrKruhObru.dej(x,.018,z,r/10.75)
 }
 // rozeta nad bránou: okno, obraz skel na podlaze a prach v paprscích
 const q=P?.rozeta;if(q&&vi(q.x,q.fz)&&na(q.x,(q.z+q.fz)/2,14)){const kr=C.fp?1:hr().z<q.z+.5?0:1;q.pr=(q.pr??kr)+(kr-(q.pr??kr))*min(1,dt*6);C.ms.dej('rozeta_rozbita',q.x,q.y,q.z,{s:q.s,pr:q.pr});if(C.ms.ma('rozeta_rozbita'))C.ms.dej('rozeta_skla',q.x,q.y,q.z-.12,{s:q.s,pr:q.pr});/* za boje ustoupí, ať přes skla nezaniknou předzvěsti */q.sv=(q.sv??1)+((G.boj&&!G.boj.kon?.5:1)-(q.sv??1))*min(1,dt*2);const m=(.86+.14*sin(t*.21))*q.sv;
  promit.dej(q.x,.03,q.fz,q.sx*2,1,q.sz*2,0,0,0,'#ffffff',.9*m);const Y=q.y+4.2*q.s,dz=q.fz-q.z;for(let i=0;i<(C.fp?0:4);i++){const o=(i-1.5)*q.sx*.42,zk=q.fz+(i%2?1.6:-1.4),a=-atan2(zk-q.z,Y);paprsky.dej(q.x+o,0,zk,q.sx*(.75+.2*(i%2)),hypot(zk-q.z,Y),1,a,0,-o*.018,'#ffffff',.22*m*q.pr)}
  /* z první osoby kreslí svazek i prach obraz.js (rozeta) */if(!C.sim&&!C.fp&&R()<dt*7){const u=R(),o=(R()-.5)*q.sx;ef.p(C_.duch,q.x+o*(1.2-u*.5),.3+u*Y*.7,q.fz-dz*u*.8,.1,-.12,.08,3.2,.035,.03,los(['#8fa4d8','#aab4cc','#9a8cc8']),.5,0,.2,.1)}}
 promit.konec();paprsky.konec()}
// co zakrývá postavy: sochy a oltáře se shora zprůhlední, když je za nimi hrdina nebo nepřítel v boji (volá planObraz.js)
function zakryva(v,dt){const G=C.G,m=MIRY_SV[v.n],s=v.s||1,H=(m.v||m.v_)*s*(v.sy&&v.sy!=s?v.sy/s:1)+(v.y||0),q=abs(sin(v.a)),w=(m.px+(m.pz-m.px)*q)*s*(H>6?.75:.95)+.55,d=(m.pz+(m.px-m.pz)*q)*s;let k=0;const za=e=>abs(e.x-v.x)<w&&v.z-e.z>d*.4&&v.z-e.z<d+H*.76;if(!C.fp){if(za(G.h))k=1;else if(H>2.5)for(const e of G.foes)if(za(e)&&!e.dead){k=.8;break}}const c=k?1-.78*k:1;v.pr=v.pr==null||dt>.09?c:v.pr+(c-v.pr)*min(1,dt*7);return v.pr}
// v paprscích rozety jsou postavy o něco víc nasvícené, aby se od tónované podlahy oddělily (obraz.js)
const posv=()=>{const q=S.plan?.rozeta,h=hr();if(!q)return 1;const d=hypot((h.x-q.x)/q.sx,(h.z-q.fz)/q.sz);return 1+.6*max(0,min(1,(1.7-d)*1.6))};
return C.dom={posv,obnov,krok,strela,vybuch,otevri,kresli,zakryva,strhni,poloha}}
