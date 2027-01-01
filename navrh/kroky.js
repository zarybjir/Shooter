// Kroky nepřátel: noha, která stojí, zůstane ve světě na místě, a přešlápne, až když se tělo dost vzdálí. Jen obraz, pravidla to nemění.
// Místo dopadu se počítá ze skutečné rychlosti a otáčení, proto úkrok, couvání, rozběh i otočka vyjdou samy. Používají ho původní díly (kostra.js, pohyb.js) i skenované modely (kosti.js).
const{sin,cos,abs,min,max,PI,hypot,atan2,exp,sqrt}=Math,uh=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI,cl=(x,a,b)=>x<a?a:x>b?b:x,hl=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
// Otáčení těla: trup dožene směr pravidel s rozběhem a dojezdem. ot = nejvyšší rychlost (rad/s), tu = jak pevně míří
export function natoc(K,a,dt,ot=7,tu=13){if(K.sa==null||abs(uh(a-K.sa))>2.9&&K.nov){K.sa=a;K.sw=0;K.nov=0;return a}if(dt<=0)return K.sa;const n=Math.ceil(dt*120),d=dt/n;for(let i=0;i<n;i++){K.sw+=(uh(a-K.sa)*tu*tu-2*tu*K.sw)*d;K.sw=cl(K.sw,-ot,ot);K.sa+=K.sw*d}return K.sa}
export const noveKroky=n=>({p:Math.random(),f:0,vx:0,vz:0,ax:0,az:0,w:0,v:0,jde:0,beh:0,S:.6,px:null,pz:0,pa:0,nov:1,n:Array.from({length:n},()=>({x:0,z:0,a:0,X:0,Z:0,A:0,y:0,k:0,t:1,T:.2,c:0}))});
// g: m domovy nohou [bok, vpřed], f posun fáze, L délka dvojkroku při běhu, vb rychlost plného běhu, S podíl opory [chůze, běh], zd zdvih, dos dosah nohy, prah přešlapu vestoje. Míry jsou ve výškách modelu, s je měřítko.
export function krokuj(K,g,x,z,a,s,dt,let_=0){const N=K.n,C=cos(a),Sn=sin(a),dom=(i,X,Z,c,w)=>{const m=g.m[i];H.x=X+(m[0]*c+m[1]*w)*s;H.z=Z+(-m[0]*w+m[1]*c)*s;return H};
 if(K.px==null||hypot(x-K.px,z-K.pz)>1.3*s+dt*30){K.px=x;K.pz=z;K.pa=a;K.vx=K.vz=K.ax=K.az=K.w=0;for(let i=0;i<N.length;i++){const n=N[i];dom(i,x,z,C,Sn);n.x=n.X=H.x;n.z=n.Z=H.z;n.a=n.A=a;n.t=1;n.y=0;n.k=0}}
 if(dt<=0)return K;
 const k=1-exp(-dt*20),vx=(x-K.px)/dt,vz=(z-K.pz)/dt;K.ax+=((vx-K.vx)*k/dt-K.ax)*min(1,dt*12);K.az+=((vz-K.vz)*k/dt-K.az)*min(1,dt*12);K.vx+=(vx-K.vx)*k;K.vz+=(vz-K.vz)*k;K.w+=(uh(a-K.pa)/dt-K.w)*k;K.px=x;K.pz=z;K.pa=a;
 const v=K.v=hypot(K.vx,K.vz)/s,beh=hl(g.vb*.35,g.vb,v),So=g.S[0]+(g.S[1]-g.S[0])*beh,L=min(g.L*(.5+.5*min(1,v/g.vb)),1.75*g.dos/So),f=K.f=v/L,jde=v>.14;K.jde+=((jde?1:0)-K.jde)*(1-exp(-dt*11));K.beh=beh;K.S=So;
 if(let_){K.let=1;for(let i=0;i<N.length;i++){const n=N[i],o=let_[i]||let_[0],m=g.m[i],q=1-exp(-dt*(let_.r||26)),fx=x+((m[0]+o[0])*C+(m[1]+o[2])*Sn)*s,fz=z+(-(m[0]+o[0])*Sn+(m[1]+o[2])*C)*s;/* noha ve vzduchu letí s tělem */n.x+=K.vx*dt;n.z+=K.vz*dt;n.x+=(fx-n.x)*q;n.z+=(fz-n.z)*q;n.y+=(o[1]-n.y)*q;n.k+=((o[3]||0)-n.k)*q;n.a+=uh(a-n.a)*q;n.t=1}return K}
 if(K.let){K.let=0;for(const n of N){n.X=n.x;n.Z=n.z;n.A=n.a;n.t=1;n.pad=n.y}}
 if(jde)K.p=(K.p+f*dt)%1;let le=0;for(const n of N)if(n.t<1)le++;
 const lx=v>.05?(K.vx*C-K.vz*Sn)/v/s:0,lz=v>.05?(K.vx*Sn+K.vz*C)/v/s:1;
 for(let i=0;i<N.length;i++){const n=N[i];let q=K.p+g.f[i];q-=Math.floor(q);
  if(n.t>=1){dom(i,x,z,C,Sn);const e=hypot(n.x-H.x,n.z-H.z)/s,o=abs(uh(a-n.a));let T=0;
   if(jde){if(q>=So&&q<.93)T=max(.075,(1-q)/f);else if(e>g.dos*1.22)T=.11;else if(o>.95)T=.15}
   else if(!le&&(e>g.prah||o>.5))T=.2;
   if(T){n.t=0;n.T=min(T,.36);n.X=n.x;n.Z=n.z;n.A=n.a;le++}
   else{n.y+=-n.y*min(1,dt*30);n.k+=((jde&&q>So*.66?.55*(q-So*.66)/(So*.34)*lz:0)-n.k)*min(1,dt*22);continue}}
  n.t=min(1,n.t+dt/n.T);const zb=(1-n.t)*n.T,a2=a+cl(K.w*zb,-.7,.7)+(jde?0:0),c2=cos(a2),s2=sin(a2);dom(i,x+K.vx*zb,z+K.vz*zb,c2,s2);
  // dopadne před tělo o polovinu dráhy, kterou pak tělo nad nohou ujede
  let px=0,pz=0;if(jde){const o=min(g.dos,So*L*.5);px=K.vx/max(.01,v*s)*o*s;pz=K.vz/max(.01,v*s)*o*s}
  const u=n.t*n.t*(3-2*n.t),X=H.x+px,Z=H.z+pz;n.x=n.X+(X-n.X)*u;n.z=n.Z+(Z-n.Z)*u;n.a=n.A+uh(a2-n.A)*u;
  n.y=g.zd*(jde?.7+.55*min(1,v/g.vb):.6)*sin(PI*n.t)**.9*(g.zl?g.zl[i]:1);n.k=jde?(.75*(1-hl(0,.45,n.t))-.32*hl(.5,1,n.t))*lz*(.4+.6*beh):0;if(n.t>=1){n.y=0;n.c=1}}
 return K}
const H={x:0,z:0};
// sražené a dopadlé nohy od minula (prach, dupnutí)
// kdo šlape těžce, zvedne při každém kroku prach; co se přitom stane, nastaví chovani.js
export const TEZKY={zvonik:.5,rakvar:.55,reznik:.6,kat:.8,brez:.9,potap:.6,topic:.45,havir:.35,jezdec:.45,mimik:.4,opat:.5},dup={f:null};
export function dopady(e,K){const t=TEZKY[e.k];if(!t||!dup.f)return;for(const n of K.n)if(n.c){n.c=0;dup.f(n.x,n.z,t,e)}}
export{uh,cl,hl};
