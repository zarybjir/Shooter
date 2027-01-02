// Nepřátelské střely. Každý druh má vlastní tvar i pohyb, zlaté (zl) jde odrazit lopatou, ostatním jen uskočit.
import{abs,sin,cos,atan2,hypot,PI,min,max,R,exp,cl,uh,los,D}from'./pomoc.js';import{ruch}from'./zvuk.js';import{Kus,Dil}from'./jadro.js';import{O}from'./ostre.js';
const g1=f=>{const k=new Kus;f(k);return k.hotovo()};
export function kulky(C){const sc=C.sc,KO='#e6dac0',CE='#15101e';
const M={
// kapka krve: protažená, vpředu kulatá, se světlým jádrem, aby byla vidět na tmavé i světlé dlažbě
kapka:new Dil(sc,g1(k=>{k.mat('sklo');k.o('#ff2a1c',[[.001,-1.5],[.2,-.85],[.52,-.2],[.66,.22],[.5,.62],[.2,.8],[.001,.84]],0,[PI/2,0,0],1,0,.85,10);k.b('#ffb4a0',[0,.34,.3],[.26,.2,.3],0,0,1,4);k.b('#e02018',[.3,-.1,-1.7],.13,0,0,.8,2);k.b('#e02018',[-.2,.1,-2.15],.09,0,0,.8,2)}),200,{bezStinu:1}),
kost:new Dil(sc,g1(k=>{k.mat('kost');k.h(KO,[[0,0,-.3],[.012,0,0],[0,0,.3]],.05,.05,0,.12,5,6);for(const s of[-1,1])for(const q of[-1,1])k.b(KO,[q*.055,0,s*.33],[.075,.07,.08],0,0,.12,4);k.b('#ff4a24',[0,0,0],[.075,.075,.13],0,0,1,3)}),90),
jehla:new Dil(sc,g1(k=>{k.mat('sklo');k.c('#c8323a',0,.1,.75,[0,0,.35],[PI/2,.4,0],0,.55,4);k.c('#8a1a22',.1,0,.45,[0,0,-.25],[PI/2,.4,0],0,.4,4);k.c('#ffd0c0',0,.045,.62,[0,.0,.36],[PI/2,0,0],0,1,3)}),120,{bezStinu:1}),
bublina:new Dil(sc,g1(k=>{k.mat('sklo');k.r('#a01c1c',0,1,0,0,.38,3,.16);for(let i=0;i<14;i++){const y=1-2*(i+.5)/14,q=Math.sqrt(1-y*y),a=i*2.4;k.b(i%3?'#e84a30':'#ffb088',[Math.cos(a)*q*.86,y*.86,Math.sin(a)*q*.86],[.2+.09*(i%3),.2+.09*(i%3),.2+.09*(i%3)],0,0,i%3?.7:1,3)}}),70),
oko:new Dil(sc,g1(k=>{k.mat('sklo');k.b('#d8c4b4',0,1,0,0,.1,9);k.b('#a01418',[0,0,.7],[.5,.5,.36],0,0,.75,7);k.b(CE,[0,0,.94],[.22,.28,.16],0,0,0,6);k.mat('kuze');for(let i=0;i<8;i++){const a=i*.785;k.h('#8a1a1a',[[Math.cos(a)*.5,Math.sin(a)*.5,.72],[Math.cos(a+.2)*.97,Math.sin(a+.2)*.97,.1],[Math.cos(a)*.6,Math.sin(a)*.6,-.86]],.04,.05,0,.15,6,4)}for(let i=0;i<3;i++)k.h('#6a1414',[[i*.1-.1,0,-.9],[i*.16-.16,.25*(i-1),-1.4],[i*.1-.1,-.1,-1.9]],.11,.02,0,.1,6,5)}),40),
nota:new Dil(sc,g1(k=>{k.mat('kov');const o=(r,z,w,h,c,jas,m)=>k.pl(c,(u,v)=>{const a=(u-.5)*2*m,q=Math.sqrt(Math.max(0,1-(2*u-1)**2)),b=v*6.2832;return[Math.sin(a)*(r+w*q*Math.cos(b)),h*q*Math.sin(b),Math.cos(a)*(r+w*q*Math.cos(b))-r+z]},16,6,0,jas);o(.55,.32,.1,.13,'#ff6a24',1,1.05);o(.42,.02,.055,.08,'#c8401a',.8,.95);o(.3,-.22,.035,.05,'#8a2c14',.6,.85)}),100),
plivanec:new Dil(sc,g1(k=>{k.mat('sklo');k.r('#7a2a4a',0,1,0,0,.32,2,.3);for(let i=0;i<8;i++){const a=i*.785;k.b(i%2?'#d0486a':'#6a2a5a',[Math.cos(a)*.72,Math.sin(a*2)*.4,Math.sin(a)*.72],[.34,.3,.34],0,0,i%2?.75:.3,3)}}),60),
ptak:new Dil(sc,g1(k=>{k.mat('srst');k.b('#f0d85a',[0,0,0],[.1,.1,.17],0,0,.25,6);k.b('#f0d85a',[0,.07,.15],[.075,.075,.08],0,0,.25,5);k.c('#e08a3a',0,.025,.07,[0,.06,.25],[PI/2,0,0],0,0,4);k.b('#1a1510',[.05,.09,.19],.012,0,0,0,2);k.b('#1a1510',[-.05,.09,.19],.012,0,0,0,2);k.pl('#c8a83a',(u,v)=>[(u-.5)*.1*(1+v),.02,-.15-.18*v],3,2)}),14),ptakK:new Dil(sc,g1(k=>{k.mat('srst').pl('#e8cc50',(u,v)=>[.05+.34*u,.03*Math.sin(u*3),.1-.24*v*(1-.45*u)-.05*u],5,3)}),28),
srdce:new Dil(sc,g1(k=>{k.mat('kov');k.h('#8c9096',[[0,0,-.9],[0,0,-.2],[0,0,.3]],.06,.1,.9,0,5,7);k.b('#a4a8ae',[0,0,.55],[.3,.3,.34],0,.9,.1,8);k.t('#6a6c74',.11,.035,[0,0,-1],[0,PI/2,0],6.283,.8,0,12)}),6),
mince:new Dil(sc,g1(k=>{k.mat('kov');k.c('#c08a2a',.34,.34,.08,0,[PI/2,0,0],.9,.3,16);k.t('#e8b84a',.3,.035,[0,0,.04],0,6.283,.9,.5,16);k.t('#e8b84a',.3,.035,[0,0,-.04],0,6.283,.9,.5,16)}),80)};
// druh: [poloměr, barva světla]
const DR={kapka:[.31,'#ff3a24'],kost:[.32,'#ff6a3a'],jehla:[.27,'#e04048'],vlnovka:[.36,'#ff4a40'],bublina:[.62,'#ff4a40'],oko:[.42,'#ff3a3a'],nota:[.32,'#ff6a2a'],plivanec:[.4,'#e0486a'],mince:[.32,'#ffac18'],sip:[.3,'#ffac18'],sekac:[.5,'#ffac18'],sekera:[.95,'#ffac18'],plamen:[.42,'#ff7a1a'],lebka:[.45,'#ffac18'],ptak:[.34,'#ffac18'],srdce:[.75,'#ffac18']};
const TVRDE=new Set(['kost','nota','jehla','sip','sekac','sekera','mince','lebka','srdce']);
// všechny střely letí pomaleji, než je psáno u útoku; poměry mezi druhy zůstávají
const RY=.66,nova=(typ,e,a,v0,o={},v=v0*RY)=>{/* co je pevné, jde odrazit vždy (zlaté), krev, jed a oheň nikdy */if(TVRDE.has(typ))o={...o,zl:1};if(o.v2)o={...o,v2:o.v2*.72,cek:o.cek*1.25};if(o.vr)o={...o,vr:o.vr*1.35};const usti=e.obr?e.r*.82:.7*(e.s||1),k={typ,x:e.x+sin(a)*usti,z:e.z+cos(a)*usti,vx:sin(a)*v,vz:cos(a)*v,r:DR[typ][0],t:4.5,od:e,f:R()*6,st:0,...o};C.G.kul.push(k);return k};
const rozpad=(k,n,typ,v,o={})=>{for(let i=0;i<n;i++)nova(typ,{x:k.x-sin(i/n*6.283)*.5,z:k.z-cos(i/n*6.283)*.5,s:.1},i/n*6.283+k.f,v,{od:k.od,t:2.6,...o})};
function krok(dw){const G=C.G,h=G.h,S=C.S,ry=(G.mn.ry-1)*.5+1+.008*min(16,G.vi)+(G.up.kyvadlo?.2:0);dw*=ry;for(const k of G.kul){k.t-=dw;k.st+=dw;const v=hypot(k.vx,k.vz)||.01;
  if(k.typ=='kost'&&k.w){const a=atan2(k.vx,k.vz)+k.w*dw;k.vx=sin(a)*v;k.vz=cos(a)*v}
  else if(k.typ=='jehla'&&k.cek>0){k.cek-=dw;k.vx*=exp(-6*dw);k.vz*=exp(-6*dw);if(k.cek>.12)k.a=atan2(h.x-k.x,h.z-k.z);if(k.cek<=0){k.vx=sin(k.a)*k.v2;k.vz=cos(k.a)*k.v2;ruch('jehla')}}
  else if(k.typ=='vlnovka'){const a=k.a0??(k.a0=atan2(k.vx,k.vz)),q=cos(k.st*3.6+(k.fz||0))*(k.am||5)*.72;k.x+=cos(a)*q*dw;k.z-=sin(a)*q*dw}
  else if(k.typ=='bublina'){k.vx*=exp(-.7*dw);k.vz*=exp(-.7*dw);if(k.t<=0){rozpad(k,6,'kapka',8.5);ruch('flas2');C.kour(k.x,1,k.z,5,.6,['#c04848','#6a1018'],4)}}
  else if(k.typ=='oko'||k.typ=='ptak'){const q=k.typ=='ptak'?2.1:1.2,a=atan2(k.vx,k.vz),b=a+cl(uh(atan2(h.x-k.x,h.z-k.z)-a),-q*dw,q*dw);k.vx=sin(b)*v;k.vz=cos(b)*v}
  else if(k.typ=='plamen'){k.r=.42*(1+k.st*.8);k.vx*=exp(-1.2*dw);k.vz*=exp(-1.2*dw)}
  if(k.vr!=null){k.vr-=dw;if(k.vr<0||S.pev(k.x+k.vx*.03,k.z+k.vz*.03))k.zp=1;if(k.zp){const e=k.od;if(!e||e.dead){k.t=0;continue}const a=atan2(e.x-k.x,e.z-k.z),w=k.sekera?15:12;k.vx+=(sin(a)*w-k.vx)*min(1,dw*7);k.vz+=(cos(a)*w-k.vz)*min(1,dw*7);if(D(k,e)<1.1){k.t=0;if(k.sekera||k.typ=='lebka')e.bezZ=0}}}
  const px=k.x,pz=k.z;k.x+=k.vx*dw;k.z+=k.vz*dw;C.pasti.cizi(k);if(k.t<=0)continue;
  if(k.vr==null&&S.pev(k.x,k.z)){if(k.od2>0){k.od2--;const zx=S.pev(k.x,pz),zz=S.pev(px,k.z);if(zx||!zz)k.vx*=-1;if(zz||!zx)k.vz*=-1;k.x=px;k.z=pz;C.jiskry(k.x,1.2,k.z,4,DR[k.typ][1],9);ruch('odskok')}else{k.t=k.typ=='bublina'?.01:0;C.jiskry(k.x,1,k.z,2,DR[k.typ][1],7)}}
  else{const o=S.blizko(k.x,k.z).find(q=>!q.pryc&&!q.plo&&hypot(q.x-k.x,q.z-k.z)<q.r);if(o&&k.typ!='plamen'){if(k.vr==null)k.t=0;if(o.hp<1e6)C.rozbij(o,k.vel?4:.7);if(o.vyb)C.rozbij(o,9)}
   else if(k.t>0&&G.stav=='hra'){const d=D(k,h);if(d<k.r+.26&&h.sk<=0&&!(h.nez>0)&&h.inv<=0){if(k.vr==null)k.t=0;C.rana(k.x-k.vx*.05,k.z-k.vz*.05,k.sekera?5:k.vel?3:2)}else if(d<k.r+1.0&&!k.ot&&(h.inv<=0||h.sk>0)&&!(k.cek>0)){k.ot=1;C.otreni(k)}}}
  if(k.t<=0&&k.sekera)k.od.bezZ=0;if(k.t<=0&&k.typ=='lebka'&&k.od)k.od.bezZ=0}
 G.kul=G.kul.filter(k=>k.t>0);if(G.kul.length>420)G.kul.splice(0,G.kul.length-420)}
function kresli(sv,spr,na){const G=C.G,sk=.34*min(1,10/max(1,G.kul.length)),t=C.cas0,F=C.F,S=C.S;for(const k of G.kul){if(!na(k.x,k.z,1))continue;const a=k.typ=='jehla'&&k.cek>0?k.a??atan2(k.vx,k.vz):atan2(k.vx,k.vz),zl=k.zl,ma=min(1,k.st*9+.25),c=zl?'#ffac18':DR[k.typ][1],zt=(D)=>{if(zl)D.it.setXYZW(D.i-1,1,.76,.12,.62)};sv.dej(k.x,k.z,k.sekera?3:1.7,c,sk);if(!(k.cek>0)&&k.typ!='plamen'){/* ostrý chvost ukáže směr a rychlost */const q=.13*ma,w=k.r*(C.fp?.28:.42);C.ef.os.dej(O.stopa,k.x-k.vx*q,1.13,k.z-k.vz*q,w,k.x+k.vx*.01,1.15,k.z+k.vz*.01,w,c,.85,0,(k.f*.17)%1)}
  if(k.typ=='kapka'){M.kapka.dej(k.x,1.15,k.z,k.r*1.12*ma,0,a,t*7+k.f);zt(M.kapka)}
  else if(k.typ=='kost'){M.kost.dej(k.x,1.15,k.z,1.25*ma,0,t*16+k.f,.3);zt(M.kost)}
  else if(k.typ=='jehla'){M.jehla.dej(k.x,1.15,k.z,(k.cek>0?.9+.15*sin(t*30):1.1)*ma,0,a,0);zt(M.jehla);if(k.cek>0&&k.cek<.4)C.X.pas.dej(k.x+sin(a)*3,.05,k.z+cos(a)*3,.07,1,6,0,a,0,'#e04048',.6)}
  else if(k.typ=='vlnovka'||k.typ=='bublina'){M.bublina.dej(k.x,1.15+sin(t*6+k.f)*.08,k.z,k.r*(k.typ=='bublina'?1+.06*sin(t*12):1.05)*ma,t*1.3+k.f,.2*sin(t*3+k.f),t*.9);zt(M.bublina)}
  else if(k.typ=='oko'){M.oko.dej(k.x,1.2+sin(t*4+k.f)*.12,k.z,k.r*ma,.25,a,0);zt(M.oko)}
  else if(k.typ=='nota'){M.nota.dej(k.x,1.05,k.z,(.95+.12*sin(t*16+k.f))*ma,0,atan2(k.vx,k.vz),.12*sin(t*9+k.f));zt(M.nota)}
  else if(k.typ=='plivanec'){M.plivanec.dej(k.x,1.15,k.z,k.r*ma,t*9,a,0);zt(M.plivanec)}
  else if(k.typ=='mince')M.mince.dej(k.x,1.1,k.z,1.05*ma,0,t*14+k.f,0);
  else if(k.typ=='plamen')C.ohen(k.x,.9,k.z,k.r*1.8,sin(t*20+k.f)*.3,t*14+k.f|0,'#ff6a1a',min(1,k.t*3));
  else if(k.typ=='lebka'){C.P.lebka.telo.dej(k.x,1.2,k.z,1.1,t*15,a,0);C.sv.dej(k.x,k.z,2.2,'#ffb222',.9)}
  else if(k.typ=='sekac')F.sekac.dej(k.x,1.1,k.z,1.4,0,t*24,0);else if(k.typ=='sekera')F.sekera.dej(k.x,1.3,k.z,1.3,0,t*20,0);else if(k.typ=='sip'){F.mujsip.dej(k.x,1.2,k.z,2,0,a,t*9,2,1.35);zt(F.mujsip)}
  if(k.typ=='ptak'){const y=1.35+.12*sin(t*9+k.f),u=sin(t*34+k.f)*.8;M.ptak.dej(k.x,y,k.z,1.3*ma,0,a,0);M.ptakK.dej(k.x,y+.05,k.z,1.3*ma,0,a,u);M.ptakK.dej(k.x,y+.05,k.z,1.3*ma,0,a+PI,u)}else if(k.typ=='srdce')M.srdce.dej(k.x,.9,k.z,1.25*ma,0,a+t*7,0);
  if(zl&&k.typ!='mince'){const q=k.r*(k.typ=='sekac'||k.typ=='sekera'?1.9:2.1)+sin(t*18)*.04;C.sv.dej(k.x,k.z,q*2.2,'#ffb222',.55)}}for(const k in M)M[k]?.konec()}
return{nova,rozpad,krok,kresli,DR,M}}
