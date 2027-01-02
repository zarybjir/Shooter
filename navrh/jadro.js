import{vyska}from'./podzemi.js';
// Vykreslovací jádro: skládání modelů, materiály se skutečným leskem, stínová mapa měsíce a hromadné kreslení.
// Barvy v kódu jsou zadané jako na obrazovce, světlo se počítá lineárně a zpátky je převede až post.js.
import * as T from './lib/three.module.min.js';
T.ColorManagement.enabled=false;export{T};
const V=(x,y,z)=>new T.Vector3(x,y,z),M=new T.Matrix4,Q=new T.Quaternion,E=new T.Euler,HC=new T.Color,H={h:0,s:0,l:0};
// materiály: 0 kámen, 1 kost, 2 kov, 3 látka, 4 dřevo, 5 kůže, 6 rostlina, 7 sklo a led. Neurčený se pozná podle barvy a lesku.
const MATY={kamen:0,kost:1,kov:2,latka:3,drevo:4,kuze:5,rostl:6,sklo:7,zdivo:8,strecha:9,srst:10,hlina:11},cc=new Map;
const barva=(c,k,z,m,v)=>{const kl=c+'|'+(k||0)+'|'+(z||0)+'|'+m+'|'+v;let o=cc.get(kl);if(o)return o;HC.set(c).getHSL(H);let{h,s,l}=H;const hd=h*360;if(m==null)m=k>=.6?2:l>.66&&s<.75&&hd>25&&hd<62?1:s>.2&&l<.5&&hd>8&&hd<38?4:s>.25&&hd>75&&hd<175&&v!=0?6:v;
 // ponurá gotika: běžné povrchy ztratí sytost, svítící si barvu nechají
 if(!(z>.45)){s*=[.3,.42,hd>24&&hd<58?.62:.3,.6,.62,.62,.62,.6,.3,.3,.62,.62][m];l=m==1?.2+l*.52:m==2?.1+l*.6:m==0||m==8||m==9?.06+l*.62:l*.74+.02}else{s*=.92}HC.setHSL(h,Math.min(1,s),Math.min(1,l));o={r:Math.round(HC.r*255),g:Math.round(HC.g*255),b:Math.round(HC.b*255),k:Math.round(Math.min(1,k||0)*255),z:Math.round(Math.min(1,z||0)*255),m};cc.set(kl,o);return o};
const AM=[.022,.007,.002,.012,.006,.008,.02,.004,0,.01,.012,.006];
const hs=(x,y,z)=>{let n=x*374761393+y*668265263+z*2147483647|0;n=(n^n>>>13)*1274126177|0;return((n^n>>>16)>>>0)/4294967295},sum3=(x,y,z)=>{const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z);x-=X;y-=Y;z-=Z;x=x*x*(3-2*x);y=y*y*(3-2*y);z=z*z*(3-2*z);const l=(a,b,t)=>a+(b-a)*t;return l(l(l(hs(X,Y,Z),hs(X+1,Y,Z),x),l(hs(X,Y+1,Z),hs(X+1,Y+1,Z),x),y),l(l(hs(X,Y,Z+1),hs(X+1,Y,Z+1),x),l(hs(X,Y+1,Z+1),hs(X+1,Y+1,Z+1),x),y),z)-.5};
// zkosený kvádr: velké plochy zůstanou rovné, hrany chytají světlo
const zkos=(x,y,z,t,tz)=>{const r=Math.min(.035,Math.min(x,y,z)*.32),f=[],b=[];for(const s of[-1,1])for(const u of[-1,1])for(const w of[-1,1]){const k=[s*x,u*y,w*z],i=[s*(x-r),u*(y-r),w*(z-r)],sc=p=>u>0?[p[0]*t,p[1],p[2]*tz]:p;b.push([sc([k[0],i[1],i[2]]),sc([i[0],k[1],i[2]]),sc([i[0],i[1],k[2]])])}
 const I=(s,u,w)=>(s>0?4:0)+(u>0?2:0)+(w>0?1:0),q=(a,b,c,d)=>f.push(a,b,c,a,c,d),S=[[-1,-1],[1,-1],[1,1],[-1,1]];
 for(const s of[-1,1]){const o=s>0?S:[...S].reverse();q(...o.map(([a,c])=>b[I(s,a,c)][0]));q(...[...o].reverse().map(([a,c])=>b[I(a,s,c)][1]));q(...o.map(([a,c])=>b[I(a,c,s)][2]))}
 for(const a of[-1,1])for(const c of[-1,1]){const hr=(A,B,n1,n2,ot)=>{const l=[b[A][n1],b[B][n1],b[B][n2],b[A][n2]];q(...(ot>0?l:l.reverse()))};hr(I(-1,a,c),I(1,a,c),1,2,a*c);hr(I(a,-1,c),I(a,1,c),2,0,a*c);hr(I(a,c,-1),I(a,c,1),0,1,a*c)}
 for(const s of[-1,1])for(const u of[-1,1])for(const w of[-1,1]){const p=b[I(s,u,w)];s*u*w>0?f.push(p[0],p[1],p[2]):f.push(p[0],p[2],p[1])}
 return new Float32Array(f.flat())};
// hledání stejných bodů při skládání dílů: otevřená tabulka nad číselným klíčem, několikrát rychlejší než Map (start hry jich dělá miliony)
let hK=new Float64Array(0),hV=new Int32Array(0),hM=0;
const hZacni=n=>{let v=1024;while(v<n*2)v*=2;if(hK.length<v){hK=new Float64Array(v);hV=new Int32Array(v)}hM=v-1;hV.fill(-1,0,v)};
// vrátí uloženou hodnotu klíče, nebo uloží novou a vrátí -1
const hDej=(k,a,v)=>{let i=a&hM;for(;;){const w=hV[i];if(w<0){hV[i]=v;hK[i]=k;return-1}if(hK[i]===k)return w;i=i+1&hM}};
const hMic=(a,b)=>{a=Math.imul(a,73856093)^Math.imul(b,19349663);a^=a>>>15;a=Math.imul(a,1274126177);return a^a>>>13};
export class Kus{ // skládá díl; k = lesk kovu, z = záře. mat() určí materiál dalších částí, dokud se nezmění
 constructor(o={}){this.s=[];this.mt=null;this.v=o.v??3;this.hu=o.hu??1}
 mat(m){this.mt=typeof m=='string'?MATY[m]:m;return this}
 add(g,c,p,r,s=1,k=0,z=0){p=p||[0,0,0];r=r||[0,0,0];if(typeof s=='number')s=[s,s,s];let P;if(g instanceof Float32Array)P=g;else{g=g.index?g.toNonIndexed():g;P=g.attributes.position.array}M.compose(V(...p),Q.setFromEuler(E.set(...r)),V(...s));const a=M.elements,n=P.length/3,O=new Float32Array(n*3);for(let i=0;i<n;i++){const x=P[i*3],y=P[i*3+1],q=P[i*3+2];O[i*3]=a[0]*x+a[4]*y+a[8]*q+a[12];O[i*3+1]=a[1]*x+a[5]*y+a[9]*q+a[13];O[i*3+2]=a[2]*x+a[6]*y+a[10]*q+a[14]}
  if(typeof c=='function')c=c.bod?'#9c7d63':c(p[0],p[1],p[2]);this.s.push([O,barva(c,k,z,this.mt,this.v),this.znak||0]);return this}
 b(c,p,s,r,k,z,d=7){const q=this.hu;return this.add(new T.SphereGeometry(1,Math.max(5,Math.round((d+3)*1.5*q)),Math.max(3,Math.round((d+1)*1.25*q))),c,p,r,s,k,z)}
 c(c,a,b,h,p,r,k,z,d=8){return this.add(new T.CylinderGeometry(a,b,h,d<=4&&Math.max(a,b)>.12?d:Math.max(7,Math.round(d*1.7*this.hu)),1),c,p,r,1,k,z)}
 q(c,p,s,r,k,z,t=1,tz=t){return this.add(zkos(s[0]??s,s[1]??s,s[2]??s,t,tz),c,p,r,1,k,z)} // hranol, t = zúžení nahoře
 t(c,R,r,p,rr,a=6.2832,k,z,d=10){return this.add(new T.TorusGeometry(R,r,Math.max(5,Math.round(7*this.hu)),Math.max(10,Math.round(d*1.5*this.hu)),a),c,p,rr,1,k,z)}
 e(c,b,h,p,r,s,k,z){const sh=new T.Shape;b.forEach((q,i)=>sh[i?'lineTo':'moveTo'](...q));sh.closePath();const w=Math.min(.014,h*.28);return this.add(new T.ExtrudeGeometry(sh,{depth:h-2*w,bevelEnabled:true,bevelThickness:w,bevelSize:w*.8,bevelOffset:-w*.8,bevelSegments:1}).translate(0,0,w),c,p,r,s,k,z)}
 h(c,pts,r0,r1,k,z,n=8,d=5){n=Math.round(n*(this.hu>.8?1.3:1));d=Math.max(6,Math.round(d*1.6*this.hu));const cu=new T.CatmullRomCurve3(pts.map(a=>V(...a))),f=cu.computeFrenetFrames(n),P=[],I=[];for(let i=0;i<=n;i++){const o=cu.getPointAt(i/n),R=r0+(r1-r0)*i/n;for(let j=0;j<=d;j++){const a=j/d*6.2832,x=f.normals[i],y=f.binormals[i];P.push(o.x+(x.x*Math.cos(a)+y.x*Math.sin(a))*R,o.y+(x.y*Math.cos(a)+y.y*Math.sin(a))*R,o.z+(x.z*Math.cos(a)+y.z*Math.sin(a))*R);if(i<n&&j<d){const q=i*(d+1)+j;I.push(q,q+1,q+d+1,q+1,q+d+2,q+d+1)}}}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);return this.add(g,c,0,0,1,k,z)}
 // plynulé otáčené těleso z profilu [[r,y],…]: kápě, sukně, lebky
 o(c,pr,p,r,s,k,z,d=16,a0=0,a1=6.2832){return this.add(new T.LatheGeometry(new T.CatmullRomCurve3(pr.map(([x,y])=>V(x,y,0))).getPoints(Math.max(6,Math.round(pr.length*2.6*this.hu))).map(q=>new T.Vector2(Math.max(0,q.x),q.y)),Math.max(8,Math.round(d*this.hu)),a0,a1-a0),c,p,r,s,k,z)}
 // nepravidelný kámen nebo hrouda
 r(c,p,s,r,k,z,d=1,am=.34){const g=new T.IcosahedronGeometry(1,d),a=g.attributes.position.array,q=(p?p[0]*7.3+p[2]*3.1+p[1]*5.7:0)+this.s.length;for(let i=0;i<a.length;i+=3){const f=1+am*2*sum3(a[i]*1.3+q,a[i+1]*1.3,a[i+2]*1.3+q*.7);a[i]*=f;a[i+1]*=f;a[i+2]*=f}return this.add(a,c,p,r,s,k,z)}
 // chomáč listů: n lístků na místech, která vrací f()
 l(C,n,f,v=.09){for(let i=0;i<n;i++){const[x,y,z,s=1]=f(i),a=Math.random()*6.28,b=Math.random()*1.4-.3,w=v*s*(.7+Math.random()*.6);this.add(new Float32Array([-w*.55,0,0,0,0,w,w*.55,0,0,-w*.55,0,0,w*.55,0,0,0,-.2*w,-w]),C[i%C.length],[x,y,z],[b,a,Math.random()-.5])}return this}
 // plocha z funkce f(u,v), 0–1: látka, kápě, křídla
 pl(c,f,nu,nv,k,z){const P=[],b=[];nu=Math.max(2,Math.round(nu*this.hu));nv=Math.max(1,Math.round(nv*this.hu));for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++)b.push(f(i/nu,j/nv));for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=b[i*(nv+1)+j],q=b[i*(nv+1)+j+1],w=b[(i+1)*(nv+1)+j],e=b[(i+1)*(nv+1)+j+1];P.push(...a,...q,...e,...a,...e,...w)}return this.add(new Float32Array(P),c,0,0,1,k,z)}
 // hladký kvádr bez zkosení, na sebe navazující stěny
 kv(c,p,s,r,k,z){return this.add(new T.BoxGeometry(2*s[0],2*s[1],2*s[2]),c,p,r,1,k,z)}
 hotovo(){let n=0;for(const a of this.s)n+=a[0].length/3;const P=new Float32Array(n*3),pt=new Uint16Array(n),id=new Uint32Array(n),X=new Float64Array(n*3);hZacni(n);let o=0;
  this.s.forEach(([a],j)=>{P.set(a,o*3);pt.fill(j,o,o+a.length/3);o+=a.length/3});let np=0;for(let i=0;i<n;i++){const x=Math.round(P[i*3]*500)+32768,y=Math.round(P[i*3+1]*500)+32768,z=Math.round(P[i*3+2]*500)+32768,k=(x*65536+y)*65536+z;let q=hDej(k,hMic(x*65536+y|0,z),np);if(q<0){q=np++;X[q*3]=P[i*3];X[q*3+1]=P[i*3+1];X[q*3+2]=P[i*3+2]}id[i]=q}
  // drobná nerovnost povrchu podle materiálu a velikosti části
  const am=this.s.map(([a,b])=>{let mi=[1e9,1e9,1e9],ma=[-1e9,-1e9,-1e9];for(let i=0;i<a.length;i++){const q=i%3;mi[q]=Math.min(mi[q],a[i]);ma[q]=Math.max(ma[q],a[i])}return Math.min(AM[b.m],.09*Math.min(ma[0]-mi[0],ma[1]-mi[1],ma[2]-mi[2]))}),pd=new Float32Array(np);for(let i=0;i<n;i++)pd[id[i]]=Math.max(pd[id[i]],am[pt[i]]);
  for(let i=0;i<np;i++){const a=pd[i],f=a>.015?3.1:9;if(a<.0008)continue;const x=X[i*3],y=X[i*3+1],z=X[i*3+2];X[i*3]+=sum3(x*f,y*f,z*f+7)*a*2;X[i*3+1]+=sum3(x*f+31,y*f,z*f)*a*1.6;X[i*3+2]+=sum3(x*f,y*f+17,z*f)*a*2}
  // normály: hladké přes tupé hrany, ostré přes hrany nad 48°
  const nt=n/3,F=new Float32Array(nt*3),FL=new Float64Array(nt),poc=new Uint32Array(np+1);for(let t=0;t<nt;t++){const a=id[t*3]*3,b=id[t*3+1]*3,c=id[t*3+2]*3,ux=X[b]-X[a],uy=X[b+1]-X[a+1],uz=X[b+2]-X[a+2],vx=X[c]-X[a],vy=X[c+1]-X[a+1],vz=X[c+2]-X[a+2];F[t*3]=uy*vz-uz*vy;F[t*3+1]=uz*vx-ux*vz;F[t*3+2]=ux*vy-uy*vx;FL[t]=Math.sqrt(F[t*3]*F[t*3]+F[t*3+1]*F[t*3+1]+F[t*3+2]*F[t*3+2]);for(let j=0;j<3;j++)poc[id[t*3+j]+1]++}for(let i=0;i<np;i++)poc[i+1]+=poc[i];const sez=new Uint32Array(n),uk=poc.slice();for(let i=0;i<n;i++)sez[uk[id[i]]++]=i/3|0;
  hZacni(n);const I=new Uint32Array(n),oP=new Float32Array(n*3),oN=new Int8Array(n*4),oC=new Uint8Array(n*4),oA=new Uint8Array(n*4);let nv=0,ni=0;for(let t=0;t<nt;t++){const fx=F[t*3],fy=F[t*3+1],fz=F[t*3+2],l=FL[t];if(l<1e-9)continue;for(let j=0;j<3;j++){const i=t*3+j,q=id[i];let x=0,y=0,z=0;for(let e=poc[q];e<poc[q+1];e++){const g=sez[e]*3,gl=FL[sez[e]];if(gl>1e-9&&(F[g]*fx+F[g+1]*fy+F[g+2]*fz)>.67*l*gl){x+=F[g];y+=F[g+1];z+=F[g+2]}}const m=Math.sqrt(x*x+y*y+z*z)||1;x=Math.round(x/m*126);y=Math.round(y/m*126);z=Math.round(z/m*126);const k=(q*4096+pt[i])*262144+((x+128>>2)*4096+(y+128>>2)*64+(z+128>>2));let w=hDej(k,hMic(q*4096+pt[i]|0,((x+128>>2)*4096+(y+128>>2)*64+(z+128>>2))),nv);if(w<0){w=nv++;const b=this.s[pt[i]][1];const u=w*3,c=w*4;oP[u]=X[q*3];oP[u+1]=X[q*3+1];oP[u+2]=X[q*3+2];oN[c]=x;oN[c+1]=y;oN[c+2]=z;oC[c]=b.r;oC[c+1]=b.g;oC[c+2]=b.b;oC[c+3]=255;oA[c]=b.k;oA[c+1]=b.z;oA[c+2]=b.m*16;oA[c+3]=this.s[pt[i]][2]}I[ni++]=w}}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(oP.slice(0,nv*3),3));g.setAttribute('normal',new T.BufferAttribute(oN.slice(0,nv*4),4,true));g.setAttribute('color',new T.BufferAttribute(oC.slice(0,nv*4),4,true));g.setAttribute('ae',new T.BufferAttribute(oA.slice(0,nv*4),4,true));g.setIndex(new T.BufferAttribute(nv<65536?new Uint16Array(I.subarray(0,ni)):I.slice(0,ni),1));this.s=null;return g}
}
// ---------- světlo a materiály ----------
// uSv = světelná mapa okolí kamery (viz Svetla), díky ní může svítit každá střela a každá svíčka
import {hmota,vzor} from './atlas.js';
// Osy textury od levého horního rohu. Zbytek hry může startovat během dekódování.
function obrazek(url){
 const t=new T.TextureLoader().load(url);t.flipY=false;t.anisotropy=4;return t;
}
export const U={uLev:{value:0},uPrizemi:{value:0},uHmota:{value:obrazek(hmota)},uVzor:{value:obrazek(vzor)},uKey:{value:V(-.46,.48,-.77).normalize()},uKeyC:{value:new T.Color('#fff')},uAmb:{value:new T.Color('#334')},uInk:{value:new T.Color('#07071c')},uRimC:{value:new T.Color('#f43')},uSv:{value:null},uSvR:{value:new T.Vector4(0,0,1,1)},uDet:{value:null},uD:{value:null},uSt:{value:null},uStM:{value:new T.Matrix4},uStP:{value:1/2048},uPx:{value:1},uCas:{value:0},uBoure:{value:new T.Vector3},uMl:{value:new T.Vector4(0,0,0,0)},uHl:{value:null},uKeyT:{value:new T.Vector3(.8,1.3,1.95)},uPosv:{value:new T.Vector2(0,0)},uJam:{value:Array.from({length:8},()=>new T.Vector2)},uJamN:{value:0},uVid:{value:null},uVidZ:{value:0}};
export const LIT=`precision highp sampler2DShadow;uniform float uLev,uVidZ;uniform sampler2D uSv,uDet,uHmota,uVzor,uVid;
 // souvislé patro: co hráč nezná, se ztrácí ve tmě; hodnoty po dlaždicích prolíná textura sama (svet.js, visT)
 float znam(vec3 w){return uVidZ<.5?1.:smoothstep(.06,.94,texture2D(uVid,w.xz/vec2(184.,132.)).r);}
 // kde je úplná tma (tmave), povrch se nepočítá; v první osobě ji zakryje mlha, tam to neplatí
 vec3 povrch(vec2 p,vec2 roh){
  vec2 du=dFdx(p),dv=dFdy(p);
  return textureGrad(uHmota,roh+.004+.492*fract(p),du*.492,dv*.492).rgb;
 }
 vec3 motiv(vec2 p,vec2 roh){return texture2D(uVzor,roh+.003+.494*clamp(p,0.,1.)).rgb;}
 uniform float uPrizemi;uniform sampler2DArray uD,uHl;uniform vec2 uJam[8];uniform int uJamN;uniform sampler2DShadow uSt;
 // Otevřená jáma: podlaha a kresby na ní se v jejím obrysu nekreslí. Stejný obrys počítá hlina.js.
 bool vJame(vec2 p){for(int i=0;i<uJamN;i++){vec2 q=(p-uJam[i])/vec2(.92,1.4);q*=q;if(dot(q,q)<1.)return true;}return false;}uniform mat4 uStM;uniform vec4 uSvR,uMl;uniform vec2 uPosv;uniform vec3 uKey,uKeyC,uKeyT,uAmb,uInk,uRimC;uniform float uPx,uCas,uStP;
 // nad kolenem se světlo zploští, aby stěna těsně u několika lamp nevypálila do bíla
 vec3 svz(vec3 c){float m=max(c.r,max(c.g,c.b))-1.9;return m>0.?c*(1.9+m/(1.+m*1.3))/(m+1.9):c;}
 vec3 sv(vec2 p){return svz(texture2D(uSv,(p-uSvR.xy)/uSvR.zw+.5).rgb);}
 vec3 li(vec3 c){return c*c*(c*.31+.69);}
 bool tmave(vec3 w){return uVidZ>.5&&uMl.a<=0.&&texture2D(uVid,w.xz/vec2(184.,132.)).r<.075;}
 float sum(vec2 p){return fract(52.98*fract(dot(p,vec2(.0671,.00584))));}
 float stin(vec3 w,vec3 n){vec4 q=uStM*vec4(w+n*.05,1.);vec3 s=q.xyz*.5+.5;vec2 k=abs(q.xy);if(max(k.x,k.y)>.985||s.z>1.)return 1.;float a=sum(gl_FragCoord.xy)*6.283,r=uStP*1.7,o=0.;for(int i=0;i<5;i++){float b=a+float(i)*2.4,l=r*sqrt((float(i)+.5)/5.)*1.7;o+=texture(uSt,vec3(s.xy+vec2(cos(b),sin(b))*l,s.z-.0011));}return mix(o/5.,1.,smoothstep(.85,.985,max(k.x,k.y)));}
 // odraz od nerovného povrchu (GGX), met = kov, ro = hrubost
 vec3 brdf(vec3 al,float met,float ro,vec3 n,vec3 v,vec3 l,vec3 c){float nl=max(dot(n,l),0.);vec3 h=normalize(v+l);float nh=max(dot(n,h),0.),lh=max(dot(l,h),.05),a=ro*ro,d=nh*nh*(a*a-1.)+1.,D=a*a/(d*d);vec3 f0=mix(vec3(.04),al,met),F=f0+(1.-f0)*pow(1.-lh,5.);return(al*(1.-met)+min(D*.25/(lh*lh*(ro+.5)),24.)*F)*nl*c;}
 // Průsvity mezi mraky. Stejná souřadnice na dlažbě i na stěně podél paprsku.
 float mesic(vec3 w){
  vec2 p=w.xz-uKey.xz*w.y/uKey.y;
  vec2 q=vec2(dot(p,vec2(.83,-.55)),dot(p,vec2(.55,.83)));
  float a=texture2D(uDet,q*vec2(.036,.012)+uCas*vec2(.003,.001)).r;
  // Pruhy měsíčního světla ve stínu vysokých oken.
  float okno=smoothstep(.22,.62,abs(sin(q.x*.74+.17*sin(q.y*.81))));
  return .16+1.36*smoothstep(.33,.67,a)*mix(.53,1.,okno);
 }
 // světlo svíček a střel: směr se odhadne ze sklonu světelné mapy
 vec3 lampy(vec3 al,float met,float ro,vec3 w,vec3 n,vec3 v,float vy){vec2 p=w.xz+n.xz*.35;vec4 lm=texture2D(uSv,(p-uSvR.xy)/uSvR.zw+.5);vec3 a=svz(lm.rgb);const vec3 k=vec3(.35,.5,.15);const float e=.9;vec2 g=vec2(dot(sv(p+vec2(e,0.))-sv(p-vec2(e,0.)),k),dot(sv(p+vec2(0.,e))-sv(p-vec2(0.,e)),k));float m=dot(lm.rgb,k)+1e-4;float dy=clamp(lm.a/m,.05,6.)-w.y;
 vec3 l=normalize(vec3(g.x/m*1.35,dy*vy+(dy<0.?-.045:.045),g.y/m*1.35));
 float utlum=1./(1.+.45*pow(max(0.,-dy),2.));{float x=max(max(a.r,a.g),a.b),y=x/(1.+x*.24);y/=pow(1.+pow(y/1.9,4.),.25);a*=y/max(x,1e-4);}vec3 c=(a*a*2.15+a*.42)*utlum;
 // U ohně zesílit osvětlenou stranu, zachovat odstín kouzel.
 float ohen=smoothstep(.04,.44,c.r-max(c.g,c.b));
 return brdf(al,met,ro,n,v,l,c*(1.65+.24*ohen))+al*(1.-met*.7)*c*(.18-.045*ohen);}
 vec3 pritmi(float z){return mix(vec3(1.),vec3(.66,.75,.86),uPrizemi*(1.-smoothstep(32.,47.,z))); }
 vec3 okoli(vec3 al,float met,float ro,vec3 n,vec3 v){vec3 s=li(uAmb)*vec3(.69,.94,1.35),z=s*vec3(.5,.42,.4);vec3 a=mix(z,s,n.y*.5+.5);float f=1.-max(dot(n,v),0.);f=pow(f,4.)*(1.-ro*.75)*(1.-smoothstep(.82,1.,f)*.8);return a*(al*(1.-met)+mix(vec3(.04),al,met)*(1.1-ro)+f*.6);}
 // Scénické světlo jen na postavy: zepředu shora je zvedne z podlahy, zezadu jim obkreslí hranu. V jasném místě ustoupí, L = světlo, které na postavu už dopadá.
 vec3 scena(vec3 al,vec3 n,float nv,float L){float k=mix(1.,.16,smoothstep(.05,.75,L)),hr=1.-smoothstep(.86,1.,nv);
  al=max(mix(vec3(dot(al,vec3(.3,.5,.2))),al,1.7),0.);// sytější, aby přisvětlení nevybělilo poznávací barvu
  return (al+.012)*uPosv.x*k*(.16+max(dot(n,vec3(-.36,.74,.57)),0.))*vec3(.94,1.,1.09)+(li(uRimC)*.68+vec3(.195,.295,.415))*uPosv.y*mix(1.,.35,smoothstep(.1,1.,L))*pow(clamp(nv,0.,1.),2.32)*hr*(.35+.65*smoothstep(-.3,.7,n.y-n.z*.4));}
 vec3 dalka(vec3 o,vec3 w){o*=znam(w);if(uMl.a<=0.)return o;float d=distance(w,cameraPosition);float ml=texture2D(uDet,w.xz*.032+vec2(.005,-.003)*uCas).r;
 // Mlha sleduje podlahu i po schodech. Blízké cíle si podrží kontrast.
 float y=w.y-uPrizemi*sign(w.z-66.)*clamp((abs(w.z-66.)-10.)*.4,0.,3.2);
 float b=max(0.,d-2.);
 float f=1.-exp(-b*(.008+.044*smoothstep(.29,.7,ml)*exp(-max(0.,y)*1.12))-b*b*.00083);
 // Studená vrstva za postavami. V popředí zachovat původní kontrast.
 float hloubka=smoothstep(7.,23.,d);
 vec3 mlha=uMl.rgb*mix(vec3(.64,.94,1.04),vec3(.54,.91,1.18),hloubka);
 float zaves=f+(1.-f)*hloubka*(.035+.055*ml);
 return mix(o,mlha*mix(.35,1.,znam(w)),zaves*uMl.a);}
 // nejlevnější kreslení pro slabou grafiku (uLev): jedno světlo, světelná mapa, rovná mlha, bez stínů a textur povrchu
 vec3 lacine(vec3 al,vec3 w,vec3 n){vec3 l=sv(w.xz+n.xz*.35);l=(l*l*2.15+l*.42)*.66;l/=1.+.3*max(l.r,max(l.g,l.b));return al*(li(uAmb)*(1.5+.6*n.y)+li(uKeyC)*uKeyT*max(dot(n,uKey),0.)*.78+l);}
 vec3 dalkaL(vec3 o,vec3 w){o*=znam(w);if(uMl.a<=0.)return o;float b=max(0.,distance(w,cameraPosition)-2.);return mix(o,uMl.rgb*vec3(.64,.94,1.04),(1.-exp(-b*.017-b*b*.00083))*uMl.a);}`;
const Mv=`attribute vec4 ae;varying float vZnak;attribute vec4 iT;attribute vec4 color;varying vec3 vN,vW,vC,vP,vL;varying vec3 vA;varying vec4 vT;void main(){vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vN=mat3(instanceMatrix)*normal.xyz;vZnak=ae.w*255.;vL=normal.xyz;vP=position;vW=w.xyz;vC=color.rgb;vA=vec3(ae.xy,ae.z*255./16.);vT=iT;gl_Position=projectionMatrix*viewMatrix*w;}`;
const ROZPAD=`float rh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float rn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(rh(i),rh(i+vec3(1,0,0)),f.x),mix(rh(i+vec3(0,1,0)),rh(i+vec3(1,1,0)),f.x),f.y),mix(mix(rh(i+vec3(0,0,1)),rh(i+vec3(1,0,1)),f.x),mix(rh(i+vec3(0,1,1)),rh(i+1.),f.x),f.y),f.z);}`;
const Mf=st=>LIT+(st?'':ROZPAD)+`varying float vZnak;varying vec3 vN,vW,vC,vP,vL,vA;varying vec4 vT;void main(){${st?'if(tmave(vW)){gl_FragColor=vec4(0.,0.,0.,1.);return;}':''}vec3 n=normalize(vN),v=normalize(cameraPosition-vW);if(!gl_FrontFacing)n=-n;vec3 al=li(vC);${st?'if(vT.a<0.)al*=vT.rgb;':'float rz=9.;if(vT.a<0.){rz=rn(vP*7.)*.62+rn(vP*19.)*.38+vT.a*1.12+.06;if(rz<0.)discard;al*=smoothstep(.0,.3,rz);}'}int m=int(vA.z+.5);
 if(uLev>.5){float nl=1.-max(dot(n,v),0.);// jeden vzorek povrchu: bez něj jsou zdi holé plochy a tvar se ztrácí
  {vec3 ${st?'q=vW,g=abs(n)':'q=vP,g=abs(normalize(vL))'};float me=m==0?.62:m==4?.8:m==3?${st?'2.6':'6.2'}:m==1?1.5:m==10?${st?'2.2':'4.5'}:m==5?${st?'2.8':'5.2'}:m>7?.5:1.7;vec2 u=g.y>g.x&&g.y>g.z?q.xz:g.x>g.z?q.zy:q.xy;vec4 d=texture(uD,vec3(u*me,float(m)));${st?'vec3 tx=normalize(abs(n.y)>.9?vec3(1.,0.,0.):cross(vec3(0.,1.,0.),n));n=normalize(n+tx*(d.x-.5)*1.6+cross(n,tx)*(d.y-.5)*1.6);al*=mix(.55,1.,smoothstep(-.1,.9,vW.y));':''}al*=.34+1.3*d.z;}
  vec3 o=lacine(al*(m==2?.75:.95),vW,n);if(int(vZnak+.5)==3)o=li(vC)*1.8;o=mix(o,li(vC)*(1.6+vA.y*2.6),vA.y);if(vT.a>0.){vec3 t=li(vT.rgb);o=mix(o,t*(.3+.5*nl),vT.a*.45)+t*pow(nl,2.2)*vT.a*2.6;}${st?'':'if(rz<.2){float q=1.-rz/.2;o+=li(vT.rgb)*q*q*3.2;}o+=al*.1;if(uPosv.x>0.)o+=scena(al,n,nl*.85,.2);'}gl_FragColor=vec4(dalkaL(o,vW),${st?'1.':'.5'});return;}
 // jemný povrch z pole detailů: u postav drží na dílu, u staveb na světě
 vec3 ${st?'q=vW,g=abs(n)':'q=vP,g=abs(normalize(vL))'};float me=m==0?.62:m==4?.8:m==3?${st?'2.6':'6.2'}:m==1?1.5:m==10?${st?'2.2':'4.5'}:m==5?${st?'2.8':'5.2'}:m>7?.5:1.7;vec2 u=g.y>g.x&&g.y>g.z?q.xz:g.x>g.z?q.zy:q.xy;vec4 d=texture(uD,vec3(u*me,float(m)));vec2 dn=(d.xy-.5)*(m==0?2.6:m==3?1.1:m==1?1.5:m==2?.8:m==10?1.8:m>7?3.2:1.7);
 vec3 tx=normalize(abs(n.y)>.9?cross(n,vec3(0.,0.,1.)):cross(vec3(0.,1.,0.),n)),ty=cross(n,tx);n=normalize(n+tx*dn.x+ty*dn.y);
 al*=.42+1.16*d.z;float met=m==2?.86:0.,ro=clamp((m==2?.42:m==1?.62:m==3?.9:m==5?.64:m==10?.88:m==7?.16:m==4?.72:.78)+(d.w-.5)*.5,.12,1.);
 ${st?'float sp=smoothstep(1.1,.0,vW.y);al*=mix(1.,.55,sp*(.5+d.z*.5));al=mix(al,al*vec3(.62,.8,.5),smoothstep(.55,.8,texture2D(uDet,vW.xz*.09+vW.y*.05).r)*.55);if(m==0||m>7)ro=mix(ro,.38,smoothstep(.5,.75,texture2D(uDet,vW.zx*.06).r)*.7);':''}
 // Projekce na lokální souřadnice konkrétního dílu zůstává na kostře i při pohybu.
 int znak=int(vZnak+.5);
 vec3 sklo=vec3(0.);
 if(znak==1||(znak>=5&&znak<=7)){
  vec3 l=znak==5?vP/.91:znak==6?(vP+vec3(0.,.2,0.))/1.75:znak==7?(vP-vec3(0.,.6,.02))/.98:vP/1.04;
  vec3 kost=motiv(vec2(.5+l.x/.257,1.-l.y/.302),vec2(0.));
  al=mix(al,li(kost)*vec3(1.09,1.01,.92),smoothstep(.018,.085,l.z));ro=.65;
 }else if(znak==2){
  vec3 reli=motiv(vec2(.5+vP.x/1.03,.5-(vP.y-1.577)/1.84),vec2(.5,0.));
  al=li(reli)*1.3;
 }else if(znak==3){
  sklo=motiv(vec2(.5+vP.x*.49,.5-(vP.y-6.85)*.49),vec2(0.,.5));
 }else if(znak==4){
  al=li(motiv(vec2(.5+vP.x/1.22,(5.79-vP.y)/2.86),vec2(.5)))*1.6;
${st?'':` }else if(znak==9){// pleť: hladká, jen jemné skvrny, bez rýh kůže
  n=normalize(mix(normalize(vN),n,.16));al=li(vC)*(.74+.5*rn(vP*31.))*vec3(1.04,.97,.93);ro=.52;`}
 }else if(m==0||m==8){
  vec3 kamen=povrch(u*vec2(.34,-.34),vec2(0.));
  al*=mix(vec3(1.),kamen*kamen*3.1,m==8?.92:.62);
  // Drobné světlé výstupky a tmavší póry ze stejné mapy jako normála.
  float zrno=smoothstep(.31,.69,d.z)-.5;
  al*=1.+.23*zrno;
  ro=clamp(ro-.12*zrno,.22,1.);
 }else if(m==2){
  vec3 kov=povrch(u*${st?'1.35':'3.8'},vec2(.5,0.));
  ${st?'al=al*(.43+kov*1.12)+li(kov)*.46;ro=clamp(ro+.18-.52*kov.g,.21,.76);':'al=al*(.62+kov*.72)+li(kov)*.13;ro=clamp(ro+.06-.3*kov.g,.24,.7);'}
 }else if(m==11){
  vec4 zr=texture(uHl,vec3(u/1.7*2.,0.)),zn=texture(uHl,vec3(u/1.7*2.,1.));
  al=zr.rgb*zr.rgb*.72*mix(.45,1.,zn.w);n=normalize(vN);n=normalize(n+(tx*(zn.x-.5)+ty*(zn.y-.5))*1.5);ro=1.;
 }else if(m==3){
  vec3 nit=povrch(u*${st?'1.5':'3.4'},vec2(0.,.5));
  al*=.54+nit.rrr*1.9;al+=li(nit)*.22*smoothstep(.04,.19,vC.r-vC.g);
 }
 // Vrstva sazí a rzi drží na povrchu při chůzi i otočení.
 if(vA.y<.01&&znak!=3&&m!=7&&m!=11){
  // jedno čtení textury na bod, druhé stálo na Legionu znatelný čas
  float duk=texture2D(uDet,u*vec2(1.12,.16)+d.xy*.04).r;
  float jama=smoothstep(.35,.68,duk*.64+(1.-d.z)*.36);
  if(m==2){
   float rez=smoothstep(.44,.8,jama)*smoothstep(.24,.57,d.w);
   // Odkryté vystouplé plochy jsou hladší než zoxidované prohlubně.
   float otir=smoothstep(.51,.76,d.z)*(1.-jama);
   rez*=1.-otir;
   met*=1.-rez*.92;ro=mix(mix(ro,.24,otir*.58),.88,rez);
   al+=vec3(.034,.031,.027)*otir;
   al=mix(al,al*vec3(.69,.24,.085)+vec3(.038,.009,.002),rez*.83);
  }
  ${st?`if(m==0||m==8||m==4||m==9){
   float struzky=duk;
   float umouneni=smoothstep(.36,.78,struzky*.58+jama*.42);
   al*=1.08-.42*umouneni;
   al*=mix(vec3(1.),vec3(.77,.71,.62),jama*.48);
   ro=mix(ro,.78,umouneni*.62);
   if(m==0||m==8){
    // Voda na svislém zdivu, bez dalšího čtení textury.
    float stena=1.-smoothstep(.28,.78,abs(normalize(vN).y));
    float mokro=stena*smoothstep(.53,.81,struzky*.74+jama*.26);
    al*=mix(vec3(1.),vec3(.61,.70,.76),mokro);
    ro=mix(ro,.26,mokro*.86);
   }
  }`:`if(m==1||m==3||m==5||m==10){
   float srazenina=smoothstep(.37,.84,jama*.58+d.w*.42);
   al*=mix(vec3(1.04),vec3(.65,.46,.39),srazenina*.79);
   if(m==1)ro=mix(ro,.42,srazenina*.55);
  }`}
 }
 #ifdef KOVANI_ZBRANE
 // Texturované díly mají kód 1 vpředu a 4 na pažbě. Teplé dřevo a zlacení chránit.
 if(m==1||m==4){
  float svetlost=max(pigment.r,max(pigment.g,pigment.b));
  float sytost=(svetlost-min(pigment.r,min(pigment.g,pigment.b)))/max(.08,svetlost);
  float ocel=(1.-smoothstep(.10,.34,sytost))*smoothstep(.06,.23,svetlost)*(m==1?.86:.22);
  float oder=smoothstep(.47,.71,d.z)*(1.-smoothstep(.48,.77,d.w));
  met=mix(met,.72,ocel);
  ro=mix(ro,.48-.21*oder,ocel);
  al+=vec3(.048,.045,.04)*oder*ocel;
 }
 #endif
 if(znak==8){
  vec2 uv=vP.xy;
  float noise=texture2D(uDet,uv*.87).r,drip=texture2D(uDet,uv*vec2(2.6,.29)).r;
  float blood=smoothstep(.48,.69,.52*drip+.48*noise+.08*sin(uv.y*8.+uv.x*13.));
  al*=mix(vec3(1.),vec3(.39,.058,.044),blood)*(.31+1.24*noise);
  ro=mix(.81,.29,blood);
 }
 float s=stin(vW,normalize(vN));vec3 o=okoli(al,met,ro,n,v)+brdf(al,met,ro,n,v,uKey,li(uKeyC)*uKeyT*1.12*s*mesic(vW))+lampy(al,met,ro,vW,n,v,${st?'.55':'.42'})*mix(1.,${st?'.45':'.8'},smoothstep(1.2,3.6,vW.y));
 // Studená obloha se zrcadlí v oceli, na látce zůstane jemný lem.
 vec3 od=reflect(-v,n);
 o+=met*(.035+al)*vec3(.27,.44,.69)*(.09+smoothstep(.15,.55,od.y)*.7+1.3*pow(max(0.,dot(od,uKey)),12.));
 float nv=1.-max(dot(n,v),0.),hr=1.-smoothstep(.8,.98,nv);if(m==11)nv=0.;${st?'':'o+=al*vec3(.14,.17,.22)+li(uRimC)*pow(nv,2.2)*hr*max(dot(n,normalize(vec3(.55,.6,-.78))),0.)*2.35*(1.-.8*smoothstep(.5,.95,n.y));if(m==5||m==3||m==10)o+=al*li(uKeyC)*pow(nv,3.)*hr*(m==10?1.1:.4)*s;'}
 o=mix(o,li(vC)*(1.6+vA.y*2.6),vA.y);if(vT.a>0.){vec3 t=li(vT.rgb);o=mix(o,t*(.3+.5*nv),vT.a*.45)+t*pow(nv,2.2)*vT.a*2.6;}${st?'':'if(rz<.2){float q=1.-rz/.2;o+=li(vT.rgb)*q*q*3.2+vec3(1.)*pow(q,6.)*2.5;}'}
 if(znak==3)o=li(sklo.bgr)*vec3(1.7,3.8,4.6)*(1.+.095*sin(uCas*1.72));
 if(znak==4)o+=al*vec3(.24,.18,.12);
 if(znak==2)o+=al*vec3(.025,.038,.052);gl_FragColor=vec4(dalka(o,vW),1.);}`;
// postavy zapisují do průhlednosti .5, závěr obrazu je podle toho ladí jinak než prostředí
// Obrys postavy: k průhlednosti nádechu se přičte dvojnásobek kódu (1 zaměřený, 2 útok, 3 odrazitelný útok, 4 vůdce nebo vzácný),
// shader ho vydá jako vlastní hodnotu pod .5 a post.js podle ní dokreslí hranu siluety. Hodnoty se vyhýbají směsím z vyhlazení hran (.35, .5, 1).
export const OBR=`float obA(float k){return k<.5?.5:k<1.5?.405:k<2.5?.4375:k<3.5?.4525:.475;}`;
const MvP='varying float vOb;'+OBR+Mv.replace('vT=iT;','vT=iT;vOb=.5;if(iT.a>=1.5){float k=floor(iT.a*.5+.02);vT.a=max(0.,iT.a-k*2.);vOb=obA(k);}');
export const mTvar=new T.ShaderMaterial({uniforms:U,vertexShader:Mv,fragmentShader:Mf(0),side:T.DoubleSide}),mPostava=new T.ShaderMaterial({uniforms:U,vertexShader:MvP,fragmentShader:'varying float vOb;'+Mf(0).replace('gl_FragColor=vec4(dalka(o,vW),1.)','if(uPosv.x>0.){vec3 lp=sv(vW.xz);o+=scena(al,n,nv,dot(lp*lp*1.6+li(uKeyC)*uKeyT*s*.6,vec3(.3,.5,.2)));}gl_FragColor=vec4(dalka(o,vW),.5)').replace('gl_FragColor=vec4(dalkaL(o,vW),1.)','if(uPosv.x>0.){vec3 lp=sv(vW.xz);o+=scena(al,n,nl,dot(lp*lp*1.6+li(uKeyC)*uKeyT*.3,vec3(.3,.5,.2)));}gl_FragColor=vec4(dalkaL(o,vW),.5)').replaceAll('vW),.5)','vW),vOb)'),side:T.DoubleSide}),// plocha odvrácená od měsíce je ve vlastním stínu, stínová mapa se pro ni nečte (shora je to většina čel zdí)
mStavba=new T.ShaderMaterial({uniforms:U,vertexShader:Mv,fragmentShader:Mf(1).replace('okoli(al,met,ro,n,v)+','okoli(al,met,ro,n,v)*pritmi(vW.z)+').replace('float s=stin(vW,normalize(vN));','vec3 gn=normalize(vN);if(!gl_FrontFacing)gn=-gn;float s=dot(gn,uKey)>0.?stin(vW,gn)*mesic(vW):0.;').replace('1.12*s*mesic(vW)','1.12*s'),side:T.DoubleSide}),
// horní patro zdí: tak vysoko žádný stín nesahá, jeho počítání se vynechá
mVrch=new T.ShaderMaterial({uniforms:U,vertexShader:Mv,fragmentShader:Mf(1).replace('if(vA.y<.01&&znak!=3&&m!=7&&m!=11){','if(false){').replace('float s=stin(vW,normalize(vN));','float s=.85;').replace('lampy(al,met,ro,vW,','lampy(al,met,ro,vW*vec3(1.,.62,1.),'),side:T.DoubleSide}),
// strop: světlo lamp na něj dosáhne, měsíc ne
mStrop=new T.ShaderMaterial({uniforms:U,vertexShader:Mv,fragmentShader:Mf(1).replace('if(vA.y<.01&&znak!=3&&m!=7&&m!=11){','if(false){').replace('float s=stin(vW,normalize(vN));','float s=0.;').replace('vec3 o=okoli(al,met,ro,n,v)+','vec3 o=okoli(al,met,ro,n,v)*3.4+').replace('lampy(al,met,ro,vW,','lampy(al,met,ro,vec3(vW.x,2.3,vW.z),'),side:T.DoubleSide}),
 mHloubka=new T.ShaderMaterial({vertexShader:'void main(){gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}',fragmentShader:'void main(){gl_FragColor=vec4(1.);}',side:T.DoubleSide,colorWrite:false});
// Hlína: jeden průmět zrnité textury podle sklonu plochy, žádné další výpočty na bod. Barva vrcholu tónuje, ae = vlhkost, kámen, zastínění.
export const mHlina=new T.ShaderMaterial({uniforms:U,vertexShader:`attribute vec4 ae,iT,color;varying vec3 vN,vW,vC,vP,vL;varying vec4 vA;void main(){vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vN=mat3(instanceMatrix)*normal;vL=normal;vP=position*length(instanceMatrix[0].xyz);vW=w.xyz;vC=color.rgb;vA=ae;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:LIT+`varying vec3 vN,vW,vC,vP,vL;varying vec4 vA;
 void main(){vec3 v=normalize(cameraPosition-vW),g=abs(vL),n=normalize(vN);if(!gl_FrontFacing)n=-n;
  vec2 q=g.y>g.x&&g.y>g.z?vP.xz:g.x>g.z?vP.zy:vP.xy;
  if(uLev>.5){vec3 c=texture(uHl,vec3(q*2.,0.)).rgb;c*=c;vec3 al=mix(c*li(vC)*4.7,li(vC)*(.38+dot(c,vec3(2.))),vA.y)*mix(1.12,.45,vA.x);gl_FragColor=vec4(dalkaL(lacine(al,vW,n)*vA.z,vW),1.);return;}
  vec4 a=texture(uHl,vec3(q*2.,0.)),b=texture(uHl,vec3(q*2.,1.));
  vec3 tx=normalize(abs(n.y)>.9?cross(n,vec3(0.,0.,1.)):cross(vec3(0.,1.,0.),n)),ty=cross(n,tx);n=normalize(n+(tx*(b.x-.5)+ty*(b.y-.5))*mix(1.9,.5,vA.y));
  vec3 c=a.rgb*a.rgb,al=mix(c*li(vC)*4.7,li(vC)*(.38+dot(c,vec3(2.))),vA.y)*mix(1.12,.45,vA.x);float ro=mix(b.z,.42,vA.x*.5),ao=mix(b.w,1.,.12)*vA.z;
  vec3 o=okoli(al,0.,ro,n,v)*ao*1.15+brdf(al,0.,ro,n,v,uKey,li(uKeyC)*vec3(.89,1.4,2.05)*stin(vW,normalize(vN))*mesic(vW))*mix(ao,1.,.35)+lampy(al,0.,ro,vW,n,v,.55)*ao;
  gl_FragColor=vec4(dalka(o,vW),1.);}`,side:T.DoubleSide});
// ---------- stínová mapa měsíce ----------
export class Stiny{constructor(n=2048,dal){this.n=n;this.dal=dal;const d=new T.DepthTexture(n,n,T.UnsignedIntType);d.compareFunction=T.LessEqualCompare;d.magFilter=d.minFilter=T.LinearFilter;this.rt=new T.WebGLRenderTarget(n,n,{depthTexture:d,depthBuffer:true,minFilter:T.NearestFilter,magFilter:T.NearestFilter});this.cam=new T.OrthographicCamera(-1,1,1,-1,1,90);this.cam.layers.set(1);U.uSt.value=d;U.uStP.value=1/n}
 // cx,cz střed, r poloměr pokryté oblasti
 kresli(r,sc,cx,cz,R){const c=this.cam,k=U.uKey.value,px=2*R/this.n;cx=Math.round(cx/px)*px;cz=Math.round(cz/px)*px;c.left=c.bottom=-R;c.right=c.top=R;c.position.set(cx+k.x*45,k.y*45,cz+k.z*45);c.lookAt(cx,0,cz);c.updateMatrixWorld();c.updateProjectionMatrix();U.uStM.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);const t=r.getRenderTarget(),st=U.uSt.value;U.uSt.value=null;sc.overrideMaterial=mHloubka;r.setRenderTarget(this.rt);r.clear();r.render(sc,c);sc.overrideMaterial=null;this.dal?.(r,c);U.uSt.value=st;r.setRenderTarget(t)}}
// Země: jedna plocha pod kamerou, tvar patra čte z datové textury (r = druh dlaždice, b = téma). Povrchy jsou ve dvou polích textur.
export const mZeme=new T.ShaderMaterial({uniforms:{...U,uStred:{value:new T.Vector2},uPa:{value:null},uPn:{value:null},uMapa:{value:null},uMS:{value:new T.Vector2(1,1)},uDal:{value:new T.Color},uDal2:{value:new T.Color},uTox:{value:new T.Color},uTox2:{value:new T.Color},uTma:{value:0},uVen:{value:0},uDno:{value:new T.Color('#2c4a6a')},uMed:{value:Array.from({length:4},()=>new T.Vector3)},uMedC:{value:new T.Color('#a88650')},uMedT:{value:0},uMok:{value:new T.Vector4(.3,.3,.3,.3)},uKap:{value:0}},vertexShader:`varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:LIT+`uniform sampler2DArray uPa,uPn;uniform sampler2D uMapa;uniform vec2 uMS,uStred;uniform vec3 uDal,uDal2,uTox,uTox2,uDno,uMedC;uniform vec3 uMed[4];uniform float uMedT;uniform float uTma,uVen,uKap;uniform vec3 uBoure;uniform vec4 uMok;varying vec3 vW;
 vec2 dl(vec2 t){if(t.x<0.||t.y<0.||t.x>=uMS.x||t.y>=uMS.y){if(uVen<.5)return vec2(0.);// za krajem mapy krajina pokračuje a ztrácí se v mlze
  vec2 c=clamp(t,vec2(0.),uMS-1.);vec4 e=texture2D(uMapa,(c+.5)/uMS);return vec2(0.,e.r<.002?e.g*max(0.,1.-distance(t,c)/7.):0.);}vec4 m=texture2D(uMapa,(t+.5)/uMS);return vec2(floor(m.r*255.+.5),m.g);}
 float pev(float a){return a<.5||a>5.5&&a<7.5?1.:0.;}
 float te(vec2 p){vec2 t=clamp(floor(p/2.),vec2(0.),uMS-1.);return floor(texture2D(uMapa,(t+.5)/uMS).b*4.25+.5);}
 vec3 mlha(vec2 p){float a=texture2D(uDet,p*.013+vec2(uCas*.005,-uCas*.003)).r*.6+texture2D(uDet,p*.037-vec2(uCas*.007,0.)).r*.4;return li(uDal)*.5+li(uDal2)*smoothstep(.42,.75,a)*.35;}
 // povrch s výškou: na hranici čtvrtí vyhraje vyšší kámen
 void pov(vec2 p,out vec4 a,out vec4 n){vec2 q=p/12.;float n1=texture2D(uDet,p*.05).r-.5,n2=texture2D(uDet,p*.05+.37).r-.5,n3=texture2D(uDet,p*.21).r-.5;vec2 w=(vec2(n1,n2)*8.+n3*2.)*(uVidZ>.5?.32:1.);float x=te(p+w),y=te(p+w*1.4);vec2 qd=dFdx(q),qe=dFdy(q);a=textureGrad(uPa,vec3(q,x),qd,qe);n=textureGrad(uPn,vec3(q,x),qd,qe);if(y!=x){vec4 b=textureGrad(uPa,vec3(q,y),qd,qe),m=textureGrad(uPn,vec3(q,y),qd,qe);float k=smoothstep(-.12,.12,b.a-a.a+n3*.3);a=mix(a,b,k);n=mix(n,m,k);}}
 // Kamenná rozeta s olověnými spárami, mosaznou intarzií a vyštípanými okraji
 float rozeta(vec2 p){
  float r=length(p),a=atan(p.y,p.x+.00001),b=mod(a+.2617994,.5235988)-.2617994;
  vec2 q=r*vec2(cos(b),abs(sin(b)));
  float kruh=min(abs(r-1.42),min(abs(r-5.48),abs(r-6.15)));
  float list=abs(length(vec2(q.x-3.17,q.y+1.27))-2.13);
  float oko=abs(length(q-vec2(4.84,0.))-.54);
  float kvet=abs(length(q-vec2(1.05,0.))-.25);
  float hrot=abs(abs(r-5.82)+abs(sin(a*24.))*.27-.25);
  return min(kruh,min(kvet,min(oko,min(list,hrot))));
 }
 // Mozaika uprostřed síně, každé místo má svou. Vrací vzdálenost ke kresbě v jednotkách (pod nulou uvnitř), poloměr je vždy 6.
 float usec(vec2 q,vec2 a,vec2 b){vec2 e=q-a,d=b-a;return length(e-d*clamp(dot(e,d)/dot(d,d),0.,1.));}
 float mozaika(vec2 q){if(uMedT<.5)return abs(rozeta(q*1.02))-.03;float r=length(q),a=atan(q.y,q.x+1e-5),k=min(abs(r-5.85),abs(r-5.45))-.05;
  if(uMedT<1.5){// kosti do hvězdy kolem kruhu lebek
   float b=mod(a+.2618,.5236)-.2618,i=floor((a+.2618)/.5236);vec2 z=r*vec2(cos(b),sin(b));vec2 h=vec2(max(abs(z.x-3.1)-.95,0.),z.y);k=min(k,length(h)-.1);k=min(k,length(vec2(abs(z.x-3.1)-1.02,abs(z.y)-.1))-.14);
   float c=mod(a,.5236)-.2618;vec2 y=r*vec2(cos(c),sin(c))-vec2(4.72,0.);float l=min(length(y)-.3,max(abs(y.x+.27),abs(y.y))-.15);l=max(l,.085-length(vec2(y.x+.02,abs(y.y)-.12)));k=min(k,l);return min(k,abs(r-1.55)-.05);}
  if(uMedT<3.5){// větrná růžice a vlny
   float b=abs(mod(a+.3927,.7854)-.3927),i=mod(floor((a+.3927)/.7854),2.),t=i>.5?3.3:4.7;vec2 z=r*vec2(cos(b),sin(b));k=min(k,usec(z,vec2(t,0.),1.35*vec2(cos(.3927),sin(.3927)))-.045);k=min(k,usec(z,vec2(0.),vec2(t,0.))-.03);k=min(k,abs(r-5.13-.13*sin(a*26.))-.035);return min(k,abs(r-.62)-.06);}
  if(uMedT<4.5){// krystal: dva trojúhelníky a šestiúhelník
   vec2 n1=vec2(.866,.5),n2=vec2(-.866,.5);float t1=max(-q.y,max(dot(q,n1),dot(q,n2))),t2=max(q.y,max(dot(q,-n1),dot(q,-n2)));k=min(k,min(abs(t1-2.55),abs(t2-2.55))-.055);float s6=max(t1,t2);k=min(k,abs(s6-1.1)-.04);k=min(k,abs(max(abs(q.x),max(abs(dot(q,n1.yx)),abs(dot(q,vec2(-.5,.866)))))-4.95)-.04);return k;}
  if(uMedT<5.5){// ozubené kolo a koleje
   k=abs(r-5.1-.2*smoothstep(-.25,.25,sin(a*22.)))-.06;k=min(k,abs(r-4.3)-.05);k=min(k,abs(r-1.7)-.07);float b=mod(a+.5236,1.0472)-.5236;vec2 z=r*vec2(cos(b),sin(b));k=min(k,max(abs(abs(z.y)-.26)-.05,max(1.7-r,r-4.3)));return min(k,length(vec2(r-3.,b*3.))-.0);}
  // pole: provaz obtočený kolem hrobu, tři uzly
  float o=abs(r-5.2-.06*sin(a*3.))-.1;o=min(o,abs(r-4.5)-.05);float b=mod(a+1.0472,2.0944)-1.0472;vec2 z=r*vec2(cos(b),sin(b))-vec2(4.85,0.);return min(o,abs(length(z)-.55)-.09);}
 void hl(){vec2 p=vW.xz,t=floor(p/2.),f=fract(p/2.)*2.;vec2 m=dl(t);bool ven=uVen>.5&&m.x<.5;if(!ven&&pev(m.x)>.5||m.y<.01){vec3 tm=mlha(p)*.6;
  // neobjevená místnost je tma, ne rozmazaná náhražka; co v ní je, se ukáže až v plné kvalitě
  if(m.y<.01&&(uVen<.5||m.x>.5))tm=vec3(0.);
  gl_FragColor=vec4(tm,1.);return;}
 if(uLev>.5){vec4 s=vec4(dl(t+vec2(-1,0)).x,dl(t+vec2(1,0)).x,dl(t+vec2(0,-1)).x,dl(t+vec2(0,1)).x),r=vec4(f.x,2.-f.x,f.y,2.-f.y);vec2 wp=p+(texture2D(uDet,p*.05).rg-.5)*4.5+(texture2D(uDet,p*.21).rg-.5)*1.4;vec4 a=texture(uPa,vec3(p/12.,te(wp)));vec3 al=a.rgb*a.rgb*1.05;/* hranice povrchů zvlněná i na nízkém stupni, jinak jsou z cest schody */float d=9.;
  bool pr=m.x>7.5,ka=m.x>2.5&&m.x<3.5;
  if(pr||ka){float k=pr?8.:3.;vec2 kr=vec2(1.5);if(abs(s.x-k)>.5)kr.x=min(kr.x,r.x);if(abs(s.y-k)>.5)kr.x=min(kr.x,r.y);if(abs(s.z-k)>.5)kr.y=min(kr.y,r.z);if(abs(s.w-k)>.5)kr.y=min(kr.y,r.w);float e=1.5-length(1.5-kr)-.3;/* břeh zvlněný jako na vyšších stupních */if(ka)e+=(texture2D(uDet,p*.071+.4).r-.5)*.8+(texture2D(uDet,p*.17).g-.5)*.5;
   if(e>0.){float z=texture2D(uDet,p*.08+uCas*.01).r;vec3 o;if(pr)o=li(uDno)*(.012+.05*z);else if(uKap>1.5&&uKap<2.5)o=mix(vec3(.09,.03,.015),vec3(1.7,.5,.07),smoothstep(.35,.75,z));else{vec3 l=sv(p);o=mix(li(uTox2)*.4,li(uTox)*.42,z)*(.3+l*l*.7+li(uKeyC)*.28);}if(e<.1)o=o*1.5+.008;gl_FragColor=vec4(o,1.);return;}
   al*=.55;}
  if(!ven){if(pev(s.x)>.5)d=min(d,r.x);if(pev(s.y)>.5)d=min(d,r.y);if(pev(s.z)>.5)d=min(d,r.z*.8);if(pev(s.w)>.5)d=min(d,r.w*1.1);}al*=mix(.42,1.,smoothstep(0.,1.25,d));
  if(m.x>3.5&&m.x<4.5)al*=mix(.12,.5,smoothstep(.15,.2,length(fract(p*1.5)-.5)));
  float ra=length(p-uStred);al*=1.+.7*(1.-smoothstep(.03,.1,min(abs(ra-5.9),abs(ra-5.4))));
  gl_FragColor=vec4(lacine(al,vW,vec3(0.,1.,0.)),1.);return;}
 vec3 v=normalize(cameraPosition-vW);vec4 s=vec4(dl(t+vec2(-1,0)).x,dl(t+vec2(1,0)).x,dl(t+vec2(0,-1)).x,dl(t+vec2(0,1)).x);vec4 r=vec4(f.x,2.-f.x,f.y,2.-f.y);
 float la=0.;if(m.x>7.5){vec2 kr=vec2(1.5);if(abs(s.x-8.)>.5)kr.x=min(kr.x,r.x);if(abs(s.y-8.)>.5)kr.x=min(kr.x,r.y);if(abs(s.z-8.)>.5)kr.y=min(kr.y,r.z);if(abs(s.w-8.)>.5)kr.y=min(kr.y,r.w);float e=1.5-length(1.5-kr),nz=(texture(uD,vec3(p*.42,0.)).w-.5)*.55+(texture2D(uDet,p*.21).r-.5)*.7;la=e+nz+.1;
  if(la>.22){// propast: stěna z vrstev skály mizí v mlze, která zespodu svítí barvou místa; mlha leží v hloubce, proto se proti okraji posouvá
   float hv=abs(s.z-8.)>.5?f.y:abs(dl(t+vec2(0,-2)).x-8.)>.5?f.y+2.:9.;vec2 sm=v.xz/max(.3,v.y);
   float m1=texture2D(uDet,(p-sm*3.)*.045+uCas*vec2(.006,.003)).r,m2=texture2D(uDet,(p-sm*6.)*.075-uCas*vec2(.004,.007)).r,m3=texture2D(uDet,(p-sm*9.)*.16+uCas*.011).a;
   vec3 dno=li(uDno);float mh=m1*.62+m2*.38;vec3 dn=dno*(.008+.075*smoothstep(.3,.95,mh)+.12*pow(smoothstep(.5,1.,mh),3.)*(.4+m3));
   if(hv<8.){float y=(hv+nz)*1.15;vec2 zu=vec2(p.x*.21,-y*.24);vec3 zd=povrch(zu,vec2(0.));float zl_=dot(zd,vec3(.3,.5,.2)),zp=dot(povrch(zu+vec2(.004,0.),vec2(0.)),vec3(.3,.5,.2)),zq=dot(povrch(zu+vec2(0.,.004),vec2(0.)),vec3(.3,.5,.2));
    vec3 nn=normalize(vec3((zl_-zp)*2.6,.35+(zl_-zq)*2.6,1.));vec3 ka=zd*zd*.36*(.45+.8*texture2D(uDet,vec2(p.x,y)*.09).r);
    vec3 o=okoli(ka,0.,.9,nn,v)*1.3+brdf(ka,0.,.85,nn,v,uKey,li(uKeyC)*uKeyT*.5)+lampy(ka,0.,.8,vW,nn,v,.4)*1.3+scena(ka,nn,0.,.35)*.55;float de8=clamp((hv-.2)/2.7,0.,1.);
    dn=mix(o*1.5*pow(1.-de8,1.9)*smoothstep(-.25,.35,hv+nz)+ka*dno*de8*1.8,dn,smoothstep(.45,1.,de8));}
   gl_FragColor=vec4(dn*(.4+.6*smoothstep(.22,.34,la)),1.);return;}}
 // ---------- kapalina ----------
 // te_ = jak hluboko v kapalině bod je: pod nulou břeh, 1,2 střed; hladina se u břehu jemně vlní
 float mk=texture2D(uDet,p*.028).r*.6+texture2D(uDet,p*.071+.4).r*.4,te_=-9.;vec2 vl_=vec2(0.);
 if(m.x>2.5&&m.x<3.5){vec2 kr=vec2(1.5);if(abs(s.x-3.)>.5)kr.x=min(kr.x,r.x);if(abs(s.y-3.)>.5)kr.x=min(kr.x,r.y);if(abs(s.z-3.)>.5)kr.y=min(kr.y,r.z);if(abs(s.w-3.)>.5)kr.y=min(kr.y,r.w);
  te_=1.5-length(1.5-kr)-.38+(mk-.5)*.9+(texture2D(uDet,p*.17).g-.5)*.5+(texture2D(uDet,p*.5).a-.5)*.2;}
 if(uKap>1.5&&uKap<2.5&&te_>0.){// roztavený kov: tmavá kůra plave po žhavé hladině, u břehu tuhne
  vec2 q=p+vec2(uCas*.09,sin(uCas*.13)*.6),wr=(texture2D(uDet,q*.05).rg-.5)*2.2;float k1=texture2D(uDet,(q+wr)*.115+uCas*vec2(.004,.002)).b,k2=texture2D(uDet,(p-wr)*.27-uCas*.006).b,ku=texture2D(uDet,q*.047+.3).r;
  float zh=smoothstep(.62,.9,k1)*.8+smoothstep(.7,.95,k2)*.35+smoothstep(.56,.8,ku)*.55;zh*=smoothstep(.0,.35,te_);zh=max(zh,(.75-.5*k2)*smoothstep(.16,.04,abs(te_-.1)));
  float dy=.86+.14*sin(uCas*1.3+ku*9.);vec3 kura=vec3(.028,.022,.021)*(.4+1.5*k2);vec3 n=normalize(vec3((k1-.5)*.8,1.,(k2-.5)*.8));
  vec3 o=okoli(kura,0.,.6,n,v)+lampy(kura,0.,.45,vW,n,v,.5);o+=mix(vec3(.55,.075,.006),vec3(1.9,.62,.10),smoothstep(.35,1.05,zh))*zh*dy*1.35;gl_FragColor=vec4(o,1.);return;}
 if(te_>0.){vec2 w1=texture2D(uDet,p*.075+uCas*vec2(.016,.011)).rg-.5,w2=texture2D(uDet,p*.19-uCas*vec2(.021,.017)).rg-.5;vl_=(w1+w2*.7)*(uKap>.5&&uKap<1.5?.35:.6);}
 // Posun vzorku podle úhlu pohledu vytváří hloubku spár bez posunu značek útoků.
 vec4 a,nr;float hlo=max(0.,te_)*.9;vec2 ods=v.xz/max(.24,v.y);
 pov(te_>0.?p-ods*hlo*.55+vl_*hlo*.7:p,a,nr);
 if(uMl.a>.5&&te_<=0.&&distance(cameraPosition,vW)<15.)pov(p-ods*.066*(1.-a.a),a,nr);
 vec3 al=a.rgb*a.rgb;float vys=a.a,ro=nr.z,ao=nr.w;vec2 nx=(nr.xy-.5)*2.;
 // velké skvrny rozbijí opakování vzoru, blízký detail dodá ostrost jen z první osoby
 float vel_=texture2D(uDet,p*.0131+.23).g;al*=(.72+.5*mk)*mix(vec3(.93,.98,1.06),vec3(1.08,1.01,.9),vel_)*1.12;
 vec4 de=vec4(.5);if(uMl.a>.5){de=texture(uD,vec3(p*.9,0.));nx+=(de.xy-.5)*.55;al*=.82+.36*de.z;}else de.z=.35+.5*mk;
 vec2 dp=p-uStred;float rad=length(dp),kov=0.,sirka=clamp(fwidth(rad),.02,.16);
 if(rad<6.35){
  float vz=rozeta(dp)+.09*(de.z-.5),f=sirka;
  float linka=1.-smoothstep(.025,.025+f,abs(vz));
  float lem=1.-smoothstep(.08,.08+f,abs(vz));
  float dr=abs(fract(rad*1.35)-.5);
  float rez=min(dr,abs(sin(atan(dp.y,dp.x+.001)*12.))*rad*.11);
  vec3 kamen=mix(vec3(.10,.105,.115),al*1.2,.45)*(.6+mk*.7)*(.62+vys*.6);
  kamen*=.55+.45*smoothstep(0.,.04,rez);
  kamen=mix(kamen,kamen*.22,lem);
  kov=linka*smoothstep(.2,.6,vys)*mix(.24,1.,smoothstep(1.4,3.6,rad));
  al=mix(al,mix(kamen,vec3(.36,.25,.13),kov),1.-smoothstep(6.18,6.35,rad));
  nx*=.7;ro=mix(ro,.34,kov);
 }
 for(int i=0;i<4;i++){vec2 q=p-uMed[i].xy;float R=uMed[i].z;if(R<=0.||dot(q,q)>R*R)continue;q*=6./R;float vz=mozaika(q)+.05*(vel_-.5)+.05*(vys-.5),f=max(sirka*0.+fwidth(q.x)*.9,.015),rq=length(q);
  float kr_=smoothstep(5.98,5.9,rq),li_=(1.-smoothstep(0.,f,vz)),op=smoothstep(.12,.42,vys+.25*mk);float lem=(1.-smoothstep(.03,.07+f,vz))*(1.-li_);
  al=mix(al,al*mix(.78,.62,step(5.45,rq)),kr_);al*=1.-.62*lem*kr_;kov=li_*op*kr_*(uMedT>5.5?0.:1.);if(uMedT>5.5)al*=1.-.5*li_*kr_;else al=mix(al,li(uMedC)*(.8+.7*mk)*(.75+.5*vys),kov*.5);ro=mix(ro,.36,kov*.5);nx*=1.-.4*kov;break;}
 // kaluže: voda stojí v prohlubních tam, kde je místo níž
 float x0=te(p),mok=x0<.5?uMok.x:x0<1.5?uMok.y:x0<2.5?uMok.z:uMok.w;if(ven&&mok>=0.)mok=min(1.,mok+.22*uBoure.x);float niz=mok>.01?texture2D(uDet,p*.033+.7).r*.7+texture2D(uDet,p*.11+.2).r*.3:0.,hla=(niz-.62+mok*.3)*1.9,vl=mok>.01?smoothstep(-.03,.07,hla-(vys-.28)*.8)*(1.-kov):0.,vlh=mok>.01?smoothstep(-.35,.06,hla-(vys-.28)*.8):0.;
 if(mok<0.){float q=.02,e2=.02;vec2 g1=vec2(texture2D(uDet,p*q+vec2(e2,0.)).r-texture2D(uDet,p*q-vec2(e2,0.)).r,texture2D(uDet,p*q+vec2(0.,e2)).r-texture2D(uDet,p*q-vec2(0.,e2)).r);nx-=g1*.42;al*=.94+.14*texture2D(uDet,p*q).r;}
 al*=1.-.42*vlh;ro=mix(ro,max(.28,ro*.62),vlh);nx*=1.-.93*vl;ro=mix(ro,.1,vl);al*=1.-.45*vl;ao=mix(ao,1.,vl*.7);
 // Každý metr má posunutý okamžik dopadu, souřadnice odpovídají bourka() v obraz.js.
 if(ven&&vl>.02&&uBoure.x>0.){
  ivec2 bunka=ivec2(floor(p));
  int seed=(bunka.x*73+bunka.y*151+bunka.x*bunka.y*13)&255;
  float vek=fract(uBoure.z*1.25+float((seed*47)&255)/256.-.66);
  if(float(seed)/256.<uBoure.x&&vek<.34){
   vec2 od=fract(p)-.32-.36*vec2((seed*31)&255,(seed*67)&255)/256.;
   float r=length(od),okraj=1.-smoothstep(.006,.039,abs(r-vek*.77));
   nx+=od/max(.02,r)*okraj*(.34-vek)*.42*vl;
  }
 }
 // břeh: vlhký pás, u žhavého kovu ohořelý a zevnitř osvícený
 float breh=te_>-8.?smoothstep(-.75,.0,te_):0.;al*=1.-.55*breh;ro=mix(ro,uKap>1.5&&uKap<2.5?.8:.3,breh);
 vec3 n=normalize(vec3(nx.x,1.,nx.y));
 // kde je povrch drobnější než obrazový bod, odlesk se rozptýlí místo třpytu
 ro=min(1.,ro+min(.4,length(fwidth(n))*1.1));float luna=mesic(vW),st=1.;{vec3 q=li(uKeyC)*uKeyT*luna;if(max(q.r,max(q.g,q.b))*uKey.y>.012)st=stin(vW,vec3(0.,1.,0.));}
 if(m.x>3.5&&m.x<4.5){vec2 g=fract(p*1.5)-.5;float l=length(g);al=mix(al,vec3(.055,.055,.062),.85);ro=.42;ao*=smoothstep(.13,.2,l);al*=mix(.1,1.,smoothstep(.15,.2,l));if(l<.27&&l>.17)n=normalize(vec3(-g.x*2.,1.,-g.y*2.));}
 float d=9.;if(!ven){if(pev(s.x)>.5)d=min(d,r.x);if(pev(s.y)>.5)d=min(d,r.y);if(pev(s.z)>.5)d=min(d,r.z*.8);if(pev(s.w)>.5)d=min(d,r.w*1.1);}else{// venku: vyšlapaná cesta mezi budovami, míry má i venku.js
  vec2 ce=abs(mod(p+vec2(23.,22.),vec2(46.,44.))-vec2(23.,22.));float cx=min(ce.x,ce.y)+(mk-.5)*1.8+(de.z-.5)*.5,cs=smoothstep(1.9,1.2,cx);al=mix(al,vec3(.20,.165,.12)*(.35+de.z*.9),cs*.85);ro=mix(ro,.9,cs);}
 if(m.x>7.5){al*=mix(1.,.45,smoothstep(-.35,.22,la));ao*=smoothstep(.3,.0,la);
  // ulomený okraj propasti chytá světlo
  float ok=smoothstep(-.16,.04,la)*(1.-smoothstep(.13,.21,la));al=mix(al,al*2.1+.02,ok*.8);ao=mix(ao,1.,ok);}
 ao*=mix(.38,1.,smoothstep(.0,1.25,d));if(d<1.)ro=mix(ro,.9,.5);
 // prach a popel u paty zdí
 float usady=(1.-smoothstep(.02,1.36,d))*(1.-smoothstep(.24,.72,de.z));
 al*=mix(vec3(1.),vec3(.69,.61,.53),usady*(1.-kov));ro=mix(ro,.93,usady*.68);
 vec3 mes=li(uKeyC)*uKeyT*luna*st*(1.-uTma*.5);
 vec3 o=okoli(al,0.,ro,n,v)*ao*pritmi(p.y)+brdf(al,0.,ro,n,v,uKey,mes*mix(1.,ao,.6))+lampy(al,0.,ro,vW,n,v,.5)*mix(1.,ao,.7);
 float fres=pow(1.-clamp(dot(n,v),0.,1.),3.);
 // Protažený obraz rozet v hlavní a bočních lodích.
 if(uPrizemi>.5 && p.y>7. && p.y<31. && n.y>.55){
  float osa=93.+12.*floor((p.x-93.)/12.+.5);
  bool hlavni=osa==93.;
  vec2 q=vec2(p.x-osa,p.y-(hlavni?19.:14.))/(hlavni?vec2(5.3,11.):vec2(3.2,6.5));
  float r2=dot(q,q);
  if(r2<1. && abs(osa-93.)!=12. && osa>=9. && osa<=177.){
   vec3 barva=texture2D(uVzor,vec2(.25,.75)+q*.242,1.).bgr;
   o+=li(barva)*vec3(.58,.88,1.26)*(al+.024)*ao*(1.-smoothstep(.64,1.,r2));
  }
 }
 if(ven)o+=uBoure.y*vec3(.46,.64,.92)*(al*.72+vec3(.023+.11*vl))*ao;
 // v kaluži se zrcadlí nebe a vzdálenější světla
 if(vl+vlh>.02){vec3 lesk=sv(p-v.xz*min(5.,1.65/max(.2,v.y)));o+=(vl+.25*vlh)*ao*((li(uAmb)*.55+li(uKeyC)*uKeyT*.05)*(.3+.35*mk)*(.2+fres*1.4)+lesk*lesk*(.055+.42*fres));}
 o+=kov*li(uKeyC)*uKeyT*.022*(.3+luna*st);
 if(te_>-8.){
  if(uKap>1.5&&uKap<2.5)o+=al*vec3(3.4,1.05,.2)*pow(breh,2.)*(.8+.2*sin(uCas*1.3))+vec3(.5,.09,.01)*smoothstep(-.12,.0,te_)*.5;
  else if(te_>0.){vec3 vn=normalize(vec3(vl_.x*.55,1.,vl_.y*.55)),t1=li(uTox),t2=li(uTox2);float hl=smoothstep(.0,1.1,te_);
   vec3 svt=okoli(vec3(1.),0.,1.,vec3(0.,1.,0.),v)+mes*.55+sv(p)*sv(p)*.8;
   if(uKap>.5&&uKap<1.5){// jed: hustý, zakalený, po hladině se táhne pěna a praskají bubliny
    vec2 wr=(texture2D(uDet,p*.045+uCas*vec2(.006,-.004)).rg-.5)*3.;float z=texture2D(uDet,(p+wr)*.06).r,z2=texture2D(uDet,(p-wr*.7)*.16+uCas*.004).a;float pe=smoothstep(.55,.78,z*.75+z2*.3);
    vec3 te2=mix(t2*.16,t2*.62,smoothstep(.3,.8,z));te2=mix(te2,t1*.30+.02,pe*.7);o=mix(o,te2*svt*.95+t1*.014*smoothstep(.45,.8,z2),smoothstep(-.02,.34,te_));
    vec2 bg=p*.95,bi=floor(bg),bf=fract(bg);float bh=fract(sin(dot(bi,vec2(12.98,78.23)))*43758.5),fa=fract(uCas*(.18+.2*bh)+bh*9.),br=.04+.3*bh*bh*sqrt(fa),bd=length(bf-.3-.4*vec2(bh,fract(bh*7.3)))-br;float zv=step(.8,fract(bh*5.7))*smoothstep(1.,.93,fa)*smoothstep(.12,.3,te_);o+=zv*(svt*t1*.5+.01)*(smoothstep(.028,.0,abs(bd))+.25*smoothstep(.0,-.05,bd));if(bd<.0)vn=normalize(vn+zv*vec3(.4,0.,-.5));
   }else{// voda: dno mizí do hloubky, na hladině odlesk; solanka je mléčná
    float mle=uKap>2.5?1.:0.;vec3 poh=mix(vec3(2.3,1.15,.95),vec3(.9,1.1,1.05),mle);vec3 zak=mix(t2*.55+t1*.03,t1*.34,mle);o=mix(zak*svt,o,exp(-hlo*poh*1.35));
    float kau=pow(max(0.,1.-abs(texture2D(uDet,p*.13+uCas*.014).r-texture2D(uDet,p*.13+.5-uCas*.012).r)*8.),3.);o+=al*kau*svt*.5*exp(-hlo*1.6)*smoothstep(.0,.3,te_);}
   // hladina
   float fr2=.03+.97*pow(1.-clamp(dot(vn,v),0.,1.),5.);vec3 lk=sv(p-v.xz*min(6.,2.2/max(.2,v.y))+vl_*2.);o+=(brdf(vec3(0.),0.,.13,vn,v,uKey,mes*1.5)+lampy(vec3(0.),0.,.14,vW,vn,v,.4)*1.3+(li(uAmb)*.9+li(uKeyC)*uKeyT*.09)*(fr2+.05*smoothstep(-.1,.25,vl_.x+vl_.y))+lk*lk*(fr2*1.6+.02))*smoothstep(.0,.16,te_);
   // okraj hladiny: tenká vlnka
   o+=svt*(uKap>.5&&uKap<1.5?t1*.6:vec3(.10,.115,.12))*smoothstep(.075,.0,abs(te_-.07-.05*sin(uCas*.9+mk*30.)))*smoothstep(.35,.65,texture2D(uDet,p*.23+uCas*.01).r)*.8;}}
 // Světlo prosakující přes rytinu rozety.
 float pruh=sin(rad*2.15-uCas*.64+mk*3.);
 if(rad<6.35)o+=kov*vec3(.02,.12,.15)*smoothstep(.2,.99,pruh)*smoothstep(1.75,4.8,rad);
 if(ven){vec2 g=p/2.-.5,i=floor(g),q=fract(g);float vi=mix(mix(dl(i).y,dl(i+vec2(1,0)).y,q.x),mix(dl(i+vec2(0,1)).y,dl(i+1.).y,q.x),q.y);o=mix(mlha(p)*.6,o,smoothstep(.02,.55,vi));}
 gl_FragColor=vec4(o,1.);}
 void main(){if(uJamN>0&&vJame(vW.xz))discard;if(tmave(vW)){gl_FragColor=vec4(0.,0.,0.,1.);return;}hl();gl_FragColor.rgb=uLev>.5?dalkaL(gl_FragColor.rgb,vW):dalka(gl_FragColor.rgb,vW);}`});
// hrubší tvar pro slabou grafiku: blízké body se slijí do jednoho, zbylé trojúhelníky kreslí jen jiný seznam čísel nad stejnými body
export function shluk(g,n){const p=g.attributes.position,i=g.index.array,c=g.index.count;g.boundingBox||g.computeBoundingBox();const b=g.boundingBox,K=g.attributes.aK,s=K?.016:Math.max(b.max.x-b.min.x,b.max.y-b.min.y,b.max.z-b.min.z)/n||1,M=new Map,k=new Int32Array(p.count).fill(-1),o=[];const z=v=>{if(k[v]>=0)return k[v];const q=((p.getX(v)-b.min.x)/s|0)*1048576+((p.getY(v)-b.min.y)/s|0)*1024+((p.getZ(v)-b.min.z)/s|0)+(K?K.getX(v)*1099511627776:0);let r=M.get(q);if(r===undefined)M.set(q,r=v);return k[v]=r};
 for(let t=0;t<c;t+=3){const a=z(i[t]),e=z(i[t+1]),f=z(i[t+2]);if(a!=e&&e!=f&&a!=f)o.push(a,e,f)}return new T.BufferAttribute(p.count<65536?new Uint16Array(o):new Uint32Array(o),1)}
export function hrube(sc,v){sc.traverse(m=>{const g=m.geometry;if(!m.isMesh||!g?.index||!g.attributes.position||m.material.transparent)return;const u=g.userData,i0=u.i0||(u.i0=g.index),c=i0.count/3;if(c<3000)return;if(v&&!u.i1)u.i1=shluk(g,c>15000?120:80);const i=v?u.i1:i0;if(g.index!=i)g.setIndex(i)})}
// totéž po kouscích dopředu, aby první snížení kvality uprostřed souboje nezadrhlo; vrátí pravdu, když je hotovo
export function hrubePredem(sc,ms){const t=performance.now();let ok=true;sc.traverse(m=>{if(!ok)return;const g=m.geometry;if(!m.isMesh||!g?.index||!g.attributes.position||m.material.transparent)return;const u=g.userData,c=(u.i0||g.index).count/3;if(c<3000||u.i1)return;if(performance.now()-t>=ms){ok=false;return}u.i0=u.i0||g.index;u.i1=shluk(g,c>15000?120:80)});return ok}
// ---------- hromadné kreslení ----------
const W=new T.Vector3,X=new T.Vector3,B=new T.Vector3(0,1,0),K=new T.Color;
export class Dil{ // jeden druh dílu, libovolně mnoho kusů
 constructor(sc,g,n=40,o={}){this.rucni=!!o.mat;this.n=n;this.i=0;const it=this.it=new T.InstancedBufferAttribute(new Float32Array(n*4),4);it.setUsage(T.DynamicDrawUsage);g.setAttribute('iT',it);const q=new T.InstancedMesh(g,o.mat||(o.vrch?mVrch:o.strop?mStrop:o.hlina?mHlina:o.stavba?mStavba:o.post?mPostava:mTvar),n);q.frustumCulled=false;q.renderOrder=o.mat?8.5:o.ro||1;q.count=0;q.visible=false;q.instanceMatrix.setUsage(T.DynamicDrawUsage);if(!o.bezStinu&&!o.mat)q.layers.enable(1);sc.add(q);this.m=[q]}
 m4(m,r=0,g=0,b=0,a=0,z=m.elements[14]){if(this.i>=this.n)return;this.m[0].setMatrixAt(this.i,m);if(!this.rucni)this.m[0].instanceMatrix.array[this.i*16+13]+=vyska(z);this.it.setXYZW(this.i++,r,g,b,a)}
 dej(x,y,z,s=1,rx=0,ry=0,rz=0,sy=s,sz=s){M.compose(W.set(x,y,z),Q.setFromEuler(E.set(rx,ry,rz,'YXZ')),X.set(s,sy,sz));this.m4(M)}
 // stavba s násobkem barvy podle čtvrti
 dejB(x,y,z,s,ry,sy,c){M.compose(W.set(x,y,z),Q.setFromEuler(E.set(0,ry,0,'YXZ')),X.set(s,sy,s));this.m4(M,c[0],c[1],c[2],-1)}
 konec(){const v=this.i>0,q=this.m[0];q.count=this.i;q.visible=v;if(v){const a=q.instanceMatrix;a.clearUpdateRanges();a.addUpdateRange(0,this.i*16);a.needsUpdate=true;this.it.clearUpdateRanges();this.it.addUpdateRange(0,this.i*4);this.it.needsUpdate=true}this.i=0}}
// Neprůsvitnost se u nich sčítá nad jedničku, závěr obrazu podle toho pozná značky útoků a nechá jim barvu.
export class Plocha{ // jednobarevné efekty: záblesky, stopy, značky. Barvy převádí na světlo, f může tvar rozostřit
 constructor(sc,g,n,o={}){this.n=n;this.i=0;const m=this.mt=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:o.svit&&!o.bezA?T.AdditiveBlending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:o.bezA?T.OneFactor:T.OneMinusSrcAlphaFactor,blendSrcAlpha:o.zem||o.bezA?T.ZeroFactor:T.OneFactor,blendDstAlpha:T.OneFactor,depthTest:!o.vzdy,uniforms:{uCas:U.uCas},vertexShader:`attribute vec4 iT;varying vec4 vT;varying vec2 vU,vR;varying vec3 vP,vW;varying float vN,vS_;void main(){vR=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz));vW=(instanceMatrix*vec4(position,1.)).xyz;vS_=fract(instanceMatrix[3].x*.37+instanceMatrix[3].z*.23)*40.;vT=iT;vT.rgb=iT.rgb*iT.rgb*(iT.rgb*.31+.69);vU=uv;vP=position;gl_Position=viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);vN=length(gl_Position.xyz);gl_Position=projectionMatrix*gl_Position;}`,fragmentShader:`uniform float uCas;varying vec4 vT;varying vec2 vU,vR;varying vec3 vP,vW;varying float vN,vS_;${o.h||''}void main(){${o.f||'gl_FragColor=vT;'}gl_FragColor.rgb*=${(o.jas||1.4).toFixed(2)};gl_FragColor.a*=smoothstep(.3,2.2,vN);}`});
  this.it=new T.InstancedBufferAttribute(new Float32Array(n*4),4);this.it.setUsage(T.DynamicDrawUsage);g.setAttribute('iT',this.it);this.m=new T.InstancedMesh(g,m,n);this.m.frustumCulled=false;this.m.renderOrder=o.ro||6;this.m.visible=false;sc.add(this.m);
  // o.zem: zabarvení země, nezapisuje průhlednost, takže ho závěr obrazu nebere jako svítící značku
  // o.varuj: předzvěsti nepřátel (červená a zlatá) se po všech efektech nakreslí ještě jednou, takže je nepřekryje ani velká palba
  if(o.varuj){const v=m.clone();v.uniforms.uCas=U.uCas;v.blending=T.CustomBlending;v.vertexShader=m.vertexShader.replace('vU=uv;','vU=uv;float vr=iT.r>.8&&(max(iT.g,iT.b)<.46||iT.g>.55&&iT.g<.82&&iT.b<.32)?1.:0.;vT.a*=.62;').replace(/}$/,'if(vr<.5)gl_Position=vec4(9.,9.,9.,1.);}');const q=this.m2=new T.InstancedMesh(g,v,n);q.instanceMatrix=this.m.instanceMatrix;q.frustumCulled=false;q.renderOrder=7.9;q.visible=false;sc.add(q)}}
 dej(x,y,z,sx,sy,sz,rx,ry,rz,c,a=1){if(this.i>=this.n)return;M.compose(W.set(x,y+vyska(z),z),Q.setFromEuler(E.set(rx,ry,rz,'YXZ')),X.set(sx,sy,sz));this.m.setMatrixAt(this.i,M);K.set(c);this.it.setXYZW(this.i++,K.r,K.g,K.b,a)}
 usek(ax,ay,az,bx,by,bz,r,c,a=1){if(this.i>=this.n)return;ay+=vyska(az);by+=vyska(bz);W.set(bx-ax,by-ay,bz-az);const l=W.length();if(l<.001)return;Q.setFromUnitVectors(B,W.divideScalar(l));M.compose(W.set((ax+bx)/2,(ay+by)/2,(az+bz)/2),Q,X.set(r,l,r));this.m.setMatrixAt(this.i,M);K.set(c);this.it.setXYZW(this.i++,K.r,K.g,K.b,a)}
 konec(){this.m.count=this.i;this.m.visible=this.i>0;if(this.m2){this.m2.count=this.i;this.m2.visible=this.i>0}if(this.i){this.m.instanceMatrix.needsUpdate=true;this.it.needsUpdate=true}this.i=0}}
// zásobník matic pro kosti
const PO=Array.from({length:16000},()=>new T.Matrix4);let pi=0;export const novySnimek=()=>pi=0,matice=()=>PO[pi++%16000];
export function kost(r,x,y,z,rx=0,ry=0,rz=0,s=1){const m=PO[pi++%16000];M.compose(W.set(x,y,z),Q.setFromEuler(E.set(rx,ry,rz,'YXZ')),X.set(s,s,s));return r?m.multiplyMatrices(r,M):m.copy(M)}
// Světelná mapa: malý obraz okolí kamery, do kterého se sčítají všechna světla snímku.
export class Svetla{constructor(n=760){this.n=n;this.i=0;this.rt=new T.WebGLRenderTarget(384,320,{type:T.HalfFloatType,depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter});U.uSv.value=this.rt.texture;const g=new T.InstancedBufferGeometry;g.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));g.setIndex([0,1,2,0,2,3]);this.p=new T.InstancedBufferAttribute(new Float32Array(n*4),4);this.c=new T.InstancedBufferAttribute(new Float32Array(n*3),3);this.p.setUsage(T.DynamicDrawUsage);this.c.setUsage(T.DynamicDrawUsage);g.setAttribute('iP',this.p);g.setAttribute('iC',this.c);this.m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{uSvR:U.uSvR},transparent:true,depthTest:false,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,vertexShader:'attribute vec4 iP;attribute vec3 iC;uniform vec4 uSvR;varying vec2 u;varying vec4 c;void main(){u=position.xy;c=vec4(iC,dot(iC,vec3(.35,.5,.15))*iP.w);gl_Position=vec4((iP.xy+position.xy*iP.z-uSvR.xy)/uSvR.zw*2.,0.,1.);}',fragmentShader:'varying vec2 u;varying vec4 c;void main(){float d=dot(u,u);float a=max(0.,1.-d);gl_FragColor=c*a*a*(.3+.7*a)/(1.+d*1.5);}'}));this.m.frustumCulled=false;this.sc=new T.Scene;this.sc.add(this.m);this.cam=new T.Camera;this.k=new T.Color}
 stred(x,z,w,h){const a=w/384,b=h/320;U.uSvR.value.set(Math.round(x/a)*a,Math.round(z/b)*b,w,h)}
 dej(x,z,r,c,s=1,y=1.15){if(this.i>=this.n)return;const q=U.uSvR.value;if(Math.abs(x-q.x)>q.z/2+r||Math.abs(z-q.y)>q.w/2+r)return;this.k.set(c);this.p.setXYZW(this.i,x,z,r*1.12,y);this.c.setXYZ(this.i++,this.k.r*s,this.k.g*s,this.k.b*s)}
 konec(r){const g=this.m.geometry;g.instanceCount=this.i;this.p.needsUpdate=this.c.needsUpdate=true;this.i=0;const t=r.getRenderTarget(),q=U.uSv.value;U.uSv.value=null;r.setRenderTarget(this.rt);r.setClearColor(0,0);r.clear();r.render(this.sc,this.cam);r.setClearColor(0,1);r.setRenderTarget(t);U.uSv.value=q}}
const ctyr=()=>{const g=new T.InstancedBufferGeometry;g.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));g.setIndex([0,1,2,0,2,3]);return g};
// Kresby z atlasu 4×4: na zemi (obtisky) nebo čelem ke kameře (spraje)
export class Kresby{constructor(sc,tex,n,o={}){this.n=n;this.i=0;const g=ctyr();this.a=['iP','iR','iT'].map(k=>{const b=new T.InstancedBufferAttribute(new Float32Array(n*4),4);b.setUsage(T.DynamicDrawUsage);g.setAttribute(k,b);return b});this.k=new T.Color;
  this.m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{...U,tA:{value:tex}},transparent:true,depthWrite:false,depthTest:!o.vzdy,side:T.DoubleSide,blending:o.svit?T.AdditiveBlending:T.NormalBlending,vertexShader:`attribute vec4 iP,iR,iT;varying vec2 vU,vR;varying vec4 vT;varying vec3 vW;varying float vS;void main(){float c=cos(iR.x),s=sin(iR.x);vec2 q=position.xy*vec2(iR.y,1.)*iP.w;q=vec2(q.x*c-q.y*s,q.x*s+q.y*c);vR=vec2(c,s);vU=(vec2(mod(iR.z,4.),floor(iR.z/4.))+vec2(position.x*.494+.5,.5-position.y*.494))/4.;vU.y=1.-vU.y;vT=iT;vS=iR.w;${o.zem?'vW=vec3(iP.x+q.x,iP.y,iP.z-q.y);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);':'vW=iP.xyz;vec4 v=viewMatrix*vec4(iP.xyz,1.);v.xy+=q;gl_Position=projectionMatrix*v;'}}`,
   fragmentShader:LIT+`uniform sampler2D tA;varying vec2 vU,vR;varying vec4 vT;varying vec3 vW;varying float vS;void main(){${o.zem?'if(uJamN>0&&vJame(vW.xz))discard;':''}vec4 t=texture2D(tA,vU);if(t.a<.01)discard;t.a*=smoothstep(.5,3.4,distance(vW,cameraPosition));vec3 b=li(vT.rgb);${o.barva?'vec3 al=li(t.rgb)*b;if(uLev>.5){gl_FragColor=vec4(mix(lacine(al,vW,vec3(0.,1.,0.)),al*2.2,vS),t.a*vT.a);return;}vec2 h=vec2(dFdx(t.g),dFdy(t.g))*3.;vec3 v=normalize(cameraPosition-vW),n=normalize(vec3(-h.x,1.,h.y));float st=stin(vW,vec3(0.,1.,0.)),ro=t.r<.35&&t.r>t.g*1.9?.2:.8;vec3 c=okoli(al,0.,ro,n,v)+brdf(al,0.,ro,n,v,uKey,li(uKeyC)*1.9*st)+lampy(al,0.,ro,vW,n,v,.5);c=mix(c,al*2.2,vS);gl_FragColor=vec4(c,t.a*vT.a);':'float g=t.r;vec3 c=b*(.35+g*1.3);vec3 l=li(uAmb)*1.5+li(uKeyC)*.7+sv(vW.xz)*sv(vW.xz)*1.6;c=mix(c*l,b*(.5+g*g*3.4),min(1.,vS));gl_FragColor=vec4(c,t.a*vT.a);'}${o.svit?'':'if(uMl.a>0.){float f=1.-exp(-pow(distance(vW,cameraPosition)*.032,1.6));'+(o.zem?'gl_FragColor.a*=1.-f;':'gl_FragColor.rgb=mix(gl_FragColor.rgb,uMl.rgb,f*uMl.a);')+'}'}}`}));this.m.frustumCulled=false;this.m.renderOrder=o.ro||7;sc.add(this.m)}
 // s = svítivost 0..1, pom = poměr šířky k výšce
 dej(x,y,z,v,uh,bu,c,a=1,s=0,pom=1){if(this.i>=this.n||v<=0||a<=0)return;const i=this.i++;this.k.set(c);this.a[0].setXYZW(i,x,y+vyska(z),z,v);this.a[1].setXYZW(i,uh,pom,bu,s);this.a[2].setXYZW(i,this.k.r,this.k.g,this.k.b,a)}
 konec(){this.m.geometry.instanceCount=this.i;this.m.visible=this.i>0;if(this.i)for(const b of this.a){b.clearUpdateRanges();b.addUpdateRange(0,this.i*4);b.needsUpdate=true}this.i=0}}
