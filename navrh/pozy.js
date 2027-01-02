// Postoje a pohyby přepracovaných nepřátel (modely v nemrtvi.js). Každý se drží jinak: šermíř bokem, lovec v náparu, doktor shrbený, kajícník s rozpaženýma rukama.
// Otočení trupu y se v paži vrací opačným y, proto zbraň dál míří na hráče. Nic zde nemění pravidla.
const{sin,cos,max,min,PI}=Math,E=x=>x<=0?0:x>=1?1:1-(1-x)**3,seed=e=>e.sd??(e.sd=Math.random()*20),mix=(a,b,t)=>a+(b-a)*t;
export const NPOZY={
kostra(e,q,A){const t=A.t,s=seed(e),d=.02*sin(t*2+s);
 // Při zamčení směru na posledních 140 ms už drží čepel klidně.
 if(q.nap){
  const n=E(q.nap/(1-.14/(e.nt||.46)));
  if(e.ut=='klam'){
   const r=E((q.nap-.56)/.44),f=n*(1-r);
   return{krok:.4,po:{pan:[0,-.1*n,.09*f],n:[.05*n],t:[.14*f,.75,.19*r*(e.sm||1)],p:[-.5-.7*f,-.75,0,-.95+.76*f,0],l:[.42+.48*f,0,.35+.35*n,-1.55+.55*n],h:[0,0,.12*f],np:[0,0,.2],nl:[0,0,-.22]}}
  }
  const y=.75+.3*n;
  return{krok:.2,po:{pan:[0,-.05-.12*n,-.16*n],n:[.02],t:[.03-.15*n,y,0],p:[mix(-.5,.35,n),-y,0,mix(-.95,-1.95,n),0],l:[mix(.4,-1.3,n),.2,mix(.35,.9,n),mix(-1.5,-.5,n)],h:[.05,0,0],np:[0,0,.2],nl:[0,0,-.3*n]}}}
 if(q.ut){
  // Paži vystřelí hned, tělo dobíhá za hrotem. Zásah zkracuje čas na 50 ms.
  const r=e.zas?0:E((.11-e.t)/.11);
  return{krok:0,tv:950,tl:42,po:{pan:[0,-.3-.04*r,.34+.04*r],n:[.12+.06*r],t:[.34+.1*r,1.05,0],p:[-1.45+.16*r,-1.05,0,-.02,0],l:[1.35,0,.75,-.1],h:[-.2],np:[0,0,.5],nl:[0,.03,-.52],c:.6}}}
 if(e.st=='uhyb')return{krok:.2,tv:500,tl:30,po:{pan:[0,-.16,0],n:[0,0,.12*(e.sm||1)],t:[.1,.75,-.45*Math.sign(sin((e.ua||0)-e.a)||1)],p:[-.6,-.75,0,-.85,0],l:[-.4,0,1.2,-.3],np:[-.12,.05,0],nl:[.12,.05,0],lat:[0,.5]}};
 if(e.st=='ustup'){
  const r=E((.3-e.t)/.3);
  return{krok:.6,tv:300,tl:22,po:{pan:[0,-.08,-.05],t:[-.18+.21*r,.75,0],p:[-1.35+.85*r,-.75,0,-.15-.8*r,0],l:[.4,0,.8-.45*r,-.9-.65*r],h:[.1-.12*r]}}}
 if(q.odd&&e.odkr>t&&e.ut=='bod'){
  // Po minutí nechá hrot klesnout a až v závěru zvedá kryt.
  const r=E((.32-e.t)/.32);
  return{krok:.5,tv:110,tl:17,po:{pan:[0,-.23+.18*r,.18*(1-r)],n:[.22*(1-r)],t:[.47-.44*r,.6+.15*r,0],p:[-.42-.08*r,-.4-.35*r,0,-.2-.75*r,-.35*(1-r)],l:[-.2+.62*r,0,.4,-.5-1.05*r],h:[.2-.22*r],np:[0,0,.3-.2*r],nl:[0,0,-.24+.14*r],c:.3-.26*r}}}
 if(q.odd)return{krok:.5,tv:60,tl:10,po:{pan:[0,-.2,.14],n:[.22],t:[.42+.04*sin(t*7),.6,0],p:[-.75,-.4,0,-.3,-.35],l:[-.2,0,.4,-.5],h:[.2],np:[0,0,.3],nl:[0,0,-.24],c:.3}};
 return{po:{pan:[0,-.05+d,0],n:[0],t:[.03,.75,0],p:[-.5+d,-.75,0,-.95,.04*sin(t*1.3+s)],l:[.42,0,.35,-1.55],h:[-.02,.04*sin(t*.7+s),0],np:[0,0,.1],nl:[0,0,-.1],c:.04}}},
strel(e,q,A){const t=A.t,s=seed(e),b={zbrL:1},Y=-.95;
 if(A.vyst>0)return{...b,krok:.4,tv:300,tl:16,po:{pan:[0,-.05,0],t:[A.zvl=='dest'?-.35:-.02,Y,0],l:[A.zvl=='dest'?-2.3:-1.5,-Y,0,-.08],p:[1.5,-Y,-.7,-.9],h:[0],np:[0,0,-.2],nl:[0,0,.2]}};
 if(q.nap){const n=E(q.nap*1.7),D=e.ut=='dest',ch=.012*sin(t*30)*q.nap;return{...b,krok:.2,po:{pan:[0,-.1*n,0],n:[.0],t:[(D?-.38:.0)*n+ch,Y*n,0],l:[mix(-.5,D?-2.3:-1.5,n),-Y*n,mix(.35,0,n),mix(-.5,-.04,n)],p:[mix(-.3,D?.75:1.35,n),-Y*n,mix(-.3,-.15,n),mix(-.7,-2.75,n)],h:[D?-.5*n:0,0,0],np:[0,0,-.26*n],nl:[0,0,.26*n]}}}
 if(q.odd)return{...b,po:{t:[.2,0,0],l:[-.4,.1,.4,-.4],p:[-.3,0,-.3,-.5],h:[.2]}};
 return{...b,po:{pan:[0,-.09,0],n:[.08],t:[.2,-.25,0],l:[-.62,.1,.38,-.55],p:[-.55,.25,-.2,-1.15],h:[-.1,.22*sin(t*.8+s),.05*sin(t*1.1+s)]}}},
doktor(e,q,A){const t=A.t,f=A.f*2*PI,s=seed(e),b={svis:.08*sin(f)*A.w,svisB:.03};
 if(A.vyst>0)return{...b,svis:.5,krok:.6,tv:340,tl:18,po:{pan:[0,-.05,.06],n:[.14],t:[.35,.35,0],p:[-1.35,.1,-.05,-.15],l:[-1.55,-.2,.1,-.1],h:[-.2],nl:[0,0,.2]}};
 if(q.nap){const n=E(q.nap*1.3),V=e.ut=='vzkris';return{...b,svis:-.3*n+.03*sin(t*40)*q.nap,krok:.3,po:{pan:[0,-.02,-.05*n],n:[.05],t:[mix(.4,-.12,n),-.25*n,0],p:[mix(-.7,V?-2.7:-1.9,n),0,-.3,-.3],l:[mix(-.3,V?-2.7:-1.75,n),0,.4,-.35],h:[V?-.35*n:.05,.1,0],np:[0,0,-.15*n]}}}
 return{...b,po:{pan:[0,-.03,0],n:[.12],t:[.4,0,0],p:[-.95,.0,-.28,-.72],l:[-.55,.35,.18,-1.35],h:[.1,.26*sin(t*.55+s),.16*sin(t*.8+s)]}}},
mnich(e,q,A){const t=A.t,s=seed(e),b={y:.34+.06*sin(t*1.3+s),bezNoh:1,krok:0,kloub:.8};
 if(e.st=='sviti')return{...b,tv:180,po:{pan:[0,.06,.0],n:[.02],t:[-.05+.02*sin(t*38),0,0],p:e.ut=='hvezda'?[-2.2,0,-.75,-.1,-.4]:[-1.5,.1,-.12,-.05,-.3],l:e.ut=='hvezda'?[-2.2,0,.75,-.1,-.4]:[-1.5,-.1,.12,-.05,-.3],h:[-.1]}};
 if(q.nap){const n=E(q.nap*1.1),z=.012*sin(t*44)*q.nap;return{...b,y:b.y+.18*n,po:{n:[-.03*n],t:[-.16*n+z,0,0],p:[mix(-.25,-.5,n),0,mix(-.95,-1.75,n),-.1,-.3*n],l:[mix(-.25,-.5,n),0,mix(.95,1.75,n),-.1,-.3*n],h:[-.38*n,0,0]}}}
 if(A.vyst>0)return{...b,tv:350,tl:20,po:{t:[.22],p:[-1.4,0,-.2,-.1],l:[-1.4,0,.2,-.1],h:[.1]}};
 return{...b,po:{n:[.03],t:[.04,0,0],p:[-.25+.04*sin(t+s),0,-.95,-.25,-.35],l:[-.25+.04*sin(t+s+1),0,.95,-.25,-.35],h:[.24,.04*sin(t*.5+s),.1*sin(t*.4+s)],lat:[.1*A.w,0]}}},
zvonik(e,q,A){const t=A.t,k=e.kyv||0,r=sin(t*19)*k;
 if(q.nap){const n=E(q.nap*1.2);return{krok:.2,po:{pan:[0,.02,-.06*n],n:[.0],t:[-.16*n,-.5*n,.1*n],p:[mix(-.2,.35,n),.3*n,mix(-.25,-1.5,n),-.35],l:[-.5*n,0,.4,-.6],np:[0,0,-.12*n],nl:[0,0,.12]}}}
 if(k>.3)return{krok:.2,tv:320,tl:16,po:{pan:[.03*r,-.05,0],n:[.05*r],t:[.13*r,.45,.12*r],p:[-1.0,1.0,-.1,-1.3+.2*r],l:[-.2,0,.9,-.4]}};
 if(q.odd||q.om)return{tv:60,tl:8,krok:.4,po:{pan:[0,-.12,0],t:[.2,.1*sin(t*3),.12*sin(t*4)],p:[-.1,0,-.3,-.2],l:[-.1,0,.3,-.2]}};
 return{po:{pan:[0,-.03,0],n:[.06],t:[.24,0,.05],p:[-.45+.05*sin(t*2),0,-.22,-.5,.3],l:[-.5,0,.28,-.35]}}},
vdova(e,q,A){const t=A.t,s=seed(e),b={y:.04+.03*sin(t*1.5+s),bezNoh:1,krok:0,kloub:.8};if(e.st=='spir')return{...b,oto:t*11,tv:200,po:{t:[-.08],p:[-1.5,0,-1.2,-.1],l:[-1.5,0,1.2,-.1],h:[-.15]}};
 if(q.nap){const n=E(q.nap*1.2),T=e.ut=='steh';return{...b,y:b.y+.1*n,po:{n:[-.03*n],t:[-.12*n,T?-.5*n:0,0],p:T?[mix(-.7,-1.6,n),.5*n,-.9*n,-.7,-.3]:[mix(-.7,-1.2,n),0,-1.45*n,-.45,-.4],l:[mix(-.7,-1.2,n),0,T?.2:1.45*n,-.45,-.4],h:[-.2*n,0,.03*sin(t*30)*q.nap]}}}
 if(q.ut||A.vyst>0)return{...b,tv:420,tl:22,po:{n:[.06],t:[.16],p:[-1.55,.15,-.15,-.05,-.5],l:[-1.55,-.15,.15,-.05,-.5],h:[.05]}};
 return{...b,po:{n:[.02],t:[.0,.04*sin(t*.8),0],p:[-.3,.3,-.2,-.8,-.25],l:[-.3,-.3,.2,-.8,-.25],h:[.06,.12*sin(t*.5+s),.1*sin(t*.7+s)]}}},
jezd(e,q,A){const beh=e.st=='beh'||q.nap&&e.ut!='lebka',t=A.t,H=q.nap&&e.ut=='lebka'?E(q.nap*1.3):0;return{krok:0,po:{n:[-.05],t:[beh?.36:.02-.2*H,beh?-.2:.3*H,0],p:beh?[-.1,0,-.42,-1.35,-.55]:[-.45,0,-.35,-.9,-1.35],l:H?[mix(-1.1,-2.9,H),0,.35,mix(-.35,-.8,H)]:A.vyst>0?[-1.4,-.1,.1,-.05]:beh?[.5,0,.75,-.4]:[-1.1+.05*sin(t*2),.25,.45,-.35],h:[0],np:[-.13,.16,.1],nl:[.13,.16,.1]}}}
};
