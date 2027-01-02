// Skenovaní nepřátelé z Meshy (osm druhů): vlastní kostra, herní světlo a stín. Pět lidských má společné klipy (klipy.js, herci.js), pes, lebka a přízrak vlastní (kosti.js). Načtou se předem, do té doby a při chybě kreslí původní díly (?modely=classic).
import * as T from './lib/three.module.min.js';
import{U,LIT}from'./jadro.js';import{telo,casKlipu,casUtoku,zapamatuj,prolni,vrat}from'./kosti.js';import{klipy}from'./klipy.js';import{HERCI,herec,zbran,umri,pad}from'./herci.js';
// vrcholy rovnou ve světě: matice kostí už obsahují polohu postavy
const KOSTI=`#include <common>
#include <skinning_pars_vertex>
`;
const VS=KOSTI+`centroid varying vec3 vN,vW;varying vec3 vP;varying vec2 vU;
void main(){vP=position;mat4 s=skinWeight.x*getBoneMatrix(skinIndex.x)+skinWeight.y*getBoneMatrix(skinIndex.y)+skinWeight.z*getBoneMatrix(skinIndex.z)+skinWeight.w*getBoneMatrix(skinIndex.w);vec4 p=s*vec4(position,1.);vN=mat3(s)*normal;vW=p.xyz;vU=uv;gl_Position=projectionMatrix*viewMatrix*p;}`;
const FS=LIT+`uniform sampler2D uBarva,uNormaly;uniform vec4 uTi;uniform float uJas,uOb,uZh;uniform vec4 uTon;uniform vec4 uRan[5];uniform vec3 uRaB;centroid varying vec3 vN,vW;varying vec3 vP;varying vec2 vU;
void main(){vec3 v=normalize(cameraPosition-vW),n=normalize(vN);if(dot(n,v)<-.25)n=-n;vec3 ba=texture2D(uBarva,vU).rgb;/* sjednocení s barvami první podoby: sytost, odstín a zbarvení tmavých míst */if(uTon.x<1.){float lu=dot(ba,vec3(.3,.59,.11)),sy=max(ba.r,ba.g)-min(ba.g,ba.b);ba=mix(vec3(lu),ba,uTon.x)*uTon.yzw;ba*=mix(vec3(1.5,.66,.64),vec3(1.),max(smoothstep(.1,.28,lu),smoothstep(.05,.12,sy)));}vec3 al=li(ba)*uJas;/* rozžhavená místa: sytě červená v textuře */vec3 zh=vec3(0.);if(uZh>0.){float zm=smoothstep(.14,.42,ba.r-max(ba.g,ba.b)*1.15);zh=li(vec3(1.,.36,.1))*zm*uZh*(1.3+1.6*ba.r);}if(uRan[0].w>0.){float q=0.,z=.22*sin(vP.x*71.+vP.y*43.)*sin(vP.y*89.-vP.z*67.);for(int i=0;i<5;i++)if(uRan[i].w>0.)q=max(q,smoothstep(1.,.45,length(vP-uRan[i].xyz)/uRan[i].w+z));al=mix(al,li(uRaB),q*.93);}float nl=1.-abs(dot(n,v));
 if(uLev>.5){vec3 o=lacine(al,vW,n)+al*.14+zh;if(uPosv.x>0.)o+=scena(al,n,nl*.85,.2);if(uTi.a>0.){vec3 t=li(uTi.rgb);o=mix(o,t*(.3+.5*nl),uTi.a*.45)+t*pow(nl,2.2)*uTi.a*1.6;}gl_FragColor=vec4(dalkaL(min(o,vec3(2.6)),vW),uOb);return;}
 vec3 dx=dFdx(vW),dy=dFdy(vW);vec2 ux=dFdx(vU),uy=dFdy(vU);vec3 tx=dx*uy.y-dy*ux.y,ty=dy*ux.x-dx*uy.x;float q=inversesqrt(max(max(dot(tx,tx),dot(ty,ty)),1e-12));vec2 h=texture2D(uNormaly,vU).rg*2.-1.;n=normalize(n+(tx*h.x+ty*h.y)*q*.8);
 float ro=.66+min(.3,length(fwidth(n))*.6),s=stin(vW,normalize(vN));vec3 o=okoli(al,0.,ro,n,v)*1.2+brdf(al,0.,ro,n,v,uKey,li(uKeyC)*uKeyT*1.05*s*mesic(vW))+lampy(al,0.,ro,vW,n,v,.45)+al*(vec3(.1,.09,.085)+.3*li(uAmb));
 o+=li(uRimC)*pow(nl,2.6)*max(dot(n,normalize(vec3(.55,.6,-.78))),0.)*1.2;
 if(uPosv.x>0.){vec3 lp=sv(vW.xz);o+=scena(al,n,nl*.85,dot(lp*lp*1.6+li(uKeyC)*uKeyT*s*.6,vec3(.3,.5,.2)));}
 if(uTi.a>0.){vec3 t=li(uTi.rgb);o=mix(o,t*(.25+.5*nl),uTi.a*.45)+t*pow(nl,3.)*uTi.a*1.6;}
 o+=zh;float jm=max(o.r,max(o.g,o.b));o*=min(1.,2.2/max(jm,1e-4));gl_FragColor=vec4(dalka(o,vW),uOb);}`;
// duch média: syté modrozelené tělo s jasnou hranou, od pasu dolů přechází ve vlající cíp (ocas). Nejdřív zapíše hloubku, aby nebylo vidět dovnitř.
// uPas výška pasu nad zemí, uPru přítomnost 0 až 1.
const DUB=`uniform vec3 uDu;uniform float uZem,uPas,uPru,uCas;vec3 dub(float f,float b,float y){vec3 c=uDu*uDu;float vl=.9+.1*sin(y*9.-uCas*5.);return c*(.1+.78*b)*vl+mix(c,vec3(.72,1.,.93),.55)*pow(f,2.)*1.5;}`;
const DF=DUB+`uniform sampler2D uBarva;centroid varying vec3 vN,vW;varying vec2 vU;
void main(){float y=vW.y-uZem,s=smoothstep(uPas-.3,uPas+.12,y+.09*sin(vW.x*9.+uCas*3.));if(s<.06)discard;vec3 v=normalize(cameraPosition-vW),n=normalize(vN);float f=1.-abs(dot(n,v)),b=dot(texture2D(uBarva,vU).rgb,vec3(.4))+.35*max(0.,n.y);gl_FragColor=vec4(dub(f,b,y)*uPru,clamp(.74*s*uPru,0.,1.));}`;
const DFH='uniform float uZem,uPas,uPru;centroid varying vec3 vW;void main(){if(vW.y-uZem<uPas||uPru<.3)discard;gl_FragColor=vec4(0.);}';
const DO=DUB+`varying vec3 vN,vW;varying vec2 vU;void main(){float ro=.5+.5*sin(vU.x*25.1+sin(uCas*3.+vU.x*12.)*1.3);if(vU.y>.62+.38*ro)discard;vec3 v=normalize(cameraPosition-vW);float f=1.-abs(dot(normalize(vN),v)),q=1.-vU.y*.55;gl_FragColor=vec4(dub(f*.85,.3+.35*sin(vU.x*18.8),vW.y)*uPru*q,clamp(.7*uPru*(1.-.45*vU.y),0.,1.));}`;
const DOV=`uniform vec3 uP;uniform vec2 uV;uniform float uL,uR,uCas,uFz;varying vec3 vN,vW;varying vec2 vU;void main(){vU=uv;float v=uv.y,a=uv.x*6.2832,r=uR*pow(1.-v*.93,.7)*(1.+.16*sin(a*3.+uCas*6.-v*5.)),w=sin(v*5.5-uCas*7.+uFz);vec2 s=vec2(uV.y,-uV.x);vec3 o=vec3(cos(a),0.,sin(a));vW=uP+o*r+vec3(0.,-uL*v*(1.-.42*min(1.,length(uV))),0.);vW.xz-=uV*(v*.35+v*v*1.25);vW.xz+=(s+vec2(.25,.1))*w*.24*v;vN=o;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`;
let OG=null;
// jasná hrana: tatáž síť o kousek nafouknutá, kreslí se jen její vnitřní strana za tělem
const VH=VS.replace('vec4 p=s*vec4(position,1.);','vec4 p=s*vec4(position,1.);p.xyz+=normalize(mat3(s)*normal)*.034;'),HR='uniform float uZem,uPas,uPru;centroid varying vec3 vW;void main(){if(vW.y-uZem<uPas-.1)discard;gl_FragColor=vec4(vec3(.5,1.1,.93)*uPru,0.);}',HO='uniform float uPru,uCas;varying vec2 vU;void main(){float ro=.5+.5*sin(vU.x*25.1+sin(uCas*3.+vU.x*12.)*1.3);if(vU.y>.66+.36*ro)discard;gl_FragColor=vec4(vec3(.5,1.1,.93)*uPru*(1.-.4*vU.y),0.);}';
const doDucha=v=>{const u={uBarva:v.mesh.material.uniforms.uBarva,uDu:{value:new T.Color('#2fd9b4')},uZem:{value:0},uPas:{value:1},uPru:{value:1},uCas:U.uCas},o={...u,uP:{value:new T.Vector3},uV:{value:new T.Vector2},uL:{value:1},uR:{value:.4},uFz:{value:Math.random()*9}},kost=(m,ro)=>{const z=new T.SkinnedMesh(v.mesh.geometry,m);z.bind(v.mesh.skeleton,new T.Matrix4());z.frustumCulled=false;z.renderOrder=ro;v.root.add(z)};
 const N={depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,side:T.DoubleSide,transparent:true};v.mesh.material=new T.ShaderMaterial({...N,uniforms:u,vertexShader:VS,fragmentShader:DF});v.mesh.renderOrder=6;
 kost(new T.ShaderMaterial({uniforms:u,vertexShader:VS,fragmentShader:DFH,colorWrite:false,side:T.DoubleSide}),5.8);const H={transparent:true,depthWrite:false,side:T.BackSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.ZeroFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor};kost(new T.ShaderMaterial({...H,uniforms:u,vertexShader:VH,fragmentShader:HR}),5.85);
 if(!OG){OG=new T.PlaneGeometry(1,1,22,12);const a=OG.attributes.uv;for(let i=0;i<a.count;i++)a.setY(i,1-a.getY(i))}v.oc=[[new T.ShaderMaterial({...N,uniforms:o,vertexShader:DOV,fragmentShader:DO}),5.9],[new T.ShaderMaterial({...H,uniforms:o,vertexShader:DOV.replace('o*r+','o*(r+.034)+'),fragmentShader:HO}),5.84]].map(([m,r])=>{const q=new T.Mesh(OG,m);q.frustumCulled=false;q.renderOrder=r;v.root.add(q);return q});v.du=o};
// kde má duch pas (podíl výšky), poloměr a délka cípu, o kolik je cíp vzadu
const PAS={sb_kostra:[.46,.2,1,0],sb_strel:[.46,.2,1,0],sb_zvonik:[.46,.25,1,0],sb_pes:[.42,.2,.95,.34]};
// obrys postavy (viz OBR v jadro.js)
const OBA=[.5,.405,.4375,.4525,.475];
const druhy={kostra:['sermir',1.85],strel:['lovec',1.94],doktor:['doktor',1.88],mnich:['mnich',1.94],zvonik:['zvonik',1.91],pes:['pes',.91],lebka:['lebka',.92],duch:['duch',1.68],
 // druhé podoby bossů: nepřítel s e.mdl se kreslí jimi (výška podle původních obrů), načtou se až při potřebě
 brez2:['brez2',1.83],bvdo2:['bvdo2',1.9],kat2:['kat2',2.02],zvonik_boss:['zvonik_boss',1.72],zvonik_boss2:['zvonik_boss2',1.98],
 // duchové média (sbor.js)
 sb_kostra:['sermir',1.85],sb_strel:['lovec',1.94],sb_zvonik:['zvonik',1.91],sb_pes:['pes',.91]},PREDEM=['kostra','strel','doktor','mnich','zvonik','pes','lebka','duch'];

// Čte pouze jednosíťové GLB této sady, včetně prokládaných atributů.
export async function nacti(jmeno){
 const url=new URL('./modely/'+jmeno+'.glb',import.meta.url);
 const res=await fetch(url);
 if(!res.ok)throw Error(res.status);
 const buf=await res.arrayBuffer(),len=new DataView(buf).getUint32(12,true),off=28+len;
 const d=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,20,len)));
 function data(i){
  const a=d.accessors[i],b=d.bufferViews[a.bufferView],n={VEC2:2,VEC3:3,VEC4:4,SCALAR:1,MAT4:16}[a.type];
  const C={5126:Float32Array,5125:Uint32Array,5123:Uint16Array,5121:Uint8Array,5120:Int8Array}[a.componentType],nr=a.normalized?(a.componentType===5120?1/127:1/255):0;
  const step=b.byteStride?b.byteStride/C.BYTES_PER_ELEMENT:n;
  const src=new C(buf,off+(b.byteOffset||0)+(a.byteOffset||0),(a.count-1)*step+n);
  const out=new(nr?Float32Array:C)(a.count*n);
  if(step===n)out.set(src);
  else for(let j=0;j<a.count;j++)for(let h=0;h<n;h++)out[j*n+h]=src[j*step+h];
  if(nr)for(let j=0;j<out.length;j++)out[j]*=nr;
  return out
 }
 const g=new T.BufferGeometry(),p=d.meshes[0].primitives[0];
 for(const [key,name,n] of [['POSITION','position',3],['NORMAL','normal',3],['TEXCOORD_0','uv',2],['JOINTS_0','skinIndex',4],['WEIGHTS_0','skinWeight',4]])
  g.setAttribute(name,new T.BufferAttribute(data(p.attributes[key]),n));
 g.setIndex(new T.BufferAttribute(data(p.indices),1));g.computeBoundingBox();
 const img=d.images[d.textures[d.materials[0].pbrMetallicRoughness.baseColorTexture.index].source],b=d.bufferViews[img.bufferView];
 const tex=new T.Texture(await createImageBitmap(new Blob([new Uint8Array(buf,off+(b.byteOffset||0),b.byteLength)],{type:img.mimeType})));
 tex.flipY=false;tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.anisotropy=4;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.needsUpdate=true;
 const obr=async i=>{const q=d.bufferViews[d.images[d.textures[i].source].bufferView],x=new T.Texture(await createImageBitmap(new Blob([new Uint8Array(buf,off+(q.byteOffset||0),q.byteLength)],{type:d.images[d.textures[i].source].mimeType})));x.flipY=false;x.wrapS=x.wrapT=T.RepeatWrapping;x.minFilter=T.LinearMipmapLinearFilter;x.needsUpdate=true;return x};
 const nor=d.materials[0].normalTexture?await obr(d.materials[0].normalTexture.index):jmeno==='havran'?new T.DataTexture(new Uint8Array([128,128,255,255]),1,1):tex;nor.needsUpdate=true;
 const clips=(d.animations||[]).map(a=>new T.AnimationClip(a.name,-1,a.channels.map(c=>{
  const s=a.samplers[c.sampler],t=c.target,Track=t.path==='rotation'?T.QuaternionKeyframeTrack:T.VectorKeyframeTrack;
  return new Track(d.nodes[t.node].name+(t.path==='rotation'?'.quaternion':t.path==='scale'?'.scale':'.position'),data(s.input),data(s.output))
 })));
 const inv=data(d.skins[0].inverseBindMatrices),nodes=d.nodes,nk=d.skins[0].joints.findIndex(i=>nodes[i].name==='FootL'),kot=nk<0?0:new T.Vector3().setFromMatrixPosition(new T.Matrix4().fromArray(inv,16*nk).invert()).y-g.boundingBox.min.y;
 return function instance(){
  const bones=nodes.map(n=>{const b=new T.Bone();b.name=n.name;if(n.translation)b.position.fromArray(n.translation);return b});
  nodes.forEach((n,i)=>n.children?.forEach(j=>bones[i].add(bones[j])));
  const skin=d.skins[0],sk=new T.Skeleton(skin.joints.map(i=>bones[i]),skin.joints.map((_,i)=>new T.Matrix4().fromArray(inv,16*i)));
  const u={...U,uBarva:{value:tex},uNormaly:{value:nor},uTi:{value:new T.Vector4(1,1,1,0)},uOb:{value:.5},uZh:{value:0},uTon:{value:new T.Vector4(...(TON[jmeno]||[1,1,1,1]))},uJas:{value:JAS[jmeno]||1.5},uRan:{value:Array.from({length:5},()=>new T.Vector4)},uRaB:{value:new T.Color('#120c08')}},mat=new T.ShaderMaterial({uniforms:u,vertexShader:VS,fragmentShader:FS,side:T.DoubleSide});
  const mesh=new T.SkinnedMesh(g,mat);mesh.add(bones[skin.skeleton]);mesh.bind(sk,new T.Matrix4());mesh.frustumCulled=false;mesh.renderOrder=1;
  const stin=new T.SkinnedMesh(g,STIN);stin.bind(sk,new T.Matrix4());stin.frustumCulled=false;stin.visible=false;
  const root=new T.Group();root.add(mesh);mesh.position.y=-g.boundingBox.min.y;
  if(!clips.length)return{root,mesh,stin,rany:u.uRan.value,raB:u.uRaB.value,ti:u.uTi.value,ob:u.uOb,zh:u.uZh,kot,h:g.boundingBox.max.y-g.boundingBox.min.y};
  const mix=new T.AnimationMixer(mesh),actions=Object.fromEntries(clips.map(c=>[c.name,mix.clipAction(c)]));
  return {root,mesh,stin,rany:u.uRan.value,raB:u.uRaB.value,ti:u.uTi.value,ob:u.uOb,mix,actions,h:g.boundingBox.max.y-g.boundingBox.min.y}
 }
}
const JAS={dvur_kovar:1,dvur_brus:.72,dvur_jeptiska:1,dvur_obchodnik:.72,dvur_alchymista:.95,havran:.42,zvonik_boss2:2.3},TON={brez2:[.3,.98,.95,.87]},ZB_=new T.Matrix4,ZM=new T.Matrix4,ZQ=new T.Quaternion,ZI=new T.Quaternion,Z1=new T.Vector3,Z2=new T.Vector3;

const STIN=new T.ShaderMaterial({vertexShader:KOSTI+`void main(){mat4 s=skinWeight.x*getBoneMatrix(skinIndex.x)+skinWeight.y*getBoneMatrix(skinIndex.y)+skinWeight.z*getBoneMatrix(skinIndex.z)+skinWeight.w*getBoneMatrix(skinIndex.w);gl_Position=projectionMatrix*viewMatrix*s*vec4(position,1.);}`,fragmentShader:'void main(){gl_FragColor=vec4(1.);}',side:T.DoubleSide,colorWrite:false});
export function bestiar(scene,stiny,prog){
 const cache=new Map(),slib=new Map(),pool=new Map(),active=new Map(),disabled=new URLSearchParams(location.search).get('modely')==='classic';
 let frame=0;
 // načte druh, vyrobí první postavu a přeloží shader, ať se při prvním spatření nic nezasekne
 function priprav(k){const name=druhy[k][0];if(slib.has(name))return slib.get(name);cache.set(name,null);pool.set(k,[]);const s=(HERCI.has(k.replace('sb_',''))?Promise.all([nacti(name),klipy()]).then(q=>q[0]):nacti(name)).then(make=>{cache.set(name,make);const v=make();if(k.startsWith('sb_'))doDucha(v);scene.add(v.root);stiny?.()?.add(v.stin);v.root.visible=v.stin.visible=false;pool.get(k).push(v);prog?.(v)}).catch(err=>console.warn('Původní model',name,err));slib.set(name,s);return s}
 const predem=()=>disabled?null:Promise.all(PREDEM.map(priprav));
 function smrt(e,world){
  const v=active.get(e);
  if(!v||!v.root.visible)return false;v.root.rotation.set(0,v.yaw||0,0);
  if(v.mix){v.action.fadeOut(.1);zapamatuj(v);vrat(v);
  v.action=v.actions.Death.reset().setLoop(T.LoopOnce,1).fadeIn(.1).play();
  v.action.clampWhenFinished=true}else umri(v,e,e.pd?.v>0||e.vzl>.2?2:1);
  v.ti.w=0;v.ob.value=.5;
  v.death=0;v.world=world;v.floor=v.root.position.y;v.px=v.root.position.x;v.pz=v.root.position.z;v.pa=v.root.rotation.y;
  return true
 }
 // mrtvému zbraň vypadne z ruky: dopadne vedle a lehne si naplocho
 const zbranM=v=>{if(!v.zbr||v.mix)return;const t=(v.death||0)-.3;let m=ZB_;if(t<=0){v.root.updateMatrixWorld(true);zbran(v,m,v.lev);v.zbM=null}else{if(!v.zbM){v.root.updateMatrixWorld(true);v.zbM=zbran(v,new T.Matrix4,v.lev)}const u=Math.min(1,t/.3),k=u*u,e=m.copy(v.zbM).elements,x=e[12],y=e[13],z=e[14];Z1.set(-e[4],-e[5],-e[6]).normalize();Z2.set(Z1.x,0,Z1.z);if(Z2.lengthSq()<1e-3)Z2.set(1,0,0);m.premultiply(ZM.makeRotationFromQuaternion(ZQ.setFromUnitVectors(Z1,Z2.normalize()).slerp(ZI,1-k)));e[12]=x;e[13]=y+(v.zemY+.07-y)*k;e[14]=z}m.elements[13]-=v.zemY;v.zbr.m4(m,0,0,0,0,m.elements[14])};
 function reset(dt=0,world){
  frame++;let lezi=0;
  for(const [e,v] of active){
   if(v.death!=null&&v.world===world&&v.death<1.8&&!world?.dvur){
    // tělo čekající na pohřbení leží, dokud ho hra vede v seznamu mrtvých (nejvýš sedm naráz)
    const ceka=e.cr&&!e.cr.pryc&&world.mrt?.includes(e.cr)&&lezi<7;
    if(ceka&&v.death>=1.4){lezi++;zbranM(v);continue}
    v.death+=Math.min(.06,dt);if(v.mix){v.mix.update(Math.min(.06,dt));prolni(v,v.death)}else pad(v,Math.min(.06,dt));
    // odlet po směru rány: posun, natočení zády k zemi a nadskok u silné
    const p=e.pd;if(p){const q=1-Math.exp(-6.5*v.death),n=Math.min(1,v.death*7),h=Math.min(1,v.death/.42);v.root.position.x=v.px+p.dx*q;v.root.position.z=v.pz+p.dz*q;v.root.rotation.y=v.pa+p.da*n*(2-n);v.nad=p.v*4*h*(1-h)}
    v.root.position.y=v.floor-v.h*v.root.scale.x*Math.max(0,v.death-1.42)*2.8+(v.nad||0);zbranM(v);
    continue
   }
   v.root.visible=v.stin.visible=false;
   if(frame-v.frame>2){
    active.delete(e);v.mix?.stopAllAction();v.action=null;v.death=null;v.world=null;
    pool.get(v.dr).push(v)
   }
  }
 }
 // rána, která na těle zůstane: bod v klidové póze (výška, strana odkud přišla) a poloměr; barvu dává látka cíle
 function rana(e,a,r,kost){const v=active.get(e);if(!v||v.death!=null||!v.rany)return;const u=a+Math.PI-(v.yaw||0)+(Math.random()-.5)*.9,h=v.h,b=v.mesh.geometry.boundingBox,zv=!v.mix,y=b.min.y+h*(zv?.5+.34*Math.random():.45+.3*Math.random()),R0=h*(zv?.085:.13);const q=v.rany[v.raI=((v.raI??-1)+1)%v.rany.length];q.set(Math.sin(u)*R0,y,Math.cos(u)*R0+(zv?0:(Math.random()-.5)*.5*(b.max.z-b.min.z)),r*h);v.raB.set(kost?'#120c08':'#3a0508')}
 function draw(e,dt,scale,ground,bl,parts){
  const zk_=e.mdl||e.k,k=e.duch_?'sb_'+e.k:zk_;if(e.skr)return true;if(disabled||!Object.hasOwn(druhy,k)||e.st==='pod'||e.klek>0&&!e.mdl||e.klam)return false;
  const [name,height]=druhy[k];
  if(!cache.has(name))priprav(k);
  const make=cache.get(name);if(!make)return false;
  let v=active.get(e);if(v&&v.dr!==k){/* boss změnil podobu */v.root.visible=v.stin.visible=false;pool.get(v.dr).push(v);active.delete(e);v=null}const nova=!v;
  if(!v){
   v=(pool.get(k)||pool.set(k,[]).get(k)).pop();if(!v){v=make();if(e.duch_)doDucha(v)}v.dr=k;active.set(e,v);
   if(!v.root.parent){scene.add(v.root);stiny?.()?.add(v.stin)}
   v.x=e.x;v.z=e.z;v.speed=0;v.hit=0;v.rN=e.rN||0;v.zkN=e.zkN||0;v.nad=0;for(const q of v.rany||[])q.w=0
  }
  v.frame=frame;v.zemY=ground;v.lev=e.k;v.root.rotation.x=v.root.rotation.z=0;
  const s=scale*e.s*(e.vel_||1),d=e.zm>0?0:Math.min(dt,.06),dist=Math.hypot(e.x-v.x,e.z-v.z);
  if(d>0)v.speed+=(Math.min(8,dist/d/s)-v.speed)*(1-Math.exp(-14*d));
  v.x=e.x;v.z=e.z;
  if(!v.mix)v.root.scale.setScalar(s*height/v.h),herec(v,e,zk_,s*height/v.h,d,ground,nova);else{
  const attack=e.st==='nap'||e.st==='utok'||e.st==='beh'||v.action===v.actions.Attack&&v.action.time<v.action.getClip().duration*.96&&e.st!=='omr'&&!(v.hit>0);
  v.hit-=d;const zk=(e.zkN||0)!==(v.zkN||0);if((e.rN||0)!==(v.rN||0)&&(zk||v.hit<.1)){v.hit=zk?.42:.2;v.znovu=zk?2:1;v.zkN=e.zkN||0}v.rN=e.rN||0;
  const hit=v.hit>0||e.st==='omr';
  const key=attack?'Attack':hit?'Hit':v.speed>2.2?'Run':v.speed>.1?'Walk':'Idle';
  const a=v.actions[key];
  if(a!==v.action){
   const f=key==='Hit'?.045:.11;v.action?.fadeOut(f);a.reset().fadeIn(v.action ? f : .001).play();v.action=a;
   if(key==='Attack'||key==='Hit'){a.setLoop(T.LoopOnce,1);a.clampWhenFinished=true}
   else a.time=(Math.abs(e.f||e.x*13+e.z)%1)*a.getClip().duration;
  }
  a.timeScale=key==='Walk'||key==='Run'?T.MathUtils.clamp(v.speed*a.getClip().duration/(key==='Run'?2.35:1.26),.56,1.8):1;
  if(key==='Attack')casUtoku(v,a,e,d);
  // nohy a tělo nad klipem řídí kosti.js; klip chůze drží krok s nohama
  if(v.K&&!nova&&(key==='Walk'||key==='Run')){a.time=casKlipu(v,a);a.timeScale=0}
  if(key==='Hit'&&v.znovu){a.time=v.znovu===2?0:.06;v.druh=v.znovu;v.znovu=0}
  if(key==='Hit'&&e.st!=='omr')a.timeScale=v.druh===2?1.15:1.9;
  vrat(v);v.mix.update(d);v.root.visible=true;v.root.scale.setScalar(s*height/v.h);
  telo(v,e,zk_,s*height/v.h,d,ground,nova)}v.root.visible=true;
  /* náklon po ráně: otočení kolem nohou, náklon je [x,z] v radiánech */v.yaw=v.root.rotation.y;if(api.nak){const[nx,nz]=api.nak,l=Math.hypot(nx,nz);if(l>.004){ZQ.setFromAxisAngle(Z1.set(nz/l,0,-nx/l),l);v.root.quaternion.premultiply(ZQ)}}
  v.root.position.set(e.x,ground+(e.klek>0?0:e.y||0)+(e.vzl||0)-(1-(v.K.hl??1))*v.h*v.root.scale.x*.8+(e.k==='lebka'?-.5*height*s:e.k==='duch'?.16*s:0),e.z);
  const ob=bl[3]>=1.5?Math.floor(bl[3]*.5+.02):0;v.ob.value=OBA[ob];if(v.zh)v.zh.value=e.zhar||0;v.ti.set(bl[0],bl[1],bl[2],Math.max(0,(bl[3]||0)-2*ob));v.stin.visible=!e.duch_;if(v.du){const u=v.du,[p,r,l,z]=PAS[k],H=height*s,a=e.a;v.root.scale.y*=e.prot||1;u.uZem.value=v.root.position.y;u.uPas.value=H*p*(e.prot||1);u.uPru.value=e.pru??1;u.uDu.value.set(e.barva||'#2fd9b4');const vx=e.vx||0,vz=e.vz||0,vv=Math.hypot(vx,vz),q=Math.min(1,vv/9)/(vv||1);v.ocx=(v.ocx||0)+(vx*q-(v.ocx||0))*Math.min(1,d*8);v.ocz=(v.ocz||0)+(vz*q-(v.ocz||0))*Math.min(1,d*8);u.uV.value.set(v.ocx*H*.34,v.ocz*H*.34);u.uP.value.set(e.x-Math.sin(a)*z*H,v.root.position.y+H*(p+.05)*(e.prot||1),e.z-Math.cos(a)*z*H);u.uR.value=r*H*.62;u.uL.value=H*p*l*(e.prot||1)}
  const weapon=!v.mix&&parts?.zbrN&&e.st==='nap'&&e.t<e.nt*.75?parts.zbrN:parts?.zbr,hand=v.mesh.skeleton.getBoneByName('HandR');
  v.zbr=weapon&&!e.bezZ?weapon:null;
  if(weapon&&hand&&!e.bezZ){
   v.root.updateMatrixWorld(true);
   const m=v.mix?hand.matrixWorld.clone():zbran(v,ZB_,e.k);m.elements[13]-=ground;
   weapon.m4(m,...bl,e.z)
  }
  return true
 }
 const api={reset,draw,smrt,predem,priprav,ziv:active,vyska:k=>druhy[k][1],nak:null,rana};return api
}
