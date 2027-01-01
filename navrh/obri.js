// Kamenná pečeť v severní lodi. Červená a zlatá jsou vyhrazené útokům.
const {hypot,cos,sin,PI}=Math;
const X=93,Z=31,R=14;
const miry={zvoboss:[4.7,2.1],brez:[5.25,2.44],bvdo:[4.85,1.91],kat:[5.65,2.17]};
export function povys(e,m){
 const q=miry[e.k];if(!q)return e;
 e.obr=true;e.lod=!m;e.s=q[0]*(m?.8:1);e.r=q[1]*(m?.84:1);
 e.soudX=m?.x??X;e.soudZ=m?.z??Z;
 return e
}
export function hranice(o,r){
 const x=o.x-X,z=o.z-Z,d=hypot(x,z);
 if(d<=R-r)return false;
 o.x=X+x*(R-r)/d;o.z=Z+z*(R-r)/d;
 return true
}
export function nastup(C,k,kraj){
 if(!miry[k])return C.vyvolej(k,...kraj(9,11),1.3);
 const G=C.G,h=G.h;
 Object.assign(h,{x:X,z:Z+10,bx:X,bz2:Z+10,vx:0,vz:0,a:PI,sk:0});
 C.yaw=PI;C.pitch=.18;C.skok=1;C.S.pole(h.x,h.z,1);
 G.moje=[];G.kul=[];G.pap=[];G.lah=[];G.pruhy=[];G.vlny=[];
 return povys(C.vyvolej(k,X,Z-5,2.1))
}
// Rozestupy ponechají mezi zásahy průchody i bez úskoku.
export function soud(C,e,pruh,lah){
 if(e.k=='zvoboss')return;// začíná klepáním, ne soudem
 const X=e.soudX,Z=e.soudZ,h=C.G.h,druhy=e.f2?1:0;
 if(e.k=='brez'){
  for(let i=-2;i<=2;i++){
   const a=Math.atan2(h.x-e.x,h.z-e.z)+i*.38;
   pruh(e.x,e.z,a,26,1.52,1+i*i*.09,{od:e})
  }
  if(druhy)lah('trh',h.x,h.z,1.84,{r:2.6});
 }else if(e.k=='bvdo'){
  for(let j=0;j<=1+druhy;j++){
   const r=9-j*3;
   for(let i=0;i<10;i++){
    const a=PI*(i/5+j*.1);
    const x=h.x+sin(a)*r,z=h.z+cos(a)*r;
    if((!e.lod||hypot(x-X,z-Z)<R+1)&&!C.S.pev(x,z))lah('led',x,z,.81+j*.39,{r:1.42})
   }
  }
  lah('led',h.x,h.z,1.64+druhy*.39,{r:1.92})
 }else{
  for(let j=0;j<=1+druhy;j++)for(let i=-2;i<=2;i++){
   const a=j*PI/4,q=i*5.7;
   const X=e.lod?e.soudX:h.x,Z=e.lod?e.soudZ:h.z;
   pruh(X-R*sin(a)+q*cos(a),Z-R*cos(a)-q*sin(a),a,2*R,2.05,.95+j*.66,{od:e,nab:j*.66})
  }
 }
 e.st='odd';e.t=druhy?3.56:2.71;
 C.ui.nadpis(({brez:'Riven Stone',bvdo:'Frozen Lament',kat:'Final Verdict'})[e.k])
}
export function pecet(G,t,fx,sv){
 const e=G.boss,c=e.f2?'#cf87fa':'#7fcfff';
 if(e.lod)for(let i=0;i<64;i++){
  const a=i*PI/32,x=X+R*sin(a),z=Z+R*cos(a);
  fx.cara.dej(x,.062,z,.095,1,1.39,0,a+PI/2,0,c,.76);
  if(i%4==0){
   const u=.55+.23*cos(t*3+i);
   fx.pab.dej(x,u,z,.089,2*u,.089,0,0,0,c,.68);
   sv.dej(x,z,2.7,c,.43)
  }
 }
 if(e.st=='skok'&&e.tx!=null)fx.kruh.dej(e.tx,.09,e.tz,3.05,1,3.05,0,0,0,'#ff3a2a',.91)
}
