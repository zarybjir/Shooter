const {sin,cos,min,max,hypot,atan2,exp}=Math;
const sat=x=>min(1,max(0,x));
const hlad=x=>sat(x)**2*(3-2*sat(x));

export function letHavrana(C,dw,uroven,sil,R){
 const G=C.G,h=G.h,v=G.hav||(G.hav={x:h.x,z:h.z,cd:0,a:h.a||0});
 v.cd=max(0,v.cd-dw);
 const c=G.boj&&v.cd<.35?C.cilOd(h.x,h.z,11):null;
 const odlet=sat((v.cd-1.08)/.42),kruh=G.cas*1.6;
 const dx=(c?c.x:h.x+sin(kruh)*1.8)-v.x,dz=(c?c.z:h.z+cos(kruh)*1.8)-v.z;
 const d=hypot(dx,dz),a=atan2(dx,dz),s=min(d*5,c?21:9),u=atan2(sin(a-v.a),cos(a-v.a));
 const krok=min(d,s*dw);
 if(odlet>0){
  v.x+=sin(v.a)*7*odlet*dw;v.z+=cos(v.a)*7*odlet*dw
 }else{
  v.x+=sin(a)*krok;v.z+=cos(a)*krok;
  v.a+=u*(1-exp(-dw*(c?19:8)))
 }
 const blizko=c?hlad((4.8-d)/4.3):0;
 v.naklon=(v.naklon||0)+(max(-.52,min(.52,-u*.55))*(1-odlet)-(v.naklon||0))*(1-exp(-dw*9));
 v.ponor=blizko;v.let=c ? .5 : 1;
 const vyska=2.48+.12*sin(G.cas*3);
 v.y=(v.y??vyska)+((c?1.06+(vyska-1.06)*(1-blizko):vyska)-(v.y??vyska))*(1-exp(-dw*(c?15:5)));
 if(c&&d-krok<.64&&!v.cd){
  v.cd=1.5;v.a=a;v.y=1.06;v.let=.5;
  C.zran(c,(4+2*uroven)*sil(),a,5);
  C.jiskry(c.x,1.08,c.z,5,'#c98455',5);
  if(R()<.3)C.hodM(c.x,c.z,1)
 }
}
