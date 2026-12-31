// Nástroje: čistý výpočet zvuku do polí vzorků, bez Web Audio. Běží ve vedlejším vlákně (hudbaPece.js) i ve zkouškách v Node (nastroje/zvuk_*.mjs).
// Všechno se počítá jednou po startu a potom se už jen přehrává, proto smí být výpočet podrobný a hraní přitom nic nestojí.
const{sin,cos,PI,exp,min,max,abs,floor,sqrt,pow,tanh,random}=Math;
export const hz=m=>440*2**((m-69)/12);
// opakovatelná náhoda: stejný nástroj zní pokaždé stejně
export const kost_=s=>{let a=(s*2654435761)>>>0||1;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
export const pole=(d,sr)=>new Float32Array(Math.ceil(d*sr));
// ---------- společné stavební kameny ----------
// útlum na šedesátinu dB za t60 vteřin jako násobek na vzorek
const klesni=(t60,sr)=>pow(.001,1/(t60*sr));
// tlumené kmity buzené úderem: L = [frekvence, síla, doba doznění, fáze]; základ zvonů, dřeva, kůže, kostí i klavíru
export function kmity(x,sr,t0,L,nab=.0006){const i0=floor(t0*sr);for(const[f,a,t60,ph=0]of L){if(f>sr*.46||a==0)continue;const w=2*PI*f/sr,r=klesni(t60,sr),b1=2*r*cos(w),b2=r*r,n=min(x.length,i0+floor(t60*1.25*sr)),na=max(1,nab*sr);let y1=sin(ph-w)*a/r,y2=sin(ph-2*w)*a/r/r;for(let i=i0;i<n;i++){const y=b1*y1-b2*y2;y2=y1;y1=y;const k=i-i0;x[i]+=k<na?y*k/na:y}}return x}
// stavový filtr: dolní, pásmová a horní propust s posuvnou frekvencí
export class Filtr{constructor(){this.a=this.b=0}krok(v,f,q,sr){const g=Math.tan(PI*min(f,sr*.45)/sr),k=1/q,a1=1/(1+g*(g+k)),a2=g*a1,v3=v-this.b,v1=a1*this.a+a2*v3,v2=this.b+a2*this.a+g*a2*v3;this.a=2*v1-this.a;this.b=2*v2-this.b;this.lp=v2;this.bp=v1*k;this.hp=v-k*v1-v2;return this}}
// šum přes filtr s posuvem frekvence a obálkou; ty: lp, bp, hp
export function sum(x,sr,o){const{t=0,d=.2,a=1,f=1000,f2=f,q=1,ty='bp',nab=.001,kr=3,r=random,drz=0}=o,F=new Filtr,i0=floor(t*sr),n=min(x.length-i0,floor(d*sr)),na=max(1,nab*sr);for(let i=0;i<n;i++){const p=i/n,fr=f*pow(f2/f,p);F.krok(r()*2-1,fr,q,sr);let e=i<na?i/na:1;const u=max(0,(p-drz)/(1-drz));e*=exp(-kr*u)*min(1,(1-p)*12);x[i0+i]+=F[ty]*a*e}return x}
// tón s posuvem výšky; tv: 0 sinus, víc = zkreslenější
export function posuv(x,sr,o){const{t=0,d=.2,a=1,f=200,f2=f,kr=3,tv=0,nab=.001,za=1}=o,i0=floor(t*sr),n=min(x.length-i0,floor(d*sr)),na=max(1,nab*sr);let ph=0;for(let i=0;i<n;i++){const p=i/n;ph+=2*PI*f*pow(f2/f,min(1,pow(p,za)*1))/sr;let v=sin(ph);if(tv)v=tanh(v*(1+tv))/tanh(1+tv);x[i0+i]+=v*a*(i<na?i/na:1)*exp(-kr*p)*min(1,(1-p)*20)}return x}
export const pridej=(x,y,t,sr,a=1)=>{const i0=floor(t*sr),n=min(y.length,x.length-i0);for(let i=0;i<n;i++)x[i0+i]+=y[i]*a;return x};
export function prebud(x,g){const k=1/tanh(g);for(let i=0;i<x.length;i++)x[i]=tanh(x[i]*g)*k;return x}
// dolní a horní propust celého pole
export function propust(x,sr,ty,f,q=.7){const F=new Filtr;for(let i=0;i<x.length;i++)x[i]=F.krok(x[i],f,q,sr)[ty];return x}
// rezonance těla nástroje: přičte pásma [frekvence, jakost, zisk]
export function telo(x,sr,L,suche=1){const y=new Float32Array(x.length);for(const[f,q,g]of L){const F=new Filtr;for(let i=0;i<x.length;i++)y[i]+=F.krok(x[i],f,q,sr).bp*g}for(let i=0;i<x.length;i++)x[i]=x[i]*suche+y[i];return x}
// konec i začátek bez lupnutí, bez stejnosměrné složky
export function dohlad(x,sr,na=.0008,ko=.012){const m=1-2*PI*18/sr;let p=0,q=0;for(let i=0;i<x.length;i++){const v=x[i];q=v-p+m*q;p=v;x[i]=q}const a=max(1,floor(na*sr)),b=min(x.length,floor(ko*sr)),n=x.length;for(let i=0;i<a;i++)x[i]*=i/a;for(let i=0;i<b;i++)x[n-1-i]*=i/b;return x}
// ---------- hlasitost podle sluchu ----------
// K-váha podle BS.1770, přepočítaná na libovolnou vzorkovací frekvenci
export function kvaha(x,sr){const bq=(x,b0,b1,b2,a1,a2)=>{const y=new Float32Array(x.length);let p=0,q=0,r=0,s=0;for(let i=0;i<x.length;i++){const v=x[i],w=b0*v+b1*p+b2*q-a1*r-a2*s;q=p;p=v;s=r;r=w;y[i]=w}return y};
 const f0=1681.974,G=3.99984,Q=.70717,K=Math.tan(PI*f0/sr),V=pow(10,G/20),Vb=pow(V,.49966),a0=1+K/Q+K*K,y=bq(x,(V+Vb*K/Q+K*K)/a0,2*(K*K-V)/a0,(V-Vb*K/Q+K*K)/a0,2*(K*K-1)/a0,(1-K/Q+K*K)/a0),f1=38.13547,Q1=.50033,k=Math.tan(PI*f1/sr),c0=1+k/Q1+k*k;return bq(y,1,-2,1,2*(k*k-1)/c0,(1-k/Q1+k*k)/c0)}
// nejhlasitější okno dané délky v LUFS (jeden kanál)
export function hlasitost(x,sr,okno=.05){const y=kvaha(x,sr),n=max(1,floor(okno*sr)),h=max(1,n>>2);let nej=0;for(let i=0;i<y.length;i+=h){let s=0;const k=min(y.length,i+n);for(let j=i;j<k;j++)s+=y[j]*y[j];nej=max(nej,s/n)}return-.691+10*Math.log10(nej+1e-12)}
export function naHlas(x,sr,cil,okno=.05,strop=.95){let g=pow(10,(cil-hlasitost(x,sr,okno))/20),m=0;for(const v of x)m=max(m,abs(v));if(m*g>strop){for(let i=0;i<x.length;i++){const v=x[i]*g;x[i]=abs(v)>strop*.7?Math.sign(v)*(strop*.7+strop*.3*tanh((abs(v)-strop*.7)/(strop*.3))):v}return x}for(let i=0;i<x.length;i++)x[i]*=g;return x}
// ---------- držené tóny z tabulek ----------
// am(n,f) = síla n-té harmonické; hlasy mají vlastní rozladění a vibrato, tělo zůstává na místě, proto vibrato mění i barvu (dvě tabulky vedle sebe)
const TN=2048;
function tabulka(am,f,sr,r){const t=new Float32Array(TN+1),N=min(90,floor(sr*.44/f));for(let n=1;n<=N;n++){const a=am(n,f*n);if(abs(a)<1e-5)continue;const ph=r()*2*PI,w=2*PI*n/TN;const c=2*cos(w);let y1=sin(ph-w)*a,y2=sin(ph-2*w)*a;for(let i=0;i<TN;i++){const y=c*y1-y2;y2=y1;y1=y;t[i]+=y}}t[TN]=t[0];return t}
export function drzeny(o){const{f,d,sr,am,jas,hl=3,roz=.0016,vib=5.3,hv=.0034,vod=.35,nab=.09,sk=.004,dech=.02,df=2400,chv=.12,seed=1}=o,r=kost_(seed*97+floor(f*7)),x=pole(d,sr),T0=tabulka(am,f*.988,sr,r),R2=kost_(seed*97+floor(f*7)),r1=kost_(seed+5),T1=(()=>{const q=kost_(seed*97+floor(f*7));return tabulka(am,f*1.012,sr,q)})(),TJ=jas?tabulka(jas,f,sr,r1):null,F=new Filtr;
 // obě tabulky mají stejné fáze, jinak by se při prolnutí rušily
 for(let h=0;h<hl;h++){let ph=r()*TN,j=0,jc=0,am_=0,ac=0;const dt=hl>1?((h/(hl-1))*2-1)*roz+(r()-.5)*roz*.5:0,vf=vib*(1+(r()-.5)*.16),vp=r()*6.28,g=1/sqrt(hl),na=nab*(1+(r()-.5)*.5);for(let i=0;i<x.length;i++){const t=i/sr;if(!(i&255)){jc=(r()-.5)*2;ac=(r()-.5)*2}j+=(jc-j)*.0009;am_+=(ac-am_)*.0006;const u=min(1,max(0,(t-vod)/.5)),v=sin(2*PI*vf*t+vp)*u,p=1+dt+hv*v+j*.0022-sk*exp(-t/.05);ph+=f*p*TN/sr;if(ph>=TN)ph-=TN;const k=ph|0,q=ph-k,m=.5+.42*v,a=T0[k]+(T0[k+1]-T0[k])*q,b=T1[k]+(T1[k+1]-T1[k])*q;let y=a+(b-a)*m;const e=t<na?t/na:1,ee=e*e*(3-2*e);if(TJ){const jn=(.45+.55*exp(-t/.25)+.25*am_);y+=(TJ[k]+(TJ[k+1]-TJ[k])*q)*jn}x[i]+=y*g*ee*(1+chv*am_*2)}}
 if(dech){let z=0;for(let i=0;i<x.length;i++){const t=i/sr,e=min(1,t/nab)*(.6+1.6*exp(-t/.07));z=F.krok(r()*2-1,df,.8,sr).bp;x[i]+=z*dech*e*(.7+.3*sin(2*PI*f*t))}}
 return x}
// udělá z konce nahrávky smyčku bez lupnutí: konec se prolne s tím, co smyčce předchází
export function smycka(x,sr,od,pr=.18){const a=floor(od*sr),n=floor(pr*sr),b=x.length;for(let i=0;i<n;i++){const u=i/n,j=b-n+i,k=a-n+i;x[j]=x[j]*cos(u*PI/2)+x[k]*sin(u*PI/2)}return[a/sr,b/sr]}
// tělo: součet vrcholů
const vrch=(L,z=.25)=>f=>{let s=z;for(const[c,w,g]of L)s+=g/(1+((f-c)/w)**2);return s};
const CELLO=vrch([[98,30,.7],[180,45,.9],[300,70,.9],[450,90,.7],[720,150,.55],[1250,300,.45],[2300,500,.5]],.16),HOUSLE=vrch([[280,50,.9],[450,70,1],[560,90,.8],[1050,250,.5],[2600,700,.85]],.16),BASA=vrch([[62,22,.8],[110,35,1],[190,60,.8],[420,120,.4]],.14);
export const NOTY=(a,b,k)=>{const l=[];for(let m=a;m<=b;m+=k)l.push(m);return l};
// ---------- nástroje ----------
// každý: noty, délka, vzorkování, smyčka (od kdy), hl = hlasitost; fn(f, m, d, sr)
const sm=(am,jas,o={})=>(f,m,d,sr)=>drzeny({f,d,sr,am,jas,seed:m,...o});
export const NASTROJE={
cello:{n:NOTY(36,72,4),d:3.4,sr:32000,smy:1.5,fn:sm((n,f)=>1/n*exp(-f/3400)*CELLO(f),(n,f)=>.62/n**.62*exp(-f/6000)*CELLO(f)*(n>2),{hl:2,roz:.0011,nab:.11,dech:.03})},
smycce:{n:NOTY(48,84,4),d:3.6,sr:32000,smy:1.6,fn:sm((n,f)=>1/n*exp(-f/3600)*HOUSLE(f),(n,f)=>.5/n**.68*exp(-f/6500)*HOUSLE(f)*(n>1),{hl:5,roz:.0034,nab:.16,dech:.035,df:3000,hv:.004})},
// krátký tah smyčcem pro ostinata
smyk:{n:NOTY(36,76,4),d:.62,sr:32000,fn:(f,m,d,sr)=>{const x=drzeny({f,d,sr,seed:m,hl:4,roz:.0026,nab:.012,vod:9,sk:.012,dech:.12,df:2600,am:(n,f)=>1/n*exp(-f/2300)*CELLO(f),jas:(n,f)=>1.3/n**.5*exp(-f/6500)*CELLO(f)});for(let i=0;i<x.length;i++)x[i]*=exp(-i/sr*4.6);return x}},
basa:{n:NOTY(24,48,4),d:3,sr:22050,smy:1.4,fn:sm((n,f)=>1/n*exp(-f/760)*BASA(f),(n,f)=>.32/n**.8*exp(-f/1500)*BASA(f)*(n>2),{hl:2,roz:.0012,nab:.12,dech:.03,df:900,vib:4.6,hv:.0022})},
sbor:{n:NOTY(43,79,4),d:4,sr:32000,smy:1.7,fn:(f,m,d,sr)=>{const A=vrch([[f>330?420:360,70,1.5],[800,110,.9],[2500,260,.26],[3300,300,.16]],.02),O=vrch([[620,90,1.3],[1080,130,1],[2600,260,.4],[3400,320,.24]],.02),x=drzeny({f,d,sr,seed:m,hl:6,roz:.0058,vib:5.1,hv:.006,vod:.2,nab:.28,dech:.035,df:3400,chv:.2,am:(n,q)=>1/n**1.05*A(q)}),y=drzeny({f,d,sr,seed:m+50,hl:4,roz:.005,vib:5.4,hv:.006,vod:.3,nab:.6,dech:0,chv:.3,am:(n,q)=>1/n**1.05*O(q)});for(let i=0;i<x.length;i++)x[i]+=y[i]*.55;return x}},
varhany:{n:NOTY(36,88,4),d:2.6,sr:32000,smy:.9,fn:(f,m,d,sr)=>{const x=drzeny({f,d,sr,seed:m,hl:2,roz:.0004,vib:4.2,hv:.0004,vod:.2,nab:.035,sk:.002,dech:.03,df:min(5200,f*5),chv:.03,am:(n,q)=>([0,1,.62,.34,.4,.05,.2,.03,.22,.02,.06,0,.1][n]||.7/(n*n))*exp(-q/5200)}),r=kost_(m);sum(x,sr,{d:.07,a:.09,f:min(4000,f*3),f2:f*2,q:2.2,kr:4,r});return x}},
harmonium:{n:NOTY(43,79,4),d:2.4,sr:32000,smy:1,fn:sm((n,q)=>1/n**.85*vrch([[420,140,.8],[1100,350,.7],[2300,600,.35]],.18)(q)*exp(-q/4200),null,{hl:3,roz:.0021,vib:3.1,hv:.0006,vod:.1,nab:.13,dech:.05,df:1500,chv:.1})},
ninera:{n:NOTY(45,81,4),d:2,sr:32000,smy:.8,fn:(f,m,d,sr)=>{const x=drzeny({f,d,sr,seed:m,hl:3,roz:.0024,vib:6.2,hv:.0016,vod:.05,nab:.03,sk:.008,dech:.07,df:3200,chv:.16,am:(n,q)=>1/n**.62*vrch([[700,200,.7],[1500,350,.8],[2700,500,.7]],.14)(q)*exp(-q/6000)});return x}},
roh:{n:NOTY(33,69,4),d:2.4,sr:32000,smy:1,fn:sm((n,q)=>1/n**1.15*exp(-q/900)*vrch([[330,160,.6],[620,200,.4]],.5)(q),(n,q)=>.7/n**.55*exp(-q/2300)*(n>1),{hl:3,roz:.0024,vib:4.6,hv:.0014,nab:.07,sk:.014,dech:.02,df:1200})},
klavir:{n:NOTY(33,89,4),d:3.6,sr:32000,fn:(f,m,d,sr)=>{const x=pole(d,sr),r=kost_(m),B=.00035*pow(f/262,1.1),L=[],T=7.5*pow(262/f,.62);for(let n=1;n<18;n++){const q=n*f*sqrt(1+B*n*n),a=exp(-n*.52*pow(f/262,.42))*(n==1?1:.9)*(.7+.6*r())*exp(-q/3200);L.push([q*(1+.0004*r()),a*.7,T/(1+.42*n),r()*6.28],[q*(1-.0005*r()),a*.55,T*.36/(1+.3*n),r()*6.28])}kmity(x,sr,0,L,.006);sum(x,sr,{d:.06,a:.16,f:420,f2:180,q:.8,ty:'lp',kr:4,r});kmity(x,sr,0,[[86,.05,.12,1],[143,.04,.09,2]]);return x}},
skrinka:{n:NOTY(67,99,4),d:2.2,sr:44100,fn:(f,m,d,sr)=>{const x=pole(d,sr),r=kost_(m);kmity(x,sr,0,[[f,1,2.6*pow(700/f,.4),0],[f*1.0012,.4,2,1],[f*2.003,.16,1,2],[f*5.42,.2,.34,1],[f*9.8,.06,.1,2]],.001);sum(x,sr,{d:.016,a:.18,f:5200,q:1,r});kmity(x,sr,0,[[1180,.05,.05,1],[640,.05,.07,2]]);return x}},
celesta:{n:NOTY(60,96,4),d:2.2,sr:44100,fn:(f,m,d,sr)=>{const x=pole(d,sr),r=kost_(m);kmity(x,sr,0,[[f,1,2.8*pow(520/f,.5),0],[f*2.0,.1,1.4,1],[f*4.02,.26,.6,2],[f*10.6,.05,.09,1]],.0015);sum(x,sr,{d:.02,a:.09,f:2600,q:.8,r});return x}},
sklo:{n:NOTY(64,96,4),d:3.2,sr:32000,fn:(f,m,d,sr)=>{const x=pole(d,sr);kmity(x,sr,0,[[f,.8,4,0],[f*1.003,.5,3.4,2],[f*2.32,.2,2,1],[f*4.25,.09,1.1,2],[f*6.63,.05,.6,3]],.05);return x}},
struna:{n:NOTY(40,84,4),d:2.2,sr:32000,fn:(f,m,d,sr)=>brnk(f,d,sr,{seed:m,jas:.42,poz:.19,doz:2.4*pow(196/f,.35),telo:[[180,3,.3],[310,4,.25],[620,4,.14]]})},
pizz:{n:NOTY(26,50,4),d:1.4,sr:22050,fn:(f,m,d,sr)=>brnk(f,d,sr,{seed:m,jas:.2,poz:.27,doz:1.1,telo:[[70,2,.5],[115,3,.5],[210,3,.3]]})}};
// brnkaná struna: vlna obíhá ve zpoždění a při každém odrazu ztratí výšky; dvě mírně rozladěné roviny kmitu
export function brnk(f,d,sr,{seed=1,jas=.4,poz=.2,doz=2,telo:T=[]}){const r=kost_(seed*31),x=pole(d,sr);for(const[q,g]of[[1,.62],[1.0011,.38]]){const P=sr/(f*q),N=floor(P-.5),fr=P-.5-N,b=new Float32Array(N+2),g0=pow(.001,1/(f*doz)),H=min(60,N>>1);
 // výchylka struny po drnknutí v místě poz, vyšší harmonické slabší; jas = strmost
 for(let n=1;n<=H;n++){const a=sin(n*PI*poz)/pow(n,1.75-jas)*exp(-n*f/5200),ph=r()*.8;for(let i=0;i<N;i++)b[i]+=a*sin(2*PI*n*i/N+ph)}for(let i=0;i<N;i++)b[i]+=(r()*2-1)*jas*.12;let i0=0,p=0,l=0;for(let i=0;i<x.length;i++){const a=b[i0],n=b[(i0+1)%N],s=a+(n-a)*fr;l=s*.5+p*.5;p=s;b[i0]=l*g0+0;x[i]+=(a)*g;i0=(i0+1)%N}}if(T.length)telo(x,sr,T,.8);return x}
// ---------- bicí a zvony ----------
const klik=(x,sr,r,a,f,d=.01)=>sum(x,sr,{d,a,f,q:.9,kr:3,r});
export const BICI={
// velký buben: blána klesne z výšky, za ní vzduch v bubnu
buben:(sr,v)=>{const r=kost_(11+v),x=pole(1.3,sr),f=54+v*1.5;posuv(x,sr,{d:1.1,a:.9,f:f*1.7,f2:f*.92,za:.35,kr:4.4});kmity(x,sr,0,[[f*1.59,.3,.42,1],[f*2.14,.2,.28,2],[f*2.65,.12,.2,0],[f*3.16,.08,.15,1]]);sum(x,sr,{d:.05,a:.5,f:1400,f2:500,q:.7,kr:4,r});sum(x,sr,{d:.3,a:.1,f:260,f2:120,ty:'lp',kr:4,r});return prebud(x,1.3)},
// menší rámový buben
tom:(sr,v)=>{const r=kost_(21+v),x=pole(.7,sr),f=96+v*3;posuv(x,sr,{d:.55,a:.7,f:f*1.5,f2:f*.95,za:.4,kr:5});kmity(x,sr,0,[[f*1.59,.34,.25,1],[f*2.3,.2,.17,2],[f*2.92,.13,.12,0]]);sum(x,sr,{d:.04,a:.42,f:2400,f2:900,q:.7,kr:4,r});return prebud(x,1.2)},
// klepnutí na dřevo: tři klepnutí Smrti
klep:(sr,v)=>{const r=kost_(31+v),x=pole(.6,sr),k=1+v*.03;kmity(x,sr,0,[[118*k,.8,.22,0],[187*k,.7,.17,1],[312*k,.55,.11,2],[540*k,.34,.07,0],[905*k,.22,.045,1],[1530*k,.12,.03,2]],.0004);sum(x,sr,{d:.018,a:.5,f:1900,f2:700,q:.8,kr:3,r});sum(x,sr,{t:.004,d:.22,a:.09,f:240,ty:'lp',kr:4,r});return x},
kost:(sr,v)=>{const r=kost_(41+v),x=pole(.2,sr),k=.9+v*.13;kmity(x,sr,0,[[1240*k,.7,.05,0],[2010*k,.55,.04,1],[3150*k,.32,.03,2],[4700*k,.18,.02,0]],.0002);klik(x,sr,r,.35,3800,.006);return x},
rolna:(sr,v)=>{const r=kost_(51+v),x=pole(.36,sr);for(let i=0;i<7;i++)kmity(x,sr,i*.006+r()*.02,[[3600+r()*5200,.16+.1*r(),.09+.12*r(),r()*6]]);sum(x,sr,{d:.12,a:.22,f:7200,q:.8,ty:'hp',kr:5,r});return x},
kovadlo:(sr,v)=>{const r=kost_(61+v),x=pole(1.4,sr),k=1+v*.02;kmity(x,sr,0,[[742*k,.55,.9,0],[1311*k,.5,.8,1],[2085*k,.42,.65,2],[3270*k,.36,.5,0],[4810*k,.22,.32,1],[7020*k,.1,.18,2],[231,.3,.08,0]],.0003);klik(x,sr,r,.6,5200,.012);return x},
cinel:(sr,v)=>{const r=kost_(71+v),x=pole(2.6,sr);for(let i=0;i<34;i++)kmity(x,sr,0,[[420*pow(r()*22+1,.86),.05+.05*r(),.6+1.7*r(),r()*6]],.004);sum(x,sr,{d:2.4,a:.3,f:6800,f2:4200,q:.6,ty:'hp',kr:4.6,r,nab:.004});return x},
// nádech před úderem: obrácený činel
nadech:(sr,v)=>{const x=BICI.cinel(sr,v+7);x.reverse();return x.subarray(floor(sr*.7))},
srdce:(sr,v)=>{const x=pole(.7,sr);posuv(x,sr,{d:.24,a:.9,f:78,f2:42,kr:4});posuv(x,sr,{t:.2,d:.3,a:.62,f:66,f2:38,kr:4});return propust(x,sr,'lp',210)},
rytir:(sr,v)=>{const r=kost_(81+v),x=pole(.34,sr);kmity(x,sr,0,[[186,.5,.12,0],[331,.36,.09,1],[472,.2,.07,2]]);for(let i=0;i<4;i++)sum(x,sr,{t:i*.004,d:.2,a:.32,f:2300+r()*1500,q:.7,kr:5,r});return x}};
// zvon: hučení, prim, malá tercie, kvinta, oktáva a vyšší; f = úderný tón
export const zvonF=(f,o={})=>{const{t=5,a=1}=o;return[[f*.5,.42*a,t*1.2,0],[f*.5013,.2*a,t,1],[f*.999,.6*a,t*.8,2],[f*1.004,.3*a,t*.7,1],[f*1.187,.5*a,t*.6,0],[f*1.192,.24*a,t*.5,2],[f*1.503,.28*a,t*.42,1],[f*2,.72*a,t*.44,0],[f*2.008,.3*a,t*.36,3],[f*2.52,.26*a,t*.28,1],[f*2.67,.2*a,t*.26,2],[f*3.01,.28*a,t*.22,0],[f*4.13,.2*a,t*.15,1],[f*5.38,.13*a,t*.1,2],[f*6.7,.09*a,t*.07,0]]};
export const ZVONY={
zvon:(sr,v)=>{const x=pole(6,sr),r=kost_(91),f=[147,196][v]||147;kmity(x,sr,0,zvonF(f,{t:6.5}),.002);sum(x,sr,{d:.05,a:.35,f:2600,f2:1200,q:.7,kr:4,r});return x},
// zvonek na provázku
zvonek:(sr,v)=>{const x=pole(2.4,sr),r=kost_(95+v),f=1760*(1+v*.0015);const u=(t,a)=>{kmity(x,sr,t,[[f,.55*a,1.8,0],[f*1.0021,.3*a,1.6,1],[f*2.41,.42*a,.8,2],[f*2.418,.18*a,.7,1],[f*4.33,.22*a,.36,0],[f*6.6,.1*a,.17,2]],.0006);sum(x,sr,{t,d:.008,a:.2*a,f:7000,q:.8,r})};u(0,1);u(.135+.01*v,.42);return x}};
// ---------- smyčky prostředí (stereo, prolnuté konce) ----------
const STR=(d,sr,f)=>{const o=[];for(const s of[0,1]){const x=pole(d+1,sr);f(x,kost_(s*77+3),s);const n=sr,b=pole(d,sr);for(let i=0;i<b.length;i++)b[i]=x[i];for(let i=0;i<n;i++){const u=i/n;b[i]=x[i]*sin(u*PI/2)+x[b.length+i]*cos(u*PI/2)}o.push(b)}return o};
const poryv=(x,sr,r,{f=400,q=1.4,a=.5,h=.6,rych=.25,ty='bp'})=>{const F=new Filtr;let c=0,m=0,c2=0,m2=0;for(let i=0;i<x.length;i++){if(!(i%2048)){c=r();c2=r()}m+=(c-m)*rych/sr*6;m2+=(c2-m2)*rych/sr*9;x[i]+=F.krok(r()*2-1,f*(1-h*.6+h*1.4*m),q,sr)[ty]*a*(.25+1.2*m2*m2+.4*m)}};
export const PROSTREDI={
vitr:(sr)=>STR(14,sr,(x,r)=>{poryv(x,sr,r,{f:320,q:2.2,a:.7,h:.8});poryv(x,sr,r,{f:900,q:5,a:.22,h:.7,rych:.4});poryv(x,sr,r,{f:120,q:.8,a:.5,h:.4,ty:'lp'})}),
hloubka:(sr)=>STR(13,sr,(x,r,s)=>{poryv(x,sr,r,{f:90,q:.8,a:1.1,h:.4,ty:'lp',rych:.12});poryv(x,sr,r,{f:420,q:6,a:.1,h:.3,rych:.2});for(let i=0;i<x.length;i++)x[i]+=sin(2*PI*(43+s*.13)*i/sr)*.05}),
voda:(sr)=>STR(12,sr,(x,r)=>{poryv(x,sr,r,{f:420,q:1,a:.6,h:.6,rych:.6});poryv(x,sr,r,{f:160,q:.8,a:.6,h:.5,ty:'lp',rych:.35});for(let i=0;i<46;i++){const t=r()*12.5,f=380+r()*900;posuv(x,sr,{t,d:.05+r()*.06,a:.05+.07*r(),f,f2:f*(1.4+r()*.7),kr:2.4,nab:.006})}}),
tavba:(sr)=>STR(12,sr,(x,r)=>{poryv(x,sr,r,{f:75,q:.8,a:1.3,h:.4,ty:'lp',rych:.3});poryv(x,sr,r,{f:520,q:.9,a:.24,h:.6,rych:.8});for(let i=0;i<70;i++)sum(x,sr,{t:r()*12.6,d:.006+r()*.012,a:.1+.35*r()*r(),f:1600+r()*3400,q:1.2,r})}),
snih:(sr)=>STR(14,sr,(x,r)=>{poryv(x,sr,r,{f:700,q:3.4,a:.5,h:.9,rych:.3});poryv(x,sr,r,{f:1900,q:7,a:.13,h:.5,rych:.5});poryv(x,sr,r,{f:150,q:.8,a:.4,h:.4,ty:'lp'})}),
svice:(sr)=>STR(10,sr,(x,r)=>{for(let i=0;i<60;i++)sum(x,sr,{t:r()*10.6,d:.004+r()*.01,a:.1+.5*r()**3,f:1800+r()*4200,q:1.4,r});poryv(x,sr,r,{f:240,q:.8,a:.05,h:.3})}),
sepot:(sr)=>STR(12,sr,(x,r)=>{for(let i=0;i<64;i++){const t=r()*12.3,d=.07+r()*.2,a=.12+.2*r();for(const[f,k]of[[500+r()*500,.5],[1300+r()*1100,.7],[2600+r()*900,.6],[5200+r()*1500,r()<.35?.9:.12]])sum(x,sr,{t,d,a:a*k,f,f2:f*(.85+r()*.3),q:4,nab:.03,kr:1.6,r})}})};
// ---------- odezvy prostoru ----------
// [doznění hlubokých, středních a vysokých v s, předstih, odrazy: [čas, síla], délka]
const PROSTOR={krypta:[3.6,2.6,1.1,.018,[[.023,.5],[.041,.42],[.067,.36],[.094,.27],[.131,.2]],3.4],dul:[2.4,2,1.3,.03,[[.09,.55],[.18,.36],[.27,.24],[.036,.3],[.36,.15]],2.6],kaple:[2.8,2.4,1.5,.02,[[.017,.4],[.036,.35],[.058,.3]],2.8],ves:[1,.8,.45,.012,[[.06,.24],[.14,.2],[.23,.12]],1.2],pole:[1.9,1.3,.5,.05,[[.31,.13]],2],dvur:[1.3,1.1,.7,.014,[[.021,.3],[.05,.22],[.1,.14]],1.5]};
export function odezva(typ,sr){const[a,b,c,pd,od,d]=PROSTOR[typ]||PROSTOR.krypta,o=[];for(const s of[0,1]){const r=kost_(1234+s*77),x=pole(d,sr),i0=floor(pd*sr);for(const[lo,hi,t60,g]of[[60,320,a,1],[320,2400,b,.75],[2400,9000,c,.42]]){const F=new Filtr,H=new Filtr,k=klesni(t60,sr);let e=1;for(let i=i0;i<x.length;i++){let v=r()*2-1;v=F.krok(v,hi,.7,sr).lp;v=H.krok(v,lo,.7,sr).hp;const n=min(1,(i-i0)/(.02*sr));x[i]+=v*e*g*n;e*=k}}for(const[t,g]of od){const i=floor((t*(1+(s?.07:-.04)))*sr);for(let j=0;j<60&&i+j<x.length;j++)x[i+j]+=(r()*2-1)*g*exp(-j/14)*1.4}dohlad(x,sr,.0002,.2);let e=0;for(const v of x)e+=v*v;const g=1/sqrt(e);for(let i=0;i<x.length;i++)x[i]*=g;o.push(x)}return o}
// ---------- pečení ----------
// vrátí {x: kanály, sr, sm: smyčka nebo null}
export function upec(sk,k,i){if(sk=='nas'){const N=NASTROJE[k],m=N.n[i],x=N.fn(hz(m),m,N.d,N.sr);let s=null;if(N.smy)s=smycka(x,N.sr,N.smy);dohladS(x,N.sr,s);naHlas(x,N.sr,-20,N.smy?.6:.3,.9);return{x:[x],sr:N.sr,sm:s}}
 if(sk=='bic'){const x=dohlad(BICI[k](44100,i),44100,.0004,.02);return{x:[naHlas(x,44100,-14,.08,.95)],sr:44100,sm:null}}
 if(sk=='zvo'){const x=dohlad(ZVONY[k](44100,i),44100,.0004,.3);return{x:[naHlas(x,44100,-18,.2,.9)],sr:44100,sm:null}}
 if(sk=='pro'){const x=PROSTREDI[k](22050);const l=hlasitost(x[0],22050,3),g=pow(10,(-30-l)/20);for(const c of x)for(let i=0;i<c.length;i++)c[i]=tanh(c[i]*g);return{x,sr:22050,sm:[0,x[0].length/22050]}}
 if(sk=='odz')return{x:odezva(k,i),sr:i,sm:null}}
// u smyčky se konec nesmí ztlumit
const dohladS=(x,sr,s)=>s?dohlad(x,sr,.0008,1/sr):dohlad(x,sr,.0008,.05);
