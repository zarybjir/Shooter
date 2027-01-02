// Postoje a pohyby přepracovaných nepřátel (modely v nemrtvi.js). Každý se drží jinak: šermíř bokem, lovec v náparu, doktor shrbený, kajícník s rozpaženýma rukama.
// Otočení trupu y se v paži vrací opačným y, proto zbraň dál míří na hráče. Nic zde nemění pravidla.
const{sin,cos,max,min,PI}=Math,E=x=>x<=0?0:x>=1?1:1-(1-x)**3,seed=e=>e.sd??(e.sd=Math.random()*20),mix=(a,b,t)=>a+(b-a)*t;
// Plynulý přechod mezi dvěma postoji s klidem na obou koncích.
const faze=x=>{const u=max(0,min(1,x));return u*u*(3-2*u)};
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
 if(A.vyst>0){
  const D=A.zvl=='dest',r=faze((.19-A.vyst)/.19),y=mix(Y,-.25,r);
  return{...b,krok:.4,tv:300,tl:22,po:{pan:[0,-.05-.04*r,0],t:[mix(D?-.35:-.02,.2,r),y,0],l:[mix(D?-2.3:-1.5,-.62,r),-y-.15*r,.38*r,mix(-.08,-.55,r)],p:[mix(1.5,-.55,r),-y,mix(-.7,-.2,r),-.9-.25*r],h:[mix(D?-.5:0,-.1,r)],np:[0,0,-.2*(1-r)],nl:[0,0,.2*(1-r)]}}
 }
 if(q.nap){
  // Při druhém šípu zůstává luk nahoře, vrací se jen ruka u tětivy.
  const D=e.ut=='dest',druhy=!D&&e.dv===1;
  const n=druhy?1:faze(q.nap*1.9),r=faze((q.nap-(druhy?0:.18))/(druhy?.68:.55)),y=mix(-.25,Y,n);
  return{...b,krok:.2,tv:320,tl:27,po:{pan:[0,-.09-.01*n,-.04*r],n:[.08*(1-n)],t:[mix(.2,D?-.38:0,n),y,0],l:[mix(-.62,D?-2.3:-1.5,n),-y-.15*(1-n),.38*(1-n),mix(-.55,-.04,n)],p:[mix(-.55,D?.75:1.35,r),-y,-.2+.05*r,mix(-1.15,-2.75,r)],h:[mix(-.1,D?-.5:0,n),0,0],np:[0,0,-.26*n],nl:[0,0,.26*n]}}
 }
 if(q.odd)return{...b,po:{t:[.2,0,0],l:[-.4,.1,.4,-.4],p:[-.3,0,-.3,-.5],h:[.2]}};
 return{...b,po:{pan:[0,-.09,0],n:[.08],t:[.2,-.25,0],l:[-.62,.1,.38,-.55],p:[-.55,.25,-.2,-1.15],h:[-.1,.22*sin(t*.8+s),.05*sin(t*1.1+s)]}}},
doktor(e,q,A){const t=A.t,f=A.f*2*PI,s=seed(e),b={svis:.08*sin(f)*A.w,svisB:.03};
 if(A.vyst>0){
  const r=faze((.2-A.vyst)/.2),k=1-r;
  return{...b,svis:.5*k+b.svis*r,krok:.6,tv:340,tl:24,po:{pan:[0,-.03-.02*k,.06*k],n:[.12+.02*k],t:[.4-.05*k,.35*k,0],p:[-.95-.4*k,.1*k,-.28+.23*k,-.72+.57*k],l:[-.55-k,.35-.55*k,.18-.08*k,-1.35+1.25*k],h:[.1-.3*k],nl:[0,0,.2*k]}}
 }
 if(q.nap){
  // Při kříšení zvedá obě ruce současně, při útoku vede pravá.
  const V=e.ut=='vzkris',n=faze(q.nap*1.35),l=V?n:faze((q.nap-.18)*1.6);
  return{...b,svis:mix(b.svis,-.3,n),krok:.3,po:{pan:[0,-.03+.01*n,-.05*n],n:[.12-.07*n],t:[mix(.4,-.12,n),-.25*n,0],p:[mix(-.95,V?-2.7:-1.9,n),0,-.28-.02*n,-.72+.42*n],l:[mix(-.55,V?-2.7:-1.75,l),.35*(1-l),.18+.22*l,-1.35+l],h:[mix(.1,V?-.35:.05,n),.1,0],np:[0,0,-.15*n]}}
 }
 return{...b,po:{pan:[0,-.03,0],n:[.12],t:[.4,0,0],p:[-.95,.0,-.28,-.72],l:[-.55,.35,.18,-1.35],h:[.1,.26*sin(t*.55+s),.16*sin(t*.8+s)]}}},
mnich(e,q,A){const t=A.t,s=seed(e),b={y:.34+.06*sin(t*1.3+s),bezNoh:1,krok:0,kloub:.8};
 if(e.st=='sviti')return{...b,y:b.y+.18*max(0,A.vyst||0)/.28,tv:180,po:{pan:[0,.06,.0],n:[.02],t:[-.05+.025*sin(t*4+s),0,0],p:e.ut=='hvezda'?[-2.2,0,-.75,-.1,-.4]:[-1.5,.1,-.12,-.05,-.3],l:e.ut=='hvezda'?[-2.2,0,.75,-.1,-.4]:[-1.5,-.1,.12,-.05,-.3],h:[-.1]}};
 if(q.nap){
  const n=faze(q.nap*1.3),v=faze((q.nap-.26)*1.5),star=e.ut=='hvezda';
  const x=mix(-.25,star?-1.8:-1.15,v),roz=.95+.8*n-(star?.65:1.48)*v;
  return{...b,y:b.y+.18*n,po:{n:[.03-.06*n],t:[.04-.2*n,0,0],p:[x,0,-roz,-.25+.15*n,-.35],l:[x,0,roz,-.25+.15*n,-.35],h:[.24-.62*n,0,0]}}
 }
 if(A.vyst>0)return{...b,tv:350,tl:20,po:{t:[.22],p:[-1.4,0,-.2,-.1],l:[-1.4,0,.2,-.1],h:[.1]}};
 return{...b,po:{n:[.03],t:[.04,0,0],p:[-.25+.04*sin(t+s),0,-.95,-.25,-.35],l:[-.25+.04*sin(t+s+1),0,.95,-.25,-.35],h:[.24,.04*sin(t*.5+s),.1*sin(t*.4+s)],lat:[.1*A.w,0]}}},
zvonik(e,q,A){const t=A.t,k=e.kyv||0,r=sin(t*19)*k;
 if(q.nap){
  // Nejdřív se zapře, pak zvedne zvon.
  const n=faze(q.nap*1.6),r=faze((q.nap-.18)*1.45);
  return{krok:.2,po:{pan:[0,-.03-.08*n+.13*r,-.06*n],n:[.06*(1-n)],t:[.24+.12*n-.52*r,-.5*n,.05+.05*n],p:[mix(-.45,.35,r),.3*r,mix(-.22,-1.5,r),-.5+.15*r,.3*(1-r)],l:[-.5,0,.28+.12*n,-.35-.25*n],np:[0,0,-.12*n],nl:[0,0,.12*n]}}
 }
 if(k>.3)return{krok:.2,tv:320,tl:16,po:{pan:[.03*r,-.05,0],n:[.05*r],t:[.13*r,.45,.12*r],p:[-1.0,1.0,-.1,-1.3+.2*r],l:[-.2,0,.9,-.4]}};
 if(q.odd||q.om)return{tv:60,tl:8,krok:.4,po:{pan:[0,-.12,0],t:[.2,.1*sin(t*3),.12*sin(t*4)],p:[-.1,0,-.3,-.2],l:[-.1,0,.3,-.2]}};
 return{po:{pan:[0,-.03,0],n:[.06],t:[.24,0,.05],p:[-.45+.05*sin(t*2),0,-.22,-.5,.3],l:[-.5,0,.28,-.35]}}},
vdova(e,q,A){const t=A.t,s=seed(e),b={y:.04+.03*sin(t*1.5+s),bezNoh:1,krok:0,kloub:.8};if(e.st=='spir')return{...b,oto:t*11,tv:200,po:{t:[-.08],p:[-1.5,0,-1.2,-.1],l:[-1.5,0,1.2,-.1],h:[-.15]}};
 if(q.nap){
  const n=faze(q.nap*1.32),T=e.ut=='steh',r=T?faze((q.nap-.18)*1.5):n;
  const x=mix(-.3,-1.2,r),z=.2+1.25*r;
  return{...b,y:b.y+.1*n,po:{n:[.02-.05*n],t:[-.12*n,T?-.5*n:0,0],
   p:T?[mix(-.3,-1.6,n),.3+.2*n,-.2-.7*n,-.8+.1*n,-.25-.05*n]:[x,.3*(1-r),-z,-.8+.35*r,-.25-.15*r],
   l:[x,-.3*(1-r),T?.2:z,-.8+.35*r,-.25-.15*r],h:[.06-.26*n,0,T?.12*n:0]}}
 }
 if(q.ut||A.vyst>0)return{...b,tv:420,tl:22,po:{n:[.06],t:[.16],p:[-1.55,.15,-.15,-.05,-.5],l:[-1.55,-.15,.15,-.05,-.5],h:[.05]}};
 return{...b,po:{n:[.02],t:[.0,.04*sin(t*.8),0],p:[-.3,.3,-.2,-.8,-.25],l:[-.3,-.3,.2,-.8,-.25],h:[.06,.12*sin(t*.5+s),.1*sin(t*.7+s)]}}},
jezd(e,q,A){
 const hod=e.ut=='lebka',H=q.nap&&hod?faze(q.nap*1.3):0;
 const beh=e.st=='beh'?1:q.nap&&!hod?faze(q.nap*1.4):0;
 const r=A.vyst>0&&!q.nap&&!beh?faze(A.vyst/.18):0;
 const idle=-1.1+.05*sin(A.t*2);
 return{krok:0,po:{n:[-.05],t:[.02+.34*beh-.2*H+.12*r,-.2*beh+.3*H,0],
  p:[-.45+.35*beh,0,-.35-.07*beh,-.9-.45*beh,-1.35+.8*beh],
  l:H?[mix(idle,-2.9,H),.25*(1-H),.45-.1*H,-.35-.45*H]:
    r?[mix(idle,-1.4,r),.25-.35*r,.45-.35*r,-.35+.3*r]:
    [mix(idle,.5,beh),.25*(1-beh),.45+.3*beh,-.35-.05*beh],
  h:[-.1*beh],np:[-.13,.16,.1],nl:[.13,.16,.1]}}}
};
