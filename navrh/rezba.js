// Tvarované plochy jsou součástí sítě daného kloubu nebo rekvizity.
const {sin,cos,PI}=Math,mosaz='#ac7951',ocel='#34303a',lem='#b7b6ac',vin='#8f1528',stín='#211b22';
const oblouk=(k,c,f,r,n=10)=>k.h(c,Array.from({length:n+1},(_,i)=>f(i/n)),r,r,.9,0,n,3);

// Šestidílná přilba s nánosníkem, lícnicemi a parožím.
export function prilba(k){
 k.mat('kov').o(ocel,[[.152,.152],[.157,.179],[.15,.228],[.126,.285],[.071,.335],[0,.354]],[0,0,-.015],0,[1,1,1.19],1,0,20);
 for(let i=0;i<6;i++){
  const a=i*PI/3;
  k.h(mosaz,[[.156,.168],[.153,.219],[.122,.30],[.064,.343],[0,.359]].map(([r,y])=>[sin(a)*r,y,cos(a)*r*1.19-.015]),.008,.004,1,0,8,3);
  k.b(mosaz,[sin(a+.52)*.159,.176,cos(a+.52)*.19-.015],.009,0,1,0,2);
 }
 for(const y of [.154,.195])oblouk(k,mosaz,t=>[.157*sin(t*2*PI),y,.188*cos(t*2*PI)-.015],.006,24);
 k.q(mosaz,[0,.126,.165],[.013,.064,.009],[.16,0,0],1,0,1.5);
 for(const s of [-1,1]){
  const p=(x,y,z)=>[x*s,y,z];
  k.pl(ocel,(u,v)=>{const a=.68+u*1.32+.25*v;return p(.158*sin(a),.154-v*(.114+.04*sin(PI*u)),.174*cos(a)-.013)},8,4,1);
  k.h(mosaz,[p(.1,.16,.122),p(.113,.097,.113),p(.13,.027,.087)],.008,.004,1,0,5,4);
  k.b(mosaz,p(.143,.208,0),[.044,.056,.055],0,1,0,4);
  k.mat('kost').h('#9d8264',[p(.15,.21,0),p(.233,.265,-.04),p(.29,.38,-.1),p(.26,.55,-.16)],.043,.001,0,0,11,6);
  for(const [x,y,z,h] of [[.208,.24,-.02,.18],[.266,.326,-.07,.15]]){
   k.h('#d0b38b',[p(x,y,z),p(x+.01,y+.065,z+.042),p(x-.035,y+h,z+.067)],.022,.001,0,0,6,4);
  }
  k.mat('kov');
 }
}

// Překrývané pláty, roztrhaný tabard a nárameníky.
export function zbroj(k){
 for(const s of [-1,1]){
  k.mat('kov');
  for(let i=0;i<3;i++){
   const f=(u,v)=>{const a=(u-.5)*3.3,r=.114-i*.008+.018*v;return [s*(.184+r*cos(a)*(.72+.28*v)),.475-i*.052-v*.082+.022*(1-cos(a)),r*sin(a)]};
   k.pl(i==0?'#68717e':ocel,f,10,4,1);
   oblouk(k,mosaz,t=>f(t,1),.006,9);
  }
  for(let j=0;j<3;j++)k.c(lem,.001,.025,.113-j*.016,[s*(.266-.013*j),.51,.06-j*.06],[0,0,-s*.44],1,0,5);
  k.mat('latka').pl(vin,(u,v)=>[s*(.185+.085*u+.029*sin(u*8+v*2)),.36-v*(.28+.085*cos(u*9)), -.046-.14*v+.024*sin(u*12)],9,5);
  k.mat('kov');
  for(let j=0;j<3;j++){
   const r=.125+.021*j;
   k.pl(j==2?'#555765':ocel,(u,v)=>[s*r*sin(1.7*u),.10+j*.049-.116*v+.035*sin(PI*u),(.112+j*.01+.019*v)*cos(1.7*u)],8,3,1);
   oblouk(k,mosaz,u=>[s*r*sin(1.7*u),-.016+j*.049+.035*sin(PI*u),(.132+j*.01)*cos(1.7*u)],.004,8);
  }
 }
 k.t(mosaz,.047,.009,[0,.287,.151],0,6.283,1,0,10);
 // Zasazený kámen se stříbrnými žebry na kyrysu.
 k.b('#d7421e',[0,.287,.152],[.028,.036,.021],0,1,.67,4);
 for(const s of [-1,1]){
  for(let i=0;i<4;i++){
   const h=.29-i*.018;
   k.h(i%2?lem:mosaz,[[.028*s,h,.16],[.09*s,h+.024,.154],[s*(.164-.013*i),h+.094-i*.009,.091]],.009,.002,1,0,6,3);
  }
  k.h(mosaz,[[s*.116,.065,.096],[s*.101,.128,.112],[s*.048,.219,.153]],.006,.002,1,0,5,3);
 }
 k.q('#5dc8dc',[0,.196,.158],[.011,.011,.006],[0,0,.785],1,.55);
}
export function manzeta(k){
 k.mat('kov');
 for(let i=0;i<3;i++){
  const r=.046-i*.004;
  k.c(ocel,r,r-.006,.067,[0,-.091-i*.052,0],0,1,0,8);
  k.c(mosaz,r+.002,r+.001,.009,[0,-.06-i*.052,0],0,1,0,8);
 }
}
export function hadry(k){
 k.mat('latka');
 for(let i=0;i<4;i++)k.pl(i%2?'#6a2821':'#4c2624',(u,v)=>{
  const a=(u-.5)*1.6+i*1.57,r=.057+.099*v**.6+.014*sin(11*u+v*2);
  return [r*sin(a),.303-v*(.155+.056*cos(u*8+i*4)),.84*r*cos(a)]},8,4);
 k.mat('kov').t('#b29a6d',.077,.011,[0,.294,0],[PI/2,0,0],6.283,1,0,9);
}

// Prohnutá krempa má na obou stranách společný okraj.
export function klobouk(k){
 const okraj=(u,v)=>{const a=u*2*PI,r=.066+.257*v;return [sin(a)*r*1.06, (.083*sin(a)**4-.034+.017*cos(a))*v*v+.013*sin(3*a)*v,cos(a)*r]};
 k.mat('latka').pl('#3a2a28',okraj,32,5);
 k.o('#37272a',[[.114,-.01],[.119,.045],[.104,.135],[.116,.18],[.097,.21],[.07,.21],[0,.184]],[0,0,0],[-.12,0,.03],[1,1,1.12],0,0,20);
 k.mat('latka').c(vin,.117,.123,.051,[0,.047,-.004],[-.12,0,0],0,0,24);
 k.mat('kov');oblouk(k,'#bf8845',t=>okraj(t,1),.005,48);
 for(let i=0;i<14;i++){const a=i*.449;k.b(mosaz,[.122*sin(a),.048+.015*cos(a),.13*cos(a)-.004],.006,0,1,0,2)}
 for(let j=0;j<3;j++){
  const f=(u,v)=>{const w=(u-.5)*.084*sin(v*PI)**.7*(1-.28*sin(v*47+j)**8);
   return [.098+v*(.14-.03*j)+w,.055+v*(.21+.047*j)+.07*sin(PI*v)-w,-.025-v*(.36-.064*j)-w*.25]};
  k.mat('latka').pl(['#a32936','#711322','#bd8959'][j],f,4,25);
  k.mat('kost');oblouk(k,'#bd946a',t=>f(.5,t),.0025,10);
 }
 k.mat('kov').t(mosaz,.032,.006,[.11,.065,.044],[0,1.12,0],6.283,1,0,12);
}
export function plast(k){
 k.mat('latka');
 for(const s of [-1,1]){
  const f=(u,v)=>{const a=.31+u*2.83,r=.11+.226*Math.sqrt(v)+.012*sin(u*29+.6)*v;
   return [s*r*1.21*sin(a),.08-.29*v+.022*v*sin(16*u),r*.9*cos(a)]};
  k.pl('#471620',f,24,7);
  k.mat('kov');oblouk(k,'#c59855',t=>f(t,1),.005,23);
  for(let j=0;j<2;j++)oblouk(k,mosaz,t=>[s*(.012+.21*t),-.055-.027*j+.041*t-.031*sin(t*PI),.161-.009*t+.018*sin(PI*t)],.004,9);
  k.mat('latka');
  for(let i=0;i<13;i++)k.pl(i%2?'#303843':'#1f222b',(u,v)=>{
   const a=.52+i*.197+(u-.5)*.29*sin(PI*v)**.44,r=.124+.246*v+.015*sin(PI*u);
   return [s*1.12*r*sin(a),.086-.287*v+.066*sin(v*PI)-.047*v*sin(i*1.3),r*.89*cos(a)]},4,7);
 }
}

// Anděl pod světlem. Křídla se stáčejí dozadu, aby u země zůstal původní půdorys.
export function andel(k,leb){
 const kamen='#948d85',hrana='#beb3a0';
 k.mat('kamen');
 k.pl(kamen,(u,v)=>{
  const a=u*2*PI,r=.151+.113*v*v+.027*sin(13*a+v*1.7)+.035*cos(7*a-v)*v+.094*(1-v)**6;
  return [r*sin(a),1.29-.99*v,.87*r*cos(a)]},52,10);
 for(const s of [-1,1]){
  const p=(x,y,z)=>[x*s,y,z];
  k.h(kamen,[p(.12,1.21,-.08),p(.36,1.47,-.15),p(.59,1.62,-.25),p(.71,1.95,-.35)],.093,.004,0,0,9,5);
  for(let j=0;j<2;j++)for(let i=0;i<9;i++){
   const h=i/8;
   k.pl((i+j)%2?kamen:hrana,(u,v)=>{
    const w=(u-.5)*(.21-.072*h)*(.12+.88*sin(v*PI)**.56);
    return p(.124+.33*h+v*(.18+.1*h-.08*j)+w,1.29+.28*h+v*(.93*h-.56+.12*j*(1-2*h))+.06*sin(v*PI)-w*.68,
     -.09-.14*h-.16*v+.036*sin(PI*u)+j*.048);
   },4,7);
  }
  k.h(kamen,[p(.154,1.168,.01),p(.282,1.084,.062),p(.313,1.32,.022),p(.26,1.67,.008)],.105,.043,0,0,9,6);
  k.b(hrana,p(.253,1.67,.015),[.055,.084,.063],0,0,0,4);
  for(let i=0;i<3;i++)k.h(hrana,[p(.299,1.642,.044-i*.034),p(.288,1.738,.044-i*.034),p(.234,1.754,.044-i*.034)],.014,.009,0,0,5,3);
  k.h(hrana,[p(.24,1.248,.118),p(.118,1.089,.198),p(.059,.84,.19),p(.205,.447,.145)],.034,.009,0,0,8,4);
 }
 k.b(stín,[0,1.394,.073],[.147,.17,.128],0,0,0,6);
 leb(k,0,1.379,.137,.72,0,hrana);
 k.pl(kamen,(u,v)=>{
  const a=.74+u*4.8,r=.078+.12*sin(v*PI*.85)+.055*v**5;
  return [r*sin(a),1.62-.426*v+.045*cos(a)*sin(v*PI),.063+r*cos(a)]},19,9);
 k.mat('kov').t(mosaz,.251,.014,[0,1.405,-.129],0,6.283,1,0,20);
 for(let i=-5;i<=5;i++){
  const a=i*.29;
  k.c(mosaz,.002,.022,i%2?.103:.166,[sin(a)*.305,1.405+cos(a)*.305,-.129],[0,0,-a],1,0,4);
 }
 k.t(mosaz,.172,.016,[0,.997,0],[PI/2,0,0],6.283,1,0,14);
}

// Lomené oblouky v několika rovinách, žebra a fiály.
export function krajka(k,y,z,r,c){
 for(const s of [-1,1]){
  const p=(x,h,d)=>[s*x*r,y+h*r,z+d*r];
  k.mat('kamen');
  k.c(c,.056*r,.072*r,1.22*r,p(.87,.61,0),0,0,0,6);
  for(const a of [.07,1.17,1.26])k.c('#a29a8c',.098*r,.128*r,.066*r,p(.87,a,0),0,0,0,6);
  for(const j of [0,1])k.h(j?c:'#a29a8c',[p(.87-j*.128,1.2,.01),p(.79-j*.13,1.67,.035),p(.47-j*.095,2.1,.04),p(0,2.45-j*.18,.05)],r*(j?.033:.076),r*(j?.035:.065),0,0,9,4);
  k.c(c,.004,.127*r,.71*r,p(.87,1.66,0),0,0,0,5);
  for(const a of [1.52,1.69,1.84])k.q(c,p(.87,a,0),[.087*r,.029*r,.091*r],0,0,0,.7);
 }
 for(let i=0;i<3;i++){
  const a=i*2.0944;
  k.t('#c6b59b',r*.137,r*.032,[sin(a)*.155*r,y+(1.82+cos(a)*.155)*r,z+.04],0,6.283,0,0,8);
 }
}
export function holen(k){
 k.mat('kov');
 const f=(u,v)=>{const a=(u-.5)*3.65,r=.041+.013*(1-v)+.014*(1-Math.abs(2*u-1));return [sin(a)*r,-.048-.333*v+.024*cos(a),r*cos(a)]};
 k.pl(ocel,f,10,6,1);
 for(const i of [0,1])oblouk(k,mosaz,t=>f(t,i),.006,9);
 k.h(lem,[[0,-.045,.07],[0,-.23,.061],[0,-.37,.052]],.008,.003,1,0,6,3);
 k.b(ocel,[0,-.017,.048],[.062,.081,.039],0,1,0,5);
 k.q(mosaz,[0,-.018,.088],[.021,.021,.003],[0,0,.785],1);
}

// Opasek s pouzdry a lahvičkou připevněnou k pánvi.
export function opasek(k){
 for(const s of [-1,1]){
  const a=s*.86,x=s*.148;
  k.mat('kuze').q('#663d26',[x,-.042,.103],[.066,.084,.032],[0,a,0]);
  k.q('#915736',[x+s*.021,-.013,.124],[.07,.043,.018],[.16,a,0]);
  k.mat('kov').b(mosaz,[x+s*.04,-.032,.142],.012,0,1,0,3);
  k.q(mosaz,[s*.034,.026,.148],[.006,.032,.006],0,1);
  k.q(mosaz,[0,.026+s*.028,.148],[.039,.006,.006],0,1);
 }
 k.mat('sklo').b('#309f97',[-.191,-.103,-.022],[.044,.059,.044],0,0,.24,6);
 k.mat('kov').c(mosaz,.018,.024,.044,[-.191,-.038,-.022],0,1,0,8);
 k.t(mosaz,.044,.005,[-.191,-.104,-.022],[PI/2,0,0],6.283,1,0,10);
}
export function sukne(k){
 for(const s of [-1,1]){
  for(let i=0;i<3;i++){
   const a=s*(.55+i*.43);
   const f=(u,v)=>{
    const b=a+(u-.5)*.49,r=.138+v*(.07+i*.015);
    return [sin(b)*r,.062-v*(.256+.047*sin(PI*u)-i*.043),cos(b)*r];
   };
   k.mat('kov').pl(i%2?ocel:'#565462',f,6,3,1);
   oblouk(k,mosaz,t=>f(t,1),.005,6);
   k.b(mosaz,f(.5,.2),.009,0,1,0,2);
  }
  k.mat('latka').pl('#6c1625',(u,v)=>[s*(u*.125+.009)*(.8+.34*v),.03-v*(.376+.048*sin(u*15)-u*.14),.144+.044*v+.013*sin(u*8+v)],10,6);
 }
 k.mat('kov').q(ocel,[0,.023,.157],[.053,.053,.013],[0,0,PI/4],1);
 k.q(mosaz,[0,.023,.176],[.036,.036,.007],[0,0,PI/4],1);
 k.b('#70162a',[0,.023,.187],[.022,.031,.009],0,1,.28,4);
}
