// Vlasy, vousy a oblečení lidí ve dvoře: věci, které je dělají poznatelnými z dálky a zezadu. Skládá je dvurLide.js.
// Nejde to přes Kus: ten slučuje body po dvou milimetrech a prameny by se slily.
import{T}from'./jadro.js';
const{sin,cos,PI,abs,min,max,exp,hypot,sqrt,asin,round}=Math,T2=2*PI,SV=[-1,1],cl=(x,a,b)=>x<a?a:x>b?b:x,hl=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)},g1=(x,a)=>exp(-((x/a)**2)),mx=(a,b,t)=>a+(b-a)*t,m3=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const MAT={kost:1,latka:3,kuze:5,sklo:7,srst:10};
const cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
// tabulka hodnot podle výšky, hladce a bez vlnek
const tab=(M,y)=>{let i=0;while(i<M.length-2&&y>M[i+1][0])i++;const b=M[i],c=M[i+1],a=M[i-1]||b,d=M[i+2]||c,t=cl((y-b[0])/(c[0]-b[0]),0,1),h=c[0]-b[0];return b.map((_,k)=>{if(!k)return y;const s0=(c[k]-a[k])/(c[0]-a[0]||h)*h,s1=(d[k]-b[k])/(d[0]-b[0]||h)*h,q=t*t,r=q*t;return(2*r-3*q+1)*b[k]+(r-2*q+t)*s0+(3*q-2*r)*c[k]+(r-q)*s1})};
// ---------- stavba sítě ----------
// mřížka: f(u, v) bod, c(bod, u, v) barva. ven = střed, od kterého má plocha koukat ven, kolem = u se uzavírá, dva = kreslit z obou stran
class Sit{constructor(){this.P=[];this.N=[];this.B=[];this.A=[];this.I=[];this.n=0}
 mriz(nu,nv,f,c,{mat='kuze',kolem=0,dva=0,ven=0}={}){const z0=this.n,W=nv+1,p=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++)p.push(f(i/nu,j/nv));
  const n=p.map((_,q)=>{const i=q/W|0,j=q%W,a=p[(i>0?i-1:kolem?nu-1:0)*W+j],b=p[(i<nu?i+1:kolem?1:nu)*W+j],d=p[i*W+max(0,j-1)],e=p[i*W+min(nv,j+1)],ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=e[0]-d[0],vy=e[1]-d[1],vz=e[2]-d[2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx,l=hypot(x,y,z)||1;return[x/l,y/l,z/l]});
  let ob=1;if(ven){let z=0;p.forEach((b,i)=>z+=n[i][0]*(b[0]-ven[0])+n[i][1]*(b[1]-ven[1])+n[i][2]*(b[2]-ven[2]));if(z<0)ob=-1}
  p.forEach((b,q)=>{this.P.push(...b);this.N.push(ob*n[q][0],ob*n[q][1],ob*n[q][2]);this.B.push(...c(b,(q/W|0)/nu,q%W/nv));this.A.push(0,0,MAT[mat]*16,0)});
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=z0+i*W+j,b=a+1,d=a+W,e=d+1;if(ob>0||dva)this.I.push(a,d,e,a,e,b);if(ob<0||dva)this.I.push(a,e,d,a,b,e)}this.n+=(nu+1)*W}
 // pramen vlasů: stužka otočená ven od středu s, body P, barva podle délky
 vlas(P,w0,w1,c0,c1,s_=[0,.12,-.01],n=7,mat=10){const z0=this.n,L=P.length-1,b=[];let ot=0;for(let i=0;i<=n;i++){const t=i/n*L,q=min(L-1,t|0),u=t-q,a=P[max(0,q-1)],B=P[q],C=P[q+1],d=P[min(L,q+2)];b.push([0,1,2].map(e=>cr(a[e],B[e],C[e],d[e],u)))}
  for(let i=0;i<=n;i++){const s=s_[0].length?s_[min(s_.length-1,round(i/n*(s_.length-1)))]:s_,p=b[i],a=b[max(0,i-1)],e=b[min(n,i+1)],tx=e[0]-a[0],ty=e[1]-a[1],tz=e[2]-a[2];let nx=p[0]-s[0],ny=(p[1]-s[1])*.5,nz=p[2]-s[2];const wx=ny*tz-nz*ty,wy=nz*tx-nx*tz,wz=nx*ty-ny*tx,l=hypot(wx,wy,wz)||1,w=mx(w0,w1,i/n),sx=wx/l*w,sy=wy/l*w,sz=wz/l*w;nx=ty*wz-tz*wy;ny=tz*wx-tx*wz;nz=tx*wy-ty*wx;let m=hypot(nx,ny,nz)||1;if(nx*(p[0]-s[0])+ny*(p[1]-s[1])*.5+nz*(p[2]-s[2])<0){m=-m;ot=1}else ot=0;nx/=m;ny/=m;nz/=m;const c=m3(c0,c1,i/n);
   // stužka je oblá: kraje mají normálu vychýlenou do strany
   for(const q of SV){this.P.push(p[0]+q*sx,p[1]+q*sy,p[2]+q*sz);const X=nx+q*.6*wx/l,Y=ny+q*.6*wy/l,Z=nz+q*.6*wz/l,h=hypot(X,Y,Z);this.N.push(X/h,Y/h,Z/h);this.B.push(...c);this.A.push(0,0,mat*16,0)}
   if(i<n){const a=z0+i*2;if(ot)this.I.push(a,a+1,a+3,a,a+3,a+2);else this.I.push(a,a+3,a+1,a,a+2,a+3)}}this.n+=(n+1)*2}
 hotovo(){const g=new T.BufferGeometry,n=this.n,N=new Int8Array(n*4),B=new Uint8Array(n*4);for(let i=0;i<n;i++){for(let e=0;e<3;e++){N[i*4+e]=round(this.N[i*3+e]*126);B[i*4+e]=round(cl(this.B[i*3+e],0,1)*255)}B[i*4+3]=255}g.setAttribute('position',new T.BufferAttribute(new Float32Array(this.P),3));g.setAttribute('normal',new T.BufferAttribute(N,4,true));g.setAttribute('color',new T.BufferAttribute(B,4,true));g.setAttribute('ae',new T.BufferAttribute(new Uint8Array(this.A),4,true));g.setIndex(this.I);return g}}
// ---------- hlava bez rysů ----------
// Tvář tu schválně není: skládaná z tvarů zblízka nevydrží, proto ji kryje stín, pásek, závoj nebo záběr zezadu. Hlava drží jen obrys, uši, nos a krk.
// Řezy odspodu: [výška, šířka, předek, zadek]; brada y = 0, temeno .25, dopředu +z
const OB=[[-.016,.02,.049,.031],[-.006,.041,.068,.048],[.01,.0515,.0775,.061],[.03,.061,.082,.073],[.055,.068,.0845,.086],[.085,.074,.0863,.0945],[.115,.0765,.087,.0995],[.15,.0772,.0866,.1015],[.185,.075,.083,.0995],[.213,.0655,.071,.0885],[.235,.0465,.0495,.0625],[.248,.02,.021,.028],[.251,.002,.003,.003]];
const tvarL=o=>(a,y)=>{const[,w,p,z]=tab(OB,y),s=sin(a),c=cos(a),x=s*w*(o.w||1),ax=abs(x);let zz=c>0?c**.88*p:c*z;if(c>0)zz+=(.019*(o.nos||1)*g1(ax,.0095)*g1(y-.08,.017)+.006*g1(ax,.008)*g1(y-.105,.02)-.007*g1(ax-.031,.02)*g1(y-.12,.013)+.005*g1(y-.14,.008)*g1(ax-.03,.03)+.006*g1(ax,.016)*g1(y-.011,.011))*hl(0,.3,c);return[x,y,zz]};
export function hlavaL(o,hu=1){const S=new Sit,f=tvarL(o),C=o.plet,st=o.stin??0;S.mriz(round(44*hu)+12,round(26*hu)+8,(u,v)=>f((2*u-1)*PI,-.016+.267*v),p=>m3(C,C.map(c=>c*(1-st)),hl(.0,.05,p[2])),{kolem:1});
 for(const s of SV)S.mriz(12,5,(u,v)=>{const a=u*T2,x=cos(a)*v,y=sin(a)*v;return[s*(.0765*(o.w||1)+.002+.006*exp(-(((v-.85)/.2)**2))+.008*hl(.6,-1,x)*v),.107+y*.028,-.012+x*.0135]},(p,u,v)=>C.map(c=>c*(.6+.4*v)*(1-st*.6)),{kolem:1,dva:1,ven:[0,.107,0]});
 S.mriz(round(20*hu)+8,10,(u,v)=>{const a=(2*u-1)*PI,y=-.125+.175*v,r=(.0455+.016*hl(-.06,-.125,y)+.004*hl(0,.05,y))*(o.krk||1);return[sin(a)*r,y,cos(a)*r*.98-.03+(y+.03)*.12]},p=>C.map(c=>c*.72),{kolem:1});return S.hotovo()}
// ---------- vlasy ----------
// bod na lebce ve směru d, o kolik výš
const STR=[0,.134,-.004],POL=[.0792,.1195,.0995],naLeb=(p,l)=>{const d=p.map((v,i)=>(v-STR[i])/POL[i]),q=hypot(...d)||1;return[STR[0]+d[0]/q*(POL[0]+l),STR[1]+d[1]/q*(POL[1]+l),STR[2]+d[2]/q*(POL[2]+l)]};
let sd=7;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,j=v=>(R()-.5)*v;
const barvy=(B,q)=>{const i=min(B.length-1,q*B.length|0);return B[i]};
// Nell: pěšinka uprostřed, vlasy volně stažené přes uši dozadu a spletené do copu přes levé rameno; kolem tváře uvolněné prameny
export function vlasyNell(o,hu=1){const S=new Sit,B=o.vlB,ze=hu<.8?2.6:1.7,n=round(850*hu),b0=()=>barvy(B,R());
 // podklad, aby neprosvítala kůže
 const lin=t=>[[0,.2,.0765],[.030,.196,.0695],[.055,.181,.0525],[.071,.155,.030],[.0785,.13,.012],[.0825,.112,-.006],[.079,.085,-.032],[.062,.060,-.065],[.03,.045,-.086]].map(x=>x);
 const L=lin(),okr=t=>{const q=min(L.length-1.001,t*(L.length-1)),i=q|0,u=q-i;return[0,1,2].map(e=>mx(L[i][e],L[i+1][e],u))};
 for(const s of SV)S.mriz(26,12,(u,v)=>{const k=okr(s>0?u:1-u),fi=mx(.92,-2.0,s>0?u:1-u),t=[0,STR[1]+cos(fi)*.1195,STR[2]+sin(fi)*.0995],p=[mx(k[0],t[0],v),mx(k[1],t[1],v)+.05*sin(v*PI)*0,mx(k[2],t[2],v)];const q=naLeb(p,.0015+.0035*hl(0,.25,v));q[0]*=s;return q},(p,u,v)=>B[0].map(c=>c*(.5+.25*v)),{mat:'srst',dva:1,ven:STR});
 // hlavní hmota: od pěšinky přes spánek nad ucho a do týla
 const cop=[0,.05,-.1];for(let i=0;i<n;i++){const s=i%2?1:-1,t=R()**1.15,f=mx(1.0,-1.1,t),l=.005+.0125*R()**1.3,vl=j(.005),p0=[.0012+.002*R(),STR[1]+cos(f)*.1195,STR[2]+sin(f)*.0995],a=min(1,t*1.5),p1=[mx(.034,.046,a),mx(.1965,.225,a)+j(.004),mx(.069,-.085,t)+j(.004)],p2=[mx(.0685,.064,a),mx(.162,.178,a)+j(.007),mx(.0395,-.095,t)+j(.005)],p3=[mx(.082,.058,hl(.5,1,t)),mx(.117,.112,a)-.02*t+j(.014),mx(.0,-.098,t)+j(.006)],p4=[.055+j(.01),.072+j(.012),-.07+j(.006)];
  const q=[naLeb(p0,.0022+.3*l),naLeb(p1,l*.9+.001),naLeb(p2,l+.0012),naLeb(p3,l+.003),naLeb(p4,l*.7+.002)].map(p=>[p[0]*s+vl*.3,p[1]+vl*.4,p[2]]);q.push([cop[0]+j(.02),cop[1]-.012+j(.014),cop[2]+j(.01)]);const c=b0(),sv=.86+.3*R();S.vlas(q,.00135*ze,.0009*ze,c.map(x=>x*sv*.8),c.map(x=>x*sv),STR,round(11*max(.7,hu)))}
 // zátylek: od temene dolů ke copu
 for(let i=0;i<n*.55;i++){const s=R()<.5?-1:1,be=R()**.8*1.5,c=b0(),sv=.8+.35*R(),l=.0045+.006*R(),P=[];for(let e=0;e<=5;e++){const q=e/5,th=mx(.12+.5*R()*0,1.98,q),B2=be*(1-.75*q*q)*hl(-.15,.25,q);P.push(naLeb([STR[0]+s*sin(B2)*sin(th)*.08+j(.002),STR[1]+cos(th)*.119,STR[2]-cos(B2)*sin(th)*.1],l+j(.001)))}P.push([cop[0]+j(.02),cop[1]-.01,cop[2]]);S.vlas(P,.0014*ze,.001*ze,c.map(x=>x*sv*.8),c.map(x=>x*sv),STR,round(11*max(.7,hu)))}
 // uvolněné prameny kolem tváře
 for(const s of SV)for(let w=0;w<5;w++){const x0=.052+.006*w,y0=.186-.011*w,z0=.053-.008*w,dl=[.13,.10,.155,.085,.12][w]*(s>0?1:.9),fa=w*1.9+s;for(let i=0;i<round(9*max(.6,hu));i++){const d=j(.005),e=j(.005),c=b0(),sv=.95+.3*R();S.vlas([naLeb([x0+d,y0+e,z0],.004),[.0745+.003*w+d,y0-.035+e,z0-.006+j(.003)],[.081+.0018*w+.004*sin(fa)+d,y0-.035-dl*.35,z0-.008+.004*cos(fa)+e],[.0745+.006*sin(fa+1)+d*1.4,y0-.035-dl*.7,z0-.004+.006*sin(fa)],[.073+.011*sin(fa+2)+d*2,y0-.035-dl+e*3,z0-.002+.009*cos(fa+1)]].map(p=>[p[0]*s,p[1],p[2]]),.0011*ze,.0004*ze,c.map(x=>x*sv*.9),c.map(x=>x*sv*1.12),STR,10)}}
 // krátký cop ze tří pramenů přes levé rameno (podle dokumentace/nell)
 const osa=u=>[.012+.085*hl(0,.75,u),.055-.235*u,-.1-.012*sin(u*PI)+.055*hl(.35,1,u)],N=round(170*hu);for(let q=0;q<3;q++){const dr=(u,ro,be)=>{const c=osa(u),f=u*23+q*T2/3,A=.0135*(1-.35*u),x=A*sin(f),z=.0085*(1-.35*u)*sin(2*f),r=.0092*(1-.38*u);return[c[0]+x+cos(be)*r*ro,c[1]+sin(be)*r*ro*.4,c[2]+z+sin(be)*r*ro]};for(let i=0;i<N/3;i++){const be=i*2.399,ro=.9+.18*R(),c=b0(),sv=.75+.45*R(),P=[];const os=[];for(let e=0;e<=22;e++){P.push(dr(e/22*.97,ro,be+e*.05));os.push(dr(e/22*.97,0,0))}S.vlas(P,.0021*ze,.0015*ze,c.map(x=>x*sv*.9),c.map(x=>x*sv),os,round(66*max(.6,hu)))}
  S.mriz(40,6,(u,v)=>dr(v*0+u*.97,.82,-v*T2),()=>B[0].map(c=>c*.5),{mat:'srst'})}
 // stužka a střapec
 const ko=osa(.97);S.mriz(14,6,(u,v)=>{const a=u*T2,b=v*T2;return[ko[0]+sin(a)*(.0105+.004*cos(b)),ko[1]+.005*sin(b)*1.6,ko[2]+cos(a)*(.0105+.004*cos(b))]},()=>[.50,.24,.21],{mat:'latka',kolem:1,dva:1});for(let i=0;i<round(70*hu);i++){const a=R()*T2,r=.007*R(),c=b0();S.vlas([[ko[0]+sin(a)*r,ko[1],ko[2]+cos(a)*r],[ko[0]+sin(a)*r*2.1,ko[1]-.022,ko[2]+cos(a)*r*2],[ko[0]+sin(a)*r*1.5+j(.008),ko[1]-.045-.018*R(),ko[2]+cos(a)*r*1.4]],.0014*ze,.0004*ze,c.map(x=>x*.9),c,[ko[0],ko[1],ko[2]-.03],5)}return S.hotovo()}
// obecné vlasy a vous: seznam pramenů [body, šířka, barva, barva konce]
export function prameny(L,stred=STR){const S=new Sit;for(const[P,w,c,c2,n]of L)S.vlas(P,w,w*.35,c,c2||c,stred,n||6);return S.hotovo()}
export const naTvari=o=>{const f=tvarL(o);return{bod:(x,y)=>f(asin(cl(x/(tab(OB,y)[1]*(o.w||1)),-.985,.985)),y),uhel:f}};
// plnovous: vlasy rostou z čelisti a lícní hrany, ústa zůstanou volná. C barvy, l délka, hust počet
export function vous(o,C,{l=.1,hust=900,knir=1,hu=1,spic=.5,pred=0}={}){const{uhel,bod}=naTvari(o),L=[],ze=hu<.8?2:1;for(let i=0;i<hust*hu;i++){const t=(R()-.5)*2,at=abs(t),a=t*1.5,y=-.012+(.03+.06*at**1.6)*R()**.8;if(at<.36&&y>.022&&y<.06)continue;const p=uhel(a,y),q=l*(.5+.6*R())*(1-.5*at**1.4),nx=sin(a),nz=cos(a),f=R()*6.28,kr=.004+.004*R(),c=barvy(C,cl(R()+at*.3,0,.99)),v=.8+.4*R(),b=(u,ou)=>[p[0]*(1-spic*u*u)+nx*ou+kr*sin(f+u*7),p[1]-q*u,p[2]+nz*ou+pred*u*hl(0,.5,u)+kr*cos(f+u*7)*.6];L.push([[[p[0],p[1],p[2]-.001],b(.18,.008),b(.5,.0125),b(1,.01)],.0013*ze,c.map(x=>x*v*.85),c.map(x=>x*v),7])}
 if(knir)for(let i=0;i<hust*.3*hu;i++){const s=R()<.5?-1:1,t=R(),p=bod(s*(.002+.022*t),.0585-.006*t*t+j(.006)),q=.5+.7*R(),c=barvy(C,R()),v=.85+.35*R();L.push([[[p[0],p[1],p[2]-.001],[p[0]+s*.005*q,p[1]-.005*q,p[2]+.0055],[p[0]+s*(.012+.006*t)*q,p[1]-(.014+.008*t)*q,p[2]+.004-.004*t],[p[0]+s*(.016+.012*t)*q,p[1]-(.024+.018*t)*q,p[2]-.002-.006*t]],.0012*ze,c.map(x=>x*v*.85),c.map(x=>x*v),6])}
 return L}
// vlasy stažené dozadu, kot = výška uzlu
export function stazene(C,{hu=1,hust=900,od=.196,kot=.1,roz=.004}={}){const L=[],ze=hu<.8?2:1;for(let i=0;i<hust*hu;i++){const s=i%2?1:-1,t=R(),c=barvy(C,R()),v=.8+.4*R(),l=.003+.006*R(),P=[[mx(.0,.05,R())+.001,mx(od+.005,od+.05,t),mx(.07,-.04,t)],[mx(.05,.06,t),mx(od-.012,od+.01,t)+j(.006),mx(.045,-.05,t)],[.078,mx(.14,.15,t)+j(.012),mx(.012,-.05,t)],[.07,mx(.112,.125,t)+j(.012),-.05+j(.01)],[.03,kot+j(.02),-.1]].map(p=>{const q=naLeb(p,l);return[q[0]*s+j(roz),q[1]+j(roz),q[2]]});L.push([P,.0014*ze,c.map(x=>x*v*.8),c.map(x=>x*v),9])}return L}
// volné vlasy na ramena
export function volne(C,{hu=1,hust=700,od=1.2,l=.2}={}){const L=[],ze=hu<.8?2:1;for(let i=0;i<hust*hu;i++){const a=(R()<.5?-1:1)*mx(od,PI,R()),c=barvy(C,R()),v=.75+.45*R(),y=.2-.05*R(),q=l*(.7+.5*R()),b=(u,o)=>{const Y=y-q*u,p=naLeb([sin(a)*.1,max(.09,Y),cos(a)*.1],.005+o);return[p[0]+j(.003),Y,p[2]-.02*u*u*(cos(a)<0?1:0)]};L.push([[b(0,0),b(.35,.005),b(.7,.008),b(1,.01)],.0015*ze,c.map(x=>x*v*.8),c.map(x=>x*v),7])}return L}
// ---------- svršek Nell: svetr a pletený šál přehozený přes ramena ----------
export function salNell(hu=1){const S=new Sit,n=round(72*hu),VEN=[0,.15,-.02],ple=(C,k)=>(p,u,v)=>{const t=.82+.3*(.5+.5*sin(u*k*T2))*(.5+.5*sin(v*k*1.3*T2));return C.map(c=>c*t)};
 // svetr: hrudník, oblá ramena, stojáček
 const TR=[[-.06,.125,.095,0],[.04,.122,.098,.004],[.14,.13,.104,.008],[.23,.152,.098,.004],[.3,.168,.08,-.006],[.345,.155,.064,-.016],[.375,.1,.056,-.024],[.395,.062,.053,-.026],[.425,.055,.05,-.022]];
 S.mriz(n,30,(u,v)=>{const a=(2*u-1)*PI,y=-.06+.485*v,[,x,z,o]=tab(TR,y),f=1+.012*sin(y*210)+.012*sin(a*3+y*20);return[sin(a)*x*f,y,cos(a)*z*f+o]},ple([.50,.455,.385],36),{mat:'latka',kolem:1,ven:VEN});
 // šál: vzadu vysoko u krku, vpředu se cípy rozcházejí; roh vpravo visí níž
 const okr=v=>.17+.34*v**1.3;S.mriz(n,26,(u,v)=>{const a=okr(v)+(T2-2*okr(v))*u,ca=cos(a),sa=sin(a),pr=hl(.3,1,ca),sh=sin(min(1,v*1.55)*PI/2),pad=max(0,v-.42),x=.066+.142*sh+.028*pad,z=.064+.062*sh+.05*pad,sk=(.004+.014*v)*sin(a*9+4*v+1.4*sin(a*2))+.006*v*sin(a*17+2),y=.412-.02*v-.05*sh*abs(sa)**1.5-.34*pad**1.05*(1+.25*pr*(sa>0?1.3:.4))-.045*pr*v-.02*hl(.2,-.8,ca)*-1;return[sa*(x+sk),y,ca*(z+sk)-.03+.018*pr*v]},(p,u,v)=>{const t=.78+.34*(.5+.5*sin(u*150))*(.5+.5*sin(v*95)),q=.5+.5*hl(0,.15,v);return(v>.9&&v<.95?[.55,.47,.36]:[.33,.40,.375]).map(c=>c*t*q)},{mat:'latka',dva:1,ven:VEN});
 // stočený okraj u krku a třásně
 S.mriz(round(54*hu),8,(u,v)=>{const a=.13+(T2-.26)*u,b=v*T2,r=.0125*(.7+.3*sin(u*PI));return[sin(a)*(.0655+r*cos(b)),.413+r*sin(b)-.022*hl(.3,1,cos(a))+.004*sin(a*5),cos(a)*(.062+r*cos(b))-.03+.012*hl(.3,1,cos(a))]},(p,u,v)=>[.37,.445,.415].map(c=>c*(.8+.3*sin(u*120+v*6)**2)),{mat:'latka',kolem:0,ven:[0,.413,-.03],dva:1});return S.hotovo()}
// kabát na cestu k brance: svěšená ramena, ruce v kapsách, pásek utažený na hubeném pase, zvednutý límec. Počátek je u nohou.
export function kabatNell(hu=1){const S=new Sit,n=round(64*hu),VEN=[0,.8,0],M=[.205,.225,.30],lat=(k=1)=>(p,u,v)=>{const t=(.78+.2*(.5+.5*sin(u*50*T2)))*k*(.72+.28*hl(.1,.5,p[1]));return M.map(c=>c*t)};
 const TR=[[.1,.272,.232,.02],[.35,.245,.208,.012],[.6,.178,.15,.006],[.82,.142,.115,.004],[.93,.118,.092,.004],[1.02,.122,.096,.0],[1.14,.142,.1,-.006],[1.25,.166,.092,-.016],[1.31,.165,.074,-.026],[1.345,.115,.063,-.032],[1.37,.066,.056,-.034]];
 S.mriz(n,34,(u,v)=>{const a=(2*u-1)*PI,y=.1+1.27*v,[,x,z,o]=tab(TR,y),sk=hl(.9,.15,y)*(.018*sin(a*7+y*3)+.01*sin(a*12+2))+.004*sin(y*60+a*3)*g1(y-.95,.08),ce=.012*g1(a,.05)*hl(1.3,1.1,y);return[sin(a)*(x+sk),y+.012*sin(a*5)*(1-v)**6,cos(a)*(z+sk)+o+ce]},lat(),{mat:'latka',kolem:1,ven:VEN});
 // pásek, kapsy, límec
 S.mriz(n,4,(u,v)=>{const a=(2*u-1)*PI,y=.915+.045*v,[,x,z,o]=tab(TR,y),r=.006+.004*sin(v*PI);return[sin(a)*(x+r),y-.02*cos(a)*.5,cos(a)*(z+r)+o]},()=>[.20,.225,.26],{mat:'latka',kolem:1,ven:VEN});
 S.mriz(round(44*hu),7,(u,v)=>{const a=.3+(T2-.6)*u,r=.062+.02*v+.01*sin(v*PI);return[sin(a)*r*1.06,1.345+.115*v-.03*hl(.2,1,cos(a)),cos(a)*r*.95-.034]},lat(.9),{mat:'latka',dva:1,ven:[0,1.38,-.034]});
 // šál přes kabát: vzadu špička do pasu, vpředu rozhrnutý
 S.mriz(round(60*hu),16,(u,v)=>{const a=.42+(T2-.84)*u,c=cos(a),z=sin(min(1,v*1.7)*PI/2),pad=max(0,v-.4)/.6,sp=hl(.25,-1,c)**2*(1-.75*abs(sin(a))),sk=(.004+.006*v)*sin(a*10+v*4);return[sin(a)*(.07+.125*z+.028*pad+sk),1.395-.075*z*abs(sin(a))-.03*v-pad*(.17+.2*sp),c*(.064+.046*z+.03*pad+sk)-.034]},(p,u,v)=>{const t=.74+.4*(.5+.5*sin(u*130))*(.5+.5*sin(v*70));return[.37,.385,.345].map(q=>q*t)},{mat:'latka',dva:1,ven:[0,1.2,-.03]});
 // rukávy: od svěšeného ramene k bokům, ruce v kapsách
 for(const s of SV){const B=[[.145,1.3,-.022],[.2,1.18,-.03],[.215,1.03,-.02],[.198,.9,.03],[.15,.835,.085]],os=u=>{const t=u*4,i=min(3,t|0),k=t-i,a=B[max(0,i-1)],b=B[i],c=B[i+1],d=B[min(4,i+2)];return[0,1,2].map(e=>cr(a[e],b[e],c[e],d[e],k))};S.mriz(18,round(12*hu)+4,(u,v)=>{const p=os(u),a=v*T2,r=(.056-.016*u)*(1+.06*sin(u*26+a))*(u<.06?.75+4*u:1);return[s*(p[0]+cos(a)*r),p[1]+sin(a)*r*.55*hl(.3,1,u),p[2]+sin(a)*r]},lat(),{mat:'latka',dva:1,ven:[s*.18,1.05,0]})}
 return S.hotovo()}

