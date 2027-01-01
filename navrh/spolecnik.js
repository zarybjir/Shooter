import {nacti} from './bestiar.js';
import {vyska} from './podzemi.js';
// Havran od Astry (modely/havran.glb, klipy Idle, Fly, Dive, Attack, Land). Jeden model, víc ptáků: nultý je hrobníkův, další jsou hejno z klíčového uzlu.
// kresli(v,dt,klid,i): v má x, y, z, a, naklon, cd, ponor a rameno; klid = sedí nebo dosedá na rameno; v.klip určí klip napevno (havranObraz.js), v.sklon skloní tělo.
export function spolecnik(sc,stiny,prog){
 const l=[];let make,nac;
 const predem=()=>nac||(nac=nacti('havran').then(m=>{make=m;novy();prog?.(l[0].ptak)}).catch(e=>console.warn('Havran GLB',e)));
 const novy=()=>{const ptak=make();ptak.root.visible=ptak.stin.visible=false;ptak.mesh.position.y=0;ptak.root.scale.setScalar(1.38);sc.add(ptak.root);stiny?.()?.add(ptak.stin);
  for(const id of ['Dive','Attack','Land']){const a=ptak.actions[id];a.setLoop(2200,1);a.clampWhenFinished=true}
  const q={ptak,klip:null,sed:0};l.push(q);return q};
 return {predem,hotov:()=>!!make,
  skryj(){for(const q of l)q.ptak.root.visible=q.ptak.stin.visible=false},
  kresli(v,dt,klid,i=0){
   predem();if(!make)return false;
   while(l.length<=i)novy();
   const q=l[i],{root,actions,mix}=q.ptak;
   root.visible=q.ptak.stin.visible=true;
   root.position.set(v.x,vyska(v.z)+(v.y??2.48)-.19,v.z);
   root.rotation.set(v.sklon||0,v.a,v.naklon||0,'YXZ');
   const r=v.rameno;
   q.sed=v.hned?1:klid&&r?Math.min(1,q.sed+dt/(v.rych||.78)):Math.max(0,q.sed-dt/.19);
   if(r&&q.sed){
    const t=q.sed*q.sed*(3-2*q.sed),p=root.position;
    p.x+=(r[0]-p.x)*t;p.y+=(r[1]+vyska(r[2])-p.y)*t;p.z+=(r[2]-p.z)*t;
    root.scale.setScalar(1.38-.43*t);
    root.rotation.y+=Math.atan2(Math.sin(r[3]-v.a),Math.cos(r[3]-v.a))*t;
    root.rotation.z*=1-t;root.rotation.x*=1-t
   }else root.scale.setScalar(1.38*(v.vel||1));
   const id=v.klip||(klid&&r?(q.sed===1?'Idle':'Land'):v.cd>1.31?'Attack':v.ponor>.06?'Dive':'Fly');
   if(id!==q.klip){
    if(q.klip)actions[q.klip].fadeOut(.075);
    const a=actions[id].reset().fadeIn(.075).play();
    if(id==='Attack')a.time=.14;
    q.klip=id
   }else if(v.znovu&&!actions[id].isRunning())actions[id].reset().play();
   mix.update(Math.min(dt,.06));return true
  }
 }
}
