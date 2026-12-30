// Záhyby, kování a řemení se pečou do sítě příslušného kloubu.
const {sin,cos,PI,abs,sqrt}=Math,T=2*PI,kov='#51433a',lem='#ae8657',rub='#302a2a',cer='#100d10',rez='#713b29';
const linka=(k,c,f,r,n=13)=>{n=Math.max(4,Math.round(n*.6));return k.h(c,Array.from({length:n+1},(_,i)=>f(i/n)),r,r*.83,.76,0,n,3)};
function kape(k,m,barva){
 const tvar=(u,v)=>{
  const a=.61+u*(T-1.22),h=1-v,r=.17+.045*v-.148*h**6+.014*sin(11*a+2*v)+.009*cos(16*a-v);
  return [m*(r*sin(a)+.016*h**3),m*(.346-v*(.46+.085*cos(a)+.034*sin(a*5))),m*(r*cos(a)*1.21+.047*h-.06*v-.096*h**5)]
 };
 k.mat('latka').pl(barva,tvar,34,11);
 // Přeložený přední šev přes čelo
 const lemovani=(u,v)=>{
  const a=(u-.5)*2,t=.33*v;
  const l=tvar(0,t),r=tvar(1,t);
  return [l[0]*(1-u)+r[0]*u,m*(.35-.134*v-.057*a*a*v),Math.max(l[2],r[2])+m*(.031+.072*v-.026*a*a)]
 };
 k.pl(barva,lemovani,16,10);
 linka(k,'#937450',u=>lemovani(u,1),.004,14);
 for(const j of [0,1]){
  const s=j?1:-1;
  k.pl(barva,(u,v)=>{const a=tvar(j,v);return[a[0]*(.76+.24*u),a[1]+m*(1-u)*(.05-.154*(1-v)**3),a[2]+m*(1-u)*(.071-.08*v+.009*sin(18*v))]},8,15);
  linka(k,'#75614b',v=>{const a=tvar(j,v);return[a[0]*.76,a[1]+m*(.05-.154*(1-v)**3),a[2]+m*(.073-.08*v+.009*sin(18*v))]},.004);
  for(let i=0;i<4;i++){
   const x=s*(.089+i*.026);
   k.pl(i%2?barva:rub,(u,v)=>[m*(x*(1+.44*v)+u*.033),m*(.15-v*(.28+.17*sin(i*7+s)**2)),m*(.126-i*.035+.058*v+.017*sin(6*u+v))],5,6);
  }
 }
}
function klec(k){
 // Zaslepená přilba s perforovaným hledím a nestejně dlouhými hřeby
 k.mat('latka').b(cer,[0,.111,0],[.124,.186,.143],0,0,0,8);
 const f=(u,v)=>{
  const a=T*u,r=.1+.043*sin(v*2.9)-.094*(1-v)**9;
  return [sin(a)*r+.028*(1-v)**6,.356-v*(.402+.063*cos(a)),cos(a)*r*1.25+.042*v+.018*cos(8*a)*sin(PI*v)]
 };
 k.mat('kov').pl('#342b2a',f,30,12,.91);
 for(const v of [.25,.42,.9,.98])linka(k,v==.42?lem:kov,u=>f(u,v),.009,32);
 for(let i=0;i<16;i++){
  const u=i/16,p=f(u,.31);
  linka(k,i%2?rez:kov,v=>f(u,v),i%2?.005:.009,10);
  k.b(lem,f(u,.42),.009,0,1,0,3);
  if(i>=3&&i<=13)k.h(kov,[p,[p[0]*1.3,.33,p[2]*1.33],[p[0]*1.57,.39+.135*sin(i*13.4)**2,p[2]*1.69-.08]],.014,.001,1,0,6,4)
 }
 for(let i=-4;i<=4;i++){
  let a=i*.239;
  k.mat('latka').pl(cer,(u,v)=>{
   const q=a+(u-.5)*.167,y=.157-.141*v+.009*sin(i*5);
   return[sin(q)*.144,y,.044+cos(q)*.181-.045*v*v+.016*cos(8*q)]
  },3,5);
  k.mat('kov').b(lem,f(i/26,.87),.006,0,1,0,2);
 }
 k.mat('kov').t(rez,.039,.008,[0,-.077,.19],0,T,1,0,12)
}
function zastera(k,dolni){
 const f=(u,v)=>{
  const a=(u-.5)*2,w=dolni?.245+.055*v:.148+.1*v;
  const z=dolni?.351-.045*v:.243+.12*sin(v*1.7);
  return [a*w,(dolni?.14:.41)-v*(dolni?.718+.045*sin(22*u)+.024*sin(67*u):.507)+.034*a,z-.109*a*a+.012*sin(25*u+v*2)+.008*cos(37*u-3*v)]
 };
 k.znak=8;k.mat('kuze').pl('#986b4f',f,26,12);k.znak=0;
 for(const u of [.012,.22,.955]){
  linka(k,'#3e201b',v=>f(u,v),.009);
  for(let i=0;i<8;i++){
   const v=(i+.3)/8,p=f(u,v);p[2]+=.01;
   k.h('#ad8c62',[[p[0]-.013,p[1]-.006,p[2]],p,[p[0]+.013,p[1]+.006,p[2]]],.003,.003,0,0,3,3)
  }
 }
 if(!dolni)for(const j of [-1,1]){
  k.mat('kuze').pl('#38201a',(u,v)=>[j*(.108+.09*v+.063*u),.345+.215*v,.269-.26*v*v-.029*u],5,10);
  k.mat('kov').t(lem,.029,.007,[.14*j,.38,.254],0,T,.85,0,12)
 }
}
function vendas(k,r,h,n){
 for(let i=0;i<n;i++){
  const f=(u,v)=>{const a=T*u,b=r*(1-.23*i/n+.055*sin(a*4+i)),y=-h*(i+v*1.4)/n;
   return [sin(a)*b,y+.24*r*sin(a+i*1.46),cos(a)*b]};
  k.mat('kuze').pl(['#52342b','#927059','#372521'][i%3],f,16,3);
  if(i%2==0)linka(k.mat('kov'),kov,u=>f(u,.9),.004,14)
 }
}
function plast(k,vel,c){
 const f=(u,v)=>{
  const a=.27+u*(T-.54),r=(.15+.19*(1-(1-v)**6)+.102*v+.026*sin(14*a+v*2)+.018*cos(23*a-v))*vel;
  return [r*sin(a),vel*(.57-v*(.87-.32*cos(a)+.071*cos(a*8)+.11*sin(21*a))),r*cos(a)*.77-.22*v]
 };
 k.mat('latka').pl(c,f,54,9);
 for(const u of [.013,.987])linka(k,'#866143',v=>f(u,v),.006,15)
}
export function rubas(k,p,d){
 if(p=='reznik'){
  if(d=='hlava')klec(k);
  if(d=='trup'){
   zastera(k,false);
   for(let j=0;j<3;j++){
    const f=(u,v)=>{const a=T*u;return[.338*sin(a),.57-.044*j-.09*v-.12*cos(a)+.045*sin(a*2),.283*cos(a)+.025]};
    k.mat('kuze').pl(j==0?'#281a18':'#412c20',f,32,4);
    linka(k.mat('kov'),kov,u=>f(u,1),.012,27)
   }
   linka(k.mat('kuze'),'#34241f',u=>[.35*sin(T*u),.366-.157*cos(T*u)+.046*sin(T*u*2),.36*cos(T*u)],.026,35);
   for(let i=0;i<24;i++){
    const a=i*.2618;
    k.mat('kov').t(i%2?lem:rez,.043,.009,[.355*sin(a),.366-.157*cos(a)+.046*sin(a*2),.373*cos(a)],[0,a+i%2*1.03,0],T,.92,0,5)
   }
   for(let i=0;i<4;i++){
    const f=(u,v)=>{const a=(u-.5)*3.95,r=.166+.034*v-.009*i;
     return[-.294-r*cos(a)*(.38+.62*v),.64-.071*i-.129*v-.061*sin(a)**2,r*sin(a)]};
    k.mat('kov').pl(i%2?kov:'#322e31',f,19,6,1);
    linka(k,lem,u=>f(u,1),.007);
    for(let j=1;j<7;j++)k.b(lem,f(j/7,.7),.009,0,1,0,2)
   }
  }
  if(d=='bot'){
   k.mat('kuze').b('#36271e',[0,.015,.05],[.092,.083,.162],0,0,0,6);
   for(let i=0;i<3;i++)k.mat('kov').pl(kov,(u,v)=>[.094*cos(u*PI),.003+(.102-.014*i)*sin(u*PI),.014+i*.058+.071*v],13,4,.9)
  }
  if(d=='ruk'){
   for(let i=0;i<4;i++){
    const x=(i-1.5)*.032;
    k.mat('kuze').h('#795848',[[x,-.041,.033],[x,-.115,.046],[x,-.134,.085],[x,-.117,.102]],.021,.009,0,0,7,5)
   }
  }
  if(d=='suk')zastera(k,true);
  if(d=='ram'||d=='pre'||d=='hol')vendas(k,d=='ram'?.125:d=='hol'?.112:.105,.31,6)
 }
 if(p=='kostra'||p=='strel'||p=='drobek'){
  const m=p=='drobek';
  if(d=='hlava'&&p=='kostra')kape(k,.94,'#423536');
  if(m&&d=='hlava'){
   for(let i=0;i<17;i++){
    const a=1+i*.265,r=.082+.02*sin(i*84),l=.19+.12*cos(i*63.4)**2;
    k.mat('latka').pl(i%2?'#2a2520':'#494237',(u,v)=>{
     const q=a+u*.36*(1-v**3),b=r*(.54+.71*sin(2.4*v));
     return [b*sin(q)+.018*sin(v*6+i),.184-l*v,.004+b*cos(q)-.12*v*v]
    },4,7)
   }
  }
  if(d=='trup'&&!m)plast(k,1,p=='kostra'?'#461721':'#242528');
  if(d=='pre'||d=='ste')vendas(k,m?.029:d=='pre'?.049:.044,m?.14:d=='pre'?.25:.35,m?3:5)
 }
 if(p=='vdova'&&d=='trup'){
  plast(k,.84,'#282535');
  for(let i=0;i<4;i++)linka(k.mat('kov'),i%2?lem:kov,u=>[.153*(2*u-1),.341-(.083+i*.041)*sin(PI*u),.068+.096*sin(PI*u)],.0035);
 }
 if(p=='vdova'&&d=='suk'){
  for(let i=0;i<15;i++){
   const a=i*T/15;
   k.mat('latka').pl(i%3?'#3b3e4e':'#504955',(u,v)=>{
    const b=a+u*(.29-.18*v)+.19*sin(v*3+i),r=.137+.34*v**1.25+.023*cos(u*6);
    return [r*sin(b),.08-(.93+.37*sin(i*4.2)**2)*v,r*cos(b)]
   },5,12)
  }
 }
 if(p=='nafouk'&&d=='telo'){
  for(let i=0;i<11;i++){
   const a=(i-5)*.24;
   k.mat('kuze').h(i%2?'#6a342a':'#573125',[[.23*sin(a),.24,.235*cos(a)],[.32*sin(a),.56,.27*cos(a)],[.29*sin(a),.7+.05*cos(i),.18*cos(a)],[.25*sin(a),.72,-.12]],.023,.008,0,0,9,4)
  }
 }
}
