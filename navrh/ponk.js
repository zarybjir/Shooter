import * as T from './lib/three.module.min.js';
import {P} from './postavy.js';
import {nesZbran} from './dilna.js';import{klicZ,glbP}from'./podobaZbrane.js';
let dlg,r,otoc,zoom;
export function lupaPad(p,novy,x,y){
 if(!dlg?.open)return false;
 if(novy(1)||novy(0))dlg.close();
 else{otoc?.(x*.04,y*.04);if(p[4]||p[5])zoom?.(p[4]?-.02:.02)}
 return true
}
export function lupa(btn){
 const id=btn.dataset.lupa;
 if(!dlg){dlg=document.createElement('dialog');dlg.id='ponk';document.body.append(dlg)}
 dlg.innerHTML='<header><h2></h2><button aria-label="Close">×</button></header><div class="stul"></div><footer><button aria-label="Zoom out">−</button><span>Drag to rotate</span><button aria-label="Zoom in">+</button></footer>'+btn.nextElementSibling.innerHTML;
 dlg.querySelector('h2').textContent=btn.title;
 const [close,out,plus]=dlg.querySelectorAll('button'),box=dlg.querySelector('.stul');
 close.onclick=()=>dlg.close();dlg.showModal();
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(33,1,.005,60),os=new T.Group(),model=new T.Group(),casti={},base=P.hrob[id]?.m[0];
 try{
 if(!base)throw Error(id);
 r??=new T.WebGLRenderer({alpha:true,antialias:true});
 box.append(r.domElement);r.setPixelRatio(Math.min(1.6,devicePixelRatio));
 }catch{box.append(btn.querySelector('img').cloneNode());return}
 sc.add(os);os.add(model);
 const svetlo=(barva,s,x,y,z)=>{const l=new T.DirectionalLight(barva,s);l.position.set(x,y,z);sc.add(l);return l};
 const plamen=svetlo(0xffbf78,2.1,-1,1,1);svetlo(0xa6c9ff,2,1,2,-1);sc.add(new T.HemisphereLight(0xffedd7,0x897566,1.24));
 const g=base.geometry;g.computeBoundingBox();
 const stred=g.boundingBox.getCenter(new T.Vector3()),delka=g.boundingBox.getSize(new T.Vector3()).length();
 model.rotation.order='ZXY';model.rotation.z=Math.PI/2;model.rotateY(Math.PI*.42);
 model.position.copy(stred).applyQuaternion(model.quaternion).negate();
 const put=(name,m)=>{
  const src=P.hrob[name]?.m[0];if(!src)return;
  if(!casti[name]){
   const u=src.material.uniforms,tex=u?.uKov?.value||u?.uKost?.value;
   // přebarvená zbraň má barvy v bodech, textura patří jen původní a hotovému modelu
   const map=tex?.image&&!(w.evo&&!glbP(id))?tex.clone():null,geo=src.geometry.clone();
   if(map){map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true}
   if(!map&&geo.attributes.color){const c=geo.attributes.color;for(let i=0;i<c.count;i++)c.setXYZ(i,c.getX(i)**2,c.getY(i)**2,c.getZ(i)**2)}
   const mat=new T.MeshStandardMaterial({map,vertexColors:!map,roughness:.48,metalness:.18,side:T.DoubleSide});
   if(id==='lebk'&&geo.attributes.vaha){mat.onBeforeCompile=shader=>{shader.uniforms.skus={value:0};mat.userData.z=shader.uniforms.skus;
   shader.vertexShader='attribute float vaha;uniform float skus;'+shader.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed=position;float a=skus*vaha;vec2 p=vec2(-.18,.025);transformed.yz=p+mat2(cos(a),sin(a),-sin(a),cos(a))*(position.yz-p);')}}
   const obj=casti[name]=new T.Mesh(geo,mat);obj.matrixAutoUpdate=false;model.add(obj)
  }
  casti[name].matrix.copy(m);casti[name].matrixWorldNeedsUpdate=true
 };
 let z=1,drag,frame;
 otoc=(x,y)=>{os.rotation.y+=x;os.rotation.x+=y};
 zoom=d=>{z=Math.min(3,Math.max(.55,z+d))};
 out.onclick=()=>zoom(-.2);plus.onclick=()=>zoom(.2);
 box.onwheel=e=>{e.preventDefault();zoom(-Math.sign(e.deltaY)*.1)};
 box.onpointerdown=e=>{drag=e.pointerId;box.setPointerCapture(drag)};
 box.onpointermove=e=>{if(e.pointerId===drag)otoc(e.movementX*.012,e.movementY*.012)};
 box.onlostpointercapture=()=>drag=null;
 const I=new T.Matrix4(),w={id,evo:btn.dataset.evo?1:0,s:{nab:1,pre:1},pre:0,nab:1},quiet=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const render=()=>{
  const t=quiet?0:performance.now()/1000,b=box.clientWidth,h=box.clientHeight;
  if(r.domElement.clientWidth!==b||r.domElement.clientHeight!==h)r.setSize(b,h);
  cam.aspect=b/Math.max(1,h);cam.position.z=delka*Math.max(1.05,2/Math.max(.1,cam.aspect))/z;cam.updateProjectionMatrix();
  w.tkS=t-t%3;
  if(id==='lebk'&&!w.evo)put(id,I);else nesZbran(w,I,t,put,quiet);
  const a=casti[klicZ(w)]?.material.userData.z;if(a)a.value=-.30*Math.exp(-((t%3-.42)**2)/.013);
  plamen.intensity=2.1+.08*Math.sin(8*t);r.render(sc,cam);frame=requestAnimationFrame(render)
 };
 dlg.onclose=()=>{cancelAnimationFrame(frame);for(const obj of Object.values(casti)){obj.geometry.dispose();obj.material.map?.dispose();obj.material.dispose()}r.renderLists.dispose();dlg.onclose=null;otoc=zoom=null};
 render()
}