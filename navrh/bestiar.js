import * as T from './lib/three.module.min.js';
const druhy={kostra:['sermir',1.85],strel:['lovec',1.94],doktor:['doktor',1.88],mnich:['mnich',1.94],zvonik:['zvonik',1.91],pes:['pes',.91],lebka:['lebka',.53],duch:['duch',1.68]};

// Čte pouze jednosíťové GLB této sady, včetně prokládaných atributů.
async function nacti(jmeno){
 const url=new URL('./modely/'+jmeno+'.glb',import.meta.url);
 const res=await fetch(url);
 if(!res.ok)throw Error(res.status);
 const buf=await res.arrayBuffer(),len=new DataView(buf).getUint32(12,true),off=28+len;
 const d=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,20,len)));
 function data(i){
  const a=d.accessors[i],b=d.bufferViews[a.bufferView],n={VEC2:2,VEC3:3,VEC4:4,SCALAR:1,MAT4:16}[a.type];
  const C={5126:Float32Array,5125:Uint32Array,5123:Uint16Array,5121:Uint8Array}[a.componentType];
  const step=b.byteStride?b.byteStride/C.BYTES_PER_ELEMENT:n;
  const src=new C(buf,off+(b.byteOffset||0)+(a.byteOffset||0),(a.count-1)*step+n);
  const out=new C(a.count*n);
  if(step===n)out.set(src);
  else for(let j=0;j<a.count;j++)for(let h=0;h<n;h++)out[j*n+h]=src[j*step+h];
  return out
 }
 const g=new T.BufferGeometry(),p=d.meshes[0].primitives[0];
 for(const [key,name,n] of [['POSITION','position',3],['NORMAL','normal',3],['TEXCOORD_0','uv',2],['JOINTS_0','skinIndex',4],['WEIGHTS_0','skinWeight',4]])
  g.setAttribute(name,new T.BufferAttribute(data(p.attributes[key]),n));
 g.setIndex(new T.BufferAttribute(data(p.indices),1));g.computeBoundingBox();
 const img=d.images[d.textures[d.materials[0].pbrMetallicRoughness.baseColorTexture.index].source],b=d.bufferViews[img.bufferView];
 const tex=new T.Texture(await createImageBitmap(new Blob([new Uint8Array(buf,off+b.byteOffset,b.byteLength)],{type:img.mimeType})));
 tex.colorSpace=T.SRGBColorSpace;tex.flipY=false;tex.needsUpdate=true;
 const clips=d.animations.map(a=>new T.AnimationClip(a.name,-1,a.channels.map(c=>{
  const s=a.samplers[c.sampler],t=c.target,Track=t.path==='rotation'?T.QuaternionKeyframeTrack:T.VectorKeyframeTrack;
  return new Track(d.nodes[t.node].name+(t.path==='rotation'?'.quaternion':'.position'),data(s.input),data(s.output))
 })));
 const inv=data(d.skins[0].inverseBindMatrices),nodes=d.nodes;
 return function instance(){
  const bones=nodes.map(n=>{const b=new T.Bone();b.name=n.name;if(n.translation)b.position.fromArray(n.translation);return b});
  nodes.forEach((n,i)=>n.children?.forEach(j=>bones[i].add(bones[j])));
  const skin=d.skins[0],sk=new T.Skeleton(skin.joints.map(i=>bones[i]),skin.joints.map((_,i)=>new T.Matrix4().fromArray(inv,16*i)));
  const mat=new T.MeshBasicMaterial({map:tex,side:T.DoubleSide});
  mat.onBeforeCompile=s=>{
   s.vertexShader='varying vec3 vSmer;\n'+s.vertexShader.replace('#include <project_vertex>', 'vSmer=normalize(normalMatrix*objectNormal);\n#include <project_vertex>');
   s.fragmentShader='varying vec3 vSmer;\n'+s.fragmentShader.replace('#include <opaque_fragment>', 'vec3 nB=normalize(vSmer);outgoingLight*=vec3(.39,.42,.49)+vec3(1.,.86,.68)*max(0.,dot(nB,vec3(-.43,.72,.54)))+vec3(.39,.53,.74)*max(0.,dot(nB,vec3(.77,.42,-.45)));\n#include <opaque_fragment>');
  };
  const mesh=new T.SkinnedMesh(g,mat);mesh.add(bones[skin.skeleton]);mesh.bind(sk,new T.Matrix4());mesh.frustumCulled=false;
  const root=new T.Group();root.add(mesh);mesh.position.y=-g.boundingBox.min.y;
  const mix=new T.AnimationMixer(mesh),actions=Object.fromEntries(clips.map(c=>[c.name,mix.clipAction(c)]));
  return {root,mesh,mat,mix,actions,h:g.boundingBox.max.y-g.boundingBox.min.y}
 }
}
export function bestiar(scene){
 const cache=new Map(),pool=new Map(),active=new Map(),disabled=new URLSearchParams(location.search).get('modely')==='classic';
 let frame=0;
 function smrt(e,world){
  const v=active.get(e);
  if(!v||!v.root.visible)return false;
  v.action.fadeOut(.1);
  v.action=v.actions.Death.reset().setLoop(T.LoopOnce,1).fadeIn(.1).play();
  v.action.clampWhenFinished=true;
  v.mat.color.setRGB(1,1,1);
  v.death=0;v.world=world;v.floor=v.root.position.y;
  return true
 }
 function reset(dt=0,world){
  frame++;
  for(const [e,v] of active){
   if(v.death!=null&&v.world===world&&v.death<1.8&&!world?.dvur){
    v.death+=Math.min(.06,dt);v.mix.update(Math.min(.06,dt));
    v.root.position.y=v.floor-v.h*v.root.scale.x*Math.max(0,v.death-1.42)*2.8;
    continue
   }
   v.root.visible=false;
   if(frame-v.frame>2){
    active.delete(e);v.mix.stopAllAction();v.action=null;v.death=null;v.world=null;
    pool.get(e.k).push(v)
   }
  }
 }
 function draw(e,dt,scale,ground,bl,parts){
  if(disabled||!Object.hasOwn(druhy,e.k)||e.st==='pod'||e.klek>0||e.klam)return false;
  const [name,height]=druhy[e.k];
  if(!cache.has(name)){
   cache.set(name,null);pool.set(e.k,[]);
   nacti(name).then(make=>cache.set(name,make)).catch(err=>console.warn('Původní model',name,err));
  }
  const make=cache.get(name);if(!make)return false;
  let v=active.get(e);
  if(!v){
   v=pool.get(e.k).pop()||make();active.set(e,v);
   if(!v.root.parent)scene.add(v.root);
   v.x=e.x;v.z=e.z;v.speed=0;v.hit=0
  }
  v.frame=frame;
  const s=scale*e.s,d=e.zm>0?0:Math.min(dt,.06),dist=Math.hypot(e.x-v.x,e.z-v.z);
  if(d>0)v.speed+=(Math.min(8,dist/d/s)-v.speed)*(1-Math.exp(-14*d));
  v.x=e.x;v.z=e.z;
  const attack=e.st==='nap'||e.st==='utok'||e.st==='beh';
  if(e.bl>0&&!v.flash)v.hit=.26;v.flash=e.bl>0;v.hit-=d;
  const hit=v.hit>0||e.st==='omr';
  const key=attack?'Attack':hit?'Hit':v.speed>2.2?'Run':v.speed>.1?'Walk':'Idle';
  const a=v.actions[key];
  if(a!==v.action){
   v.action?.fadeOut(.11);a.reset().fadeIn(v.action ? .11 : .001).play();v.action=a;
   if(key==='Attack'||key==='Hit'){a.setLoop(T.LoopOnce,1);a.clampWhenFinished=true}
   else a.time=(Math.abs(e.f||e.x*13+e.z)%1)*a.getClip().duration;
   if(key==='Attack'&&e.st==='utok')a.time=a.getClip().duration*.5
  }
  a.timeScale=key==='Walk'||key==='Run'?T.MathUtils.clamp(v.speed*a.getClip().duration/(key==='Run'?2.35:1.26),.56,1.8):1;
  if(e.st==='nap'&&e.nt>0){a.time=a.getClip().duration*.5*T.MathUtils.clamp(1-e.t/e.nt,0,1);a.timeScale=0}
  v.mix.update(d);v.root.visible=true;v.root.scale.setScalar(s*height/v.h);
  v.root.rotation.y=e.a||0;
  v.root.position.set(e.x,ground+(e.y||0)+(e.k==='lebka'?-.5*height*s:e.k==='duch'?.16*s:0),e.z);
  v.mat.color.setRGB(1+bl[0]*bl[3]*3,1+bl[1]*bl[3]*3,1+bl[2]*bl[3]*3);
  const weapon=parts?.zbr,hand=v.mesh.skeleton.getBoneByName('HandR');
  if(weapon&&hand&&!e.bezZ){
   v.root.updateMatrixWorld(true);
   const m=hand.matrixWorld.clone();m.elements[13]-=ground;
   weapon.m4(m,...bl,e.z)
  }
  return true
 }
 return {reset,draw,smrt}
}
