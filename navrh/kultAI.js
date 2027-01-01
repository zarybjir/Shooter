// Chování kultu, který pohřbil Smrt. Zlaté útoky (zl) jde odrazit, červené jen uskočit. Modely a postoje jsou v kult.js, kresby kolem nich ve farniciObraz.js.
import{sin,cos,atan2,hypot,abs,PI,min,max,R,cl,uh,los}from'./pomoc.js';import{ruch}from'./zvuk.js';
export const KULTISTI=new Set(['novic','vazac','svicnik']);
export const KRYT_R=5.4; // dosah svícníkova krytu
export function kultAI(C,F){const{nepr,toc,jdi,post,cekej,vol,nap,odd,lah,okraj,faze,cara,mist,volno}=F;
// smyčka: hrdinu táhne k vazači, přetrhne ji úskok, rána lopatou nebo konec vazače
const pretrhni=e=>{e.vaz=0;ruch('nit');const h=C.G.h;C.jiskry(h.x,1.1,h.z,9,'#d8c08a',9);C.ui.vzal('Rope cut');odd(e,1)};
// napnuté provázky opata: tětivy přes sál, vždycky zůstane průchod kolem hrdiny
const struny=(e,n)=>{const h=C.G.h,o=mist(),L=Math.max(o.x1-o.x0,o.z1-o.z0)+4;e.sl=[];const a0=R()*PI;for(let i=0;i<n;i++){const a=a0+(i%2?PI/2:0)+(R()-.5)*.5,k=(i>>1)*3.6*(R()<.5?1:-1)+(R()-.5)*1.4+h.vx*.1,cx=h.x+cos(a)*k,cz=h.z-sin(a)*k;e.sl.push([cx-sin(a)*L,cz-cos(a)*L,cx+sin(a)*L,cz+cos(a)*L].map((v,j)=>j%2?cl(v,o.z0,o.z1):cl(v,o.x0,o.x1)))}e.st='struny';e.vk=0;e.t=1.75;ruch('nit')};
return{
// Novic: srpem seká, jednou poklekne k modlitbě. Kdo ho nedorazí, vrátí se mu všechno zdraví.
novic(e,dt,d,a,c){if(!e.modlil&&e.hp<e.max*.45&&e.st!='utok'&&!e.jam){e.modlil=1;e.st='modl';e.t=e.mt=2.7;ruch('zvonecek2')}
 if(e.st=='modl'){e.a+=0;if(e.t<=0){e.hp=e.max;ruch('leci');C.fx({k:'kruh',x:e.x,z:e.z,r0:.4,r1:2.4,t:.35,m:.35,c:'#ffe2b0'});vol(e,.5)}return}
 if(e.st=='jde'){toc(e,c.vi?a:c.sm,dt);if(d>2.3)jdi(e,c.sm);else cekej(e,a,d,2.1);if(e.t<0&&c.zb&&c.vi&&d<3.1)nap(e,.46,3.4,e.n%2==0,'srp');return}
 if(e.st=='nap'){toc(e,a,dt,e.t>.13?12:0);if(e.t<=0){e.st='utok';e.t=.16;ruch('sek')}return}
 e.wx=sin(e.a)*14;e.wz=cos(e.a)*14;if(!e.zas&&d<1.75){e.zas=1;if(C.uder(e)=='par')return}if(e.t<=0)odd(e,.8)},
// Vazač: hodí smyčku, koho chytí, toho táhne k háku
vazac(e,dt,d,a,c){const G=C.G,h=G.h;
 if(e.st=='tah'){toc(e,a,dt,10);e.vaz=1;G.tahT=G.t;if(h.sk>0||h.sek<.1){pretrhni(e);return}const k=min(1,(d-1.5)*.8);if(k>0){h.vx-=sin(a)*96*k*dt;h.vz-=cos(a)*96*k*dt}if(d<2.6){e.vaz=0;nap(e,.42,3.2,true,'hak');return}if(e.t<=0){e.vaz=0;vol(e,1.4)}return}
 if(e.st=='jde'){e.vaz=0;toc(e,c.vi?a:c.sm,dt);post(e,d,a,c,4.6,9);if(e.t<0&&c.da&&c.vi&&d<10.5){if(d<2.7)nap(e,.42,3.2,true,'hak');else nap(e,.62,11,false,'lano')}return}
 if(e.st=='nap'){if(e.ut=='hak'){toc(e,a,dt,e.t>.13?12:0);if(e.t<=0){e.st='utok';e.t=.16;ruch('sek')}return}
  toc(e,atan2(h.x+h.vx*.12-e.x,h.z+h.vz*.12-e.z),dt,e.t>.24?9:0);if(e.t>0)return;ruch('retez');const dx=h.x-e.x,dz=h.z-e.z,p=dx*sin(e.a)+dz*cos(e.a),q=abs(dx*cos(e.a)-dz*sin(e.a));
  if(p>0&&p<11.4&&q<.8&&h.sk<=0&&C.rana(e.x,e.z,2)){e.st='tah';e.t=2.6;e.vaz=1;C.ui.vzal('Caught. Dodge or strike')}else{e.hz_=C.G.t;odd(e,1.1)}return}
 e.wx=sin(e.a)*12;e.wz=cos(e.a)*12;if(!e.zas&&d<1.85){e.zas=1;if(C.uder(e)=='par')return}if(e.t<=0)odd(e,.8)},
// Svícník: kryje ostatní kultisty v kruhu, sám krytý není; shazuje svíčky z paroží
svicnik(e,dt,d,a,c){const G=C.G,h=G.h;if(e.st!='omr')for(const f of G.foes)if(f!=e&&KULTISTI.has(f.k)&&f.k!='svicnik'&&!f.dead&&hypot(f.x-e.x,f.z-e.z)<KRYT_R)f.kryt=G.t+.12;
 if(e.st=='jde'){toc(e,c.vi?a:c.sm,dt,6);let cx=0,cz=0,n=0;for(const f of G.foes)if(KULTISTI.has(f.k)&&f!=e&&!(f.sn>0)){cx+=f.x;cz+=f.z;n++}const k=n&&d>4.5?atan2(cx/n-e.x,cz/n-e.z):null;/* ke svým dojde, pak stojí a hlídá kruh */const kl=n?hypot(cx/n-e.x,cz/n-e.z):0;if(c.vol&&k!=null&&kl>KRYT_R*.6&&d<12)jdi(e,k);else post(e,d,a,c,5,10);
  if(e.t<0&&c.da&&c.vi&&d<14)nap(e,.78,0,false,'svice');return}
 if(e.st=='nap'){toc(e,a,dt,5);if(e.t<=0){for(let i=0;i<4;i++)lah('uhli',h.x+h.vx*.14*i+(i?R()*3.4-1.7:0),h.z+h.vz*.14*i+(i?R()*3.4-1.7:0),.62+i*.16,{x0:e.x,z0:e.z,r:1.25});ruch('vyst',e);vol(e,3)}return}
 if(e.t<=0)vol(e,.6)},
// Opat: berla se zvonem, napnuté provázky, ruce ze země. Dvakrát zazvoní na noviče a dokud žijí, nejde zranit.
opat(e,dt,d,a,c){const G=C.G,h=G.h,o=mist(),p=e.hp/e.max,f2=p<.5;
 if(e.st!='zvoni'&&e.st!='nap'&&p<((e.zv||0)==0?.68:(e.zv||0)==1?.34:-1)){e.zv=(e.zv||0)+1;if(!e.f2&&f2)faze(e);e.st='zvoni';e.t=15;e.vk=0;e.sbor=[];G.pruhy=[];G.lah=[];ruch('zvon');C.otres(.9);C.ui.vzal('Silence the choir',true);
  const n=e.zv==1?4:5;for(let i=0;i<n;i++){const b=i/n*6.283+R()*.5;let l=4.6,x,z;do{x=cl(e.x+sin(b)*l,o.x0+1.4,o.x1-1.4);z=cl(e.z+cos(b)*l,o.z0+1.4,o.z1-1.4);l-=.9}while(l>1&&!volno(x,z));e.sbor.push(nepr(i==0&&e.zv>1?'svicnik':'novic',x,z,.9+i*.1))}}
 if(e.st=='zvoni'){e.nehm=.12;e.wx=e.wz=0;toc(e,a,dt,4);e.vk-=dt;const z=e.sbor.filter(q=>!q.dead).length;if(e.vk<=0&&e.t<14.2){e.vk=2.9;G.vlny.push({x:e.x,z:e.z,r:.8,v:5.6,m:17,h:0,mez:a+(R()-.5)*2.2,ms:.62,zv:1});ruch('zvon');C.otres(.5)}if(!z||e.t<=0){e.nehm=0;ruch('zlomek');C.otres(.8);odd(e,2.2)}return}
 if(e.st=='jde'){toc(e,a,dt,6);jdi(e,!c.vi?c.sm:d>5.6?a:d<3.2?a+PI:a+PI/2*e.sm);if(e.nz)e.sm*=-1;if(e.t<0){e.ak=los(['kosa','struny','ruce'].filter(q=>q!=e.ak&&(q!=e.nez||q=='kosa')&&(q!='kosa'||d<7.5)));e.i=0;e.ak=='kosa'?nap(e,.62,5.4,true,'kosa'):nap(e,.7,0,false,e.ak)}return}
 if(e.st=='nap'){if(e.ak=='kosa'){toc(e,a,dt,e.t>.18?9:0);if(d>3.4&&e.t>.18)jdi(e,a,5)}if(e.t>0)return;
  if(e.ak=='kosa'){e.st='utok';e.t=.2;e.zas=0;ruch('kosa');C.otres(.6,e.a)}
  else if(e.ak=='struny')struny(e,f2?8:6);
  else{const n=f2?11:8;for(let i=0;i<n;i++){const s=i*1.15,b=a+(R()-.5)*.9;lah('ruce',cl(h.x+h.vx*.1*i+(i?sin(b*i)*min(4,s*.6):0),o.x0+.8,o.x1-.8),cl(h.z+h.vz*.1*i+(i?cos(b*i)*min(4,s*.6):0),o.z0+.8,o.z1-.8),.6+i*.15,{r:1.45})}ruch('zabod');vol(e,1.7)}return}
 if(e.st=='utok'){e.wx=sin(e.a)*7;e.wz=cos(e.a)*7;if(!e.zas&&d<4.3&&abs(uh(a-e.a))<1.15){e.zas=1;if(C.uder(e)=='par')return}if(e.t<=0){if(++e.i<(f2?3:2))nap(e,.4,5.4,e.i%2==1,'kosa');else odd(e,1)}return}
 if(e.st=='struny'){e.vk+=dt;const n=e.vk<.95;if(!n&&!e.sn_){e.sn_=1;ruch('jehla');ruch('nit');C.otres(.5)}for(let i=0;i<e.sl.length;i++){const q=e.sl[i];cara(e,20+i,{typ:'snura',ax:q[0],az:q[1],bx:q[2],bz:q[3],w:.32,u:4,nab:n?1:0})}if(e.t<=0){e.sn_=0;if(f2&&e.i++<1)struny(e,7);else vol(e,1.1)}return}
 if(e.t<=0)vol(e,.5)}}}
