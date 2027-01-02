// Závěr obrazu: záře, filmové převedení světla na obrazovku, ladění čtvrti, vlny tlaku, zranění, zpomalený čas.
import{T}from'./jadro.js';
const V='varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}';
const mat=(f,un)=>new T.ShaderMaterial({uniforms:un,vertexShader:V,fragmentShader:f,depthTest:false,depthWrite:false});
export class Post{constructor(r){this.r=r;const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));this.q=new T.Mesh(g);this.q.frustumCulled=false;this.sc=new T.Scene;this.sc.add(this.q);this.cam=new T.Camera;
  const hf=r.extensions.has('EXT_color_buffer_float')||r.extensions.has('EXT_color_buffer_half_float');this.ty=hf?T.HalfFloatType:T.UnsignedByteType;this.ao=true;
  this.dol=mat('uniform sampler2D t;uniform vec2 p;uniform float prv;varying vec2 u;vec3 s(vec2 o){vec3 c=min(max(texture2D(t,u+o*p).rgb,0.),vec3(9.));if(prv>.5){float m=max(max(c.r,c.g),c.b);c*=smoothstep(.55,2.2,m);c/=1.+m*.12;}return c;}void main(){gl_FragColor=vec4((s(vec2(0.))*4.+s(vec2(1.))+s(vec2(-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.)))/8.,1.);}',{t:{value:null},p:{value:new T.Vector2},prv:{value:0}});
  this.nah=mat('uniform sampler2D t,b;uniform vec2 p;varying vec2 u;void main(){vec3 c=texture2D(t,u+p*vec2(-1.,-1.)).rgb+texture2D(t,u+p*vec2(1.,-1.)).rgb+texture2D(t,u+p*vec2(-1.,1.)).rgb+texture2D(t,u+p).rgb;c+=2.*(texture2D(t,u+p*vec2(0.,1.4)).rgb+texture2D(t,u-p*vec2(0.,1.4)).rgb+texture2D(t,u+p*vec2(1.4,0.)).rgb+texture2D(t,u-p*vec2(1.4,0.)).rgb);gl_FragColor=vec4(c/12.*.96+texture2D(b,u).rgb*.8,1.);}',{t:{value:null},b:{value:null},p:{value:new T.Vector2}});
  // zastínění koutů z hloubky obrazu, v polovičním rozlišení
  this.okl=mat(`uniform sampler2D d;uniform mat4 iP;uniform vec2 px;uniform float uR,uF;varying vec2 u;vec3 po(vec2 q){float z=texture2D(d,q).r;vec4 w=iP*vec4(vec3(q,z)*2.-1.,1.);return w.xyz/w.w;}
   void main(){vec3 p=po(u),a=po(u+vec2(px.x,0.))-p,b=p-po(u-vec2(px.x,0.)),c=po(u+vec2(0.,px.y))-p,e=p-po(u-vec2(0.,px.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(e.z)?c:e));float r=uR,s=uF*r/max(.2,-p.z),f=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283,o=0.;for(int i=0;i<9;i++){float g=(float(i)+.5)/9.,h=f+float(i)*2.4;vec3 v=po(u+vec2(cos(h)*px.x/px.y,sin(h))*sqrt(g)*s)-p;float l=dot(v,v);o+=max(0.,dot(v,n)-.03*r)/(l+.02)*smoothstep(r*r*1.6,0.,l);}gl_FragColor=vec4(clamp(1.-o*.2*r,0.,1.),-p.z*.01,0.,1.);}`,{d:{value:null},iP:{value:new T.Matrix4},px:{value:new T.Vector2},uR:{value:1},uF:{value:1}});
  this.roz=mat('uniform sampler2D t;uniform vec2 p;varying vec2 u;void main(){vec2 m=texture2D(t,u).xy;float s=m.x*1.5,w=1.5;for(int i=0;i<8;i++){float a=float(i)*.785;vec2 q=texture2D(t,u+vec2(cos(a),sin(a))*p*(i%2==0?1.6:2.7)).xy;float k=smoothstep(.006,.0,abs(q.y-m.y));s+=q.x*k;w+=k;}gl_FragColor=vec4(s/w,m.y,0.,1.);}',{t:{value:null},p:{value:new T.Vector2}});
  this.u={t:{value:null},b:{value:null},o:{value:null},w:{value:null},uBod:{value:new T.Vector2},uOs:{value:.42},uW:{value:0},uO:{value:0},uB:{value:.205},uE:{value:1.25},uV:{value:Array.from({length:4},()=>new T.Vector4)},uA:{value:1},uChr:{value:0},uKrev:{value:0},uSlow:{value:0},uNeg:{value:0},uStin:{value:new T.Color('#1a1440')},uSvt:{value:new T.Color('#fff2dc')},uCas:{value:0},uPx:{value:1},uTma:{value:0},uObr:{value:Array.from({length:16},()=>new T.Vector3)},uObN:{value:0},uObK:{value:new Int32Array(16)},uObC:{value:Array.from({length:5},()=>new T.Color('#ffffff'))}};
  this.zav=mat(`uniform sampler2D t,b,o;uniform vec4 uV[4];uniform sampler2D w;uniform vec2 uBod;uniform float uOs,uW,uO,uB,uE,uA,uChr,uKrev,uSlow,uNeg,uCas,uPx,uTma;uniform vec3 uStin,uSvt,uObr[16],uObC[5];uniform int uObN,uObK[16];int obM,obZ;varying vec2 u;int obK(float a){return abs(a-.405)<.006?1:abs(a-.4375)<.006?2:abs(a-.4525)<.006?3:abs(a-.475)<.006?4:0;}
  // opar, kouř a paprsky z oken kód v průhlednosti posunou (červený útok by měl kus obrysu zlatý), proto platí jen kódy postav, které tu opravdu jsou (obM), jinak kód nejbližší z nich (obZ)
  int obD(float a){int k=obK(a);if(k>0&&(obM>>k&1)==1)return k;return a>.397&&a<.498?obZ:0;}float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  // filmová křivka: měkké světlo, hluboké, ale čitelné stíny
  vec3 film(vec3 c){c*=.78;return clamp(c*(2.35*c+.10)/(c*(2.25*c+.72)+.14),0.,1.);}
  void main(){vec2 q=u;for(int i=0;i<4;i++){vec2 d=u-uV[i].xy;d.x*=uA;float l=length(d),w=1.-min(1.,abs(l-uV[i].z)/.07);q-=normalize(d+1e-5)*w*w*uV[i].w*vec2(1./uA,1.);}
  if(uW>0.)q+=texture2D(w,u).rg*vec2(1./uA,1.)*uW;
  vec2 e=u-.5;float r2=dot(e*vec2(1.,.92),e);vec3 c;float k=(uChr+.0012)*(.1+r2*2.4);c=vec3(texture2D(t,q+e*k).r,texture2D(t,q).g,texture2D(t,q-e*k).b);if(uOs>0.){vec3 m=texture2D(t,q+vec2(uBod.x,0.)).rgb+texture2D(t,q-vec2(uBod.x,0.)).rgb+texture2D(t,q+vec2(0.,uBod.y)).rgb+texture2D(t,q-vec2(0.,uBod.y)).rgb;m*=.25;c=max(c,0.);c+=clamp((c-m)*uOs/(1.+2.*max(max(c.r,c.g),c.b)),-.22*c,.3*c+.004);}
  // bez vyhlazení při kreslení (nejnižší stupně): hrana se najde z jasu okolí a rozmaže podél sebe
  if(uOs<0.){const vec3 L=vec3(.3,.59,.11);
#define JS(d) sqrt(min(3.,max(0.,dot(texture2D(t,q+(d)*uBod).rgb,L))))
   float a=JS(vec2(-.75,-.75)),b2=JS(vec2(.75,-.75)),c2=JS(vec2(-.75,.75)),d2=JS(vec2(.75,.75)),s0=sqrt(min(3.,max(0.,dot(c,L)))),lo=min(s0,min(min(a,b2),min(c2,d2))),hi=max(s0,max(max(a,b2),max(c2,d2)));
   if(hi-lo>.05+.1*hi){vec2 D=vec2((c2+d2)-(a+b2),(a+c2)-(b2+d2));D=clamp(D/(min(abs(D.x),abs(D.y))+.02),-4.,4.)*uBod;vec3 A=.5*(texture2D(t,q+D*.17).rgb+texture2D(t,q-D*.17).rgb),B=A*.5+.25*(texture2D(t,q+D*.5).rgb+texture2D(t,q-D*.5).rgb);float lb=sqrt(min(3.,max(0.,dot(B,L))));c=lb<lo||lb>hi?A:B;}}
  if(uO>.5){float a=texture2D(o,q).r;a=mix(a,1.,smoothstep(.6,2.,dot(c,vec3(.33))));c*=mix(vec3(a),vec3(pow(a,.8)),vec3(.6,.3,.2));}c=max(c,0.)+texture2D(b,q).rgb*uB;
  // efekty a značky (průhlednost nad 1) si při převodu nechají odstín, jen nejžhavější jádro zbělá
  float zn=smoothstep(.04,.4,texture2D(t,q).a-1.);vec3 hu=vec3(0.);if(zn>0.){float M=max(c.r,max(c.g,c.b));hu=pow(c/max(M,.001),vec3(1./1.7));hu=mix(hu,vec3(1.),.75*smoothstep(3.5,10.,M));hu*=pow(film(vec3(M*uE)).r,1./2.2);}
  c=film(c*uE);c=pow(c,vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.98);c=mix(c+uStin*.12*(1.-l),c,smoothstep(.0,.45,l));c*=mix(vec3(1.),uSvt,smoothstep(.3,.95,l));
  // Studené železo ve stínu, teplé světlé hrany. Vynechat signály útoků.
  float popel=1.-zn;
  vec3 tisk=mix(vec3(l),c,.82+.14*smoothstep(.0,.32,abs(c.r-c.b)));
  tisk+=vec3(-.008,.005,.009)*(1.-smoothstep(.14,.46,l));
  tisk+=vec3(.036,.009,-.028)*smoothstep(.46,.93,l);
  // Kámen ve stínu držet chladný, teplé odlesky ponechat barevné.
  float kamen=(1.-smoothstep(.04,.26,abs(c.r-c.b)))*smoothstep(.04,.21,l)*(1.-smoothstep(.30,.62,l));
  tisk+=vec3(-.013,.003,.018)*kamen;
  tisk+=(smoothstep(.035,.88,l)-l)*.18;
  c=mix(c,max(tisk,vec3(.009)),popel);
  // výstřely, kouzla a značky si nechají odstín
  if(zn>0.){float M=max(hu.r,max(hu.g,hu.b)),s2=(M-min(hu.r,min(hu.g,hu.b)))/max(M,.001);c=mix(c,hu*1.06,zn*max(smoothstep(.16,.36,s2),smoothstep(.8,.95,M)*smoothstep(.8,.95,M-s2)));}
  // hrobník (průhlednost .7) je o něco světlejší než okolí, aby se neztratil ve tmě; u obrů (.35) jen tmavá místa, světlou kůži by to vybělilo
  {float al=texture2D(t,q).a,rl=(1.-smoothstep(.36,.4,al))*(1.1-smoothstep(.1,.34,dot(c,vec3(.3,.59,.11))))+smoothstep(.68,.69,al)*(1.-smoothstep(.71,.74,al));c=mix(c,smoothstep(vec3(-.03),vec3(.85),c*1.4)*.5+c*.72,rl*.85);}
  // obrys: kolem postav s kódem v průhlednosti se dokreslí tenká čára a slabá záře za ní; počítá se jen v kruzích, kde taková postava je
  if(uObN>0){bool v=false;obM=0;obZ=0;float bl=1e9;for(int i=0;i<16;i++){if(i>=uObN)break;vec2 d=(u-uObr[i].xy)*vec2(uA,1.);float l=dot(d,d)/uObr[i].z;if(l<1.){v=true;obM|=1<<uObK[i];if(l<bl){bl=l;obZ=uObK[i];}}}
   if(v){vec2 s=(floor(u/uBod)+.5)*uBod;if(obD(texture2D(t,s).a)==0){vec4 m=vec4(0.);float px=max(1.,1./(uBod.y*720.));for(int i=0;i<16;i++){float a=float(i)*.785,r=i<8?1.25:3.2;int k=obD(texture2D(t,(floor((u+vec2(cos(a),sin(a))*r*px*uBod)/uBod)+.5)*uBod).a);if(k>0)m+=vec4(uObC[k],1.)*(i<8?.28:.055)*(k==4?.5:1.);}if(m.a>0.)c=mix(c,m.rgb/m.a,min(.82,m.a));}}}
  float vg=smoothstep(.1,.62,r2);c*=1.-vg*(.62+uTma*.3);
  if(uSlow>0.){vec3 m=vec3(l)*vec3(.62,.82,1.15)+vec3(.0,.015,.05);c=mix(c,m,uSlow*(.3+.55*smoothstep(.02,.3,r2)));}
  if(uKrev>0.){float a=smoothstep(.05,.45,r2+uKrev*.12);c=mix(c,vec3(.41,.013,.009)*(.31+l),uKrev*a*(.73+.27*h(floor(u*vec2(170.,98.)))));}
  if(uNeg>.5)c=vec3(1.-l)*vec3(1.,.96,.9);c+=(h(gl_FragCoord.xy+fract(uCas)*61.)-.5)*.029*(1.-l*.69);gl_FragColor=vec4(c,1.);}`,this.u)}
 velikost(w,h){this.w=w;this.h=h;this.rt?.depthTexture?.dispose();this.rt?.dispose();this.bl?.forEach(b=>b.dispose());this.am?.forEach(b=>b.dispose());const o={type:this.ty,samples:this.vz??4,depthBuffer:true,minFilter:T.LinearFilter,magFilter:T.LinearFilter};if(this.ao)o.depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType);this.rt=new T.WebGLRenderTarget(w,h,o);this.am=this.ao?[0,1].map(()=>new T.WebGLRenderTarget(Math.max(2,w>>1),Math.max(2,h>>1),{type:this.ty,depthBuffer:false})):null;this.wd?.dispose();this.wd=this.ty==T.HalfFloatType?new T.WebGLRenderTarget(Math.max(2,w>>2),Math.max(2,h>>2),{type:this.ty,depthBuffer:false}):null;this.bl=[];let a=w,b=h;for(let i=0;i<6;i++){a=Math.max(2,a>>1);b=Math.max(2,b>>1);this.bl.push(new T.WebGLRenderTarget(a,b,{type:this.ty,depthBuffer:false}));this.bl.push(new T.WebGLRenderTarget(a,b,{type:this.ty,depthBuffer:false}))}this.u.uA.value=w/h;this.u.uBod.value.set(1/w,1/h)}
 pas(m,c){this.q.material=m;this.r.setRenderTarget(c);this.r.render(this.sc,this.cam)}
 kresli(sc,cam){const r=this.r;r.setRenderTarget(this.rt);r.clear();r.render(sc,cam);this.u.uO.value=this.ao?1:0;if(this.ao){const k=this.okl.uniforms,a=this.am;k.d.value=this.rt.depthTexture;k.iP.value.copy(cam.projectionMatrixInverse);k.px.value.set(2/this.w,2/this.h);k.uR.value=1.1;k.uF.value=.5*cam.projectionMatrix.elements[5];this.pas(this.okl,a[0]);this.roz.uniforms.t.value=a[0].texture;this.roz.uniforms.p.value.set(1/a[0].width,1/a[0].height);this.pas(this.roz,a[1]);this.u.o.value=a[1].texture}
  // chvění vzduchu ve čtvrtinovém rozlišení
  this.u.uW.value=0;if(!this.bezZare&&this.chv?.ma>0&&this.wd){r.setRenderTarget(this.wd);r.setClearColor(0,0);r.clear();r.render(this.chv.sc,cam);r.setClearColor(0,1);this.u.w.value=this.wd.texture;this.u.uW.value=.034}
  if(this.bezZare){if(!this.cer){this.cer=new T.DataTexture(new Uint8Array([0,0,0,255]),1,1);this.cer.needsUpdate=true}this.u.t.value=this.rt.texture;this.u.b.value=this.cer;this.pas(this.zav,null);return}
  let z=this.rt;for(let i=0;i<6;i++){this.dol.uniforms.t.value=z.texture;this.dol.uniforms.p.value.set(.75/z.width,.75/z.height);this.dol.uniforms.prv.value=i?0:1;this.pas(this.dol,z=this.bl[i*2])}
  for(let i=4;i>=0;i--){this.nah.uniforms.t.value=z.texture;this.nah.uniforms.b.value=this.bl[i*2].texture;this.nah.uniforms.p.value.set(1/z.width,1/z.height);this.pas(this.nah,z=this.bl[i*2+1])}
  this.u.t.value=this.rt.texture;this.u.b.value=z.texture;this.pas(this.zav,null)}}
