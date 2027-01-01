// Jak vypadá pohřeb: lopata nahrne hlínu, tělo se propadne, nit praskne a ze země vyjede náhrobek. Jen obraz, pravidla jsou v mrtvi.js a hra.js.
// C.pohr je seznam právě běžících pohřbů: x, z, s velikost, t čas, m délka, b boss, a směr úderu, o náhrobek v S.ob (do té doby zmenšený), q tělo v G.tela
import{sin,cos,PI,min,max,exp,R}from'./pomoc.js';import{hazej}from'./hlina.js';import{D}from'./castice.js';import{ruch}from'./zvuk.js';
const hl=(a,b,x)=>{x=max(0,min(1,(x-a)/(b-a)));return x*x*(3-2*x)},NIT='#e8dfc4',ZEL='#a9ecc2';
// kdy náhrobek vyjede a dosedne (vteřiny), běžný a boss
const KAM=[[.34,.62],[1.0,1.42]];
export function pohreb(C){
const l=[];
function dej(x,z,o={}){if(C.sim)return;const h=C.G.h,k={x,z,s:o.s||1,t:0,m:o.b?16:11,b:o.b?1:0,a:Math.atan2(x-h.x,z-h.z),o:o.kam,q:o.b&&!o.q?.klek?null:o.q,f:R()*9};if(k.o){k.v=k.o.s;k.o.s=.001}if(k.q){k.q.pohr=.001;k.q.m=max(k.q.m,k.q.t+3)}l.push(k);if(l.length>9)konec(l.shift());
 // hlína letí od lopaty přes tělo
 hazej(C.G,x-sin(k.a)*.9,z-cos(k.a)*.9,k.b?46:22,{a:k.a,ro:1.5,v:k.b?5:3.6,vy:k.b?6.5:4.6,s:k.b?1.6:.9})}
const konec=k=>{if(k.o&&k.v)k.o.s=k.v};
function kresli(sv,X,na,dt,t){const G=C.G,S=C.S;for(const k of l){k.t+=dt;const f=k.t,[z0,z1]=KAM[k.b],vi=na(k.x,k.z,4);if(k.q){k.q.pohr=hl(.06,z0+.12,f)}
  if(k.o&&k.o.pryc){k.v=0;k.o=null}
  if(!k.kam&&f>=z1){k.kam=1;if(k.o)k.o.s=k.v;if(vi){const q=k.b?2:1;C.ef.kresba(0,k.x,k.z,2.6*q,.34,'#c9b48c',.55);for(let i=C.ef.N(k.b?26:11);i--;){const a=R()*2*PI,v=(2+R()*2.4)*q;C.ef.p(D.kour,k.x+sin(a)*.5*q,.15,k.z+cos(a)*.5*q,sin(a)*v,.5+R(),cos(a)*v,.7+R()*.5,.3*q,1.1*q,'#6a5a48',.42,0,2.4,.1,0,0,1)}hazej(G,k.x,k.z,k.b?20:8,{v:2.6,vy:3.2,s:1});C.otres(k.b?1.6:.3);if(k.b){C.tlak(k.x,.6,k.z,1.3);ruch('kamen')}ruch('udus')}}
  if(!vi)continue;
  // rov: zvedne se nad tělem a zase slehne
  const w=k.b?1.5:.82,ro=hl(0,z0,f)*(1-hl(k.m-3,k.m,f));if(ro>.02)S.d.hl0.dej(k.x,-.16*(1-ro),k.z,w*(.55+.45*ro),0,k.a+PI/2,0);
  // náhrobek se vysune, překmitne a sedne si
  if(f>=z0&&f<z1&&k.o){const p=(f-z0)/(z1-z0),y=-1.25*(1-min(1,p*1.7))**2+.2*sin(min(1,p*1.25)*PI)*(p>.3?1:0);S.d.nahrob.dej(k.x,y*k.v,k.z,k.v,.16*(1-p)*sin(p*22),k.o.ry,.1*(1-p)*cos(p*17));if(R()<.7)C.kour(k.x+R()-.5,.1,k.z+R()-.5,1,.4,'#54463a',2)}
  // přetržená nit vyletí vzhůru a stočí se
  if(f<.9){const u=f/.9,n=k.b?5:1;for(let j=0;j<n;j++){const jx=j?sin(j*1.6)*1.1:0,jz=j?cos(j*1.6)*1.1:0;let ax=k.x+jx,ay=.4+u*u*9,az=k.z+jz;for(let i=1;i<8;i++){const y=ay+.9*(1-.5*u),q=(8-i)/8*u*1.1,x=k.x+jx+sin(f*19+i*1.1+j)*q,z=k.z+jz+cos(f*16+i*1.3+j)*q;X.jisk.usek(ax,ay,az,x,y,z,.028,NIT,(1-u)*.95);ax=x;ay=y;az=z}}}
  // svíčka u paty: rozhoří se, až je klid
  const g=hl(z1,z1+.7,f)*(1-hl(k.m-2.4,k.m,f));if(g>0){const u=k.b?1.15:.62,px=k.x+u,pz=k.z+.35*u,fl=.86+.14*sin(t*17+k.f);S.plam?.(C.zare_,px,.16,pz,.2*g*fl*(k.b?1.6:1),k.f*3,'#ffc27a');sv.dej(px,pz,k.b?6:3.2,'#ffb45a',.8*g*fl)}
  sv.dej(k.x,k.z,k.b?8:4,ZEL,1.1*exp(-f*2.2))}
 for(let i=l.length;i--;)if(l[i].t>l[i].m){konec(l[i]);l.splice(i,1)}}
return{dej,kresli,zrus(){for(const k of l)konec(k);l.length=0}}}
