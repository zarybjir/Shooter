// Živé tváře pro rozhovor zblízka. Každá hlava je jedna síť složená z mřížek, kterou jde plynule měnit: ústa, úsměv, víčka, obočí a směr pohledu.
// Nejde přes Kus: ten slučuje body po dvou milimetrech a tím by rty a víčka zmizely.
// Míry: brada y = 0, oči .118, nos .07, ústa .047, temeno .25, dopředu +z. Obyvatele dvora z toho skládá dvurLide.js.
import{T}from'./jadro.js';
const{sin,cos,PI,abs,min,max,exp,hypot,sqrt,asin,atan2,round,sign}=Math,T2=2*PI,SV=[-1,1],cl=(x,a,b)=>x<a?a:x>b?b:x,hl=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)},G=(x,y,a,b)=>exp(-((x/a)**2+(y/b)**2)),g1=(x,a)=>exp(-((x/a)**2)),mx=(a,b,t)=>a+(b-a)*t,m3=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const nah=(x,y)=>sin(x*113+sin(y*91)*2)*sin(y*127+sin(x*83)*2),MAT={kost:1,latka:3,kuze:5,sklo:7,srst:10};
const cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
// tabulka hodnot podle výšky, hladce a bez vlnek
const tab=(M,y)=>{let i=0;while(i<M.length-2&&y>M[i+1][0])i++;const b=M[i],c=M[i+1],a=M[i-1]||b,d=M[i+2]||c,t=cl((y-b[0])/(c[0]-b[0]),0,1),h=c[0]-b[0];return b.map((_,k)=>{if(!k)return y;const s0=(c[k]-a[k])/(c[0]-a[0]||h)*h,s1=(d[k]-b[k])/(d[0]-b[0]||h)*h,q=t*t,r=q*t;return(2*r-3*q+1)*b[k]+(r-2*q+t)*s0+(3*q-2*r)*c[k]+(r-q)*s1})};
const usek=(x,y,a,b,c,d,w)=>{const dx=c-a,dy=d-b,t=cl(((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy),0,1);return exp(-((hypot(x-a-dx*t,y-b-dy*t)/w)**2))*(1-.7*abs(2*t-1)**3)};
// ---------- stavba sítě ----------
// pleť má nepatrnou záři, aby na ni shader nekladl vrstvu sazí a krve, kterou mají nepřátelé
// mřížka: f(i, j, mimika) bod, c(bod, i, j) barva; vně je du × dv
class Sit{constructor(cile){this.C=cile;this.P=[];this.N=[];this.B=[];this.A=[];this.I=[];this.D=cile.map(()=>[]);this.DN=cile.map(()=>[]);this.n=0}
 mriz(nu,nv,f,c,{mat='kuze',lesk=0,zar=0,znak=0,kolem=0,dva=0,ven=0}={}){const z0=this.n,W=nv+1,body=m=>{const p=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++)p.push(f(i/nu,j/nv,m));const n=p.map((_,q)=>{const i=q/W|0,j=q%W,a=p[(i>0?i-1:kolem?nu-1:0)*W+j],b=p[(i<nu?i+1:kolem?1:nu)*W+j],d=p[i*W+max(0,j-1)],e=p[i*W+min(nv,j+1)],ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=e[0]-d[0],vy=e[1]-d[1],vz=e[2]-d[2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx,l=hypot(x,y,z)||1;return[x/l,y/l,z/l]});return[p,n]},[p0,n0]=body({us:0,sm:0,mr:0,ob:0});
  // ven = střed, od kterého má plocha koukat ven
  let ob=1;if(ven){let z=0;p0.forEach((p,i)=>z+=n0[i][0]*(p[0]-ven[0])+n0[i][1]*(p[1]-ven[1])+n0[i][2]*(p[2]-ven[2]));if(z<0){ob=-1;for(const n of n0)for(let e=0;e<3;e++)n[e]*=-1}}
  for(let q=0;q<p0.length;q++){const b=c(p0[q],(q/W|0)/nu,q%W/nv);this.P.push(...p0[q]);this.N.push(...n0[q]);this.B.push(...b.slice(0,3));this.A.push(round(lesk*255),round((b[3]??(znak==9?.0165:zar))*255),MAT[mat]*16,znak)}
  this.C.forEach((k,t)=>{const m={us:0,sm:0,mr:0,ob:0};m[k]=1;const[p,n]=body(m);for(let q=0;q<p.length;q++)for(let e=0;e<3;e++){this.D[t].push(p[q][e]-p0[q][e]);this.DN[t].push(ob*n[q][e]-n0[q][e])}});
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=z0+i*W+j,b=a+1,d=a+W,e=d+1;if(ob>0||dva)this.I.push(a,d,e,a,e,b);if(ob<0||dva)this.I.push(a,e,d,a,b,e)}this.n+=(nu+1)*W;return z0}
 // pramen vlasů: stužka otočená ven od středu s, body P, barva podle délky
 vlas(P,w0,w1,c0,c1,s_=[0,.12,-.01],n=7,mat=10){const z0=this.n,L=P.length-1,b=[];let ot=0;for(let i=0;i<=n;i++){const t=i/n*L,q=min(L-1,t|0),u=t-q,a=P[max(0,q-1)],B=P[q],C=P[q+1],d=P[min(L,q+2)];b.push([0,1,2].map(e=>cr(a[e],B[e],C[e],d[e],u)))}
  for(let i=0;i<=n;i++){const s=s_[0].length?s_[min(s_.length-1,round(i/n*(s_.length-1)))]:s_,p=b[i],a=b[max(0,i-1)],e=b[min(n,i+1)],tx=e[0]-a[0],ty=e[1]-a[1],tz=e[2]-a[2];let nx=p[0]-s[0],ny=(p[1]-s[1])*.5,nz=p[2]-s[2];const wx=ny*tz-nz*ty,wy=nz*tx-nx*tz,wz=nx*ty-ny*tx,l=hypot(wx,wy,wz)||1,w=mx(w0,w1,i/n),sx=wx/l*w,sy=wy/l*w,sz=wz/l*w;nx=ty*wz-tz*wy;ny=tz*wx-tx*wz;nz=tx*wy-ty*wx;let m=hypot(nx,ny,nz)||1;if(nx*(p[0]-s[0])+ny*(p[1]-s[1])*.5+nz*(p[2]-s[2])<0){m=-m;ot=1}else ot=0;nx/=m;ny/=m;nz/=m;const c=m3(c0,c1,i/n);
   // stužka je oblá: kraje mají normálu vychýlenou do strany
   for(const q of SV){this.P.push(p[0]+q*sx,p[1]+q*sy,p[2]+q*sz);const X=nx+q*.6*wx/l,Y=ny+q*.6*wy/l,Z=nz+q*.6*wz/l,h=hypot(X,Y,Z);this.N.push(X/h,Y/h,Z/h);this.B.push(...c);this.A.push(0,0,mat*16,0)}for(let t=0;t<this.C.length;t++){this.D[t].push(0,0,0,0,0,0);this.DN[t].push(0,0,0,0,0,0)}
   if(i<n){const a=z0+i*2;if(ot)this.I.push(a,a+1,a+3,a,a+3,a+2);else this.I.push(a,a+3,a+1,a,a+2,a+3)}}this.n+=(n+1)*2}
 hotovo(){const g=new T.BufferGeometry,n=this.n,N=new Int8Array(n*4),B=new Uint8Array(n*4);for(let i=0;i<n;i++){for(let e=0;e<3;e++){N[i*4+e]=round(this.N[i*3+e]*126);B[i*4+e]=round(cl(this.B[i*3+e],0,1)*255)}B[i*4+3]=255}g.setAttribute('position',new T.BufferAttribute(new Float32Array(this.P),3));g.setAttribute('normal',new T.BufferAttribute(N,4,true));g.setAttribute('color',new T.BufferAttribute(B,4,true));g.setAttribute('ae',new T.BufferAttribute(new Uint8Array(this.A),4,true));g.setIndex(this.I);
  if(this.C.length){const P0=new Float32Array(this.P),N0=new Float32Array(this.N),D=this.D.map(d=>new Float32Array(d)),DN=this.DN.map(d=>new Float32Array(d)),hyb=[];for(let i=0;i<n;i++)if(D.some(d=>abs(d[i*3])+abs(d[i*3+1])+abs(d[i*3+2])>1e-6))hyb.push(i);const stav=this.C.map(()=>0);
   // mimika: v = {us, sm, mr, ob}; přepočítají se jen body, které se hýbou
   g.mimika=v=>{let z=0;this.C.forEach((k,t)=>{const q=v[k]||0;if(abs(q-stav[t])>.004){stav[t]=q;z=1}});if(!z)return;const P=g.attributes.position.array,N=g.attributes.normal.array;for(const i of hyb)for(let e=0;e<3;e++){let p=P0[i*3+e],q=N0[i*3+e];for(let t=0;t<stav.length;t++)if(stav[t]){p+=D[t][i*3+e]*stav[t];q+=DN[t][i*3+e]*stav[t]}P[i*3+e]=p;N[i*4+e]=cl(round(q*126),-127,127)}g.attributes.position.needsUpdate=g.attributes.normal.needsUpdate=true}}
  if(this.oko)g.pohled=this.oko(g);this.P=this.N=this.B=this.A=this.I=this.D=this.DN=null;return g}}
// ---------- tvář ----------
const OBz=[[-.016,.018,.048,.03],[-.006,.036,.066,.046],[.01,.0445,.0755,.06],[.03,.0553,.0805,.072],[.055,.0643,.084,.085],[.085,.0725,.086,.094],[.115,.0755,.0862,.099],[.15,.0765,.0862,.101],[.185,.0745,.083,.099],[.213,.065,.071,.088],[.235,.046,.049,.062],[.248,.02,.021,.028],[.251,.002,.003,.003]],OBm=[[-.018,.024,.05,.032],[-.006,.046,.071,.05],[.01,.0585,.0795,.062],[.03,.067,.083,.074],[.055,.0715,.085,.087],[.085,.0755,.0865,.095],[.115,.0775,.0875,.1],[.15,.078,.087,.102],[.185,.0755,.083,.1],[.213,.066,.071,.089],[.235,.047,.05,.063],[.248,.02,.021,.028],[.251,.002,.003,.003]];
const YM=.0472,NOSZ=[[.058,0],[.0645,.002],[.0685,.0115],[.0735,.0195],[.079,.0212],[.086,.0182],[.096,.0132],[.108,.0088],[.12,.0052],[.13,.0032],[.14,.0008],[.15,0]];
// o: muz, w šířka, nos, rty, vek 0–1, licni, brada, usm stálý úsměv koutků, unava
export const tvarL=o=>{const OB=o.muz?OBm:OBz,w_=o.w||1,Wm=.0232*(o.usta||1),vek=o.vek||0,nos=o.nos||1,ns=o.nosS||1,rt=o.rty??1,um=o.usm||0;
 return(a,Y,m,r)=>{const[,w,p,z]=tab(OB,Y),s=sin(a),c=cos(a),sg=sign(s)||1;let x=s*w*w_,ax=abs(x),y=Y,zz=c>0?c**.88*p:c*z;if(c<-.05)return[x,y,zz];
  const k=hl(-.05,.25,c),S=um+m.sm*.9;let d=0;
  // kost a svaly
  d-=.0092*G(ax-.0315,Y-.1205,.0195,.0125)+.0046*G(ax-.0155,Y-.1235,.0068,.0085);d+=(o.muz?.0062:.0026)*G(ax-.03,Y-.139,.022,.0068)+.0016*G(x,Y-.143,.012,.008);d+=.0052*(o.licni??1)*G(ax-.043,Y-.0865,.0175,.0155)+.0028*G(ax-.058,Y-.099,.014,.009);d-=(.0016+.0055*vek+.0022*(o.unava||0))*G(ax-.049,Y-.056,.0145,.018);d-=.0022*G(ax-.066,Y-.15,.012,.022);d+=.0026*G(ax-.055,Y-.012,.018,.014)*(o.muz?1.8:.5);
  // nos: hřbet, špička, křídla, dírky
  const N=tab(NOSZ,cl(Y,.058,.15))[1]*nos,sN=(.0058+.0036*hl(.11,.076,Y))*ns;d+=N*exp(-((ax/sN)**2.3));d+=.0078*nos*G(ax-.0118*ns,Y-.0738,.0046*ns,.0054);d-=.0035*G(ax-.0168*ns,Y-.073,.0028,.006)+.0045*G(ax-.0062*ns,Y-.0672,.0036,.0026);if(o.hrb)d+=.0035*o.hrb*G(x,Y-.104,.006,.007);
  // ústa: okraj rtů, obloukovitý horní, plnější dolní
  const q=cl(1-(ax/Wm)**2,0,1),hor=YM+.0082*rt*q**.62+.0009*g1(ax-.0052,.0032)-.0011*g1(x,.0022),dol=YM-.0098*rt*q**.72;d+=.0042*G(x,Y-.05,.027,.0165);if(Y>=YM){const t=(Y-YM)/(hor-YM+1e-5);if(t<1)d+=.0048*rt*sin(PI*t**.75)**.7*q**.45;else d+=.0009*rt*exp(-(((Y-hor)/.0012)**2))*q}else{const t=(YM-Y)/(YM-dol+1e-5);if(t<1)d+=.0066*rt*sin(PI*t**.72)**.7*q**.4}
  d-=.0034*exp(-(((Y-YM)/.0017)**2))*hl(Wm*1.2,Wm*.7,ax);d-=.0026*G(ax-Wm-.0012,Y-YM,.0036,.0045);d-=.0013*G(x,Y-.0605,.0026,.0052);d+=.0007*G(ax-.0048,Y-.0605,.0019,.0055);d-=.0042*G(x,Y-.0295,.0155,.0048);d+=.0072*(o.brada||1)*G(x,Y-.0115,.0145,.0105);
  // věk, únava a úsměv
  const R=(A,B,C,D,w)=>usek(ax,Y,A,B,C,D,w);let ry=0;const rl=(v,...e)=>{const h=R(...e);ry=max(ry,h*min(1,v*400));d-=v*h};rl(.0007+.0034*vek+.0012*S,.0195,.0735,.0335,.0465,.0026+.002*(1-vek));rl(.0006*(o.unava||0)+.0018*vek,.0175,.109,.035,.1045,.002);
  if(vek){d+=.002*vek*G(ax-.031,Y-.1085,.014,.0045);for(const[b,f]of[[.128,.137],[.121,.122],[.114,.107]])rl(.0015*vek,.0475,b,.064,f,.0016);rl(.0026*vek,.0062,.136,.0082,.153,.002);rl(.0022*vek,.0245,.044,.0305,.026,.002);for(let i=0;i<4;i++){const yy=.164+i*.0092+.0022*sin(x*70+i*2)+.0014*sin(x*150+i),h=exp(-(((Y-yy)/.0016)**2))*hl(.06,.03,ax);d-=.0013*vek*h;ry=max(ry,.5*vek*h)}for(let i=-3;i<4;i++)rl(.0009*vek,abs(i)*.0052,.0565,abs(i)*.0056,.0625,.0011)}
  d+=.0026*S*G(ax-.041,Y-.083,.015,.0125);
  // nesouměrnost a jemná nerovnost pleti
  d+=.0008*sg*G(ax-.035,Y-.08,.03,.05)+.00022*nah(x*1.7,Y*1.7)+.0005*vek*nah(x,Y);zz+=d*k;
  // obočí se zvedá
  y+=.0044*m.ob*G(ax-.028,Y-.141,.026,.013);
  // koutky úst
  const ko=G(ax-Wm,Y-YM,.0125,.0115);x+=sg*.0035*S*ko;y+=.0042*S*ko-.0006*S*G(x,Y-YM,.012,.01);zz-=.0025*S*ko;
  // čelist klesá, mezi rty se otevře dutina
  if(m.us||r){const v=abs(Y-YM)<.00075?cl((YM+.0006-Y)/.0012,0,1):Y<YM?1:0,vn=hl(Wm*.82,Wm*1.2,ax),bok=hl(YM+.028,YM-.018,Y),vah=mx(v*sqrt(max(0,1-(ax/Wm/1.02)**2))**.8+(Y<YM?(1-sqrt(max(0,1-(ax/Wm/1.02)**2))**.8)*hl(YM,YM-.014,Y):0),bok,vn)*hl(-.1,.55,c);y-=.0145*m.us*vah;zz-=.003*m.us*vah;if(abs(Y-YM)<.00075)zz-=(.0004+.0195*m.us)*sin(PI*cl((Y-YM+.00065)/.0013,0,1))*q**.5;x*=1-.05*m.us*G(ax-Wm,Y-YM,.012,.012)}
  if(r){r.ry=ry;r.q=q;r.hor=hor;r.dol=dol;r.c=c}return[x,y,zz]}};
// barva pleti
const barvaL=(o,f)=>{const Z=o.plet,LI=o.lic,KR=o.kru,RT=o.rtyB,r={},M0={us:0,sm:0,mr:0,ob:0};return(a,Y)=>{const[x,,z]=f(a,Y,M0,r),ax=abs(x);let c=Z;const pr=r.c>0?1:0;if(pr){c=m3(c,LI,.5*G(ax-.043,Y-.083,.019,.016)*(o.cer??1)+.46*G(x,Y-.078,.011,.011)+.16*G(x,Y-.01,.016,.01)+.2*G(ax-.07,Y-.11,.01,.03));c=m3(c,KR,.5*G(ax-.0305,Y-.1075,.0165,.0058)*(.6+.6*(o.unava||0))+.34*G(ax-.0175,Y-.1185,.006,.009)+.26*G(ax-.032,Y-.1295,.017,.006));
   // stín v koutech: pod nosem, pod rtem, dírky
   const st=.34*G(x,Y-.0655,.0105,.0032)+.16*G(x,Y-.0305,.014,.004)+.2*G(ax-.0165*(o.nosS||1),Y-.0735,.0024,.005);c=m3(c,[.30,.17,.14],st);const di=G(ax-.0064*(o.nosS||1),Y-.0672,.0029,.0017);c=m3(c,[.11,.05,.045],min(1,1.15*di));
   const ur=Y>=YM?hl(1.08,.86,(Y-YM)/(r.hor-YM+1e-5)):hl(1.1,.84,(YM-Y)/(YM-r.dol+1e-5));if(r.q>0)c=m3(c,m3(RT,RT.map(q=>q*(Y>YM?.82:1.08)),.8),ur*min(1,r.q*6)*.92);
   if(r.q>0)c=m3(c,[.20,.08,.075],.72*exp(-(((Y-YM)/.0015)**2))*min(1,r.q*4));if(abs(Y-YM)<.00075&&r.q>0){const t=(Y-YM)/.0002;c=t>.5&&t<2.5?[.30,.22,.18]:[.13,.045,.045]}c=m3(c,[.30,.17,.13],.5*r.ry*(o.vek||0));
   // pihy
   if(o.pihy){const n=nah(x*2.3+.7,Y*2.1+.2)*nah(x*3.1,Y*2.9+1.3);c=m3(c,[.60,.38,.27],o.pihy*hl(.28,.5,n)*(G(ax-.032,Y-.092,.028,.014)+G(x,Y-.095,.014,.014)))}
   if(o.strn)c=m3(c,[.34,.30,.28],o.strn*hl(.075,.045,Y+.35*max(0,.03-ax)*0)*hl(.0,.02,hypot(x,(Y-YM)*1.6)-.012))}
  c=m3(c,c.map(q=>q*.55),hl(.02,-.05,z)*.8);if(o.vek)c=m3(c,[.45,.32,.25],o.vek*.3*hl(.3,.8,nah(x*.5+2,Y*.5)*.5+.5));const t=.965+.05*nah(x*.9,Y*.9);return[c[0]*t,c[1]*t,c[2]*t]}};
// hlava: síť s mimikou. hu hustota 1 počítač, .5 telefon
export function hlavaL(o,hu=1){const S=new Sit(['us','sm','mr','ob']),f=tvarL(o),bar=barvaL(o,f),pl=o.plet,M0={us:0,sm:0,mr:0,ob:0};
 // řádky: hustě u očí, nosu a úst; u dutiny úst jich je sedm natěsno
 const Ys=[];{let y=-.016;const kr=.0019/hu;while(y<.2505){Ys.push(y);y+=(y>.034&&y<.074?.8:y<.03?1.5:y<.15?1.05:y<.185?1.9:3.1)*kr}const u=Ys.filter(y=>abs(y-YM)>.0011);for(let i=-3;i<=3;i++)u.push(YM+i*.0002);u.push(YM-.00095,YM+.00095,.251);u.sort((a,b)=>a-b);Ys.length=0;Ys.push(...u)}
 const uhl=u=>{const w=2*u-1;return sign(w)*abs(w)**1.45*PI},nu=round(150*hu);S.mriz(nu,Ys.length-1,(u,v,m)=>f(uhl(u),Ys[round(v*(Ys.length-1))],m,M0),(p,u,v)=>bar(uhl(u),Ys[round(v*(Ys.length-1))]),{znak:9,kolem:1});
 // tma za zuby
 S.mriz(14,8,(u,v)=>{const a=u*T2,b=v*PI;return[sin(b)*cos(a)*.0205,YM-.0055-cos(b)*.012,.0615+sin(b)*sin(a)*.0165]},()=>[.085,.028,.03],{kolem:1,ven:[0,YM,.0615]});
 // bod a barva tváře nad x, y
 const OB=o.muz?OBm:OBz,uh=(x,y)=>asin(cl(x/(tab(OB,y)[1]*(o.w||1)),-.985,.985)),nad=(x,y,m=M0)=>f(uh(x,y),y,m),bn=(x,y)=>bar(uh(x,y),y);
 // ---------- oči ----------
 const E={R:.0126,sx:.76,w:.0146*(o.oko||1),h:.0052*(o.otv||1),d:.0042*(o.otv||1),X:.0316*(o.w||1),Y:.1182},duh=o.duh||[.34,.42,.40],duh2=o.duh2||[.50,.52,.40],okoZ=[];
 for(const s of SV){const X=s*E.X,Y=E.Y+(s>0?.0004:-.0003),Z=nad(X,Y)[2]+.0044-E.R,ko=(x,y,q)=>Z+sqrt(max(0,q*q-(x*E.sx)**2-y*y));
  // koule: barvu duhovky počítá pohled()
  const nu=round(34*max(.6,hu)),nv=round(26*max(.6,hu)),K=(u,v)=>{const x=(u-.5)*2.2*E.w,y=(v-.5)*.0225;return[X+x,Y+y,ko(x,y,E.R)]};const z0=S.mriz(nu,nv,K,()=>[.6,.57,.52],{mat:'kost',lesk:.25});okoZ.push([z0,(nu+1)*(nv+1),X,Y,s]);
  // víčka: jedna plocha od okraje štěrbiny až do tváře; u jde kolem, v ven
  const vic=(u,v0,m)=>{const v=v0**1.45,a=-u*T2,ca=cos(a),sa=sin(a),H=mx(E.h-.0009*m.sm,-E.d*.72,m.mr),Dd=E.d-.0012*m.sm-.0004*m.mr,ya=sa>0?H*sa**.78*(1-.16*ca*s):-Dd*abs(sa)**1.15*(1+.16*ca*s),xi=E.w*ca,yi=ya+.0014*ca*s,xo=.0275*ca,yo=(sa>0?.0145:.0165)*sa,x=xi+(xo-xi)*v,y=yi+(yo-yi)*v,t=.0002+.0015*hl(0,.06,v),zl=ko(x,y,E.R+t),q=nad(X+x,Y+y,{us:0,sm:m.sm,mr:0,ob:0}),e=.0015,M=(zl-q[2])/e,zz=q[2]+e*(M>12?M:Math.log(1+exp(M)))*(1-hl(.7,1,v)),kr=sa>0?(.0017*exp(-(((v-.4)/.07)**2))-.0008*exp(-(((v-.25)/.1)**2)))*sa*(1-.85*m.mr):.0006*(o.unava||.4)*exp(-(((v-.45)/.11)**2))*-sa;return[X+x,Y+y+.0044*m.ob*G(abs(X+x)-.028,Y+y-.141,.026,.013)*hl(.3,1,v),zz-kr*(1-hl(.6,.95,v))+.0005*(1-hl(.5,.95,v))-.0003*hl(.9,1,v)]};
  S.mriz(round(48*max(.6,hu)),round(17*max(.6,hu)),vic,(p,u,v)=>{const sa=sin(-u*T2);let c=bn(p[0],p[1]);c=m3(c,o.vic,.5*(1-hl(.25,.8,v)));if(sa>0)c=m3(c,[.11,.07,.06],hl(.13,.03,v)*.92*hl(0,.25,sa)+.34*exp(-(((v**1.45-.4)/.09)**2))*sa);else c=m3(c,[.66,.40,.36],hl(.14,.04,v)*.6);return c},{znak:9,kolem:1});
  // slzný koutek a odlesk v oku
  S.mriz(6,4,(u,v)=>{const a=u*T2,r=v*.0021;return[X-s*(E.w*.93)+cos(a)*r,Y-.0011+sin(a)*r*.8,ko(E.w*.9,0,E.R)+.0012-.0006*v]},()=>[.62,.34,.31],{kolem:1,ven:[X,Y,-1]});S.mriz(8,2,(u,v)=>{const a=u*T2,r=v*.00085;return[X+.0021+cos(a)*r,Y+.0023+sin(a)*r,ko(.0021,.0023,E.R)+.0003]},()=>[1,1,.96,.55],{mat:'kost',kolem:1,ven:[X,Y,-1]});
  // řasy: zubatý pruh na horním víčku
  const ra=round(40*max(.6,hu)),pr=(d,hor)=>S.mriz(ra,1,(u,v,m)=>{const t=hor?.03+.46*u:.56+.4*u,i=round(u*ra),p=vic(1-t,.1,m),ca=cos(t*T2),L=d*(i%2?1:.72)*(.3+.7*hl(-.7,.7,ca*s)),dn=mx(1,-.7,hor?m.mr:0);return v?[p[0]+ca*L*.55,p[1]+(hor?.8:-.6)*L*dn,p[2]+L*.62]:[p[0],p[1],p[2]+.0002]},()=>o.ras||[.10,.065,.05],{mat:'srst',dva:1});if(o.rasy!==0){pr(.0052*(o.rasy||1),1);pr(.0026*(o.rasy||1),0)}
  // obočí: jednotlivé chloupky
  const nb=round((o.obN||95)*max(.45,hu)),vb=hu<.8?1.7:1;for(let i=0;i<nb;i++){const t=(i+.5)/nb,rn=abs(sin(i*12.9898)*43758.5453)%1,r2=abs(sin(i*78.233)*12543.123)%1,x=.0115+.0365*t,y=.1372+(o.obl??.0065)*sin(min(1,t*1.25)*PI*.62)-.0035*max(0,t-.6)*2.2+(rn-.5)*.0052*(1-.55*t)*(o.obS||1),L=(.0052+.003*r2)*(1-.25*t),c=m3(o.obB,o.obB.map(q=>q*.66),r2);S.mriz(2,1,(u,v,m)=>{const X=x+u*L*(.8+.2*t),Y2=y+u*L*(.62-1.05*t)+(v-.5)*.00085*vb*(1-.7*u),P=nad(s*X,Y2,m);return[P[0],P[1],P[2]+.0006+.0011*sin(u*PI*.8)*(o.obS||1)]},()=>c,{mat:'srst',dva:1})}}
 S.oko=g=>{let x0=9,y0=9;return(px,py)=>{px=cl(px,-1,1);py=cl(py,-1,1);if(abs(px-x0)+abs(py-y0)<.02)return;x0=px;y0=py;const P=g.attributes.position.array,B=g.attributes.color.array;for(const[z0,n,X,Y,s]of okoZ)for(let i=z0;i<z0+n;i++){const dx=P[i*3]-X,x=dx-px*.0042-s*-.0003,y=P[i*3+1]-Y-.0003-py*.0026,q=hypot(x,y)/.0059,a=atan2(y,x),st=.5+.5*hl(E.h+.0006,-.001,P[i*3+1]-Y);let c;if(q<.43)c=[.022,.018,.016];else if(q<1){c=m3(duh2,duh,hl(.5,.78,q)).map(v=>v*(.8+.26*sin(a*19)*sin(a*7+1)));c=m3(c,[.07,.07,.07],hl(.82,1,q))}else c=m3(m3([.74,.71,.66],[.66,.42,.37],hl(.55,1.05,abs(dx)/E.w)*.6),[.3,.3,.29],hl(1.12,1,q)*.5);for(let e=0;e<3;e++)B[i*4+e]=round(cl(c[e]*st,0,1)*255)}g.attributes.color.needsUpdate=true}};
 // ---------- uši a krk ----------
 if(o.usi!==0)for(const s of SV)S.mriz(20,9,(u,v)=>{const a=u*T2,r=v,w=.0135*(1-.18*sin(a)),x=cos(a)*r*w,y=sin(a)*r*.029*(sin(a)<0?.85:1),re=.0062*exp(-(((r-.86)/.13)**2))*hl(-1.1,-.3,sin(a))+.003*exp(-(((r-.52)/.13)**2))*hl(-.4,.3,sin(a))-.0042*exp(-((r/.34)**2))+.004*hl(-.5,-1,sin(a))*r;const zz=-.012-s*0+x*.9,o2=(1-r*r)*.002+re+.002;return[s*(.0762*(o.w||1)+o2+.012*hl(-.6,1,-x/w)*r),.107+y,zz]},(p,u,v)=>m3(m3(pl,o.lic,.35),[.30,.16,.13],.6*exp(-((v/.36)**2))+.35*exp(-(((v-.7)/.07)**2))),{znak:9,kolem:1,dva:1,ven:[0,.107,0]});
 if(o.krk!==0)S.mriz(round(40*hu)+8,round(14*hu)+4,(u,v)=>{const a=(2*u-1)*PI,y=-.125+.175*v,ob=o.krk||1,r=(.0455+.016*hl(-.06,-.125,y)+.004*hl(0,.05,y))*ob*(o.muz?1.16:1),x=sin(a)*r,b=abs(a),zi=.0036*exp(-(((b-.62-3.2*(y+.1))/.2)**2))*hl(.03,-.02,y)-.0035*g1(a,.2)*hl(-.07,-.1,y)+(o.muz?.004:.0012)*G(a,y+.03,.28,.011);return[x+sin(a)*zi,y,cos(a)*(r*.98+zi)-.03+.16*(y+.125)*-0+(y+.03)*.12]},(p,u,v)=>{const q=hl(.0,.05,p[1]);return m3(m3(pl,[.45,.27,.23],.24+.3*q*hl(-.03,.05,p[2])),pl.map(c=>c*.55),hl(.0,-.05,p[2])*.7)},{znak:9,kolem:1});
 o.nad=nad;return S.hotovo()}
// ---------- vlasy ----------
// bod na lebce ve směru d, o kolik výš
const STR=[0,.134,-.004],POL=[.0792,.1195,.0995],naLeb=(p,l)=>{const d=p.map((v,i)=>(v-STR[i])/POL[i]),q=hypot(...d)||1;return[STR[0]+d[0]/q*(POL[0]+l),STR[1]+d[1]/q*(POL[1]+l),STR[2]+d[2]/q*(POL[2]+l)]};
let sd=7;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,j=v=>(R()-.5)*v;
const barvy=(B,q)=>{const i=min(B.length-1,q*B.length|0);return B[i]};
// Nell: pěšinka uprostřed, vlasy volně stažené přes uši dozadu a spletené do copu přes levé rameno; kolem tváře uvolněné prameny
export function vlasyNell(o,hu=1){const S=new Sit([]),B=o.vlB,ze=hu<.8?2.1:1,n=round(1500*hu),b0=()=>barvy(B,R());
 // podklad, aby neprosvítala kůže
 const lin=t=>[[0,.2,.0765],[.030,.196,.0695],[.055,.181,.0525],[.071,.155,.030],[.0785,.13,.012],[.0825,.112,-.006],[.079,.085,-.032],[.062,.060,-.065],[.03,.045,-.086]].map(x=>x);
 const L=lin(),okr=t=>{const q=min(L.length-1.001,t*(L.length-1)),i=q|0,u=q-i;return[0,1,2].map(e=>mx(L[i][e],L[i+1][e],u))};
 for(const s of SV)S.mriz(26,12,(u,v)=>{const k=okr(s>0?u:1-u),fi=mx(.92,-2.0,s>0?u:1-u),t=[0,STR[1]+cos(fi)*.1195,STR[2]+sin(fi)*.0995],p=[mx(k[0],t[0],v),mx(k[1],t[1],v)+.05*sin(v*PI)*0,mx(k[2],t[2],v)];const q=naLeb(p,.0015+.0035*hl(0,.25,v));q[0]*=s;return q},(p,u,v)=>B[0].map(c=>c*(.5+.25*v)),{mat:'srst',dva:1,ven:STR});
 // hlavní hmota: od pěšinky přes spánek nad ucho a do týla
 const cop=[.034,.052,-.098];for(let i=0;i<n;i++){const s=i%2?1:-1,t=R()**1.15,f=mx(1.0,-1.1,t),l=.005+.0125*R()**1.3,vl=j(.005),p0=[.0012+.002*R(),STR[1]+cos(f)*.1195,STR[2]+sin(f)*.0995],a=min(1,t*1.5),p1=[mx(.034,.046,a),mx(.1965,.225,a)+j(.004),mx(.069,-.085,t)+j(.004)],p2=[mx(.0685,.064,a),mx(.162,.178,a)+j(.007),mx(.0395,-.095,t)+j(.005)],p3=[mx(.082,.058,hl(.5,1,t)),mx(.117,.112,a)-.02*t+j(.014),mx(.0,-.098,t)+j(.006)],p4=[.055+j(.01),.072+j(.012),-.07+j(.006)];
  const q=[naLeb(p0,.0022+.3*l),naLeb(p1,l*.9+.001),naLeb(p2,l+.0012),naLeb(p3,l+.003),naLeb(p4,l*.7+.002)].map(p=>[p[0]*s+vl*.3,p[1]+vl*.4,p[2]]);q.push([cop[0]+j(.02)-(s<0?.03:0)*.4,cop[1]-.012+j(.014),cop[2]+j(.01)]);const c=b0(),sv=.86+.3*R();S.vlas(q,.00135*ze,.0009*ze,c.map(x=>x*sv*.8),c.map(x=>x*sv),STR,round(11*max(.7,hu)))}
 // zátylek: od temene dolů ke copu
 for(let i=0;i<n*.55;i++){const s=R()<.5?-1:1,be=R()**.8*1.5,c=b0(),sv=.8+.35*R(),l=.0045+.006*R(),P=[];for(let e=0;e<=5;e++){const q=e/5,th=mx(.12+.5*R()*0,1.98,q),B2=be*(1-.75*q*q)*hl(-.15,.25,q);P.push(naLeb([STR[0]+s*sin(B2)*sin(th)*.08+j(.002),STR[1]+cos(th)*.119,STR[2]-cos(B2)*sin(th)*.1],l+j(.001)))}P.push([cop[0]+j(.02),cop[1]-.01,cop[2]]);S.vlas(P,.0014*ze,.001*ze,c.map(x=>x*sv*.8),c.map(x=>x*sv),STR,round(11*max(.7,hu)))}
 // uvolněné prameny kolem tváře
 for(const s of SV)for(let w=0;w<5;w++){const x0=.052+.006*w,y0=.186-.011*w,z0=.053-.008*w,dl=[.13,.10,.155,.085,.12][w]*(s>0?1:.9),fa=w*1.9+s;for(let i=0;i<round(9*max(.6,hu));i++){const d=j(.005),e=j(.005),c=b0(),sv=.95+.3*R();S.vlas([naLeb([x0+d,y0+e,z0],.004),[.0745+.003*w+d,y0-.035+e,z0-.006+j(.003)],[.081+.0018*w+.004*sin(fa)+d,y0-.035-dl*.35,z0-.008+.004*cos(fa)+e],[.0745+.006*sin(fa+1)+d*1.4,y0-.035-dl*.7,z0-.004+.006*sin(fa)],[.073+.011*sin(fa+2)+d*2,y0-.035-dl+e*3,z0-.002+.009*cos(fa+1)]].map(p=>[p[0]*s,p[1],p[2]]),.0011*ze,.0004*ze,c.map(x=>x*sv*.9),c.map(x=>x*sv*1.12),STR,10)}}
 // cop ze tří pramenů: každý se kříží s ostatními, přes rameno na prsa
 const osa=u=>[mx(.03,.098,hl(0,.42,u))-.022*hl(.5,1,u),.045-.335*u,mx(-.098,.072,hl(.02,.5,u))+.018*sin(u*3)],N=round(300*hu);for(let q=0;q<3;q++){const dr=(u,ro,be)=>{const c=osa(u),f=u*23+q*T2/3,A=.0135*(1-.35*u),x=A*sin(f),z=.0085*(1-.35*u)*sin(2*f),r=.0092*(1-.38*u);return[c[0]+x+cos(be)*r*ro,c[1]+sin(be)*r*ro*.4,c[2]+z+sin(be)*r*ro]};for(let i=0;i<N/3;i++){const be=i*2.399,ro=.9+.18*R(),c=b0(),sv=.75+.45*R(),P=[];const os=[];for(let e=0;e<=22;e++){P.push(dr(e/22*.97,ro,be+e*.05));os.push(dr(e/22*.97,0,0))}S.vlas(P,.0021*ze,.0015*ze,c.map(x=>x*sv*.9),c.map(x=>x*sv),os,round(66*max(.6,hu)))}
  S.mriz(40,6,(u,v)=>dr(v*0+u*.97,.82,-v*T2),()=>B[0].map(c=>c*.5),{mat:'srst'})}
 // stužka a střapec
 const ko=osa(.97);S.mriz(14,6,(u,v)=>{const a=u*T2,b=v*T2;return[ko[0]+sin(a)*(.0105+.004*cos(b)),ko[1]+.005*sin(b)*1.6,ko[2]+cos(a)*(.0105+.004*cos(b))]},()=>[.50,.24,.21],{mat:'latka',kolem:1,dva:1});for(let i=0;i<round(70*hu);i++){const a=R()*T2,r=.007*R(),c=b0();S.vlas([[ko[0]+sin(a)*r,ko[1],ko[2]+cos(a)*r],[ko[0]+sin(a)*r*2.1,ko[1]-.022,ko[2]+cos(a)*r*2],[ko[0]+sin(a)*r*1.5+j(.008),ko[1]-.045-.018*R(),ko[2]+cos(a)*r*1.4]],.0014*ze,.0004*ze,c.map(x=>x*.9),c,[ko[0],ko[1],ko[2]-.03],5)}return S.hotovo()}
// obecné vlasy a vous: seznam pramenů [body, šířka, barva, barva konce]
export function prameny(L,stred=STR){const S=new Sit([]);for(const[P,w,c,c2,n]of L)S.vlas(P,w,w*.35,c,c2||c,stred,n||6);return S.hotovo()}
// bod na povrchu tváře nad x, y; z: 0–1 kolem dokola podle úhlu
export const naTvari=o=>{const f=tvarL(o),OB=o.muz?OBm:OBz,M={us:0,sm:0,mr:0,ob:0};return{bod:(x,y)=>f(asin(cl(x/(tab(OB,y)[1]*(o.w||1)),-.985,.985)),y,M),uhel:(a,y)=>f(a,y,M)}};
// plnovous: vlasy rostou z čelisti a lícní hrany, ústa zůstanou volná. C barvy, l délka, hust počet
export function vous(o,C,{l=.1,hust=900,knir=1,hu=1,spic=.5,pred=0}={}){const{uhel,bod}=naTvari(o),L=[],ze=hu<.8?2:1;for(let i=0;i<hust*hu;i++){const t=(R()-.5)*2,at=abs(t),a=t*1.5,y=-.012+(.03+.06*at**1.6)*R()**.8;if(at<.36&&y>.022&&y<.06)continue;const p=uhel(a,y),q=l*(.5+.6*R())*(1-.5*at**1.4),nx=sin(a),nz=cos(a),f=R()*6.28,kr=.004+.004*R(),c=barvy(C,cl(R()+at*.3,0,.99)),v=.8+.4*R(),b=(u,ou)=>[p[0]*(1-spic*u*u)+nx*ou+kr*sin(f+u*7),p[1]-q*u,p[2]+nz*ou+pred*u*hl(0,.5,u)+kr*cos(f+u*7)*.6];L.push([[[p[0],p[1],p[2]-.001],b(.18,.008),b(.5,.0125),b(1,.01)],.0013*ze,c.map(x=>x*v*.85),c.map(x=>x*v),7])}
 if(knir)for(let i=0;i<hust*.3*hu;i++){const s=R()<.5?-1:1,t=R(),p=bod(s*(.002+.022*t),.0585-.006*t*t+j(.006)),q=.5+.7*R(),c=barvy(C,R()),v=.85+.35*R();L.push([[[p[0],p[1],p[2]-.001],[p[0]+s*.005*q,p[1]-.005*q,p[2]+.0055],[p[0]+s*(.012+.006*t)*q,p[1]-(.014+.008*t)*q,p[2]+.004-.004*t],[p[0]+s*(.016+.012*t)*q,p[1]-(.024+.018*t)*q,p[2]-.002-.006*t]],.0012*ze,c.map(x=>x*v*.85),c.map(x=>x*v),6])}
 return L}
// vlasy stažené dozadu, kot = výška uzlu
export function stazene(C,{hu=1,hust=900,od=.196,kot=.1,roz=.004}={}){const L=[],ze=hu<.8?2:1;for(let i=0;i<hust*hu;i++){const s=i%2?1:-1,t=R(),c=barvy(C,R()),v=.8+.4*R(),l=.003+.006*R(),P=[[mx(.0,.05,R())+.001,mx(od+.005,od+.05,t),mx(.07,-.04,t)],[mx(.05,.06,t),mx(od-.012,od+.01,t)+j(.006),mx(.045,-.05,t)],[.078,mx(.14,.15,t)+j(.012),mx(.012,-.05,t)],[.07,mx(.112,.125,t)+j(.012),-.05+j(.01)],[.03,kot+j(.02),-.1]].map(p=>{const q=naLeb(p,l);return[q[0]*s+j(roz),q[1]+j(roz),q[2]]});L.push([P,.0014*ze,c.map(x=>x*v*.8),c.map(x=>x*v),9])}return L}
// volné vlasy na ramena
export function volne(C,{hu=1,hust=700,od=1.2,l=.2}={}){const L=[],ze=hu<.8?2:1;for(let i=0;i<hust*hu;i++){const a=(R()<.5?-1:1)*mx(od,PI,R()),c=barvy(C,R()),v=.75+.45*R(),y=.2-.05*R(),q=l*(.7+.5*R()),b=(u,o)=>{const Y=y-q*u,p=naLeb([sin(a)*.1,max(.09,Y),cos(a)*.1],.005+o);return[p[0]+j(.003),Y,p[2]-.02*u*u*(cos(a)<0?1:0)]};L.push([[b(0,0),b(.35,.005),b(.7,.008),b(1,.01)],.0015*ze,c.map(x=>x*v*.8),c.map(x=>x*v),7])}return L}
// ---------- svršek Nell: svetr a pletený šál přehozený přes ramena ----------
export function salNell(hu=1){const S=new Sit([]),n=round(72*hu),VEN=[0,.15,-.02],ple=(C,k)=>(p,u,v)=>{const t=.82+.3*(.5+.5*sin(u*k*T2))*(.5+.5*sin(v*k*1.3*T2));return C.map(c=>c*t)};
 // svetr: hrudník, oblá ramena, stojáček
 const TR=[[-.06,.125,.095,0],[.04,.122,.098,.004],[.14,.13,.104,.008],[.23,.152,.098,.004],[.3,.168,.08,-.006],[.345,.155,.064,-.016],[.375,.1,.056,-.024],[.395,.062,.053,-.026],[.425,.055,.05,-.022]];
 S.mriz(n,30,(u,v)=>{const a=(2*u-1)*PI,y=-.06+.485*v,[,x,z,o]=tab(TR,y),f=1+.012*sin(y*210)+.012*sin(a*3+y*20);return[sin(a)*x*f,y,cos(a)*z*f+o]},ple([.50,.455,.385],36),{mat:'latka',kolem:1,ven:VEN});
 // šál: vzadu vysoko u krku, vpředu se cípy rozcházejí; roh vpravo visí níž
 const okr=v=>.17+.34*v**1.3;S.mriz(n,26,(u,v)=>{const a=okr(v)+(T2-2*okr(v))*u,ca=cos(a),sa=sin(a),pr=hl(.3,1,ca),sh=sin(min(1,v*1.55)*PI/2),pad=max(0,v-.42),x=.066+.142*sh+.028*pad,z=.064+.062*sh+.05*pad,sk=(.004+.014*v)*sin(a*9+4*v+1.4*sin(a*2))+.006*v*sin(a*17+2),y=.412-.02*v-.05*sh*abs(sa)**1.5-.34*pad**1.05*(1+.25*pr*(sa>0?1.3:.4))-.045*pr*v-.02*hl(.2,-.8,ca)*-1;return[sa*(x+sk),y,ca*(z+sk)-.03+.018*pr*v]},(p,u,v)=>{const t=.78+.34*(.5+.5*sin(u*150))*(.5+.5*sin(v*95)),q=.5+.5*hl(0,.15,v);return(v>.9&&v<.95?[.55,.47,.36]:[.33,.40,.375]).map(c=>c*t*q)},{mat:'latka',dva:1,ven:VEN});
 // stočený okraj u krku a třásně
 S.mriz(round(54*hu),8,(u,v)=>{const a=.13+(T2-.26)*u,b=v*T2,r=.0125*(.7+.3*sin(u*PI));return[sin(a)*(.0655+r*cos(b)),.413+r*sin(b)-.022*hl(.3,1,cos(a))+.004*sin(a*5),cos(a)*(.062+r*cos(b))-.03+.012*hl(.3,1,cos(a))]},(p,u,v)=>[.37,.445,.415].map(c=>c*(.8+.3*sin(u*120+v*6)**2)),{mat:'latka',kolem:0,ven:[0,.413,-.03],dva:1});return S.hotovo()}
export{naLeb,STR};
