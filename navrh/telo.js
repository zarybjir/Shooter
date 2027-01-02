// Tělo hrobníka: jedna souvislá síť ohýbaná kostrou, povrchy z teloTex (nitě, póry, vlákna) a látka kabátu, pláště a šátku počítaná po bodech.
// Tvary dílů bere z hrobnik.js, matice kostí dostává od hrdina() v pohyb.js. Lehká síť je do hry, hustá do úvodu.
import{T,U,LIT}from'./jadro.js';import{vyska}from'./podzemi.js';import{teloTex}from'./malba.js';import{MIRY,ik}from'./kostra.js';import{TELO_D,RUKAVY,portret}from'./hrobnik.js';import{UCHOPY}from'./uchopy.js';import{D as DILY}from'./postavy.js';
const{sin,cos,PI,abs,min,max,hypot,sqrt,exp,floor,ceil,round}=Math,cl=(x,a,b)=>x<a?a:x>b?b:x,hl=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const KB={pan:0,trup:1,hlava:2,klob:3,ramP:4,preP:5,rukP:6,ramL:7,preL:8,rukL:9,steL:10,holL:11,botL:12,steP:13,holP:14,botP:15,lamp:16,lopata:17,hav:18,havH:19,havP:20,havL:21,rukQ:22},NB=23;
// povrchy: 0 vlna, 1 kůže, 2 pleť, 3 plátno, 4 plst, 5 kov, 6 dřevo, 7 vlasy, 8 vosk, 9 hlína
const LAT={vlna:0,platno:3,plst:4,kuze:1};
const MER=[9,5,7.5,8,5.5,4,4.4,1,1,2];// kolikrát se povrch vejde do metru
const C0=new T.Color,barva=c=>{C0.set(c);return[C0.r,C0.g,C0.b]};
const M=new T.Matrix4,V=(x,y,z)=>new T.Vector3(x,y,z),E=new T.Euler(0,0,0,'YXZ'),Q=new T.Quaternion;
// Stavitel se stejnými příkazy jako Kus, jen každý bod nese hladkou normálu, souřadnice povrchu a vazbu na kosti
class Sit{constructor(hu){this.hu=hu;this.hust=1;this.mt=0;this.lt='vlna';this.znak=0;this._p=[];this._n=[];this._t=[];this._c=[];this._m=[];this._k=[];this._i=[];this.vaz=null;this.spin=null}
 mat(m){this.mt=m;return this}
 druh(){return this.znak==9?2:this.mt=='latka'?LAT[this.lt]:{kuze:1,kov:5,drevo:6,srst:7,kost:8,hlina:9,sklo:5}[this.mt]??0}
 bod(x,y,z,nx,ny,nz,u,v,c,d,sv,ta=0){const w=this.vaz(x,y,z),i=this._p.length/3;this._p.push(x,y,z);this._n.push(nx,ny,nz);this._t.push(u,v);this._c.push(c[0],c[1],c[2]);this._m.push(d,sv,this.spin?this.spin(x,y,z):0,1);this._k.push(w[0],w[1],w[2],ta);return i}
 // plocha z funkce: normála ze sousedů, u se uzavře, když se kraje potkají
 pl(c,f,nu,nv,k=0,z=0){nu=max(3,round(nu*this.hu*1.25));nv=max(2,round(nv*this.hu*1.25));const P=[],W=nv+1,fc=c.bod?c:null,B=fc?null:barva(typeof c=='function'?c():c),d=this.druh();for(let i=0;i<=nu;i++)for(let q=0;q<=nv;q++)P.push(f(i/nu,q/nv));const o=(a,b)=>hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);let zav=1,Lu=0,Lv=0;for(let q=0;q<=nv;q++)if(o(P[q],P[nu*W+q])>.0015)zav=0;const pq=nv>>1,pi=nu>>1;for(let i=0;i<nu;i++)Lu+=o(P[i*W+pq],P[(i+1)*W+pq]);for(let q=0;q<nv;q++)Lv+=o(P[pi*W+q],P[pi*W+q+1]);const me=MER[d],Uu=max(1,round(Lu*me*2)/2),Vv=Lv*me,b0=this._p.length/3;
  for(let i=0;i<=nu;i++)for(let q=0;q<=nv;q++){const l=i>0?P[(i-1)*W+q]:zav?P[(nu-1)*W+q]:P[q],r=i<nu?P[(i+1)*W+q]:zav?P[W+q]:P[nu*W+q],a=P[i*W+max(0,q-1)],e=P[i*W+min(nv,q+1)],ux=r[0]-l[0],uy=r[1]-l[1],uz=r[2]-l[2],vx=e[0]-a[0],vy=e[1]-a[1],vz=e[2]-a[2];let nx=vy*uz-vz*uy,ny=vz*ux-vx*uz,nz=vx*uy-vy*ux;const L=hypot(nx,ny,nz)||1,p=P[i*W+q];this.bod(p[0],p[1],p[2],nx/L,ny/L,nz/L,i/nu*Uu,q/nv*Vv,fc?fc(i/nu,q/nv,p):B,d,z)}
  for(let i=0;i<nu;i++)for(let q=0;q<nv;q++){const a=b0+i*W+q;this._i.push(a,a+1,a+W+1,a,a+W+1,a+W)}return this}
 // trubka podél křivky
 h(c,pts,r0,r1,k=0,z=0,n=8,d=5){n=max(2,round(n*this.hu*1.1));d=max(4,round(d*1.5*this.hu));const B=barva(c),D=this.druh(),cu=new T.CatmullRomCurve3(pts.map(a=>V(...a))),fr=cu.computeFrenetFrames(n),L=cu.getLength(),me=MER[D],Uu=max(.5,6.283*(r0+r1)/2*me),b0=this._p.length/3;for(let i=0;i<=n;i++){const o=cu.getPointAt(i/n),R=r0+(r1-r0)*i/n;for(let j=0;j<=d;j++){const a=j/d*2*PI,x=fr.normals[i],y=fr.binormals[i],nx=x.x*cos(a)+y.x*sin(a),ny=x.y*cos(a)+y.y*sin(a),nz=x.z*cos(a)+y.z*sin(a);this.bod(o.x+nx*R,o.y+ny*R,o.z+nz*R,nx,ny,nz,j/d*Uu,i/n*L*me,B,D,z)}}const W=d+1;for(let i=0;i<n;i++)for(let j=0;j<d;j++){const a=b0+i*W+j;this._i.push(a,a+1,a+W+1,a,a+W+1,a+W)}return this}
 // vlas: úzká stužka, místo normály nese směr
 vl(c,pts,w0,w1,n=5){const B=barva(c),cu=new T.CatmullRomCurve3(pts.map(a=>V(...a))),b0=this._p.length/3,s=Math.random()*6.28;for(let i=0;i<=n;i++){const u=i/n,o=cu.getPoint(u),t=cu.getTangent(u),w=(w0+(w1-w0)*u*u)*.5,ax=V(cos(s+u),.15,sin(s+u)).cross(t).normalize();for(const q of[-1,1])this.bod(o.x+ax.x*w*q,o.y+ax.y*w*q,o.z+ax.z*w*q,t.x,t.y,t.z,u,q,B,7,0)}for(let i=0;i<n;i++){const a=b0+i*2;this._i.push(a,a+1,a+3,a,a+3,a+2)}return this}
 // hotové tvary z three
 add(g,c,p,r,s=1,k=0,z=0){p=p||[0,0,0];r=r||[0,0,0];if(typeof s=='number')s=[s,s,s];M.compose(V(...p),Q.setFromEuler(E.set(...r)),V(...s));const nm=new T.Matrix3().getNormalMatrix(M),A=g.attributes.position,N=g.attributes.normal,B=barva(typeof c=='function'?c(...p):c),d=this.druh(),me=MER[d],b0=this._p.length/3,a=V(),n=V();for(let i=0;i<A.count;i++){a.fromBufferAttribute(A,i).applyMatrix4(M);n.fromBufferAttribute(N,i);const X=abs(n.x)*1,Y=abs(n.y),Z=abs(n.z);n.applyMatrix3(nm).normalize();const u=Y>X&&Y>Z?[a.x,a.z]:X>Z?[a.z,a.y]:[a.x,a.y];this.bod(a.x,a.y,a.z,n.x,n.y,n.z,u[0]*me,u[1]*me,B,d,z)}const I=g.index;if(I)for(let i=0;i<I.count;i++)this._i.push(b0+I.getX(i));else for(let i=0;i<A.count;i++)this._i.push(b0+i);return this}
 b(c,p,s,r,k,z,d=7){const q=this.hu;return this.add(new T.SphereGeometry(1,max(6,round((d+3)*1.6*q)),max(4,round((d+1)*1.3*q))),c,p,r,s,k,z)}
 c(c,a,b,h,p,r,k,z,d=8){return this.add(new T.CylinderGeometry(a,b,h,max(7,round(d*1.6*this.hu)),1),c,p,r,1,k,z)}
 q(c,p,s,r,k,z,t=1,tz=t){const g=new T.BoxGeometry(2*(s[0]??s),2*(s[1]??s),2*(s[2]??s)),a=g.attributes.position;for(let i=0;i<a.count;i++)if(a.getY(i)>0){a.setX(i,a.getX(i)*t);a.setZ(i,a.getZ(i)*tz)}return this.add(g,c,p,r,1,k,z)}
 t(c,R,r,p,rr,a=6.2832,k,z,d=10){return this.add(new T.TorusGeometry(R,r,max(5,round(8*this.hu)),max(10,round(d*1.6*this.hu)),a),c,p,rr,1,k,z)}
 e(c,b,h,p,r,s,k,z){const sh=new T.Shape;b.forEach((q,i)=>sh[i?'lineTo':'moveTo'](...q));sh.closePath();const w=min(.004,h*.28);return this.add(new T.ExtrudeGeometry(sh,{depth:h-2*w,bevelEnabled:true,bevelThickness:w,bevelSize:w*.8,bevelOffset:-w*.8,bevelSegments:2}).translate(0,0,w),c,p,r,s,k,z)}
 o(c,pr,p,r,s,k,z,d=16,a0=0,a1=6.2832){const g=new T.LatheGeometry(new T.CatmullRomCurve3(pr.map(([x,y])=>V(x,y,0))).getPoints(max(6,round(pr.length*3*this.hu))).map(q=>new T.Vector2(max(0,q.x),q.y)),max(8,round(d*1.4*this.hu)),a0,a1-a0);return this.add(g,c,p,r,s,k,z)}
 r(c,p,s,r,k,z,d=1,am=.34){const g=new T.IcosahedronGeometry(1,1),a=g.attributes.position,q=this._p.length;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),w=a.getZ(i),f=1+am*(sin(x*3.1+q)+sin(y*4.3+q*.7)+sin(w*3.7+q*1.3))*.33;a.setXYZ(i,x*f,y*f,w*f)}g.computeVertexNormals();return this.add(g,c,p,r,s,k,z)}
 // zastínění z hrubé mřížky: kolik okolí bodu zakrývají jiné díly v klidovém postoji
 zastin(O){const S=.032,G=new Map,kl=(x,y,z)=>(floor(x/S)+99)*40000+(floor(y/S)+99)*200+floor(z/S)+99,n=this._p.length/3,W=(i)=>{const b=this._k[i*4],o=O[b];return[this._p[i*3]+o[0],this._p[i*3+1]+o[1],this._p[i*3+2]+o[2]]};for(let t=0;t<this._i.length;t+=3){if(this._m[this._i[t]*4]==7)continue;const a=W(this._i[t]),b=W(this._i[t+1]),c=W(this._i[t+2]);G.set(kl((a[0]+b[0]+c[0])/3,(a[1]+b[1]+c[1])/3,(a[2]+b[2]+c[2])/3),1);G.set(kl(...a),1)}
  const sm=[];for(let i=0;i<14;i++){const y=1-2*(i+.5)/14,r=sqrt(1-y*y),a=i*2.39996;sm.push([cos(a)*r,y,sin(a)*r])}for(let i=0;i<n;i++){const p=W(i),x=this._n[i*3],y=this._n[i*3+1],z=this._n[i*3+2],vl=this._m[i*4]==7;let z0=0,c=0;for(const d of sm){const q=vl?1:d[0]*x+d[1]*y+d[2]*z;if(q<.12)continue;c+=q;for(let s=2;s<9;s++){const l=s*S*.9;if(G.has(kl(p[0]+d[0]*l,p[1]+d[1]*l,p[2]+d[2]*l))){z0+=q*(1-(s-2)/9);break}}}this._m[i*4+3]=max(.12,1-1.05*z0/(c||1))}}
 // zrcadlo pro levou ruku: od bodu v0 a hrany i0 dál
 zrcadli(v0,i0){for(let i=v0*3;i<this._p.length;i+=3){this._p[i]*=-1;this._n[i]*=-1}for(let t=i0;t<this._i.length;t+=3){const a=this._i[t+1];this._i[t+1]=this._i[t+2];this._i[t+2]=a}}
 geo(){const g=new T.BufferGeometry,n=this._p.length/3,at=(k,a,s,A,nor)=>g.setAttribute(k,new T.BufferAttribute(A,s,nor));at('position',0,3,new Float32Array(this._p));at('normal',0,3,new Int16Array(this._n.map(x=>x*32767)),true);at('uv',0,2,new Float32Array(this._t));at('color',0,3,new Uint8Array(this._c.map(x=>x*255)),true);const mm=new Uint8Array(n*4),kk=new Uint8Array(n*4);for(let i=0;i<n;i++){mm[i*4]=this._m[i*4];mm[i*4+1]=cl(this._m[i*4+1],0,1)*255;mm[i*4+2]=cl(this._m[i*4+2],0,1)*255;mm[i*4+3]=cl(this._m[i*4+3],0,1)*255;kk[i*4]=this._k[i*4];kk[i*4+1]=this._k[i*4+1];kk[i*4+2]=cl(this._k[i*4+2],0,1)*255}at('aM',0,4,mm);at('aK',0,4,kk);// vlasy na konec, stín se kreslí bez nich
 const I=[],W=[];for(let t=0;t<this._i.length;t+=3)(this._m[this._i[t]*4]==7?W:I).push(this._i[t],this._i[t+1],this._i[t+2]);g.userData.bez=I.length;for(const q of W)I.push(q);g.setIndex(new T.BufferAttribute(n<65536?new Uint16Array(I):new Uint32Array(I),1));g.boundingSphere=new T.Sphere(V(),1e6);return g}}
// ---------- vykreslení ----------
const UT={uTe:{value:null},uK:{value:Array.from({length:NB},()=>new T.Matrix4)},uO:{value:Array.from({length:NB},()=>new T.Vector3)},uVy:{value:0},uTi:{value:new T.Vector4},uBp:{value:[new T.Vector4(0,0,0,0),new T.Vector4(0,0,0,0)]},uBc:{value:[new T.Color(0,0,0),new T.Color(0,0,0)]},uHr:{value:Array.from({length:6},()=>new T.Vector4(0,-99,0,0))},uMok:{value:0}};
const KOST=`attribute vec4 aM,aK;uniform mat4 uK[${NB}];uniform vec3 uO[${NB}];uniform float uVy;`,
 VS=s=>KOST+`attribute vec3 color;centroid varying vec3 vN,vW,vC;centroid varying vec2 vU;centroid varying vec4 vM;uniform vec4 uHr[6];
vec3 ven(vec3 p){for(int i=0;i<6;i+=2){vec3 a=uHr[i].xyz,b=uHr[i+1].xyz-a,o=p-a;o-=b*clamp(dot(o,b)/max(dot(b,b),1e-6),0.,1.);float l=length(o),r=uHr[i].w;if(l<r)p+=o/max(l,1e-4)*(r-l);}return p;}
void main(){${s?`int a=int(aK.x+.5),b=int(aK.y+.5);float w=aK.z/255.;vec3 q=position+uO[a]-uO[b];vec3 p=mix((uK[a]*vec4(position,1.)).xyz,(uK[b]*vec4(q,1.)).xyz,w);vN=mix(mat3(uK[a])*normal,mat3(uK[b])*normal,w);if(aM.x>6.5&&aM.x<7.5)p=ven(p);`:'vec3 p=position;vN=normal;'}p.y+=uVy;vW=p;${s?'':'p+=normalize(cameraPosition-p)*.028;'}vU=uv;vC=color;vM=vec4(aM.x,aM.yzw/255.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
export const FS=LIT+`
#ifdef NOVY_KABAT
uniform sampler2D uBarva,uNormaly;
#endif
uniform sampler2DArray uTe;uniform vec4 uTi,uBp[2];uniform vec3 uBc[2];uniform float uMok;centroid varying vec3 vN,vW,vC;centroid varying vec2 vU;centroid varying vec4 vM;
 void main(){int m=int(vM.x+.5);vec3 v=normalize(cameraPosition-vW),n=normalize(vN),al=li(vC);float ao=vM.w,ro=.8,met=0.,h=.5;bool vl=m==7;
  // skenované tělo má plné světlo i na nízkých stupních: zabírá málo obrazu a bez směru světla by z něj byla silueta bez tváře
  #ifndef NOVY_KABAT
  if(uLev>.5){if(!gl_FrontFacing)n=-n;if(vl)n=v;
   float nl=1.-abs(dot(n,v));vec3 o=lacine(al,vW,n)*mix(.3,.62,ao)+al*.05;for(int i=0;i<2;i++)if(uBp[i].w>0.){vec3 d=uBp[i].xyz-vW;float l=length(d);o+=al*li(uBc[i])*max(0.,dot(n,d/l))*.12/(1.+l*l/(uBp[i].w*uBp[i].w));}
   if(uPosv.x>0.)o+=.55*scena(al*(uLev>1.5?1.5:.15),n,nl*.8,.3)*ao;o=mix(o,li(vC)*(1.6+vM.y*2.6),vM.y);if(uTi.a>0.){vec3 t=li(uTi.rgb);o=mix(o,t*(.22+.5*nl),uTi.a*.42)+t*pow(nl,3.2)*uTi.a*1.3;}
   #ifdef OBR
   {float jo=dot(o,vec3(.3,.5,.2));o=max(vec3(0.),mix(vec3(jo),o,1.35))*1.75;}// levná větev nemá stlačení jasu jako plná, obr by v ní byl šedý
   #endif
   gl_FragColor=vec4(dalkaL(min(o,vec3(2.6)),vW),.35);return;}
  #endif
  if(vl){// vlas: lesk běží podél pramene
   vec3 t=n;float sh=.62+.38*(1.-abs(vU.y));al*=sh*(.6+.7*vU.x);n=normalize(v-t*dot(v,t));ro=.42;}
  else{if(!gl_FrontFacing)n=-n;
   vec3 dx=dFdx(vW),dy=dFdy(vW);vec2 ux=dFdx(vU),uy=dFdy(vU);vec3 r1=cross(dy,n),r2=cross(n,dx);vec3 tx=r1*ux.x+r2*uy.x,ty=r1*ux.y+r2*uy.y;float mx=max(dot(tx,tx),dot(ty,ty));float iq=mx>1e-12?inversesqrt(mx):0.;
   #ifdef NOVY_KABAT
   vec3 pigment=texture(uBarva,vU).rgb;
   al=li(pigment)*1.24;
   vec2 hrbol=texture(uNormaly,vU).rg*2.-1.;
   n=normalize(n+(tx*hrbol.x+ty*hrbol.y)*iq*.63);
   #ifdef OBR
   vec2 pov=texture(uPovrch,vU).gb;
   ro=clamp(pov.x,.32,.94);met=.86*pov.y;
   #else
   ro=.71;
   #endif
   #else
   if(m<7){vec4 a=texture(uTe,vec3(vU,float(m*2))),b=texture(uTe,vec3(vU,float(m*2+1)));h=a.a;al*=a.rgb*a.rgb*4.;vec2 k=(b.xy-.5)*(m==2?1.1:m==1?1.7:2.1);n=normalize(n-(tx*k.x+ty*k.y)*iq);ro=b.z;ao*=mix(1.,b.w,.85);if(m==5){met=.9*(1.-smoothstep(.55,.8,ro));al=mix(al,a.rgb*a.rgb*1.6,.35);}}
   else if(m==9){vec4 a=texture(uHl,vec3(vU,0.)),b=texture(uHl,vec3(vU,1.));al=a.rgb*a.rgb*.62;n=normalize(n-(tx*(b.x-.5)+ty*(b.y-.5))*iq*2.2);ro=1.;ao*=b.w;}
   else{ro=.38;}
   #endif
   // hlína zadřená do povrchu: drží se v prohlubních, na hřebenech je setřená
   if(vM.z>.01&&m!=9){vec4 a=texture(uHl,vec3(vU*.62,0.)),b=texture(uHl,vec3(vU*.62,1.));float s=smoothstep(.32,.62,vM.z*1.25+a.a*.55-h*.42-.1);al=mix(al,a.rgb*a.rgb*.6,s*.93);ro=mix(ro,1.,s);met*=1.-s;n=normalize(n-(tx*(b.x-.5)+ty*(b.y-.5))*iq*1.6*s);ao*=mix(1.,b.w,s*.8);}
  }
  if(met<.1)ro=max(ro,.46);
  float drob=length(fwidth(n));ro=min(1.,ro+min(.45,drob*.7));// z dálky se drobná výstroj neleskne jako jiskry
  vec3 ns=normalize(vN);if(vl)ns=n;float s=stin(vW,ns)*mix(.55,1.,ao);vec3 kc=li(uKeyC)*uKeyT*1.05*s*mesic(vW);
  #ifdef NOVY_KABAT
  // světlo zezadu by na látce dalo zrcadlový odlesk a rukáv přepálilo do bíla
  kc*=mix(.08,1.,smoothstep(-.75,.15,dot(v,uKey)));
  #endif
  vec3 o=okoli(al,met,ro,n,v)*ao*1.15+brdf(al,met,ro,n,v,uKey,kc)+lampy(al,met,ro,vW,n,v,.45)*mix(.35,1.,ao);
  for(int i=0;i<2;i++)if(uBp[i].w>0.){vec3 d=uBp[i].xyz-vW;float l=length(d);o+=brdf(al,met,ro,n,v,d/l,li(uBc[i])*mix(.3,1.,ao)/(1.+l*l/(uBp[i].w*uBp[i].w)));if(m==2)o+=al*li(uBc[i])*vec3(.3,.1,.055)*max(0.,dot(n,d/l)+.35)*.35/(1.+l*l/(uBp[i].w*uBp[i].w));}
  float nv=1.-max(dot(n,v),0.);
  #ifdef NOVY_KABAT
  nv=1.-abs(dot(n,v));
  o+=al*(vec3(.11,.092,.078)+.24*li(uAmb))*ao;
  #endif
  if(m==0||m==4||m==3)o+=(al*1.5+.004)*pow(nv,3.)*(li(uKeyC)*s*.5+li(uAmb)*1.4+sv(vW.xz)*.25)*ao;// chmýří proti světlu
  if(m==2)o+=al*vec3(.34,.09,.05)*(kc*max(0.,dot(n,uKey)+.4)*.3+sv(vW.xz)*.18)*ao;
  // Studené světlo od podlahy pod krempou, měkký odlesk na vlasech.
  if(m==2)o+=al*vec3(.207,.211,.242)*ao*(.58+.42*max(dot(n,v),0.));
  if(vl)o+=al*vec3(.132,.157,.194)*ao;
  if(vl){vec3 t=normalize(vN),L=normalize(uKey+v);float q=dot(t,L);o+=(al*.6+.02)*pow(sqrt(max(0.,1.-q*q)),38.)*kc*.7*ao;}
  if(met>.1){vec3 od=reflect(-v,n);o+=met*(.035+al)*vec3(.33,.42,.55)*(.09+smoothstep(.1,.6,od.y)*.8+1.4*pow(max(0.,dot(od,uKey)),14.))*ao;}
  o+=li(uRimC)*pow(nv,2.6)*max(dot(n,normalize(vec3(.55,.6,-.78))),0.)*(m==10?.17:1.7)*ao*(met>.1?1.:.7);
  if(uLev>.5&&uPosv.x<=0.)o*=mix(.34,.8,smoothstep(.05,.9,dot(o,vec3(.3,.5,.2))));// úvod bez zastínění koutů z post.js
  if(uPosv.x>0.){vec3 lp=sv(vW.xz);vec3 ng=normalize(mix(n,normalize(vN),.7));o+=vec3(2.1,1.95,1.8)*scena(al*.15,ng,.85*(1.-abs(dot(ng,v)))*(1.-.75*smoothstep(.25,1.,drob)),dot(lp*lp*1.6+li(uKeyC)*uKeyT*s*.6,vec3(.3,.5,.2)))*ao;}
  o=mix(o,li(vC)*(1.6+vM.y*2.6),vM.y);if(uTi.a>0.){vec3 t=li(uTi.rgb);float nw=pow(1.-abs(dot(normalize(vN),v)),3.2);
  #ifdef OBR
  o=mix(o,t*(.1+.3*nw),uTi.a*.5)+t*nw*uTi.a*.4;
  #else
  o=mix(o,t*(.22+.5*nw),uTi.a*.42)+t*nw*uTi.a*1.3;
  #endif
  }// z hladké normály a jen na hraně, jinak záblesk zásahu udělá z těla bílé sklo
  #ifdef OBR
  // Žár pod popraskaným povrchem. Barva útoku má přednost.
  float sila=uFaze*(1.-smoothstep(.0,.28,uTi.a));
  if(sila>0.||uPrach>0.){
   float z=lom(vKlid);
   float prasklina=1.-smoothstep(.005,.031,abs(z-.52));
   float maska=smoothstep(.35,.76,smog(vKlid*4.7));
   o+=uZar*sila*(prasklina+.085)*maska;
   o+=uZar*(1.-smoothstep(.0,.072,z-uPrach))*step(.001,uPrach);
  }
  #endif
  #ifdef OBR
  // obr stojí uprostřed palby: součet jejích světel by ho vypálil do bíla
  {float jo=dot(o,vec3(.3,.5,.2));o=max(vec3(0.),mix(vec3(jo),o,1.3));o/=1.+max(0.,jo-.12)*3.1;}
  #endif
  // jednotlivé jiskřící body z hran se ořežou
  float jm=max(o.r,max(o.g,o.b));o*=min(1.,(uPosv.x>0.?.85:2.6)/max(jm,1e-4));if(!(jm<1e4))o=vec3(0.);gl_FragColor=vec4(dalka(o,vW),.35);}`;
/* hrdina zapisuje průhlednost .7: mlha ji jen zvedá, takže nikdy neprojde kódy obrysu (.405 až .475) a neběhají po něm cizí čáry. Obři a ruce mají .35. */const FSH=FS.replaceAll('vW),.35)','vW),.7)');const HL='void main(){gl_FragColor=vec4(1.);}',mt=(vs,fs,un,o={})=>new T.ShaderMaterial({uniforms:un,vertexShader:vs,fragmentShader:fs,side:T.DoubleSide,...o}),UN={...U,...UT};
// ---------- látka ----------
// Mřížka bodů, první řada drží na kosti. Délky mezi body se srovnají několika průchody, potom se body vytlačí z těla.
class Latka{constructor(nu,nv,tvar,o){this.nu=nu;this.nv=nv;this.o=o;const n=this.N=nu*nv;this.r=new Float32Array(n*3);this.x=new Float32Array(n*3);this.p=new Float32Array(n*3);for(let i=0;i<nu;i++)for(let q=0;q<nv;q++){const a=tvar(i/(nu-1),q/(nv-1));this.r.set(a,(i*nv+q)*3)}const S=this.s=[],d=(a,b,t)=>{const r=this.r;S.push(a*3,b*3,hypot(r[a*3]-r[b*3],r[a*3+1]-r[b*3+1],r[a*3+2]-r[b*3+2]),t)};for(let i=0;i<nu;i++)for(let q=0;q<nv;q++){const a=i*nv+q;if(q<nv-1)d(a,a+1,1);if(i<nu-1)d(a,a+nv,.9);if(i<nu-1&&q<nv-1){d(a,a+nv+1,.35);d(a+1,a+nv,.35)}if(q<nv-2)d(a,a+2,o.tu||.12);if(i<nu-2)d(a,a+2*nv,o.tu||.12)}this.t=0;this.ok=0;this.ak=0}
 krok(dt,m,te,s){const{N,nv,x,p,r,s:S,o}=this,e=m.elements,na=(i,k)=>e[k]*r[i]+e[4+k]*r[i+1]+e[8+k]*r[i+2]+e[12+k];
  const dx=e[12]-(this.lx??e[12]),dz=e[14]-(this.lz??e[14]);if(!this.ok||hypot(dx,dz)>1.6||abs(e[13]-this.ly)>1.2){for(let i=0;i<N*3;i+=3)for(let k=0;k<3;k++)x[i+k]=p[i+k]=na(i,k);this.ok=1}const uz=(o.un??.8)*min(1,(1/75)/max(dt,1e-3)),ux=dx*uz,uw=dz*uz;this.lx=e[12];this.ly=e[13];this.lz=e[14];
  this.ak=min(this.ak+dt,.05);const h=1/75;while(this.ak>=h){this.ak-=h;this.t+=h;const g=-8.5*s*h*h,tl=o.tl||.972,vt=.0016*s*sin(this.t*1.3)+.0011*s*sin(this.t*3.1);
   for(let a=0;a<N;a++){const i=a*3;if(a%nv==0||o.pr&&a%nv<o.pr){for(let k=0;k<3;k++){p[i+k]=x[i+k];x[i+k]=na(i,k)}continue}for(let k=0;k<3;k++){const z=k==0?ux:k==2?uw:0,v=z+(x[i+k]-p[i+k]-z)*tl;p[i+k]=x[i+k];x[i+k]+=cl(v,-.16,.16)+(k==1?g:0)}x[i]+=vt*h*30*sin(x[i+2]*2+this.t);if(o.vr)for(let k=0;k<3;k++){const q=(na(i,k)-x[i+k])*o.vr;x[i+k]+=q;p[i+k]+=q*.6}}
   for(let g2=0;g2<(o.it||5);g2++){for(let j=0;j<S.length;j+=4){const a=S[j],b=S[j+1],X=x[b]-x[a],Y=x[b+1]-x[a+1],Z=x[b+2]-x[a+2],l=sqrt(X*X+Y*Y+Z*Z)||1e-6,pa=(a/3)%nv<(o.pr||1),pb=(b/3)%nv<(o.pr||1);if(pa&&pb)continue;const L=S[j+2]*s,q=(l-L)/l*S[j+3]*(l<L&&S[j+3]<.5?.4:1),wa=pa?0:pb?1:.5,wb=pb?0:pa?1:.5;x[a]+=X*q*wa;x[a+1]+=Y*q*wa;x[a+2]+=Z*q*wa;x[b]-=X*q*wb;x[b+1]-=Y*q*wb;x[b+2]-=Z*q*wb}
    if(g2%2==0||g2==(o.it||5)-1)for(let a=0;a<N;a++){if(a%nv<(o.pr||1))continue;const i=a*3;for(let c=0;c<te.length;c+=7){const ax=te[c],ay=te[c+1],az=te[c+2],bx=te[c+3]-ax,by=te[c+4]-ay,bz=te[c+5]-az,R=te[c+6],q=cl(((x[i]-ax)*bx+(x[i+1]-ay)*by+(x[i+2]-az)*bz)/(bx*bx+by*by+bz*bz||1e-6),0,1),X=x[i]-ax-bx*q,Y=x[i+1]-ay-by*q,Z=x[i+2]-az-bz*q,l2=X*X+Y*Y+Z*Z;if(l2<R*R){const l=sqrt(l2)||1e-5,k=(R-l)/l;x[i]+=X*k;x[i+1]+=Y*k;x[i+2]+=Z*k;p[i]+=(x[i]-p[i])*.25;p[i+2]+=(x[i+2]-p[i+2])*.25}}if(x[i+1]<this.zem){x[i+1]=this.zem;p[i]=x[i];p[i+2]=x[i+2]}}}}}
 bod(u,v,out){// hladký průběh mezi body
  const{nu,nv,x}=this,a=u*(nu-1),b=v*(nv-1),i=min(nu-2,floor(a)),q=min(nv-2,floor(b)),f=a-i,g=b-q,w=(t,o)=>{const A=t*t,B=A*t;o[0]=-.5*t+A-.5*B;o[1]=1-2.5*A+1.5*B;o[2]=.5*t+2*A-1.5*B;o[3]=-.5*A+.5*B};w(f,WA);w(g,WB);let X=0,Y=0,Z=0;for(let k=0;k<4;k++){const I=cl(i+k-1,0,nu-1);for(let l=0;l<4;l++){const J=cl(q+l-1,0,nv-1),W=WA[k]*WB[l],c=(I*nv+J)*3;X+=x[c]*W;Y+=x[c+1]*W;Z+=x[c+2]*W}}out[0]=X;out[1]=Y;out[2]=Z}}
const WA=[0,0,0,0],WB=[0,0,0,0],B3=[0,0,0];
// plochy natažené na látku: každá má rozsah v, odsazení, barvu a podšívku; lem je spojí
class Plat{constructor(l,o,hu){this.l=l;const nu=this.nu=max(8,round(l.nu*o.hu*hu)),nv=this.nv=max(4,round(l.nv*o.hv*hu)),W=nv+1,n=(nu+1)*W;this.o=o;this.n=n;this.b=new Float32Array(n*3);const g=this.g=new T.BufferGeometry,I=[],uv=new Float32Array(n*4),co=new Uint8Array(n*6),am=new Uint8Array(n*8),ak=new Uint8Array(n*8),A=barva(o.c),B=barva(o.c2),d=o.d??0;for(let s=0;s<2;s++)for(let i=0;i<=nu;i++)for(let q=0;q<=nv;q++){const k=s*n+i*W+q,v=q/nv;uv[k*2]=i/nu*o.su*MER[d];uv[k*2+1]=v*o.sv*MER[d];const C=s?B:A;for(let e=0;e<3;e++)co[k*3+e]=C[e]*255;am[k*4]=d;am[k*4+2]=255*cl((o.spin||0)*hl(.45,1,v)*(.75+.35*sin(i*1.7)*sin(i*.43+2)),0,1);am[k*4+3]=s?90:255*(o.ao??1)*(1-.25*(1-v))}
   for(let i=0;i<nu;i++)for(let q=0;q<nv;q++){const a=i*W+q;I.push(a,a+1,a+W+1,a,a+W+1,a+W);const e=n+a;I.push(e,e+W+1,e+1,e,e+W,e+W+1)}
   this.po=new T.BufferAttribute(new Float32Array(n*6),3);this.no=new T.BufferAttribute(new Float32Array(n*6),3);this.po.setUsage(T.DynamicDrawUsage);this.no.setUsage(T.DynamicDrawUsage);g.setAttribute('position',this.po);g.setAttribute('normal',this.no);g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setAttribute('color',new T.BufferAttribute(co,3,true));g.setAttribute('aM',new T.BufferAttribute(am,4));g.setAttribute('aK',new T.BufferAttribute(ak,4));g.setIndex(I);g.boundingSphere=new T.Sphere(V(),1e6);
   // roztřepený lem: každý sloupec je jinak dlouhý
   this.tr=Array.from({length:nu+1},(_,i)=>1-(o.trh||0)*(max(0,sin(i*2.3+1))**6+.6*max(0,sin(i*.9+4))**12+.25*abs(sin(i*7.1))))}
 kresli(s){const{l,nu,nv,b,n,o}=this,W=nv+1,P=this.po.array,N=this.no.array;for(let i=0;i<=nu;i++)for(let q=0;q<=nv;q++){l.bod(o.u0+(o.u1-o.u0)*i/nu,(o.v0||0)+((o.v1??1)-(o.v0||0))*q/nv*this.tr[i],B3);b.set(B3,(i*W+q)*3)}
  for(let i=0;i<=nu;i++)for(let q=0;q<=nv;q++){const a=(max(0,i-1)*W+q)*3,c=(min(nu,i+1)*W+q)*3,d=(i*W+max(0,q-1))*3,e=(i*W+min(nv,q+1))*3,ux=b[c]-b[a],uy=b[c+1]-b[a+1],uz=b[c+2]-b[a+2],vx=b[e]-b[d],vy=b[e+1]-b[d+1],vz=b[e+2]-b[d+2];let x=vy*uz-vz*uy,y=vz*ux-vx*uz,z=vx*uy-vy*ux;const L=hypot(x,y,z)||1;x/=L;y/=L;z/=L;const k=(i*W+q)*3,m=n*3+k,f=(o.od||0)*s,t=(o.tl||.007)*s*(i==0||i==nu||q==nv?0:1);P[k]=b[k]+x*f;P[k+1]=b[k+1]+y*f;P[k+2]=b[k+2]+z*f;P[m]=b[k]+x*(f-t);P[m+1]=b[k+1]+y*(f-t);P[m+2]=b[k+2]+z*(f-t);N[k]=x;N[k+1]=y;N[k+2]=z;N[m]=-x;N[m+1]=-y;N[m+2]=-z}this.po.needsUpdate=this.no.needsUpdate=true}}
// ---------- sestavení ----------
function klid(R=MIRY.hrob){const y=R.ko+R.s1+R.s2,t=y+R.tr,O=[];const s=(k,...p)=>O[KB[k]]=p;s('pan',0,y,0);s('trup',0,t,0);s('hlava',0,t+R.kr,R.kz||0);s('klob',0,t+R.kr+(R.kly||.2),(R.klz||0));for(const[k,q]of[['P',-1],['L',1]]){s('ram'+k,q*R.rm,t+R.ry,R.rz||0);s('pre'+k,q*R.rm,t+R.ry-R.a1,R.rz||0);s('ruk'+k,q*R.rm,t+R.ry-R.a1-R.a2,R.rz||0);s('ste'+k,q*R.ky,y,0);s('hol'+k,q*R.ky,y-R.s1,0);s('bot'+k,q*R.ky,y-R.s1-R.s2,0)}s('lamp',9,0,9);s('lopata',-9,0,9);s('hav',9,0,-9);s('havH',9,2,-9);s('havP',-9,2,-9);s('havL',-9,4,-9);O[KB.rukQ]=O[KB.rukP].slice();O[KB.rukQ][1]-=9;return O}
function sestav(hu,vybava=false){const O=klid(),k=new Sit(hu),R=MIRY.hrob,dil=(n,b,f,sp)=>{k.vaz=typeof b=='function'?b:()=>[KB[b],KB[b],0];k.spin=sp||null;k.lt='vlna';k.znak=0;k.mt='latka';f(k)},H=TELO_D;
 if(!vybava){dil('trup',(x,y)=>[KB.trup,KB.pan,.75*hl(.06,-.14,y)],H.trup,(x,y,z)=>.18*hl(.1,-.1,y));dil('pan','pan',H.pan,()=>.22);dil('hlava','hlava',H.hlava);dil('klob','klob',H.klob,(x,y,z)=>.3*hl(.2,.32,hypot(x,z)));}
 for(const[q,s]of[['P',-1],['L',1]]){k.zrc=s;
  // rukáv v jednom kuse od ramene po manžetu, loket se ohýbá přes pět centimetrů
  if(!vybava)dil('rukav',(x,y)=>y>-R.a1*.55?[KB['ram'+q],KB.trup,.5*hl(-.03,.05,y)]:[KB['ram'+q],KB['pre'+q],hl(-R.a1+.075,-R.a1-.075,y)],g=>RUKAVY.ruka(g,R.a1,R.a2,s),(x,y)=>.35*hl(-R.a1-.1,-R.a1-R.a2,y));
  dil('manz','pre'+q,H.preM,()=>.4);if(!vybava)dil('ramD','ram'+q,H.ramM);{const v0=k._p.length/3,i0=k._i.length;k.zrc=s;dil('ruk','ruk'+q,H.ruk,()=>.16);if(s>0)k.zrcadli(v0,i0);else{k.zrc=1;k.pesQ=1;dil('pest','rukQ',H.ruk,()=>.16);k.pesQ=0}k['oR'+q]=v0}
  if(vybava)continue;
  dil('noha',(x,y)=>y>-R.s1*.5?[KB['ste'+q],KB.pan,.65*hl(-.06,.05,y)]:[KB['ste'+q],KB['hol'+q],hl(-R.s1+.085,-R.s1-.085,y)],g=>RUKAVY.noha(g,R.s1,R.s2,s),(x,y)=>.75*hl(-.3,-.62,y));
  dil('kol','ste'+q,H.steM,()=>.6);dil('hol',(x,y)=>[KB['hol'+q],KB['bot'+q],.8*hl(-R.s2+.1,-R.s2+.0,y)],H.holM,(x,y)=>.45+.4*hl(-.2,-.45,y));dil('bot','bot'+q,H.bot,()=>.9)}
 dil('hav','hav',H.hav);dil('havH','havH',H.havH);for(const[q,s]of[['P',-1],['L',1]]){k.zrc=s;dil('havK','hav'+q,H.havK)}
 dil('lopata','lopata',DILY.hrob.lopata,(x,y)=>.0);
 k.zastin(O);const g=k.geo();g.userData.ruce={P:k.oRP,L:k.oRL,hu};return g}
// pravá ruka má dvě podoby: ukazovák u spouště, nebo sevřenou pěst (lopata, volná ruka); druhá se schová
const pest=(K,m)=>{K[m.pest?KB.rukP:KB.rukQ].makeScale(0,0,0);return m.pest?'rukQ':'rukP'};
// skenovaný model má rukávy moc hubené, hlavně levý; kosti paží je rozšíří do stran
const SILA={ramP:1.3,preP:1.3,ramL:1.52,preL:1.42};
// Prsty podle zbraně: při změně zbraně se v hotové síti přepíše jen tvar rukou (uchopy.js), počet bodů i barvy zůstávají. Hotové tvary se pamatují.
const TVARY=new Map;function tvarRuky(g,q,uk){const R=g?.userData.ruce;if(!R)return;const A=R.akt||(R.akt={P:null,L:null});uk=UCHOPY[uk]?.[q]?uk:null;if(A[q]===uk)return;A[q]=uk;const kl=R.hu+q+uk;let t=TVARY.get(kl);
 if(!t){const k=new Sit(R.hu);k.vaz=()=>[0,0,0];k.lt='vlna';k.mt='latka';k.uch=uk?UCHOPY[uk][q]:null;k.zrc=q=='P'?-1:1;TELO_D.ruk(k);if(q=='L')k.zrcadli(0,0);else{k.zrc=1;k.pesQ=1;TELO_D.ruk(k)}t={p:new Float32Array(k._p),n:new Int16Array(k._n.map(x=>x*32767))};TVARY.set(kl,t)}
 for(const[a,d]of[[g.attributes.position,t.p],[g.attributes.normal,t.n]]){a.array.set(d,R[q]*3);a.addUpdateRange(R[q]*3,d.length);a.needsUpdate=true}}
// ruce v pohledu z první osoby: stejné rukávy, manžety a dlaně, kreslí se před scénou jako zbraň
export class Ruce{constructor(sc,hrub){const k=new Sit(hrub?.5:.95),H=TELO_D,R=MIRY.hrob,O=klid();const dil=(b,f,sp)=>{k.vaz=typeof b=='function'?b:()=>[KB[b],KB[b],0];k.spin=sp||null;k.lt='vlna';k.znak=0;k.mt='latka';f(k)};for(const[q,s]of[['P',-1],['L',1]]){dil((x,y)=>[KB['ram'+q],KB['pre'+q],hl(-R.a1+.075,-R.a1-.075,y)],g=>RUKAVY.ruka(g,R.a1,R.a2,s),(x,y)=>.35*hl(-R.a1-.1,-R.a1-R.a2,y));dil('pre'+q,H.preM,()=>.35);dil('ram'+q,H.ramM);const v0=k._p.length/3,i0=k._i.length;k.zrc=s;dil('ruk'+q,H.ruk,()=>.14);if(s>0)k.zrcadli(v0,i0);else{k.zrc=1;k.pesQ=1;dil('rukQ',H.ruk,()=>.14);k.pesQ=0}k['oR'+q]=v0}k.zastin(O);const g=k.geo();g.userData.ruce={P:k.oRP,L:k.oRL,hu:k.hu};this.zu={};
  this.u={...UN,uK:{value:Array.from({length:NB},()=>new T.Matrix4)},uVy:{value:0},uTi:{value:new T.Vector4}};this.m=new T.Mesh(g,mt(VS(1).replace(/gl_Position=projectionMatrix\*viewMatrix\*vec4\(p,1\.\);/,'gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);gl_Position.z=gl_Position.z*.03-gl_Position.w*.97;'),FS,this.u));this.m.frustumCulled=false;this.m.renderOrder=8.5;this.m.visible=false;sc.add(this.m)}
 // ruka, která se v tomhle snímku nedrží zbraně, se schová
 zacni(){this.k={ram:0,pre:0,ruk:0};this.ma=0;for(const n of['ramP','preP','rukP','rukQ','ramL','preL','rukL'])this.u.uK.value[KB[n]].makeScale(0,0,0)}
 put(d,m){if(!(d in this.k))return false;let n=d+(this.k[d]++?'L':'P');if(d=='ruk')this.zu[n[3]]=m.uk;if(n=='rukP')n=pest(this.u.uK.value,m);this.u.uK.value[KB[n]].copy(m);this.ma=1;return true}
 konec(ti){this.m.visible=!!this.ma;if(this.ma)for(const q of'PL')tvarRuky(this.m.geometry,q,this.zu[q]);this.u.uTi.value.set(...ti)}}
export class Telo{constructor(sc,hrub){this.sc=sc;UT.uTe.value=teloTex(hrub?256:512);this.O=klid();this.O.forEach((o,i)=>UT.uO.value[i].set(...o));this.hrub=hrub;this.sady={};this.stin=new T.Scene;const s0=mt(VS(1),FSH,UN),l0=mt(VS(0),FSH,UN,{side:T.FrontSide}),sh=k=>mt(KOST+`void main(){${k?'int a=int(aK.x+.5),b=int(aK.y+.5);vec3 p=mix((uK[a]*vec4(position,1.)).xyz,(uK[b]*vec4(position+uO[a]-uO[b],1.)).xyz,aK.z/255.);':'vec3 p=position;'}p.y+=uVy;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,HL,UN,{colorWrite:false});this.mat=[s0,l0,sh(1),sh(0)];
 if(portret&&typeof window!=='undefined')this.pripraven=import('./kabat.js').then(m=>m.nacti(this.O)).then(({g,albedo,normaly})=>{
  const u={...UN,uBarva:{value:albedo},uNormaly:{value:normaly}};
  const mat=mt(VS(1),'#define NOVY_KABAT\n'+FSH,u);
  this.kabat={g,mat}
 }).catch(e=>console.warn('Hrobník: používám původní model.',e));
  const it=hrub?4:6,o=.2;
  // sukně kabátu s rozparkem vpředu, plášť přes ramena, cíp šátku
  this.suk=new Latka(hrub?22:30,hrub?8:10,(u,v)=>{const a=.52+u*5.243,r=.178+.19*v**.85+.012*sin(a*9)*v;return[sin(a)*r*1.02,.055-.86*v,cos(a)*r*.86]},{it,tl:.962,un:.78});
  this.pla=new Latka(hrub?24:32,hrub?7:9,(u,v)=>{const a=.62+u*5.043,k=sin(a)<0?.88:1,r=.1+.2*v**.8;return[sin(a)*r*1.3,.49-(.03*v+.235*v*v*k),cos(a)*r*.92-.012]},{it,tl:.95,tu:.2,pr:1,un:.9,vr:.045});
  this.sat=new Latka(4,hrub?9:13,(u,v)=>[(u-.5)*(.075+.05*v)-.03,-.07-.34*v,-.12-.04*v],{it:4,tl:.975,tu:.05,un:.62});
  this.k={};this.t=0}
 sada(hu){const k=this.kabat?'mesh':hu+'';if(this.sady[k])return this.sady[k];const g=sestav(this.kabat?.65:hu,!!this.kabat),L=[],pl=(l,o)=>L.push(new Plat(l,o,min(1.25,.62+hu*.42)));if(!this.kabat){pl(this.suk,{c:'#4c3626',c2:'#241a13',u0:0,u1:1,hu:1.9,hv:1.9,su:1.9,sv:.86,trh:.12,spin:.95,tl:.009,d:1});pl(this.pla,{c:'#513a29',c2:'#241a13',u0:0,u1:1,hu:2,hv:1.7,su:2.0,sv:.36,trh:.1,spin:.35,tl:.01,d:1});pl(this.sat,{c:portret?'#782d26':'#5a554c',c2:portret?'#391912':'#3f3b34',u0:0,u1:1,hu:2.2,hv:1.6,su:.12,sv:.36,trh:.18,d:3,spin:.4,tl:.004})}
  const me=(g,a,b)=>{const m=new T.Mesh(g,a),sg=g.userData.bez?new T.BufferGeometry:g,n=new T.Mesh(sg,b);if(sg!=g){for(const k in g.attributes)sg.setAttribute(k,g.attributes[k]);sg.setIndex(g.index);sg.setDrawRange(0,g.userData.bez);sg.boundingSphere=g.boundingSphere}m.frustumCulled=n.frustumCulled=false;m.renderOrder=1;m.visible=false;this.sc.add(m);this.stin.add(n);this.obruba(m);return[m,n]};const telo=this.kabat?[me(this.kabat.g,this.kabat.mat,this.mat[2])]:[];return this.sady[k]={L,M:[...telo,me(g,this.mat[0],this.mat[2]),...L.map(l=>me(l.g,this.mat[1],this.mat[3]))],tr:((this.kabat?.g.index.count||0)+g.index.count+L.reduce((a,l)=>a+l.g.index.count,0))/3}}
 // ---- snímek ----
 zacni(){this.k={ram:0,pre:0,ruk:0,ste:0,hol:0,bot:0};this.ma=0;for(const i of[KB.lamp,KB.lopata,KB.hav,KB.havH,KB.havP,KB.havL])UT.uK.value[i].makeScale(0,0,0)}
 // pravá ruka chodí první, u nohou levá; vrací pravdu, když díl patří tělu
 put(d,m){let n=d;if(d in this.k){const i=this.k[d]++;n=d+(/^(ram|pre|ruk)$/.test(d)?(i?'L':'P'):(i?'P':'L'))}if(KB[n]===undefined)return/^(cape|cip2?|vlas)$/.test(d);if(d=='ruk')(this.zu||(this.zu={}))[n[3]]=m.uk;if(n=='rukP')n=pest(UT.uK.value,m);const e=UT.uK.value[KB[n]].copy(m).elements,q=this.kabat&&SILA[n];if(q)for(const i of[0,1,2,8,9,10])e[i]*=q;this.ma=1;return true}
 // světlá hrana hrdiny: tatáž síť o kousek nafouknutá, za tělem je z ní vidět jen obrys. Kód obrysu v průhlednosti (post.js) tu použít nejde, mlha a záře přes tmavý kabát ho mění.
 // Sílu a barvu řídí hranaHrdiny v obraz.js (uHrn: barva, síla 0 až 1).
 obruba(m){const a=m.material,k='gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);';if(!a.vertexShader?.includes(k)){m.hrana=null;return}const q=new T.Mesh(m.geometry,new T.ShaderMaterial({uniforms:{...a.uniforms,uHrn:this.uHrn||(this.uHrn={value:new T.Vector4(1,1,1,0)})},vertexShader:'uniform vec4 uHrn;'+a.vertexShader.replace(k,'p+=normalize(vN)*(.012+.022*uHrn.w);'+k+/* hloubka o .7 dál, aby záhyby a rukávy uvnitř obrysu čáru neměly */'vec4 dal_=projectionMatrix*viewMatrix*vec4(p+normalize(p-cameraPosition)*.7,1.);gl_Position.z=dal_.z/dal_.w*gl_Position.w;'),fragmentShader:'uniform vec4 uHrn;void main(){gl_FragColor=vec4(uHrn.rgb*uHrn.rgb*(.25+.95*uHrn.w),.5);}',side:T.BackSide}));q.frustumCulled=false;q.renderOrder=.95;q.visible=false;this.sc.add(q);m.hrana=q}
 hrana(s,c){if(!this.uHrn)return;this.uHrn.value.set(c[0],c[1],c[2],s);for(const k in this.sady)for(const[m]of this.sady[k].M)if(m.hrana)m.hrana.visible=m.visible&&s>.03}
 // schová tělo i jeho stín; v první osobě ho nikdo nekreslí a jinak by zůstalo stát na místě
 skryj(){for(const k in this.sady)for(const[m]of this.sady[k].M){m.visible=false;if(m.hrana)m.hrana.visible=false}this.zap=0}
 kresli(dt,z,ti,hu,vid=true){this.skryj();if(!this.ma||!vid&&0)return;const S=this.sada(hu);if(this.zu)for(const[m]of S.M)if(m.geometry.userData.ruce)for(const q of'PL')tvarRuky(m.geometry,q,this.zu[q]);const K=UT.uK.value,e=K[KB.pan].elements,s=hypot(e[0],e[1],e[2]);UT.uVy.value=vyska(z);UT.uTi.value.set(...ti);
  const te=this.te||(this.te=[]);te.length=0;const cap=(a,b,r,ox=0,oy=0,ox2=ox,oy2=oy,oz=0)=>{const A=K[KB[a]].elements,B=K[KB[b]].elements;te.push(A[12]+A[0]*ox+A[4]*oy+A[8]*oz,A[13]+A[1]*ox+A[5]*oy+A[9]*oz,A[14]+A[2]*ox+A[6]*oy+A[10]*oz,B[12]+B[0]*ox2+B[4]*oy2+B[8]*oz,B[13]+B[1]*ox2+B[5]*oy2+B[9]*oz,B[14]+B[2]*ox2+B[6]*oy2+B[10]*oz,r*s)};
  for(const q of['L','P']){cap('ste'+q,'hol'+q,.108);cap('hol'+q,'bot'+q,.094)}cap('pan','trup',.13,.045,0,.045,.1);cap('pan','trup',.13,-.045,0,-.045,.1);const no=te.slice();te.length=0;cap('trup','trup',.185,.05,.02,.06,.29,-.012);cap('trup','trup',.185,-.05,.02,-.06,.29,-.012);cap('trup','trup',.115,.0,.36,.0,.42);for(const q of['L','P']){cap('ram'+q,'pre'+q,.112,0,0,0,0);cap('pre'+q,'ruk'+q,.104)}const tr=te.slice();cap('trup','trup',.21,0,.2,0,.36,-.03);
  {const H=UT.uHr.value,A=K[KB.trup].elements,t=(v,x,y,z,r)=>v.set(A[12]+A[0]*x+A[4]*y+A[8]*z,A[13]+A[1]*x+A[5]*y+A[9]*z,A[14]+A[2]*x+A[6]*y+A[10]*z,r*s);t(H[0],-.05,.0,-.01,.215);t(H[1],-.05,.2,-.03,0);t(H[2],.05,.0,-.01,.215);t(H[3],.05,.2,-.03,0);t(H[4],0,.24,-.02,.125);t(H[5],0,.34,-.03,0)}
  if(!this.kabat){this.suk.zem=this.pla.zem=this.sat.zem=.03;this.suk.krok(dt,K[KB.pan],no,s);this.pla.krok(dt,K[KB.trup+0],tr,s);this.sat.krok(dt,K[KB.hlava],te,s);for(const l of S.L)l.kresli(s)}for(const[m]of S.M)m.visible=true;for(const k in this.sady)for(const[,n]of this.sady[k].M)n.visible=this.sady[k]==S;this.zap=1}
 stiny(r,c){if(this.zap||this.obrVid)r.render(this.stin,c)}
 svetla(i,x,y,z,r,c,s=1){UT.uBp.value[i].set(x,y,z,s>0?r:0);UT.uBc.value[i].set(c).multiplyScalar(s)}
}

// Každý obr má vlastní matice, aby jeho póza nepřepsala hrdinu ani jeho stín.
// Míry dlaní sítě z Meshy v lokálních souřadnicích předloktí.
// Původní kostra končila na zápěstí. U Kata musí na topůrko dosáhnout dlaň.
const kTrup=new T.Matrix4(),kDlan=V(0,0,0),kUhel=new T.Matrix4();
function sevri(K,zbran){
 const R=MIRY.kat,tr=K[KB.trup],delka=R.a2+.10,odsazeni=.092;
 kTrup.copy(tr).invert().multiply(zbran);
 const dosah=hypot(delka,odsazeni);
 kUhel.makeRotationX(Math.atan2(odsazeni,delka));
 for(const q of [-1,1]){
  const ram=q<0?KB.ramP:KB.ramL,pre=ram+1;
  kDlan.set(0,q<0?-.16:.24,.006).applyMatrix4(kTrup);
  const x=q*R.rm,y=R.ry,z=R.rz||0;
  // V krajním nápřahu dovolíme drobný posun ramene pod nárameníkem.
  const dx=kDlan.x-x,dy=kDlan.y-y,dz=kDlan.z-z;
  const d=hypot(dx,dy,dz),posun=cl(d-(R.a1+dosah)*.996,0,.065)/max(d,.001);
  const h=ik(tr,x+dx*posun,y+dy*posun,z+dz*posun,kDlan.x,kDlan.y,kDlan.z,
   R.a1,dosah,q*.7,-1,-.35,-1);
  K[ram].copy(h[0]);K[pre].copy(h[1]).multiply(kUhel);
 }
}

export function obriTela(te){
 const modely={brez:'reznik',bvdo:'vdova',kat:'kat'},sady=new Map;
 async function priprav(k){
  const O=klid(MIRY[modely[k]]);
  const [{rozbal,mapa},{default:sit},{default:barva},{default:relief},{default:kov}]=await Promise.all([
   import('./sit.js'),import('./'+k+'Sit.js'),import('./'+k+'Barva.js'),import('./'+k+'Normaly.js'),import('./'+k+'Povrch.js')]);
  const [{g,albedo,normaly},povrch]=await Promise.all([rozbal(O,sit,barva,relief),mapa(kov)]);
  const K=O.map(()=>new T.Matrix4),ti=new T.Vector4;
  const u={...UN,uK:{value:K},uO:{value:O.map(o=>V(...o))},uTi:{value:ti},uVy:{value:0},
    uBarva:{value:albedo},uNormaly:{value:normaly}};
  // Rozpad je v souřadnicích klidové pózy, drží na kůži i ve stínové mapě.
  u.uLatka={value:new T.Vector2};u.uPovrch={value:povrch};u.uOb={value:.35};u.uPrach={value:0};u.uFaze={value:0};
  u.uZar={value:new T.Color({brez:'#ff4b23',kat:'#ffae53',bvdo:'#6bdfff'}[k])};
  // Při pokrčení kolen potřebuje látka současně pánev, stehno i bérec.
  // Stejná deformace slouží pro osvětlené tělo i pro jeho stín.
  const vs=(k==='bvdo'?'#define ZAVOJ\n':'')+KOST+`
uniform vec2 uLatka;
attribute vec4 aDalsi;
attribute vec3 color;
centroid varying vec3 vN,vW,vC,vKlid;
centroid varying vec2 vU;
centroid varying vec4 vM;
void main(){
 int a=int(aK.x+.5),b=int(aK.y+.5),c=int(aDalsi.x+.5),d=int(aDalsi.y+.5);
 vec3 w=vec3(aK.z,aDalsi.zw)/255.;
 float wa=1.-w.x-w.y-w.z;
 vKlid=position+uO[a];
 vec3 p=(uK[a]*vec4(position,1.)).xyz*wa
       +(uK[b]*vec4(vKlid-uO[b],1.)).xyz*w.x
       +(uK[c]*vec4(vKlid-uO[c],1.)).xyz*w.y
       +(uK[d]*vec4(vKlid-uO[d],1.)).xyz*w.z;
 vN=(wa*mat3(uK[a])+w.x*mat3(uK[b])+w.y*mat3(uK[c])+w.z*mat3(uK[d]))*normal;
 #ifdef ZAVOJ
 // Dolní lem šatů zaostává za otočením pánve. Totéž platí pro stín.
 float lem=1.-smoothstep(.0,.93,vKlid.y);
 float uhel=lem*(uLatka.y+.038*sin(4.*vKlid.y+uLatka.x));
 mat2 otoc=mat2(cos(uhel),sin(uhel),-sin(uhel),cos(uhel));
 vec2 stred=uK[0][3].xz;
 p.xz=stred+otoc*(p.xz-stred);vN.xz=otoc*vN.xz;
 #endif
 p.y+=uVy;vW=p;vU=uv;vC=color;vM=vec4(aM.x,aM.yzw/255.);
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`;
  const prach=src=>`
centroid varying vec3 vKlid;
uniform float uPrach,uFaze;
uniform vec3 uZar;
uniform sampler2D uPovrch;
float zrno3(vec3 p){
 p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);
}
float smog(vec3 p){
 vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 vec3 a=vec3(1,0,0),b=a.yxz,c=a.yzx;
 return mix(mix(mix(zrno3(i),zrno3(i+a),f.x),mix(zrno3(i+b),zrno3(i+b+a),f.x),f.y),
 mix(mix(zrno3(i+c),zrno3(i+c+a),f.x),mix(zrno3(i+b+c),zrno3(i+1.),f.x),f.y),f.z);
}
float lom(vec3 p){return .67*smog(p*9.)+.24*smog(p*23.)+.09*smog(p*58.);}
`+src.replace('void main(){','void main(){if(uPrach>0. && lom(vKlid)<uPrach)discard;');
  const fs='#define NOVY_KABAT\n#define OBR\nuniform float uOb;'+prach(FS).replaceAll('vW),.35)','vW),uOb)'),telo=new T.Mesh(g,mt(vs,fs,u)),stin=new T.Mesh(g,mt(vs,prach(HL),u));
  for(const a of [telo,stin])a.visible=a.frustumCulled=false;
  te.sc.add(telo);te.stin.add(stin);
  sady.set(k,{telo,stin,K,u,ti,g,O,vs,fs,hl:prach(HL)});
 }
 return {
  reset(){
   te.obrVid=false;
   for(const a of sady.values())if(a){a.telo.visible=a.stin.visible=false;for(const q of a.kusy||[])q.telo.visible=q.stin.visible=false}
  },
  // klidové polohy kloubů obra, pro srovnání velikosti s druhou podobou
  klouby:k=>sady.get(k)?.O,
  // Kusy strhané z původního těla při proměně (promenaObraz.js): část sítě se společnými body a texturou, ale s vlastní tuhou polohou.
  // vyber(kost,x,y,z,O) dostane hlavní kost a klidovou polohu středu trojúhelníku, vrátí číslo kusu, nebo -1. Vrací null, dokud se síť nenačte.
  rozeber(k,vyber,n){
   const a=sady.get(k);if(!a)return null;if(a.kusy)return a.kusy;
   const{g,O}=a,P=g.attributes.position.array,A=g.attributes.aK.array,I=g.index.array,L=Array.from({length:n},()=>[]);
   const klid_=i=>{const o=O[A[i*4]];return[P[i*3]+o[0],P[i*3+1]+o[1],P[i*3+2]+o[2]]};
   for(let t=0;t<I.length;t+=3){
    const p=[0,1,2].map(j=>klid_(I[t+j])),i=I[t],b=A[i*4+2]>127?A[i*4+1]:A[i*4];
    const q=vyber(b,...[0,1,2].map(j=>(p[0][j]+p[1][j]+p[2][j])/3),O);
    if(q>=0)L[q].push(I[t],I[t+1],I[t+2])
   }
   return a.kusy=L.map(l=>{
    const mi=[9,9,9],ma=[-9,-9,-9];for(const i of l)klid_(i).forEach((v,j)=>{mi[j]=min(mi[j],v);ma[j]=max(ma[j],v)});
    const c=mi.map((v,j)=>(v+ma[j])/2),ext=mi.map((v,j)=>(ma[j]-v)/2),h=new T.BufferGeometry;
    for(const j in g.attributes)h.setAttribute(j,g.attributes[j]);h.setIndex(l);
    const K=O.map(()=>new T.Matrix4),T_=O.map(o=>new T.Matrix4().makeTranslation(o[0]-c[0],o[1]-c[1],o[2]-c[2]));
    const u={...a.u,uK:{value:K},uTi:{value:new T.Vector4},uOb:{value:.5},uVy:{value:0},uPrach:{value:0},uFaze:{value:0},uLatka:{value:new T.Vector2}};
    const telo=new T.Mesh(h,mt(a.vs,a.fs,u)),stin=new T.Mesh(h,mt(a.vs,a.hl,u));
    for(const q of[telo,stin])q.visible=q.frustumCulled=false;te.sc.add(telo);te.stin.add(stin);
    // m převádí klidové souřadnice kusu (od jeho středu) do světa
    return{telo,stin,u,c,ext,O,dej(m,lezi){if(!lezi||!this.lez)for(let i=0;i<K.length;i++)K[i].multiplyMatrices(m,T_[i]);this.lez=lezi;telo.visible=true;/* ležící kus stín skoro nemá, ušetří druhé kreslení */if(!lezi)stin.visible=te.obrVid=true}}
   })
  },
  nacti(k){
   if(!Object.hasOwn(modely,k)||typeof document==='undefined'||!document.createElementNS||new URLSearchParams(location.search).get('boss')==='classic')return;
   if(!sady.has(k)){
    sady.set(k,null);
    priprav(k).catch(err=>console.warn('Původní model obra',k,err))
   }
  },
  poza(e,bl,prach=0){
   const k=e.k;this.nacti(k);
   const a=sady.get(k);
   if(!a||a.telo.visible)return;
   a.telo.visible=a.stin.visible=te.obrVid=true;
   a.u.uPrach.value=prach;a.u.uFaze.value=e.f2?1:0;
   a.u.uVy.value=vyska(e.z);{const ob=bl[3]>=1.5?Math.floor(bl[3]*.5+.02):0;a.u.uOb.value=[.35,.405,.4375,.4525,.475][ob];a.ti.set(bl[0],bl[1],bl[2],ob?Math.max(0,bl[3]-2*ob):bl[3])}
   if(k==='bvdo'){
    const t=e.an?.t||0,dt=a.an===e.an?cl(t-(a.cas??t),0,.05):0;
    const rychlost=e.st==='spir'?11:0;
    a.vitr=dt>0?(a.vitr||0)+(rychlost-(a.vitr||0))*(1-exp(-dt*9)):a.an===e.an?(a.vitr||0):0;
    a.an=e.an;a.cas=t;a.u.uLatka.value.set(t*2.7,a.vitr*.05)
   }
   const poradi={ram:0,pre:0,ruk:0,ste:0,hol:0,bot:0};
   return (d,m)=>{
    if(d.startsWith('zbr')){
     if(k==='kat')sevri(a.K,m);
     if(k==='brez'){
      // Natočení čepele zachováme, střed rukojeti vedeme s prsty.
      kDlan.set(.014,-.434,.036).applyMatrix4(a.K[KB.preP]);
      m.setPosition(kDlan)
     }
     return false
    }
    let j=d;
    if(d in poradi)j+=(/^(ram|pre|ruk)$/.test(d)?'PL':'LP')[poradi[d]++];
    if(KB[j]!=null)a.K[KB[j]].copy(m);
    return true
   }
  }
 }
}
