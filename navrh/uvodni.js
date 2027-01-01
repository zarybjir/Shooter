// Úvodní scéna: hrobník nad otevřeným hrobem Smrti. Z hrobu stoupá světlo, k zvonku na kůlu vede provázek, za ním stojí kult se svíčkami.
// Je to samostatný snímek mimo mapu: vlastní zem, obloha, světlo i barvy. Pravidla hry tu neběží, volá ho jen C.kresli, když je zapnutý úvod.
import{T,U,Kus,Dil}from'./jadro.js';import{P}from'./postavy.js';import{hrdina,kresliNepr,an}from'./pohyb.js';import{E}from'./nepratele.js';import{D}from'./castice.js';import{ruch}from'./zvuk.js';import{srovnej}from'./podzemi.js';import{abs,sin,cos,atan2,hypot,PI,min,max,R,exp}from'./pomoc.js';
const hl=(a,b,x)=>{x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
export const BARVY=['#06070c','#1b2334','#8d93a0','#f4e3c4'];
// hrob leží napříč obrazem, hrobník stojí na jeho delší straně
const JX=1.4,JZ=.92,HR={x:.75,z:-1.5,a:-.1},KUL={x:-2.15,z:-1.35};
const KULT=[['novic',-7.4,-5.2],['svicnik',-5.1,-8.6],['novic',-3.4,-6.7],['opat',-1.35,-11.2],['novic',2.9,-9.6],['novic',4.5,-6.1],['svicnik',6.6,-8.4],['novic',7.4,-4.4]];
// ---------- zem: sníh, vyšlapaná hlína kolem hrobu, v obrysu jámy je díra ----------
const h2=(x,y)=>{const s=sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)},sum=(x,y)=>{const X=Math.floor(x),Y=Math.floor(y),u=hl(0,1,x-X),v=hl(0,1,y-Y);return mix(mix(h2(X,Y),h2(X+1,Y),u),mix(h2(X,Y+1),h2(X+1,Y+1),u),v)},fb=(x,y)=>sum(x,y)*.55+sum(x*2.1+5,y*2.1)*.3+sum(x*4.4,y*4.4+9)*.15;
const obrys=(x,z)=>((x/JX)**4+(z/JZ)**4)**.25;
// jak moc je sníh rozdupaný: kolem hrobu, u kůlu a v cestičce, kterou přišel kult
const slap=(x,z)=>{const o=obrys(x,z);return max(1-hl(1.5,2.6,o+.7*(fb(x*1.3,z*1.3)-.5)),.75*exp(-(((x+.4*sin(z*.8)-.2)/.55)**2))*hl(-1.6,-2.6,z)*hl(-13,-8,z))};
const vyskaZ=(x,z)=>{const o=obrys(x,z),s=slap(x,z),d=hypot(x,z),kopec=.36*exp(-(((x-2.55)/.62)**2+((z+.75)/.5)**2));return(1-s)*(.1+.16*fb(x*.7,z*.7)+.05*fb(x*2.7,z*2.7))+s*(-.03+.05*fb(x*4,z*4))+kopec*(.8+.5*fb(x*5,z*5))+hl(9,20,d)*1.3*fb(x*.13+3,z*.13)-(o<1.25?.1:0)};
function zem(hrub){const nx=hrub?74:112,nz=hrub?64:96,P_=[],N=[],C_=[],A=[],I=[],m=(u,a,s)=>a*Math.sinh(u*s)/Math.sinh(s);for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=m(i/nx*2-1,26,3.1),z=j/nz<.3?m(1-j/nz/.3,9,1.4):-m((j/nz-.3)/.7,30,3),e=.03,y=vyskaZ(x,z),a=(y-vyskaZ(x+e,z))/e,b=(y-vyskaZ(x,z+e))/e,l=hypot(a,1,b),s=slap(x,z),k=.36*exp(-(((x-2.55)/.7)**2+((z+.75)/.58)**2))>.05?1:0,sn=(1-s)*(1-k)*(.86+.14*fb(x*9,z*9));P_.push(x,y,z);N.push(a/l,1/l,b/l);const c=sn>.4?[206,217,233]:[92,74,60];C_.push(...c.map((q,w)=>q*(sn>.4?1:.75+.5*fb(x*3,z*3))|0),255);A.push(sn>.4?20:70,sn>.4?235:0,255*(o_(x,z))|0,0)}
 const tri=(a,b,c)=>{for(const q of[a,b,c])if(obrys(P_[q*3],P_[q*3+2])>1.06){I.push(a,b,c);return}};for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+1,c=a+nx+1,d=c+1,w=P_[c*3+2]>P_[a*3+2];w?(tri(a,c,b),tri(b,c,d)):(tri(a,b,c),tri(b,d,c))}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P_,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.BufferAttribute(new Uint8Array(C_),4,true));g.setAttribute('ae',new T.BufferAttribute(new Uint8Array(A),4,true));g.setIndex(I);return g}
const o_=(x,z)=>.62+.38*hl(1.02,1.5,obrys(x,z));
// kůl se zvonkem: křivé dřevo omotané provazem, na rameni železný hák
function kul(k){k.mat('drevo');k.h('#4b3a2a',[[0,-.4,0],[.03,.6,.02],[-.02,1.4,-.01],[.03,2.18,.02]],.085,.06,0,0,16,8);k.h('#46362a',[[-.16,1.86,0],[.1,1.98,.02],[.5,2.04,.02],[.86,1.98,.0]],.045,.03,0,0,14,7);k.h('#3d2f23',[[.02,1.5,.02],[.2,1.74,.02],[.38,1.98,.02]],.03,.026,0,0,7,6);
 k.mat('latka');for(let i=0;i<9;i++)k.t(i%2?'#8f7b56':'#b39d72',.082,.017,[.01,1.88+i*.026-(i>5?.0:0),.015],[PI/2+.12*(i%2?1:-1),0,.05],6.283,0,0,16);for(let i=0;i<5;i++)k.t(i%2?'#8f7b56':'#b39d72',.05,.014,[.36+i*.024,2.01,.02],[0,PI/2+.1*(i%2?1:-1),0],6.283,0,0,12);
 k.mat('kov');k.t('#6a645c',.045,.009,[.8,1.94,0],[0,PI/2,0],6.283,.9,0,14);k.mat('drevo');for(const[y,r]of[[.9,.6],[1.25,-.5]])k.q('#5a4634',[.0,y,.07],[.2,.05,.014],[0,0,r*.14],0,0,.94)}
function zvon(k){k.mat('kov');k.o('#c8a05c',[[0,.01],[.022,.0],[.05,-.02],[.066,-.07],[.074,-.14],[.1,-.2],[.114,-.216],[.1,-.222]].map(([a,b])=>[a,b]),0,0,1,.95,0,26);for(const y of[-.075,-.19])k.t('#e0bd7c',y<-.1?.098:.069,.0045,[0,y,0],[PI/2,0,0],6.283,.95,0,26);k.t('#8a6c3c',.022,.006,[0,.022,0],0,6.283,.9,0,12);k.b('#3a3026',[0,-.225,0],[.022,.026,.022],0,.85,0,4)}
// ---------- obloha: velký měsíc za hrobníkem, trhané mraky, les na obzoru ----------
const NEBE=`uniform float uLev;uniform sampler2D uDet;uniform vec3 uM;uniform float uCas;varying vec3 d;float mr(vec2 p){return texture2D(uDet,p).r*.55+texture2D(uDet,p*2.3+.3).r*.3+texture2D(uDet,p*5.1+.7).a*.15;}
void main(){vec3 n=normalize(d);float y=n.y,a=atan(n.x,-n.z);vec3 c=mix(vec3(.038,.056,.092),vec3(.0045,.0075,.016),smoothstep(-.02,.62,y));
 vec3 r=normalize(cross(uM,vec3(0.,1.,0.))),v=cross(r,uM);vec2 q=vec2(dot(n,r),dot(n,v));float l=length(q),R=.15;
 c+=vec3(.20,.26,.36)*exp(-max(0.,l-R)*7.5)*.42+vec3(.34,.38,.44)*exp(-max(0.,l-R)*30.)*.5;
 if(l<R+.004&&dot(n,uM)>0.){vec2 m=q/R;float z=sqrt(max(0.,1.-dot(m,m)));vec2 s=m/(1.+z*.35);float mo=mr(s*.21+vec2(.13,.41)),kr=mr(s*.62+.2),e=texture2D(uDet,s*.62+.2+.006).r-texture2D(uDet,s*.62+.2-.006).r;vec3 b=vec3(.98,1.,1.02)*(.42+.62*smoothstep(.3,.62,mo)+.28*(kr-.5)+e*1.1);b*=.62+.38*z;c=mix(c,b*1.12,smoothstep(R+.004,R-.003,l));}
 // Vzdálené věže v měsíční mlze, v úhlových souřadnicích oblohy.
 float ax=abs(a-.335);
 if(ax<.21 && y>.0){
  float tx=abs(ax-.086),pil=abs(fract(ax/.026)-.5);
  float lin=max(.192-ax*.78,.153-ax*.25+.043*max(0.,1.-pil*6.));
  if(tx<.033)lin=max(lin,.233+.148*max(0.,1.-tx/.023)+.047*step(.027,tx));
  if(tx<.0014||abs(y-.386)<.0015&&tx<.009)lin=max(lin,.397);
  float okno=(1.-smoothstep(.09,.16,pil))*step(.118,y)*step(y,lin-.042)*step(.25,fract(y*35.));
  vec3 kamen=vec3(.009,.013,.024)+vec3(.42,.134,.034)*okno;
  c=mix(c,kamen,(1.-smoothstep(lin-.001,lin+.001,y))*smoothstep(.034,.18,y)*.92);
 }
 if(uLev>.5){c+=vec3(.05,.06,.08)*smoothstep(.5,.75,texture2D(uDet,vec2(a*.23,y*2.2)).r)*smoothstep(.0,.15,y);gl_FragColor=vec4(mix(c,vec3(.03,.042,.066),1.-smoothstep(-.06,.09,y)),1.);return;}
 vec2 w=vec2(a*.42,y*1.5);float o=mr(w*vec2(.55,1.5)+vec2(uCas*.0022,0.)),o2=mr(w*vec2(.55,1.5)+vec2(uCas*.0022,0.)+vec2(.012,.03)),ob=smoothstep(.46,.72,o)*smoothstep(-.02,.1,y);c=mix(c,vec3(.03,.042,.066)+vec3(.42,.5,.64)*(.03+.55*exp(-l*4.2))*(.45+max(0.,o-o2)*5.),ob*mix(.86,.5,smoothstep(.3,.1,l)));
 // tři řady lesa, každá dál a světlejší
 for(int i=0;i<3;i++){float f=float(i),k=a*(26.+f*17.)+f*7.,b=floor(k),x=abs(fract(k)-.5)*2.,h=fract(sin(b*91.7+f*13.)*4375.5),t=.012+.02*f+(.05+.075*h)*(1.-.18*f)*max(0.,1.-x*(1.1+.5*h))+.02*mr(vec2(a*1.3+f,.2));c=mix(vec3(.007,.0105,.018)*(1.+(2.-f)*1.7),c,smoothstep(t-.004,t+.004,y+.012));}
 c=mix(c,vec3(.052,.07,.105),(1.-smoothstep(-.06,.09,y))*.62);gl_FragColor=vec4(c,1.);}`;
// sloup světla nad jámou
const SLOUP=`uniform float uCas,uS;varying vec3 p,w;varying vec3 nn;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){float a=atan(p.x,p.z),y=p.y;vec3 v=normalize(cameraPosition-w);float f=abs(dot(normalize(nn),v));float s=n(vec2(a*2.6,y*1.1-uCas*.35))*.6+n(vec2(a*6.5+3.,y*2.4-uCas*.7))*.4;float k=pow(f,1.5)*smoothstep(0.,.06,y)*pow(1.-y,2.1)*(.35+1.1*s);gl_FragColor=vec4(vec3(1.,.46,.15)*k*uS,0.);}`;
export function uvodni(o){const{C,sc,cam,post,sv,X,ef,zare,stn,r,hrub,klid,konec}=o;let q=null,zap=false,mx=0,my=0,px=0,py=0,ses=null,stav='nahore',cuk=9,cukT=0,vel=0,uhel=0;const uK=new T.Vector3,cil=new T.Vector3,oko=new T.Vector3,M=new T.Vector3,A1=new T.Vector3,A2=new T.Vector3;
 addEventListener('pointermove',e=>{if(zap&&e.pointerType=='mouse'){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1}});
 // sestup jde přeskočit klávesou i klepnutím
 const pres=e=>{if(ses&&ses.t>.05){e.preventDefault();e.stopImmediatePropagation();ses.t=9}};addEventListener('keydown',pres,true);addEventListener('pointerdown',pres,true);
 function priprav(){q={};q.zem=new Dil(sc,zem(hrub),1,{hlina:1});const d=(n,f)=>{const k=new Kus({hu:1.1});f(k);q[n]=new Dil(sc,k.hotovo(),1,{post:1})};d('kul',kul);d('zvon',zvon);
  q.uM={value:new T.Vector3(0,.3,-1)};q.nebe=new T.Mesh(new T.SphereGeometry(110,40,24),new T.ShaderMaterial({uniforms:{uLev:U.uLev,uDet:U.uDet,uCas:U.uCas,uM:q.uM},side:T.BackSide,depthWrite:false,depthTest:false,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}',fragmentShader:NEBE}));q.nebe.renderOrder=-6;q.nebe.frustumCulled=false;sc.add(q.nebe);
  q.uS={value:1};const g=new T.CylinderGeometry(1.75,.82,1,40,12,true).translate(0,.5,0);q.sloup=new T.Mesh(g,new T.ShaderMaterial({uniforms:{uCas:U.uCas,uS:q.uS},transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,vertexShader:'varying vec3 p,w,nn;void main(){p=position;nn=normal;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',fragmentShader:SLOUP}));q.sloup.position.set(0,-.15,0);q.sloup.scale.set(1.25,4.6,.8);q.sloup.renderOrder=7.2;q.sloup.frustumCulled=false;sc.add(q.sloup);
  q.h={x:HR.x,z:HR.z,y:.03,a:HR.a,hp:9,mhp:9,sk:0,zp:0,ss:1,ska:0,sek:9,vx:0,vz:0};q.A=an({});
  q.kult=KULT.map(([k,x,z])=>({k,x,z,y:0,a:atan2(-x,-z)+.12*sin(x*9),s:E[k].s,r:.5,st:'jde',t:9,sn:0,sn0:1,f:1,kx:0,kz:0,vx:0,vz:0,wx:0,wz:0,n:0,i:0,run:0,hp:9,max:9,boss:k=='opat'}));
  q.sn=Array.from({length:hrub?46:90},()=>[R(),R(),R(),R()])}
 function kamera(dt){const vys=cam.aspect<1,t=C.cas0;px+=(mx-px)*min(1,dt*2.2);py+=(my-py)*min(1,dt*2.2);
  if(vys){oko.set(.75+px*.2,1.0,8.6);cil.set(.72,.35,-1)}else{const s=min(1,max(0,(cam.aspect-1.2)/.6));oko.set(-.28+.16*sin(t*.09)+px*.34,.66+.05*sin(t*.13)-py*.12,mix(6.3,5.05,s));cil.set(mix(-.45,-.98,s)+px*.08,1.62-py*.05,-1.2)}
  // měsíc visí za kloboukem, ať je silueta čitelná
  if(!q.mes||q.mesA!=cam.aspect){q.mesA=cam.aspect;q.mes=1;M.set(vys?HR.x+.05:HR.x-.12,vys?3.15:2.92,HR.z).sub(A1.set(vys?.75:-.28,vys?1:.66,vys?8.6:5.05)).normalize();q.uM.value.copy(M)}
  let f=vys?40:36;if(ses||stav=='dole'){if(ses)ses.t+=dt;const u=ses?min(1,ses.t/ses.d):1,a=hl(0,.62,u),b=hl(.42,1,u);A1.set(mix(oko.x,-.12,a),mix(oko.y,2.3,a)-3.02*b,mix(oko.z,.55,a)-.35*b);A2.set(mix(cil.x,.05,a),mix(cil.y,-.9,hl(0,.5,u)),mix(cil.z,-.1,a));if(b>0){A2.lerp(oko.set(HR.x*.6,2.5,-1.9),hl(.5,1,u))}oko.copy(A1);cil.copy(A2);f=mix(f,vys?74:62,a);if(ses&&u>=1){const c=ses.c;ses=null;stav='dole';c?.()}}
  if(abs(cam.fov-f)>.01){cam.fov=f;cam.updateProjectionMatrix()}cam.position.copy(oko);cam.lookAt(cil);cam.updateMatrixWorld()}
 function snimek(dt){if(!q)priprav();ef.cs.posun(dt);const G=C.G,S=C.S,t=C.cas0,d=S.d;kamera(dt);q.nebe.visible=q.sloup.visible=true;q.nebe.position.copy(cam.position);q.nebe.updateMatrixWorld();S.zem.visible=false;
  U.uKeyC.value.set('#c6d8ff').multiplyScalar(1.12);U.uAmb.value.set('#161f32');U.uRimC.value.set('#b4ccff').multiplyScalar(1.22);U.uMl.value.set(.034,.045,.072,1);U.uKey.value.set(M.x*1.05,.4,M.z).normalize();U.uJamN.value=0;sv.stred(0,-3,30,30);
  // zvonek: provázek se jednou za čas napne a zvonek se rozhoupá
  cuk-=dt;cukT+=dt;if(cuk<0){cuk=7+R()*4;cukT=0;vel+=5.2;ruch('zvonecek1')}if(cukT>.24&&cukT-dt<=.24)vel-=3.4;const n=max(4,Math.ceil(dt*120)),e=dt/n;for(let i=0;i<n;i++){vel+=(-uhel*62-vel*1.5)*e;uhel+=vel*e}uhel=min(1.1,max(-1.1,uhel));
  q.zem.dej(0,0,0);d.hl3.dej(0,0,0,1,0,PI/2,0);d.hrVnitr.dej(0,0,0,1,0,PI/2,0);q.kul.dej(KUL.x,-.02,KUL.z,1.12,0,-.42,0);const ka=-.42,zx=KUL.x+cos(ka)*.8*1.12,zz=KUL.z-sin(ka)*.8*1.12,zy=1.9*1.12;q.zvon.dej(zx,zy,zz,1.25,0,ka,uhel);
  // provázek od srdce zvonku přes okraj dolů do tmy
  {const nap=exp(-cukT*3.2),a=[zx+sin(uhel)*.27*cos(ka),zy-.27*cos(uhel),zz],b=[-.95,-.02,-.78],c=[-.35,-1.15,-.1],P_=[a];for(let i=1;i<=9;i++){const u=i/9;P_.push([mix(a[0],b[0],u),mix(a[1],b[1],u)-sin(u*PI)*.2*(1-nap),mix(a[2],b[2],u)+.05*sin(u*PI)])}P_.push([-.8,-.3,-.55],c);for(let i=1;i<P_.length;i++)X.jisk.usek(...P_[i-1],...P_[i],.0135,'#cfc09c',1)}
  // náhrobky, stromy, kříže
  for(const[k,x,z,s,ry,rz]of ROZM)d[k]?.dej(x,vyskaZ(x,z)-.06,z,s,0,ry,rz);
  const TE=C.telo;TE.zacni();TE.svetla(0,.35,.25,-.35,3.6,'#ffb27a',.85*(1+.1*sin(t*7.1)));TE.svetla(1,q.h.x-2.2,2.6,q.h.z+.6,4,'#a9c0ff',.35);
  if(!klid){const ticho=t%13;q.A.pohled=ticho>7?mix(q.A.hav?.k||0,1.18,hl(7,7.36,ticho)*(1-hl(9,9.7,ticho))):null}
  hrdina(C,q.h,q.A,{w:G.h.zbr[0],klid:{h:[.02-.1*hl(0,.5,cukT)*(1-hl(2.6,3.6,cukT)),-.02+.55*hl(0,.5,cukT)*(1-hl(2.6,3.6,cukT)),.03]},sk:false,se:9},dt,(k,m)=>{if(!TE.put(k,m))P.hrob[k]?.m4(m,0,0,0,0,0)});TE.kresli(dt,q.h.z,[0,0,0,0],hrub?.5:.95);
  for(const e2 of q.kult){e2.t=9;kresliNepr(e2,dt,[0,0,0,0],null,G);const v=e2.k=='opat'?4.6:e2.k=='svicnik'?3.9:2.98,b=.8+.2*sin(t*7+e2.x*3)*sin(t*4.3+e2.z);sv.dej(e2.x,e2.z,e2.k=='novic'?3.4:5,'#ffa24a',.6*b,v);zare.dej(e2.x,v,e2.z,(e2.k=='novic'?.32:.6)*b,0,14,'#ff9a3c',.2,1)}
  // světlo z hrobu: zdola, teplé, dýchá
  const zar=1+.12*sin(t*1.3)+.06*sin(t*7.1)+.5*exp(-cukT*2.4);sv.dej(0,-.1,5.6,'#ff8a38',2.9*zar,-.42);sv.dej(.4,-.1,2.3,'#ffb060',2.2*zar,-.7);q.uS.value=.15*zar;zare.dej(0,-.7,0,1.7,0,14,'#ff8a35',.24*zar,1);zare.dej(-.35,-1.1,0,1.5,t*.1,14,'#ffd08a',.5*zar,1);ef.ch.dej(0,0,.9,-.1,1.5,.7,1,1.4);
  sv.dej(q.h.x-.25,q.h.z+.75,2.7,'#ffb070',.45*zar,.35);
  // jiskry a prach stoupají, mlha se válí, padá sníh
  if(R()<dt*(hrub?18:36))ef.p(D.uhlik,(R()-.5)*2.1,-.9+R()*.5,(R()-.5)*1.1,(R()-.5)*.3,.9+R()*1.5,(R()-.5)*.3,2.2+R()*2,.04+R()*.05,.012,R()<.3?'#ffc05a':'#ff8c1e',1.5,-.12,.25,.5);
  if(R()<dt*(hrub?5:8))ef.p(D.duch,(R()-.5)*2,-.5,(R()-.5)*1,(R()-.5)*.2,.55+R()*.6,(R()-.5)*.2,2.6+R()*1.4,.05,.12,'#ff9a48',.13,0,.1,.5,0,.6);
  if(R()<dt*1.4)ef.p(D.kour,(R()-.5)*2,-.3,(R()-.5)*.9,(R()-.5)*.25,.34+R()*.25,-.05,4.5+R()*2,.35,1.5,'#7a6a62',.06,0,.05,.3,0,0,(R()-.5)*.3);
  if(R()<dt*(hrub?1.1:2.2)){const x=(R()-.5)*18,z=-3.4-R()*9;ef.p(D.kour,x,.35+R()*.3,z,.22,.02,.05,9+R()*4,1.4+R(),3.2+R()*1.6,'#7f93b8',.085,0,0,.4,0,0,(R()-.5)*.1)}
  for(let i=0;i<q.sn.length;i++){const[a,b,c,g]=q.sn[i],v=klid?0:i%3===0?4.7+g: .3+g*.35,y=5.4-((c*5.6+t*v)%5.6),x=((a*15+t*(.22+.1*g)+.35*sin(t*.7+i))%15)-7.5,z=2.3-b*11;if(i%3===0&&!klid)X.jisk.usek(x,y,z,x+.014,y-.15,z,.004,'#8596a7',.36);else zare.dej(x,y,z,.018+g*.022,0,14,'#dfe8f6',.75*hl(0,.5,y),1)}
  q.zem.konec();q.kul.konec();q.zvon.konec();konec(dt);const u=post.u;u.uStin.value.set('#04070e');u.uSvt.value.set('#fff1de');u.uSlow.value=u.uKrev.value=u.uNeg.value=u.uChr.value=u.uTma.value=0;u.uCas.value=t;u.uB.value=.12;for(let i=0;i<4;i++)u.uV.value[i].set(0,0,9,0);
  sv.konec(r);stn.kresli(r,sc,0,-3.5,11);post.kresli(sc,cam)}
 return{snimek,
  zapni(v){zap=v;if(v){uK.copy(U.uKey.value);srovnej(true);cam.near=.12;cam.up.set(0,1,0);cam.updateProjectionMatrix();stav='nahore';ses=null;cuk=2.2;BARVY.forEach((c,i)=>document.documentElement.style.setProperty('--i'+i,c))}else if(q){post.u.uB.value=.205;U.uKey.value.copy(uK);srovnej(C.S.kb);C.S.zem.visible=true;q.nebe.visible=q.sloup.visible=false;ses=null}},
  // kamera sjede do hrobu, pak zavolá c; při omezeném pohybu hned
  dolu(c){if(ses){ses.t=9;return}if(!zap||stav=='dole'){c();return}if(klid||window.ZKUS&&!window.ZKUS2){stav='dole';c();return}ses={t:0,d:.85,c};ruch('hrob');vel+=4;cukT=0},
  nahoru(){stav='nahore';ses=null},
 // podstránky výběru zůstávají na dně hrobu, ostatní nahoře
 dno(v){ses=null;stav=v?'dole':'nahore'}}}
const ROZM=[['stromN',-9.2,-7.4,1.5,.4,.04],['stromN',9.4,-9.5,1.7,2.1,-.05],['stromN',5.4,-13,1.5,4.0,.03],['stromN',-5.8,-14.5,1.8,1.1,-.02],['hrKriz',-3.9,-3.2,1.1,.3,.09],['hrDeska',3.5,-2.6,1.15,-.35,-.07],['nahrob',5.3,-3.6,1.1,-.5,.05],['hrDeska',-5.6,-4.4,1.05,.6,.1],['hrKriz',2.2,-6.4,1.15,-.1,-.06],['nahrob',-2.2,-5.0,1,.2,-.05],['hrDeska',-.6,-7.6,1,.1,.04],['hrKriz',6.9,-6.2,1.1,-.4,.1],['hrDeska',8.6,-6.8,1.1,-.6,-.05],['hrKriz',-8.4,-9.6,1.2,.5,-.08]];
