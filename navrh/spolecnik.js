import {nacti} from './bestiar.js';
import {vyska} from './podzemi.js';
export function spolecnik(sc){
 let sed=0,ptak,klip,cekam=false;
 function priprav(){
   if(!cekam){
    cekam=true;
    nacti('havran').then(make=>{
     ptak=make();ptak.root.visible=false;ptak.mesh.position.y=0;ptak.root.scale.setScalar(1.38);sc.add(ptak.root);
     for(const id of ['Dive','Attack','Land']){const a=ptak.actions[id];a.setLoop(2200,1);a.clampWhenFinished=true}
    }).catch(e=>console.warn('Havran GLB',e))
   }
 }
 return {
  skryj(){if(ptak)ptak.root.visible=false;else priprav()},
  kresli(v,dt,klid){
   priprav();
   if(!ptak)return false;
   const {root,actions,mix}=ptak;
   root.visible=true;
   root.position.set(v.x,vyska(v.z)+(v.y??2.48)-.19,v.z);
   root.rotation.set(0,v.a,v.naklon||0,'YXZ');
   const r=v.rameno;
   sed=klid&&r?Math.min(1,sed+dt/.78):Math.max(0,sed-dt/.19);
   if(r&&sed){
    const t=sed*sed*(3-2*sed),p=root.position;
    p.x+=(r[0]-p.x)*t;p.y+=(r[1]+vyska(r[2])-p.y)*t;p.z+=(r[2]-p.z)*t;
    root.scale.setScalar(1.38-.43*t);
    root.rotation.y+=Math.atan2(Math.sin(r[3]-v.a),Math.cos(r[3]-v.a))*t;
    root.rotation.z*=1-t
   }else root.scale.setScalar(1.38);
   const id=klid&&r?(sed===1?'Idle':'Land'):v.cd>1.31?'Attack':v.ponor>.06?'Dive':'Fly';
   if(id!==klip){
    if(klip)actions[klip].fadeOut(.075);
    const a=actions[id].reset().fadeIn(.075).play();
    if(id==='Attack')a.time=.14;
    klip=id
   }
   mix.update(Math.min(dt,.06));return true
  }
 }
}