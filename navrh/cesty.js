// Cesty nepřátel: pole vzdáleností od hrdiny s cenou dlaždic (u zdi, u předmětu a ve vodě je draho), volná přímka pro skutečnou šířku těla
// a nejvzdálenější bod cesty, ke kterému se dá jít rovně. Jen pravidla, nic se nekreslí.
import{hypot,floor,max,min}from'./pomoc.js';
const TS=2,ceil=Math.ceil;
export function cesty(S,MW,MH){const N=MW*MH,cena=new Uint8Array(N),F1=new Int16Array(N),F2=new Int16Array(N).fill(-1),kb=Array.from({length:128},()=>[]);let F=F1,stari=0,obN=-1,obR=null,kolik=0;
// cena dlaždice navíc: 200 = neprojde se. Předměty se počítají podle skutečného poloměru, rozbitím zmizí.
function ceny(){const t=S.t,ob=S.ob,kov=S.P==5?60:12;cena.fill(0);for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const k=y*MW+x;if(S.plna(x,y,1)){cena[k]=200;continue}let c=t[k]==3?kov:t[k]==4?4:0;for(const[a,b]of SM4)if(S.plna(x+a,y+b,1)){c+=1;break}cena[k]=c}
 for(const o of ob){if(o.plo)continue;const q=o.r+1;for(let y=floor((o.z-q)/TS);y<=(o.z+q)/TS;y++)for(let x=floor((o.x-q)/TS);x<=(o.x+q)/TS;x++){if(x<0||y<0||x>=MW||y>=MH)continue;const k=y*MW+x;if(cena[k]>=200)continue;const d=hypot(x*TS+1-o.x,y*TS+1-o.z)-o.r;cena[k]=min(199,cena[k]+(d<.1&&o.r>1?60:d<.35?9:d<.8?3:0))}}obN=ob.length;obR=ob;stari=0}
const SM4=[[1,0],[-1,0],[0,1],[0,-1]],SM8=[[1,0,2],[-1,0,2],[0,1,2],[0,-1,2],[1,1,3],[1,-1,3],[-1,1,3],[-1,-1,3]];
// vzdálenosti od bodu: rovný krok 2, šikmý 3. Zblízka při každém volání, přes celé patro jen občas: houf probuzený za zdí může mít cestu dlouhou i přes sto dlaždic.
function pole(wx,wz){if(kolik--<=0||S.ob!=obR){kolik=5;F=F2;plna(wx,wz,3e4);F=F1}return plna(wx,wz,130)}
function plna(wx,wz,dal){if(++stari>6||S.ob.length!=obN||S.ob!=obR)ceny();const x0=floor(wx/TS),y0=floor(wz/TS);if(x0<0||y0<0||x0>=MW||y0>=MH||S.plna(x0,y0))return F;F.fill(-1);for(const l of kb)l.length=0;const s=y0*MW+x0;F[s]=0;kb[0].push(s);let n=1;
 for(let c=0;n>0&&c<dal;c++){const l=kb[c&127];for(let i=0;i<l.length;i++){const k=l[i];n--;if(F[k]!=c)continue;const X=k%MW,Y=k/MW|0;for(const[a,b,d]of SM8){const x=X+a,y=Y+b;if(x<0||y<0||x>=MW||y>=MH)continue;const q=y*MW+x;if(cena[q]>=200||a&&b&&(cena[Y*MW+x]>=60||cena[y*MW+X]>=60))continue;const v=c+min(120,d+cena[q]);if(F[q]<0||v<F[q]){F[q]=v;kb[v&127].push(q);n++}}}l.length=0}return F}
// projde tělo poloměru r rovně z bodu do bodu? voda a propast se obcházejí, kdo už v nich stojí, smí ven
function volno(ax,az,bx,bz,r,kromVody){const l=hypot(bx-ax,bz-az);if(l<.05)return true;const X=(bx-ax)/l,Z=(bz-az)/l,n=ceil(l/.6);for(let i=1;i<=n;i++){const u=l*i/n,x=ax+X*u,z=az+Z*u;for(const q of[0,r,-r]){const a=floor((x-Z*q)/TS),b=floor((z+X*q)/TS);if(S.plna(a,b,1)||!kromVody&&S.dl(a,b)==3)return false}
  for(const o of S.blizko(x,z))if(!o.plo){const q=o.r+r*.9,c=o.x-x,d=o.z-z;if(c*c+d*d<q*q){/* od předmětu, u kterého už stojí, smí odejít */const e=hypot(o.x-ax,o.z-az);if(e>q||c*X+d*Z>0&&u>.3)return false}}}return true}
// nejvzdálenější bod cesty k hrdinovi, kam se jde rovně. Vrátí [x,z], nebo null, když odsud cesta není.
const V=[0,0];function dal(x,z,r,n=9){let X=floor(x/TS),Y=floor(z/TS),F=F1,v=X<0||Y<0||X>=MW||Y>=MH?-1:F[Y*MW+X],ma=0,prvni=null;if(v<0&&X>=0&&Y>=0&&X<MW&&Y<MH&&F2[Y*MW+X]>=0){F=F2;v=F[Y*MW+X]}const vod=S.dl(X,Y)==3;
 if(v<0){/* stojí mimo cesty (v kaluži, za hranou): nejdřív na nejbližší dlaždici, odkud to jde */let b=1e9;for(let j=-2;j<3;j++)for(let i=-2;i<3;i++){const a=X+i,c=Y+j;if(a<0||c<0||a>=MW||c>=MH)continue;let q=F1[c*MW+a];if(q<0)q=F2[c*MW+a];if(q<0)continue;const d=hypot(i,j)*9+q*.1;if(d<b&&S.vidi(x,z,a*TS+1,c*TS+1)){b=d;V[0]=a*TS+1;V[1]=c*TS+1;ma=1}}return ma?V:null}
 for(let i=0;i<n&&v>0;i++){let w=v,a_=0,b_=0;for(const[a,b]of SM8){const p=X+a,q=Y+b;if(p<0||q<0||p>=MW||q>=MH)continue;const f=F[q*MW+p];if(f<0||f>=w||a&&b&&(cena[Y*MW+p]>=60||cena[q*MW+X]>=60))continue;w=f;a_=a;b_=b}if(w>=v)break;X+=a_;Y+=b_;v=w;const px=X*TS+1,pz=Y*TS+1;if(!prvni){prvni=1;V[0]=px;V[1]=pz;ma=1;continue}if(!volno(x,z,px,pz,r,vod))break;V[0]=px;V[1]=pz}
 return ma?V:null}
const hod=(x,z)=>{const X=floor(x/TS),Y=floor(z/TS);return X<0||Y<0||X>=MW||Y>=MH?-1:F1[Y*MW+X]>=0?F1[Y*MW+X]:F2[Y*MW+X]};
// odstup od zdí: směr a hloubka, o kolik je tělo blíž než q; [0,0], když je volno
const O=[0,0];function odZdi(x,z,q){O[0]=O[1]=0;for(let y=floor((z-q)/TS);y<=floor((z+q)/TS);y++)for(let X=floor((x-q)/TS);X<=floor((x+q)/TS);X++){if(!S.plna(X,y))continue;const dx=x-max(X*TS,min(X*TS+TS,x)),dz=z-max(y*TS,min(y*TS+TS,z)),d=hypot(dx,dz);if(d>.01&&d<q){O[0]+=dx/d*(q-d)/q;O[1]+=dz/d*(q-d)/q}}return O}
return{pole,volno,dal,hod,odZdi,get F(){return F1}}}
