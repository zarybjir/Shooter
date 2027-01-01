// Pózy z knihovny klipů (klipy.js) pro postavy složené z dílů na pružinách (kostra.js, pohyb.js) a pro hrdinu: nápřah, úder a dojezd útoku, kotoul, máchnutí.
// Póza klipu se převede na úhly a posuny kanálů KL (pánev pan a n, trup t, hlava h, paže p a l, nohy np a nl). Kterému útoku patří který klip, říká KLIP_U. Pravidla se nemění, čte se stav, čas a délka nápřahu.
import{T}from'./jadro.js';import{KL,ZDROJ,IX,PAN,NOH,PN,poza}from'./klipy.js';
const{sin,cos,abs,min,max,PI,acos}=Math,E=x=>x<=0?0:x>=1?1:1-(1-x)**3,mix=(a,b,t)=>a+(b-a)*t,cl=(x,a,b)=>x<a?a:x>b?b:x;
const B=new Float32Array(PN),q1=new T.Quaternion,q2=new T.Quaternion,q3=new T.Quaternion,qa=new T.Quaternion,qi=new T.Quaternion,eu=new T.Euler(0,0,0,'YXZ'),M=new T.Matrix4,X=new T.Vector3,Y=new T.Vector3,Z=new T.Vector3,F=new T.Vector3,UCH=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-PI/2);
const kv=(n,o)=>o.fromArray(B,IX[n]*4),uhly=q=>{eu.setFromQuaternion(q,'YXZ');return[eu.x,eu.y,eu.z]};
// póza klipu jm v čase t pro míry R; sil zesílí natočení těla, v obrácené verzi (zr) se pravá a levá prohodí
export function klPoza(jm,t,R,zr=0){poza(KL[jm],t,B);if(zr)zrcadlo();const S=(R.s1+R.s2)/ZDROJ.noha,o={},b=R.st??R.ky*1.15,r=R.roz??.03;
 o.pan=[B[PAN]*S,(B[PAN+1]-ZDROJ.pan[0])*S,(B[PAN+2]-ZDROJ.pan[1])*S];o.n=uhly(kv('Hips',q1));kv('Spine',q1).multiply(kv('Chest',q2));o.t=uhly(q1);kv('Neck',q1).multiply(kv('Head',q2));o.h=uhly(q1);o.h[0]+=(o.n[0]+o.t[0])*.55;o.h[1]+=(o.t[1]+o.n[1])*.75;o.h[2]+=o.t[2]*.5;
 for(const[s,c,z]of[['R','p',-1],['L','l',1]]){kv('Clav'+s,q1).multiply(kv('Arm'+s,q2));q3.copy(q1).multiply(kv('Elbow'+s,q2));X.set(z,0,0).applyQuaternion(q1);F.set(z,0,0).applyQuaternion(q3);const d=cl(X.dot(F),-1,1);
  Z.copy(F).addScaledVector(X,-d);const l=Z.length();Y.set(0,0,1).applyQuaternion(q1);Z.addScaledVector(Y,max(0,.25-l)*2).addScaledVector(X,-Z.dot(X)).normalize();Y.copy(X).negate();X.crossVectors(Y,Z);M.makeBasis(X,Y,Z);qa.setFromRotationMatrix(M);const e=-acos(d),a=uhly(qa);
  // zápěstí: zbraň jde z pěsti palcem dopředu
  q2.setFromAxisAngle(X.set(1,0,0),e);qa.multiply(q2).invert();q3.multiply(kv('Hand'+s,q2)).multiply(UCH);o[c]=[...a,e,...uhly(qa.multiply(q3))]}
 const Z0=ZDROJ.kot,f=(i,z)=>[(B[NOH+i*3]-z*Z0[0])*S+z*(Z0[0]*S-b),max(0,(B[NOH+i*3+1]-Z0[1])*S),(B[NOH+i*3+2]-Z0[2])*S-z*r];o.np=f(0,-1);o.nl=f(1,1);return o}
const C=new Float32Array(PN),PAR=[[5,9],[6,10],[7,11],[8,12],[13,17],[14,18],[15,19],[16,20]];
function zrcadlo(){const m=(a,b)=>{C[b*4]=B[a*4];C[b*4+1]=-B[a*4+1];C[b*4+2]=-B[a*4+2];C[b*4+3]=B[a*4+3]};for(let i=0;i<5;i++)m(i,i);for(const[a,b]of PAR){m(a,b);m(b,a)}C[PAN]=-B[PAN];C[PAN+1]=B[PAN+1];C[PAN+2]=B[PAN+2];for(let j=0;j<3;j++){const z=j?1:-1;C[NOH+j]=z*B[NOH+3+j];C[NOH+3+j]=z*B[NOH+j]}B.set(C)}
// čas klipu podle stavu: nápřah se zvedne a čeká, úder je prudký. hned = padne na konci nápřahu
export function casK(k,hned,e,ul){const np=k.nap,rn=k.rana;if(e.st==='nap'){const p=1-max(0,e.t)/e.nt;if(hned){const sw=min(.17,e.nt*.28);if(e.t<sw){const q=1-max(0,e.t)/sw;return mix(np,rn,q*q)}return np*E(p*1.5)}return np*E(p*1.7)+.012*p}return ul<.55?mix(np,rn,(ul/.55)**1.4):mix(rn,k.doj,(ul-.55)/.45)}
// útok podle e.ut nebo e.ak: [klip, hned, kanály, zrcadlově pro sudý úder]. Kdo drží zbraň oběma rukama, má z klipu jen tělo.
const VSE=['pan','n','t','h','p','l','np','nl'],TEL=['pan','n','t','h','np','nl'],RUK=['t','h','p','l'];
const KLIP_U={
 reznik:{uder:['sekA',0,VSE],sekac:['hod',1,VSE],hod:['hod',1,VSE],hak:['hak',1,VSE]},
 kat:{komb:['sekN',0,TEL,1],'*':['sekA',0,TEL]},
 rakvar:{uder:['kos',0,['pan','n','t','h','p','np','nl']],naraz:['naraz',0,['pan','np','nl']]},
 rybar:{bidlo:['sekN',0,VSE],'*':['hod',1,VSE]},
 havir:{krump:['sekA',0,TEL]},topic:{met:['sekN',0,TEL],uhli:['hod',1,TEL]},
 odlitek:{'*':['hak',0,VSE]},potap:{hod:['hod',1,VSE],uder:['kos',1,VSE]},
 zenich:{'*':['sekB',0,VSE,1]},novic:{'*':['sekA',0,RUK]},vazac:{hak:['sekN',0,VSE],lano:['hod',1,VSE]},opat:{kosa:['sekN',0,['t','h']]}};
const KON={sekA:1.2,sekB:1.25,sekN:1.1,hod:1.2,kos:.55,naraz:.9,hak:1};
export function zKlipu(k0,e,q,A,o,R,dt){const U=KLIP_U[k0];if(!U||!KL||q.om||e.klek>0){A.ka=null;return o}let cas;
 if(q.nap){const u=U[e.ut]||U[e.ak]||U['*'];if(!u){A.ka=null;return o}A.ka=u;A.kz=u[3]&&(e.i||0)%2?1:0;A.ku=0;cas=A.kc=casK(KL[u[0]],u[1],e,0)}
 else if(!A.ka)return o;else if(q.ut){if(A.ku===0)A.ku=max(.05,e.t);cas=A.kc=casK(KL[A.ka[0]],0,e,1-max(0,e.t)/A.ku)}
 else{const k=KL[A.ka[0]],kon=KON[A.ka[0]]||k.T;if(A.kc<k.rana*.9){A.ka=null;return o}A.kc+=dt*(1+min(1,A.w||0));cas=A.kc;if(cas>=kon||(A.w>.6&&cas>k.doj+.2)){A.ka=null;return o}}
 const p=klPoza(A.ka[0],cas,R,A.kz),po={...o.po};for(const c of A.ka[2])po[c]=p[c];return{...o,po,krok:q.nap||q.ut?0:o.krok,tv:q.ut?900:q.nap?380:220,tl:q.ut?54:q.nap?36:27}}
// Kotoul: pánev se otáčí s celou postavou, proto jde do kořenové matice (m v soustavě postavy) a v kanálech zůstane jen trup, paže a nohy vůči pánvi. sil 0 až 1 ho na začátku nechá vyrůst z postoje.
const QH=new T.Quaternion,ME=new T.Matrix4,V1=new T.Vector3,V2=new T.Vector3,JED=new T.Vector3(1,1,1);
export function klKoren(jm,t,R,sil=1){const po=klPoza(jm,t,R),vy=R.ko+R.s1+R.s2-.03;kv('Hips',QH);if(sil<1)QH.slerp(qi.identity(),1-sil);V1.set(po.pan[0]*sil,vy+po.pan[1]*sil,po.pan[2]*sil);const m=new T.Matrix4().compose(V1,QH,JED).multiply(ME.makeTranslation(0,-vy,0)),b=R.st??R.ky*1.15,r=R.roz??.03;QH.invert();
 for(const[c,z]of[['np',-1],['nl',1]]){V2.set(z*b+po[c][0],R.ko+po[c][1],z*r+po[c][2]).sub(V1).applyQuaternion(QH);po[c]=[V2.x-z*b,V2.y+vy-R.ko,V2.z-z*r]}const kon={pan:po.pan,n:po.n};po.pan=[0,0,0];po.n=[0,0,0];return{po,m,kon}}
// Máchnutí lopatou oběma rukama: tělo dělá klip sekání (zleva zrcadlově), list opisuje oblouk kolem těla. se = čas od úderu, q = strana
export function machni(se,q,R){const u=min(1,se/.13),c=(se<.13?-1.5+3.05*(1-(1-u)**2.4):1.55-.25*E((se-.13)/.3))*q,t=se<.13?.02+.2*u:.22+.55*(se-.13),po=klPoza('kos',t,R,q<0?1:0),zv=E((se-.2)/.2),ry=c-(po.t[1]+po.n[1]);po.pan[1]-=.05*sin(min(1,se/.2)*PI);po.z=[sin(c)*.1,.16+.1*zv,.3+.06*cos(c),-1.42+.25*zv-po.n[0]-po.t[0],ry,-.2*q];po.h[1]=-c*.12;po.h[0]=.1;return{po,c}}
