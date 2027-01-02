// Kostra a pohyb: pružinové pózy, krok s nohama opřenýma o zem, ruce dosahující na zbraň, dozvuk zásahu a pád těla.
// Póza je pole úhlů a posunů, ke které se postava dopruží. Proto má každý pohyb rozběh, překmit i dojezd a nic neskáče.
import{UCHOPY,VR}from'./uchopy.js';import{T,kost,matice}from'./jadro.js';import{krokuj,noveKroky}from'./kroky.js';
const{sin,cos,abs,min,max,PI,sqrt,atan2,hypot,exp}=Math,V=()=>new T.Vector3,cl=(x,a,b)=>x<a?a:x>b?b:x,hl=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
// kanály pózy: pánev posun 0–2 a sklon 3–5, trup 6–8, hlava 9–11, pravá ruka 12–18 (rameno, loket, zápěstí), levá 19–25, pravá noha 26–28, levá 29–31,
// 32–33 látka, 34 čelist, 35 závaží, 36–41 zbraň v obou rukou (poloha a sklon)
export const NK=42;
const KL={pan:0,n:3,t:6,h:9,p:12,l:19,np:26,nl:29,lat:32,c:34,kyv:35,z:36};
// míry kostry: ky polovina kyčlí, s1 stehno, s2 holeň, ko výška kotníku, tr pás, ry a rm rameno, a1 paže, a2 předloktí, kr krk, L délka dvojkroku, sw pohup do stran, zd výška zdvihu, ram švih rukou, kul kulhání
export const MIRY={};
export const an=e=>e.an||(e.an={x:new Float32Array(NK),v:new Float32Array(NK),f:Math.random(),L:.7,w:0,vx:0,vz:0,ax:0,az:0,px:null,pz:0,t:Math.random()*9,n:0});
const CIL=new Float32Array(NK);
// dopružení k cíli; tv tuhost, tl útlum. Prudký útok má tuhost 700 a víc, únava kolem 50
export function pruz(A,po,dt,tv=130,tl=15,zakl){CIL.fill(0);if(zakl)for(const k in zakl){const q=KL[k],a=zakl[k];if(a.length)for(let i=0;i<a.length;i++)CIL[q+i]=a[i];else CIL[q]=a}for(const k in po){const q=KL[k];if(q===undefined)continue;const a=po[k];if(a.length)for(let i=0;i<a.length;i++)CIL[q+i]=a[i];else CIL[q]=a}
 if(!A.n){A.n=1;A.x.set(CIL);return}if(dt<=0)return;const n=Math.ceil(dt*130),d=dt/n,x=A.x,v=A.v;for(let j=0;j<n;j++)for(let i=0;i<NK;i++){const la=i==32||i==33||i==35,K=la?55:tv,B=la?5.5:tl;v[i]+=((CIL[i]-x[i])*K-v[i]*B)*d;x[i]+=v[i]*d}}
// Dvojkrok v místních jednotkách, podíl opory, zdvih, zpoždění levé,
// zdvih levé, pohup, natočení hrudi a švih paží. Míry vznikají až po importu.
const styl=(L,opora,zd,faze,leva,hop,hrud,ruka)=>({L,opora,zd,faze,leva,hop,hrud,ruka});
const chody={
 rakvar:styl(1.24,.66,.085,.044,.72,.69,.38,.28),
 rybar:styl(1.40,.64,.146,.016,.9,.57,.53,.42),
 plavec:styl(1.47,.53,.061,.027,.79,.41,1.14,1.21),
 solna:styl(1.23,.57,.054,.03,.87,.31,.52,.35),
 havir:styl(1.11,.65,.094,.084,.31,.74,.62,.65),
 topic:styl(1.17,.69,.076,.036,.69,.88,.86,.54),
 odlitek:styl(1.38,.58,.082,.054,.91,.47,.77,.94),
 potap:styl(1.04,.71,.167,.02,.96,.96,.33,.31),
 zenich:styl(1.57,.59,.111,.038,.96,.68,.57,.51),
 nevesta:styl(1.36,.63,.055,.025,.79,.28,.46,.36),
 mernik:styl(1.63,.67,.09,0,1,.26,.24,.25),
 novic:styl(1.14,.55,.089,.015,.94,.76,.58,.71),
 vazac:styl(1.56,.66,.064,.043,.86,.33,.83,.89),
 svicnik:styl(.98,.62,.062,0,1,.25,.25,.17),
 opat:styl(1.32,.68,.072,0,1,.37,.31,.20),
 provaz:styl(1.69,.55,.105,.068,.66,.71,.98,1.13),
 hrobar:styl(1.08,.7,.095,.052,.6,.81,.65,.43),
 hrob:styl(1.43,.57,.102,0,.94,.62,.44,.55),
 reznik:styl(1.21,.66,.134,.078,.28,.94,.80,.62),
 kat:styl(1.64,.61,.158,0,1,1.08,.50,.40),
 vdova:styl(1.6,.59,0,0,1,0,0,0),
 kostra:styl(1.32,.56,.11,.06,.56,.85,1.18,1.1),
 strel:styl(1.52,.62,.075,0,.92,.44,.42,.42),
 doktor:styl(.94,.54,.145,.014,1,.62,.56,.6),
 mnich:styl(.88,.68,.069,.073,.3,.53,.43,.25),
 zvonik:styl(1.19,.65,.107,.04,.86,.92,.66,.79)
};
const profily=new WeakMap();
function profil(R){
 if(!R)return null;
 if(profily.has(R))return profily.get(R);
 for(const k in chody)if(R===MIRY[k]){profily.set(R,chody[k]);return chody[k]}
 return null
}
function opora(g,v){
 return g?cl(g.opora-.044*max(0,v-1),.34,.7):cl(.64-.042*v,.35,.64)
}
// rychlost v soustavě postavy a fáze kroku podle skutečně uražené dráhy
export function chuze(A,x,z,a,s,dt,R){if(A.px===null||hypot(x-A.px,z-A.pz)>3){A.px=x;A.pz=z;A.vx=A.vz=0}if(dt<=0)return;const vx=(x-A.px)/dt/s,vz=(z-A.pz)/dt/s,S=sin(a),C=cos(a),lx=vx*C-vz*S,lz=vx*S+vz*C,k=1-exp(-dt*16);A.ax=mix(A.ax,(lx-A.vx)*k/dt,.2);A.az=mix(A.az,(lz-A.vz)*k/dt,.2);A.vx+=(lx-A.vx)*k;A.vz+=(lz-A.vz)*k;A.px=x;A.pz=z;A.t+=dt;const v=hypot(A.vx,A.vz);const g=profil(R);
 A.w+=((g?hl(.025,.35,v):hl(.15,1.1,v))-A.w)*(1-exp(-dt*12));if(!g){A.L=R.L*(.62+.2*min(v,7));A.f=(A.f+v*dt/A.L)%1;return}
 // Délku omezí dosah nohy, úkrok je kratší než běh vpřed.
 const bok=abs(A.vx)/max(.01,v);
 A.L=min(g.L*(.58+.205*min(v,7)),(R.s1+R.s2)*.86/opora(g,v))*(1-.17*bok);
 A.f=(A.f+hypot(vx,vz)*dt/A.L)%1}
const a0=V(),u=V(),p=V(),e=V(),b0=V(),X=V(),Y=V(),Z=V(),r0=V(),M=new T.Matrix4,H=[null,null];
const osa=(r,o,d,ref)=>{Y.copy(d).normalize().negate();Z.copy(ref).addScaledVector(Y,-ref.dot(Y)).normalize();X.crossVectors(Y,Z);M.makeBasis(X,Y,Z).setPosition(o);return matice().multiplyMatrices(r,M)};
// dvě kosti od A k B; pól je směr kolena nebo lokte, zn = kam míří přední strana vůči pólu
export function ik(r,ax,ay,az,bx,by,bz,l1,l2,px,py,pz,zn){a0.set(ax,ay,az);u.set(bx-ax,by-ay,bz-az);let d=u.length();const m=(l1+l2)*.997;if(d<.04){u.set(0,-.04,0);d=.04}u.divideScalar(d);if(d>m)d=m;const q=(l1*l1-l2*l2+d*d)/(2*d),h=sqrt(max(0,l1*l1-q*q));p.set(px,py,pz);p.addScaledVector(u,-p.dot(u));if(p.lengthSq()<1e-6)p.set(0,0,1);p.normalize();e.copy(a0).addScaledVector(u,q).addScaledVector(p,h);b0.copy(a0).addScaledVector(u,d);r0.copy(p).multiplyScalar(zn);H[0]=osa(r,a0,Y.copy(e).sub(a0).clone(),r0);H[1]=osa(r,e,Y.copy(b0).sub(e).clone(),r0);return H}
const F=[0,0,0,0];
// poloha chodidla: opora jede proti pohybu přesně rychlostí těla, švih se vrací obloukem
function vlastniKrok(A,R,q,v,dx,dz,g){
 let f=A.f+(q>0?0:.5+g.faze);f-=Math.floor(f);
 const S=opora(g,v),L=A.L*S,w=A.w,levo=q<0?g.leva:1;
 let l,y=0,n=0;
 if(f<S){
  // Fáze postupuje podle dráhy. Ani vlečená noha nezkracuje oporu.
  const t=f/S;
  l=(.5-t)*L;
  n=-.18*(1-hl(0,.19,t))+.42*hl(.72,1,t)*levo;
 }else{
  const t=(f-S)/(1-S),oblouk=sin(PI*t);
  // Kubická spojka se stejnou rychlostí na obou koncích.
  l=(hl(0,1,t)-.5)*L-A.L*(1-S)*t*(1-t)*(1-2*t);
  y=g.zd*levo*(.82+.095*min(v,5))*oblouk**1.5;
  if(g===chody.kat)y*=1+.34*sin(PI*2*t);
  if(g===chody.doktor)y*=1-.28*sin(PI*2*t);
  n=mix(.42*levo,-.18,hl(.1,.92,t));
 }
 F[0]=dx*l*w;F[1]=y*w;F[2]=dz*l*w;F[3]=n*w*dz;
 return F
}
function chodidlo(A,R,q,v,dx,dz,g){if(g)return vlastniKrok(A,R,q,v,dx,dz,g);let f=A.f+(q>0?0:.5+(R.kul||0)*.09);f-=Math.floor(f);const S=cl(.64-.042*v,.35,.64),kr=q>0&&R.kul?1-R.kul*.45:1,L=A.L*S*kr;let l,y=0,n=0;if(f<S){const t=f/S;l=(.5-t)*L;n=t<.18?-.38*(1-t/.18):t>.6?.85*((t-.6)/.4)**1.7*min(1,v*.4):0}else{const t=(f-S)/(1-S),c=t*t*(3-2*t);l=(-.5+c)*L;y=sin(PI*t)*(R.zd??.1)*(.7+.2*v)*kr;n=mix(.95*min(1,v*.4),-.4,hl(.05,.9,t))}const w=A.w;F[0]=dx*l*w;F[1]=y*w;F[2]=dz*l*w;F[3]=n*w*(abs(dz)*.75+.25);return F}
const Lp=new T.Matrix4,ky=V();
// Kroky dvounohých nepřátel: nohy stojí ve světě (kroky.js), póza posouvá místo, kam se našlapuje. Vrací kroky, nebo nic, když postava nohy nemá.
const KG=new WeakMap;
export function krokyPostavy(A,R,x,z,a,s,dt,let_){let g=KG.get(R);if(!g){const c=profil(R),d=R.s1+R.s2,b=R.st??R.ky*1.15,r=R.roz??.03,o=c?.opora||.62;g={m:[[b,r],[-b,-r]],f:[0,.5+(c?.faze||0)],L:(c?.L||R.L)*1.15,vb:3,S:[o,max(.36,o-.2)],zd:c?.zd||R.zd||.1,zl:[1,c?.leva||1],dos:d*.47,prah:.11};KG.set(R,g)}
 if(!A.K){A.K=noveKroky(2);A.Kg={...g,m:[[0,0],[0,0]]}}const q=A.x;for(let i=0;i<2;i++){A.Kg.m[i][0]=g.m[i][0]+(let_?0:q[i?26:29]);A.Kg.m[i][1]=g.m[i][1]+(let_?0:q[i?28:31])}
 krokuj(A.K,A.Kg,x,z,a,s,dt,let_&&[[q[29],max(0,q[30]),q[31]],[q[26],max(0,q[27]),q[28]]]);A.f=A.K.p;return A.K}
// Úchop zbraně. Ruka (hrobnik.js) má palec směrem +Y, prsty +Z, hřbet na -X, tyč prochází bodem STR a zápěstí je v ZAP; levá je zrcadlová.
// typ 0 = puška: pravá svírá krk pažby šikmo (sk = sklon), levá podpírá předpažbí dlaní vzhůru. typ 1 = tyč: palec k hornímu konci, zápěstí k lokti.
export const STR=[.0,-.045*VR,.025*VR],ZAP=[-.025*VR,-.047*VR,-.1*VR];const uX=V(),uY=V(),uZ=V(),uG=V(),uF=V(),uU=V(),uL_=V(),uM=new T.Matrix4,uW=V(),uM2=V();
// volná ruka: zápěstí navazuje na konec předloktí, prsty míří dál, r je pokrčení v zápěstí
export function volna(pre,l,q,r=0){const m=kost(kost(pre,0,-l,0,PI/2+r,0,0),-q*-1*ZAP[0]*1,-ZAP[1],-ZAP[2]);m.pest=1;m.uk=null;return m}
// kam po tyči posunout úchop, aby na něj paže dosáhla; ram = rameno, L = dosah
export function dosah(zb,d,ram,L){const E=zb.elements,x=ram.x-E[12],y=ram.y-E[13],z=ram.z-E[14],n=E[4]*E[4]+E[5]*E[5]+E[6]*E[6],d0=-(x*E[4]+y*E[5]+z*E[6])/n,h=hypot(x+E[4]*d0,y+E[5]*d0,z+E[6]*d0),r=hypot(h,(d-d0)*Math.sqrt(n));if(r<=L)return d;return d0+Math.sign(d-d0)*Math.sqrt(max(0,L*L-h*h)/n)}
export function uchop(zb,d,q,o,lok){const E=zb.elements,s=hypot(E[4],E[5],E[6]);uF.set(-E[4],-E[5],-E[6]).normalize();uU.set(E[8],E[9],E[10]).normalize();uL_.set(E[0],E[1],E[2]).normalize();const[gx,gz]=o.g?.[q<0?0:1]||[0,0];uG.set(E[12]-E[4]*d+E[0]*gx+E[8]*gz,E[13]-E[5]*d+E[1]*gx+E[9]*gz,E[14]-E[6]*d+E[2]*gx+E[10]*gz);
 if(o.typ){uY.copy(uF);if(uY.y<0&&!o.dolu)uY.negate();uZ.copy(uG).sub(lok);uZ.addScaledVector(uY,-uZ.dot(uY)).normalize();const k=.35;uX.copy(uY);uY.multiplyScalar(cos(k)).addScaledVector(uZ,-sin(k)*(lok.y<uG.y?1:-1));uZ.multiplyScalar(cos(k)).addScaledVector(uX,sin(k)*(lok.y<uG.y?1:-1))}
 else if(q<0||o.oba){const a=o.sk??1.22;uY.copy(uF).multiplyScalar(cos(a)).addScaledVector(uU,sin(a));uZ.copy(uF).multiplyScalar(sin(a)).addScaledVector(uU,-cos(a));const b=o.bo??.42;uX.copy(uL_);uZ.multiplyScalar(cos(b)).addScaledVector(uX,-q*sin(b)).normalize()}
 else{const a=o.palec??.62;uY.copy(uF).multiplyScalar(cos(a)).addScaledVector(uL_,sin(a));uZ.copy(uL_).multiplyScalar(-cos(a)).addScaledVector(uF,sin(a));const n=o.dlan??.3;uX.copy(uZ);uZ.multiplyScalar(cos(n)).addScaledVector(uU,sin(n)).normalize()}
 uY.addScaledVector(uZ,-uY.dot(uZ)).normalize();uX.crossVectors(uY,uZ);const z=q<0?1:-1;// levá: prsty se ovíjejí na opačnou stranu, model je zrcadlový
 uM.makeBasis(uX,uY,uZ);const e=uM.elements;for(const i of[0,1,2,4,5,6,8,9,10])e[i]*=s;const b=(x,y,w,t)=>t.set(e[0]*x+e[4]*y+e[8]*w,e[1]*x+e[5]*y+e[9]*w,e[2]*x+e[6]*y+e[10]*w);b(STR[0]*z,STR[1],STR[2],uW);e[12]=uG.x-uW.x;e[13]=uG.y-uW.y;e[14]=uG.z-uW.z;b(ZAP[0]*z,ZAP[1],ZAP[2],uW);uW.x+=e[12];uW.y+=e[13];uW.z+=e[14];// dlaň dosedne na povrch zbraně a prsty dostanou její tvar
 const D=UCHOPY[o.k]?.[q<0?'P':'L'];if(D){const X=D.o[0]*z;for(let i=0;i<3;i++){e[12+i]+=e[i]*X;uW.setComponent(i,uW.getComponent(i)+e[i]*X)}}const mm=matice().copy(uM);mm.pest=o.typ||o.pest?1:0;mm.uk=D?o.k:null;return{m:mm,w:uW}}
// celá postava. S díly, R míry, o: x,y,z,a,s, po cílová póza, tv,tl pružina, krok 0–1 váha kroku, k hotová kořenová matice, ruce 'fk' nebo 'zb'
const dS=new T.Vector3,uS=new T.Vector3;
export function postava(S,R,A,o,dt,put){const s=o.s||1;if(!o.k&&!o.krokHotov)chuze(A,o.x,o.z,o.a,s,dt,R);pruz(A,o.po||{},dt,o.tv,o.tl,o.zakl);const x=A.x,k=o.k||kost(null,o.x,o.y||0,o.z,0,o.a,0,s),v=hypot(A.vx,A.vz),dx=v>.05?A.vx/v:0,dz=v>.05?A.vz/v:1,w=A.w*(o.krok??1),g=profil(R),pluje=g===chody.vdova,f=pluje?A.t*1.63:A.f*2*PI,S0=opora(g,v),cf=cos(f),beh=hl(2.4,4.6,v),kul=R.kul||0;

 const dopad=max(0,cos(f-.32))**8,dup=max(0,cos(2*f-.55))**6;
 const tlak=g===chody.reznik?.041*dopad:g===chody.kat?.034*dup:0;
 const st=cos(2*(f-PI*S0)),hop=(.016+.011*min(v,5))*(g?g.hop*.54:R.hop??1)*w,vy=R.ko+R.s1+R.s2-.03+(pluje?.011*sin(f):-.03-.012*min(v,5)-tlak)*w+st*hop*(1-2*beh)-kul*.07*max(0,cos(f-PI*S0))*w,sw=g?0:(R.sw??.025)*w*cos(f-PI*S0),di=sin(A.t*(R.dech||1.9));
 Lp.copy(kost(null,x[0]+sw,vy+x[1],x[2],x[3]+w*(dz*min(v,6)*.022),x[4]-(pluje?0:g?.025:.15)*cf*w*dz*(R.kv??1),x[5]-dx*min(v,6)*.014*w+sw*.7*(R.kol??1)));const pan=matice().multiplyMatrices(k,Lp);put('pan',pan);if(S.suk)put('suk',kost(pan,0,R.sy||0,0,x[32]-x[3]*.7,0,x[33]-x[5]));
 // nohy
 const Kr=o.kroky,Ca=Kr?cos(o.a):0,Sa=Kr?sin(o.a):0;if(S.ste&&!o.bezNoh)for(const q of[1,-1]){const i=q>0?29:26;let fx,fy,fz,n,na=x[4]*.5;if(Kr){const c=Kr.n[q>0?0:1],ex=(c.x-o.x)/s,ez=(c.z-o.z)/s;fx=ex*Ca-ez*Sa;fz=ex*Sa+ez*Ca;fy=R.ko+c.y+(Kr.let?0:max(0,x[i+1]));n=c.k+(o.spic||0);na=cl(((c.a-o.a+PI)%(2*PI)+2*PI)%(2*PI)-PI,-1,1)}else{const c=chodidlo(A,R,q,v,dx,dz,g),kk=o.krok??1;fx=q*(R.st??R.ky*1.15)+c[0]*kk+x[i];fy=R.ko+c[1]*kk+x[i+1];fz=c[2]*kk+x[i+2]+q*(R.roz??.03);n=c[3]*kk+(o.spic||0)}ky.set(q*R.ky,0,0).applyMatrix4(Lp);const zv=n>0?R.ko*.0+.11*sin(n):0,h=ik(k,ky.x,ky.y,ky.z,fx,fy+zv,fz-(!g&&n>0?.02:0),R.s1,R.s2,q*.18+sin(x[4])*.6,.0,1,1);put('ste',h[0]);put('hol',h[1]);if(S.bot)put('bot',kost(k,fx,fy+zv,fz,n,na+q*.12,0))}
 // trup a hlava: hlava drží směr, i když se tělo naklání
 const tr=kost(pan,0,R.tr,0,x[6]+di*.012+tlak*w*1.2,x[7]+(pluje?.024*sin(f*.73):(g?.055:.24)*cf*dz*(g?.hrud??1))*w*(R.kv??1),x[8]-sw*.9);put('trup',tr);if(S.cape)put('cape',kost(tr,0,R.cy||.4,R.cz||-.08,x[32]*1.1+.06-x[6]*.8,0,x[33]*.8));
 const nk=x[3]+x[6],hx=x[9]-nk*(o.kloub??.55)+st*hop*(g===chody.hrob?.25:g?.62:1.4),hm=kost(tr,0,R.kr,R.kz||0,hx,x[10]-(x[7]+x[4])*.75-(g?.017:.09)*cf*w*(g?.hrud??1),x[11]-x[8]*.5);if(!o.bezHlavy){put('hlava',hm);if(S.cel)put('cel',kost(hm,0,R.cey??.055,R.cez??.0,x[34],0,0));if(S.klob&&!o.bezKlob)put('klob',kost(hm,0,R.kly||.2,R.klz||0,x[32]*-.12,0,x[33]*.12));if(S.vlas)put('vlas',kost(hm,0,.14,-.06,x[32]*1.2-hx*.6,0,x[33]))}
 let hP,hL,zb=null,zb2=null;const vR=(q,i,sk)=>{const r=kost(tr,q*R.rm,R.ry+di*.006,R.rz||0,x[i]+sk,x[i+1],x[i+2]),l=kost(r,0,-R.a1,0,x[i+3]-abs(sk)*.35,0,0);put('ram',r);put('pre',l);const h=kost(l,0,-R.a2,0,x[i+4],x[i+5],x[i+6]);if(S.ruk)put('ruk',R===MIRY.hrob?volna(l,R.a2,q,-.2+x[i+4]*.4):h);return h},svih=(g?g.ruka*.56:1)*(R.ram??.55)*(.35+.13*min(v,5))*cf*w*dz;
 if(o.zb){zb=kost(tr,x[36],x[37],x[38],x[39],x[40],x[41]);if(o.zp)zb.multiply(o.zp);if(o.zbU)o.zbU(zb,tr);Lp.copy(tr).invert();const uch=(d,q,vo,zb_=zb)=>{const E=zb_.elements;if(o.uch&&(!vo||q>0&&o.pust)){// ruka dosedne na zbraň, paže doběhne k zápěstí
   const c=o.uch;if(c.typ)d=dosah(zb_,d,uM2.set(q*R.rm,R.ry,R.rz||0).applyMatrix4(tr),(R.a1+R.a2)*1.04*hypot(E[4],E[5],E[6]));ky.set(E[12]-E[4]*d,E[13]-E[5]*d,E[14]-E[6]*d).applyMatrix4(Lp);const t=c.typ?ik(tr,q*R.rm,R.ry,R.rz||0,ky.x,ky.y,ky.z,R.a1,R.a2,q*(o.lok??.55),-1,-.35,-1)[1].elements:null,U=uchop(zb_,d,q,c,t?uM2.set(t[12],t[13],t[14]):null),m=U.m;
   // Odpojení i návrat ruky vedou ze skutečné polohy zápěstí na předpažbí.
   if(vo&&q>0&&o.pust){
    const pos=uM2.set(...vo).applyMatrix4(tr);
    if(o.nabiti)pos.lerp(new T.Vector3(.065,-.035,-.085).applyMatrix4(zb_),o.nabiti);
    pos.sub(U.w).multiplyScalar(o.pust);
    U.w.add(pos);m.elements[12]+=pos.x;m.elements[13]+=pos.y;m.elements[14]+=pos.z
   }
   ky.copy(U.w).applyMatrix4(Lp);/* loket: kam chce dlaň (proti směru prstů), smíchané s klidovým směrem, aby paže nelezla do těla ani nad rameno */
   let px=q*(q<0?c.lokP??1.1:c.lokL??.5),py=q<0?c.lokPy??-1:-1,pz=q<0?c.lokPz??-.5:c.lokLz??-.25;if(R===MIRY.hrob){const e=m.elements;dS.set(-e[8],-e[9],-e[10]).transformDirection(Lp);uS.set(ky.x-q*R.rm,ky.y-R.ry,ky.z-(R.rz||0)).normalize();dS.addScaledVector(uS,-dS.dot(uS));const l=dS.length(),n=hypot(px,py,pz)||1;if(l>.05){px=px/n*.55+dS.x/l*.9;py=py/n*.55+dS.y/l*.9;pz=pz/n*.55+dS.z/l*.9;if(q*px<.12)px=q*.12;py=min(py,-.22)}}
   const h=ik(tr,q*R.rm,R.ry,R.rz||0,ky.x,ky.y,ky.z,R.a1,R.a2,px,py,pz,-1);put('ram',h[0]);put('pre',h[1]);if(S.ruk)put('ruk',m);return m}
  if(vo)ky.set(vo[0],vo[1],vo[2]);else{ky.set(E[12]-E[4]*d,E[13]-E[5]*d,E[14]-E[6]*d).applyMatrix4(Lp)}const h=ik(tr,q*R.rm,R.ry,R.rz||0,ky.x,ky.y,ky.z,R.a1,R.a2,q*(o.lok??.55),-1,-.35,-1);put('ram',h[0]);put('pre',h[1]);const m=vo?(R===MIRY.hrob?volna(h[1],R.a2,q,-.25):kost(h[1],0,-R.a2,0,-.9,q*1.2,0)):matice().copy(zb_);if(!vo){m.elements[12]=E[12]-E[4]*d;m.elements[13]=E[13]-E[5]*d;m.elements[14]=E[14]-E[6]*d}if(S.ruk)put('ruk',m);return m};hP=uch(o.uP??0,-1,o.vP);hL=o.zb2?uch(o.uP??0,1,null,zb2=o.zb2(zb,tr)):o.lFK?vR(1,19,svih):uch(o.uL??.42,1,o.vL);if(S.zbr&&!o.bezZbrane)put('zbr',zb)}
 else{hP=vR(-1,12,-svih);hL=vR(1,19,svih);if(S.zbr&&!o.bezZbrane){const h=o.zbrL?hL:hP;if(o.svis!=null){const m=kost(k,0,0,0,o.svis+x[35],0,o.svisB||0);m.elements[12]=h.elements[12];m.elements[13]=h.elements[13];m.elements[14]=h.elements[14];put('zbr',m)}else put('zbr',h)}}
 return{k,pan,tr,hP,hL,hl:hm,zb,zb2}}
// zásah: trhnutí trupu, hlavy a paží ve směru rány (u = úhel vůči postavě, q síla)
export function trhni(A,uh,q){const v=A.v,S=sin(uh),C=cos(uh),r=()=>Math.random()-.5;v[6]+=C*q*5;v[8]-=S*q*5;v[7]+=r()*q*7;v[9]-=C*q*6;v[11]+=S*q*5+r()*q*3;v[2]+=C*q*.6;v[0]+=S*q*.6;v[12]+=C*q*5+r()*q*4;v[19]+=C*q*5+r()*q*4;v[14]-=q*3;v[21]+=q*3;v[1]-=q*.35;v[32]-=C*q*4;v[33]+=S*q*3}
// ---------- pád: tělo se převrátí přes chodidla ve směru rány, dopadne, zhoupne se a zůstane ležet ----------
export function padTelo(q,dt){if(dt>0){q.t+=dt;const n=Math.ceil(dt*120),d=dt/n;for(let i=0;i<n;i++){if(q.u<PI/2){q.w+=(9.5*sin(max(.12,q.u))+(q.t<.12?q.sil*9:0))*d*1.15;q.u+=q.w*d;if(q.u>=PI/2){q.u=PI/2-.001;if(q.w>1.1){q.w*=-.17;q.dop=(q.dop||0)+1}else{q.w=0;q.u=PI/2;q.lez=1}}}}const f=exp(-dt*(q.lez?9:3.2));q.vx*=f;q.vz*=f}const l=sin(q.u);return l}
export const korenPadu=(q,s,tl)=>{const l=sin(q.u),k=kost(null,q.x,(q.y||0)+l*tl*s-(q.pot||0),q.z,0,q.d,0,s),r=kost(k,0,0,0,q.u,0,0);return kost(r,0,0,0,0,q.a-q.d,0)};
// postup vylézání z hrobu 0–1: nejdřív ruce, potom trup opřený o okraj, nakonec nohy
export function lezPoza(p,t){const w=sin(t*13),q=sin(t*9+1);return p<.42?{y:-1.02+p*.35,po:{h:[-.6,q*.3,0],p:[-2.95+w*.2,0,.12,-.25-q*.2],l:[-2.95-w*.2,0,-.12,-.25+q*.2],t:[0,w*.1,0],c:.4}}:p<.8?{y:mix(-.87,-.4,(p-.42)/.38),po:{pan:[0,0,-.12],n:[.35,0,0],t:[.55,w*.12,0],h:[-.5,q*.25,0],p:[-1.15,0,-.5,-.5],l:[-1.15,0,.5,-.5],np:[0,.3,.1],c:.3}}:{y:mix(-.4,0,(p-.8)/.2),po:{pan:[0,-.22,0],n:[.3,0,0],t:[.5,0,0],h:[-.4,0,0],p:[-.6,0,-.3,-.6],l:[-.6,0,.3,-.6],np:[0,.1,.25]}}}
export{cl,hl,mix};
