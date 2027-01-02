// Pohyb hrdiny se zbraněmi nablízko: tělo i paže z knihovny klipů (klipy.js), zbraň drží ruka tam, kde ji má klip. Čte h.mel z nablizko.js, nic v něm nemění.
import{T,kost,matice}from'./jadro.js';import{KL}from'./klipy.js';import{klPoza}from'./klipyKL.js';
const{sin,cos,min,max,PI,exp}=Math,E=x=>x<=0?0:x>=1?1:1-(1-x)**3,mix=(a,b,t)=>a+(b-a)*t,eu=new T.Euler(0,0,0,'YXZ'),Q=new T.Quaternion,V=new T.Vector3,S=new T.Vector3,M=new T.Matrix4,JED=new T.Vector3(1,1,1);
// roz = natočení zbraně v pěsti kolem její osy, aby šla ostřím napřed
const ROZ={mec:0,palc:0,srpy:PI/2};
// ruka v soustavě trupu z kanálů paže (stejný výpočet jako vR v kostra.js)
const ruka=(R,q,c)=>kost(kost(kost(null,q*R.rm,R.ry,R.rz||0,c[0],c[1],c[2]),0,-R.a1,0,c[3],0,0),0,-R.a2,0,c[4],c[5],c[6]);
const zbran=(h,d,roz)=>h.multiply(kost(null,0,d,0,0,roz,0));
// čas klipu: nápřah je krátký a hned vidět, sek prudký, dojezd se podle délky úderu natáhne
function casKlipu(m,k){const t=m.T,np=k.nap*.55,ud=t.od,se=t.od+t.ak;if(m.t<ud)return mix(m.id=='palc'&&!m.tuk?k.nap:np,k.rana,(m.t/ud)**1.3);if(m.t<se)return mix(k.rana,k.doj,(m.t-ud)/t.ak);return k.doj+(m.t-se)*min(1.5,(min(k.T,k.doj+.75)-k.doj)/max(.1,t.kon-se))}
// úder: póza těla a místní matice zbraní (pravá, levá)
export function pozaUder(m,R,D0,cas){const T_=m.T,jm=KL[T_.kl]?T_.kl:'sekA',k=KL[jm],zr=T_.zr?1:0,nap=m.f=='nap',c=nap?k.nap*E(min(1,m.c*1.35+.12)):casKlipu(m,k),po=klPoza(jm,c,R,zr),roz=ROZ[m.id]||0,d=D0.uP||0;
 if(nap){const n=m.c;po.pan[1]-=.07*n;po.t[0]-=.1*n;if(n>=1){po.t[2]+=.012*sin(cas*52);po.pan[0]+=.006*sin(cas*47)}}
 // dopad palice: ruce vedou topůrko přes hlavu do země před hrdinou, tělo se za ní ohne; matice je v soustavě postavy, ne trupu
 if(m.id=='palc'&&!m.tuk&&!nap){const u=min(1,m.t/(T_.od*.85)),v=u*u*(3-2*u),z=E((m.t-T_.dal*.75)/max(.1,T_.kon-T_.dal*.75));po.t[0]+=.5*v*(1-.7*z);po.t[1]*=1-.75*v;po.n[1]*=1-.6*v;po.t[2]*=1-.7*v;po.pan[1]-=.16*v*(1-.6*z);po.h[0]-=.25*v;
  return{po,Wh:kost(null,-.04,mix(1.42,.74,v)+.3*z,mix(.02,.5,v)-.12*z,mix(-3.75,-.9,v)-.75*z,.06,0),O:{zb:1,uP:D0.uP,uL:D0.uL,uch:D0.uch,zakl:null,krok:.25,tv:1500,tl:74,lFK:0}}}
 const H=[ruka(R,-1,po.p),ruka(R,1,po.l)],dva=m.id=='srpy',W=zbran(dva?H[0]:H[zr],d,roz),W2=dva?zbran(H[1],d,-roz):null;
 return{po,W,W2,O:{zb:1,uP:D0.uP,uL:D0.uL,uch:D0.uch,zakl:null,krok:nap?.8:.25,tv:nap?420:1500,tl:nap?36:74,lFK:m.id=='mec'?1:0}}}
// skok popravčího úderu: meč nad hlavou, nohy ve vzduchu
export function pozaSkok(u,R,D0){const k=KL.sekA,po=klPoza('sekA',k.nap*.9,R),n=klPoza('skok',.1+.35*u,R);for(const c of['np','nl','pan'])po[c]=n[c];po.n=n.n;po.t[0]+=.25*u;return{po,W:zbran(ruka(R,-1,po.p),D0.uP||0,ROZ.mec),O:{zb:1,uP:D0.uP,uL:D0.uL,uch:D0.uch,zakl:null,krok:0,tv:1100,tl:60,lFK:0}}}
// srpy dokola: paže do stran, tělo se točí celé
export function pozaViri(t,R,D0){const w=.12*sin(t*22),po={pan:[0,-.1,0],n:[.12,0,0],t:[.16,0,w],h:[.05,0,-w],p:[-.1,.2,-1.42+w,-.2,0,0,0],l:[-.1,-.2,1.42+w,-.2,0,0,0],np:[-.1,0,.1],nl:[.1,0,-.1]};
 return{po,W:zbran(ruka(R,-1,po.p),D0.uP||0,0),W2:zbran(ruka(R,1,po.l),D0.uP||0,0),O:{zb:1,uP:D0.uP,uL:D0.uL,uch:D0.uch,zakl:null,krok:.6,tv:600,tl:44}}}
// zbraň v ruce: při úderu přesně z klipu, přechody se dohladí v soustavě trupu. L = místní matice, k = rychlost dojezdu (1/s)
export function hladce(A,kl,L,tr,dt,k,out){let o=A[kl];L.decompose(V,Q,S);if(!o)o=A[kl]={p:V.clone(),q:Q.clone()};else if(dt>0){const u=1-exp(-dt*k);o.p.lerp(V,u);o.q.slerp(Q,u)}return out.multiplyMatrices(tr,M.compose(o.p,o.q,JED))}
// kanály zbraně pro pružinu, ať z úderu naváže plynule do klidového držení
export function kanaly(A,L){L.decompose(V,Q,S);eu.setFromQuaternion(Q,'YXZ');const b=[eu.x,eu.y,eu.z];for(let i=0;i<3;i++){const x=A.x[39+i];b[i]+=Math.round((x-b[i])/(2*PI))*2*PI}return[V.x,V.y,V.z,...b]}
export const mistni=(Z,tr)=>matice().copy(tr).invert().multiply(Z);
// první osoba: oblouk zbraně v soustavě kamery. Vrací [x,y,z,sklon,stočení,náklon] pravé a levé zbraně
export function pozaOci(m){const t=m.T,p=m.t<t.od?-1+1.1*(m.t/t.od)**1.4:m.t<t.od+t.ak?.1+.95*(m.t-t.od)/t.ak:1.05-.25*min(1,(m.t-t.od-t.ak)/.2),kon=E((m.t-t.dal)/max(.05,t.kon-t.dal)),q=t.q;
 if(m.id=='palc'&&!m.tuk){if(m.f=='nap'){const n=E(m.c*1.2);/* přes pravé rameno, ať ruce nezakryjí, na koho se míří */return[[-.14-.12*n,-.3+.13*n,.42,-1.95-.85*n,.15+.3*n,.12*n]]}const u=min(1,m.t/t.od),v=u*u;return[[-.26+.16*v,-.17-.2*v+.02*kon,.42+.1*v,-2.8+1.5*v-.5*kon,.45-.37*v,.12*(1-v)]]}
 if(t.kl=='sekA'){/* závěr meče: svisle shora dolů */const v=max(0,min(1,(p+1)/2));return[[-.13+.05*v,.02-.3*v-.12*kon,.44+.1*v,-3.05+1.95*v-.5*kon,.1,.12]]}
 const sv=t.kl=='sekC'?.35:0,z=[.03-.3*p*q-.08,-.2-.07*Math.abs(p)+sv*.3*(1-p),.5+.09*cos(p*1.4),-1.62-.28*(1-Math.abs(p))-sv*(1-p)*.8,-1.15*p*q,-.5*q];
 if(m.id=='srpy'){const k=[-.27,-.27,.54,-1.72,.25,0],l=z=>[-z[0],z[1],z[2],z[3],-z[4],-z[5]];if(t.obe)return[[-.3+.34*(p+1)*.5,-.2,.52,-1.6,-1.1*p,-.5],[.3-.34*(p+1)*.5,-.24,.5,-1.6,1.1*p,.5]];return q>0?[z,l(k)]:[k,z]}
 return[z]}
