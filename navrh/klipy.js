// Společné pohyby lidských postav (modely/pohyby.bin): načtení, čtení pózy v libovolném čase, míchání a plynulé přechody setrvačností.
// Póza je pole PN čísel: 21 otočení (x,y,z,w) proti rodiči v klidové póze T, pánev (x,y,z) a kotníky (pravý, levý) v míře zdroje. Vyrábí ho nastroje/prevod_pohybu.mjs.
const{sin,cos,abs,min,max,sqrt,atan2,exp,hypot}=Math;
export const NKO=21,PAN=NKO*4,NOH=PAN+3,PN=PAN+9;
export const IX={Hips:0,Spine:1,Chest:2,Neck:3,Head:4,ClavR:5,ArmR:6,ElbowR:7,HandR:8,ClavL:9,ArmL:10,ElbowL:11,HandL:12,ThighR:13,KneeR:14,FootR:15,ToeR:16,ThighL:17,KneeL:18,FootL:19,ToeL:20};
export let KL=null,ZDROJ=null;let slib=null;
const nacti=f=>fetch(new URL('./modely/'+f,import.meta.url)).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()});
// pohyby2.bin: pohyby hrdiny se zbraněmi nablízko, bez něj se použije jiný klip
export const klipy=()=>slib||(slib=Promise.all([nacti('pohyby.bin'),nacti('pohyby2.bin').catch(()=>null)]).then(([a,b])=>{const k=rozbal(a);if(b)KL=Object.assign({},rozbal(b),k);return KL}));
export function rozbal(buf){const n=new DataView(buf).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,n))),S=new Int16Array(buf,4+n),C=NKO*3+12,K={};
 for(const jm in h.klipy){const o=h.klipy[jm],D=new Float32Array(o.n*PN),P=new Float32Array(o.n*2),Z=new Uint8Array(o.n);for(let i=0;i<o.n;i++){let c=(o.od+i)*C,q=i*PN;for(let b=0;b<NKO;b++){const a=S[c],e=S[c+1],f=S[c+2],m=a&1|(e&1)<<1,v=[a/23170,e/23170,f/23170],w=sqrt(max(0,1-v[0]*v[0]-v[1]*v[1]-v[2]*v[2]));for(let z=0,y=0;z<4;z++)D[q+z]=z===m?w:v[y++];c+=3;q+=4}for(let z=0;z<9;z++)D[q++]=S[c++]/12000;P[i*2]=S[c]/6000;P[i*2+1]=S[c+1]/6000;Z[i]=S[c+2]}
  K[jm]={...o,jm,D,P,Z,sn:h.sn}}
 ZDROJ=h.zdroj;return KL=K}
// póza klipu v čase t do pole o (smyčka se zacyklí, jinak se zastaví na kraji); vrací dotyk nohou (1 pravá, 2 levá)
export function poza(k,t,o){const n=k.n;let f=t*(k.smy?n/k.T:(n-1)/k.T);if(k.smy){f%=n;if(f<0)f+=n}else f=f<0?0:f>n-1?n-1:f;const i=f|0,u=f-i,j=i+1<n?i+1:k.smy?0:i;smichej(k.D,i*PN,k.D,j*PN,u,o);return k.Z[u<.5?i:j]}
// prolnutí dvou póz; m = váha pro každou kost (nebo číslo)
export function smichej(A,a,B,b,u,o){for(let i=0;i<PAN;i+=4){const x=A[a+i],y=A[a+i+1],z=A[a+i+2],w=A[a+i+3],X=B[b+i],Y=B[b+i+1],Z=B[b+i+2],W=B[b+i+3],s=x*X+y*Y+z*Z+w*W<0?-u:u,v=1-u,p=x*v+X*s,q=y*v+Y*s,r=z*v+Z*s,t=w*v+W*s,l=1/sqrt(p*p+q*q+r*r+t*t);o[i]=p*l;o[i+1]=q*l;o[i+2]=r*l;o[i+3]=t*l}for(let i=PAN;i<PN;i++)o[i]=A[a+i]*(1-u)+B[b+i]*u}
export function kost(o,i,B,u){if(u<=0)return;i*=4;const x=o[i],y=o[i+1],z=o[i+2],w=o[i+3],X=B[i],Y=B[i+1],Z=B[i+2],W=B[i+3],s=x*X+y*Y+z*Z+w*W<0?-u:u,v=1-u,p=x*v+X*s,q=y*v+Y*s,r=z*v+Z*s,t=w*v+W*s,l=1/sqrt(p*p+q*q+r*r+t*t);o[i]=p*l;o[i+1]=q*l;o[i+2]=r*l;o[i+3]=t*l}
// násobení kvaternionů v poli: o[i] = (x,y,z,w) * o[i]   nebo zprava
export function zleva(o,i,x,y,z,w){i*=4;const X=o[i],Y=o[i+1],Z=o[i+2],W=o[i+3];o[i]=w*X+x*W+y*Z-z*Y;o[i+1]=w*Y-x*Z+y*W+z*X;o[i+2]=w*Z+x*Y-y*X+z*W;o[i+3]=w*W-x*X-y*Y-z*Z}
// otočení o vektor (osa krát úhel) přidané zleva, tedy ve směrech rodiče
export function ot(o,i,x,y,z){const a=sqrt(x*x+y*y+z*z);if(a<1e-5)return;const s=sin(a/2)/a;zleva(o,i,x*s,y*s,z*s,cos(a/2))}
// Přechod setrvačností: v okamžiku změny se zapamatuje rozdíl staré a nové pózy i rychlost, rozdíl pak dojede k nule kriticky tlumenou pružinou. Nic se nepřehrává dvakrát a nic neskočí.
export const noveZbytky=()=>({x:new Float32Array(NKO*3+9),v:new Float32Array(NKO*3+9),o:new Float32Array(PN),p:new Float32Array(PN),dt:0,n:0});
const LG=[0,0,0],log=(A,a,B,b)=>{/* log(A * B^-1) */const x=A[a],y=A[a+1],z=A[a+2],w=A[a+3],X=-B[b],Y=-B[b+1],Z=-B[b+2],W=B[b+3];let p=w*X+x*W+y*Z-z*Y,q=w*Y-x*Z+y*W+z*X,r=w*Z+x*Y-y*X+z*W,t=w*W-x*X-y*Y-z*Z;if(t<0){p=-p;q=-q;r=-r;t=-t}const s=sqrt(p*p+q*q+r*r),k=s<1e-6?2:2*atan2(s,t)/s;LG[0]=p*k;LG[1]=q*k;LG[2]=r*k};
// zlom: N je nová cílová póza v témže okamžiku
export function zlom(Z,N){if(Z.n<1)return;const d=Z.n>1&&Z.dt>0?1/Z.dt:0;for(let i=0;i<NKO;i++){log(Z.o,i*4,N,i*4);const a=LG[0],b=LG[1],c=LG[2];log(Z.o,i*4,Z.p,i*4);const k=i*3;Z.x[k]=a;Z.x[k+1]=b;Z.x[k+2]=c;for(let j=0;j<3;j++)Z.v[k+j]=max(-14,min(14,LG[j]*d))*.7}for(let i=0;i<9;i++){Z.x[NKO*3+i]=Z.o[PAN+i]-N[PAN+i];Z.v[NKO*3+i]=max(-4,min(4,(Z.o[PAN+i]-Z.p[PAN+i])*d))*.7}}
// přičte zbytek k póze a posune ho v čase; tu = tuhost (1/s), čím větší, tím rychlejší přechod
export function dojed(Z,P,dt,tu=22){const e=exp(-tu*dt),x=Z.x,v=Z.v;for(let i=0;i<x.length;i++){const j=v[i]+x[i]*tu;x[i]=e*(x[i]+j*dt);v[i]=e*(v[i]-j*tu*dt)}for(let i=0;i<NKO;i++)ot(P,i,x[i*3],x[i*3+1],x[i*3+2]);for(let i=0;i<9;i++)P[PAN+i]+=x[NKO*3+i];if(dt>0){Z.p.set(Z.o);Z.o.set(P);Z.dt=dt;Z.n++}}
// přičte k póze o rozdíl dvou póz (A proti B) vynásobený silou; kosti od 0 do n
export function pricti(o,A,B,sila,n=13){for(let i=0;i<n;i++){log(A,i*4,B,i*4);ot(o,i,LG[0]*sila,LG[1]*sila,LG[2]*sila)}for(let i=PAN;i<PAN+3;i++)o[i]+=(A[i]-B[i])*sila}
