// Doplňky jsou přímo v geometrii jednotlivých kloubů.
const {sin,cos,PI,abs}=Math,rez='#643a2b',ocel='#393439',popel='#99836a',kost='#c4ac87',cern='#0c080e',krev='#59101a',s=[-1,1];
function trn(k,c,p,q,r=.022){
 k.h(c,[p,[(p[0]+q[0])*.5,(p[1]+q[1])*.5,(p[2]+q[2])*.5+.018],q],r,.0008,0,0,5,4);
}
function tlama(k,x,y,z,w,h,n){
 k.mat('kuze').b(krev,[x,y,z],[w*1.16,h*1.12,w*.42],0,0,0,5);
 k.b(cern,[x,y,z+w*.15],[w,h,w*.39],0,0,0,5);
 for(const j of s)for(let i=0;i<n;i++){
  const t=(i+.5)*2/n-1,r=Math.sqrt(1-t*t),a=x+w*t,b=y+j*h*r*.9,l=h*(.36+.5*(.5+.5*sin(i*7.9+j*2)))*r;
  k.mat('kost').c(i%3?kost:popel,j>0?w/n:0,j<0?w/n:0,l,[a,b-j*l*.47,z+w*(.23+.32*r)],[.12,0,-t*.33],0,0,4)
 }
}
function oci(k,x,y,z,r,c='#ff541e'){
 for(const j of s){
  k.mat('kuze').b(cern,[j*x,y,z],[r,r*.59,r*.42],[0,j*.21,j*.37],0,0,4);
  k.mat('sklo').b('#ba9174',[j*x,y,z+r*.39],[r*.17,r*.11,r*.095],[0,j*.2,j*.36],0,1,3);
  k.mat('kost').h(popel,[[j*x*.32,y+r*.25,z+r*.4],[j*x,y+r*.74,z+r*.31],[j*x*1.72,y+r*.97,z-r*.45]],r*.19,r*.3,0,0,4,4);
 }
}
export function stinLebky(k,f,m){
 for(const j of s){
  k.mat('kuze').b(cern,f(j*.059,.13,.122),[.042*m,.038*m,.015*m],[0,j*.32,j*.03],0,0,4);
  k.mat('kost');
  k.h('#907964',[f(j*.111,.104,.074),f(j*.09,.085,.12),f(j*.063,.044,.114)],.018*m,.008*m,0,0,4,3);
  k.mat('kuze').h(krev,[f(j*.061,.107,.136),f(j*.073,.082,.132),f(j*.055,.045,.126)],.006*m,.001*m,0,0,4,3);
 }
 k.b(cern,f(0,.067,.123),[.017*m,.032*m,.016*m],0,0,0,3);
 k.b(cern,f(0,-.013,.079),[.063*m,.066*m,.047*m],0,0,0,4);
 k.mat('kost');
 for(let i=0;i<11;i++){
  const a=(i-5)*.212,l=.017+.022*(.5+.5*sin(i*9.7))+(i==1||i==9?.031:0);
  k.c(i%3?kost:popel,.008*m,.001*m,l*m,f(sin(a)*.069,.01-l/2,.083+cos(a)*.055),[.03,a,.09*sin(i)],0,0,4);
 }
}
export function des(k,p,d){
 if(p=='drobek'&&d=='hlava'){
  k.mat('kuze').h(cern,[[.07,.227,.108],[.023,.211,.144],[.039,.176,.143],[-.012,.151,.144]],.006,.002,0,0,5,3);
  for(const j of s)for(let i=0;i<3;i++)trn(k.mat('kost'),popel,[j*.091,.194,-i*.056],[j*(.164+i*.025),.26+i*.023,-.15-i*.049],.019);
 }
 if(['pes','krysa'].includes(p)&&d=='hrud'||p=='drobek'&&d=='trup'){
  const pes=p=='pes',m=p=='drobek';
  for(let i=0;i<5;i++){
   const y=m?.25-i*.048:.088,z=m?-.048:.22-.06*i;
   trn(k.mat('kost'),i%2?popel:kost,[0,y,z],[.026*sin(7*i),y+(pes?.212:.139)-.014*i,z-.13],.033);
  }
 }
 if(['drobek','vdova','nafouk'].includes(p)&&(d=='ruk'||d=='ruka')){
  for(let i=0;i<4;i++){
   const x=(i-1.5)*.022,y=p=='nafouk'?-.313:-.078;
   k.mat('kost').h('#96826e',[[x,y,.019],[x*1.44,y-.066,.041],[x*1.78,y-.119,.097],[x*1.44,y-.097,.132]],.01,.001,0,0,5,4);
  }
 }
 if(p=='pes'&&d=='hlava'){
  oci(k,.049,.043,.115,.029);
  for(const j of s){
   trn(k.mat('kost'),kost,[j*.04,.013,.235],[j*.033,-.109,.206],.016);
   k.mat('kuze').h(krev,[[j*.057,-.012,.095],[j*.051,-.047,.18],[j*.017,-.057,.26]],.027,.007,0,0,6,4);
  }
 }
 if(p=='krysa'&&d=='hlava'){oci(k,.039,.025,.089,.022);tlama(k,0,-.043,.157,.041,.046,5)}
 if(p=='netopyr'&&d=='telo'){oci(k,.033,.156,.101,.027);tlama(k,0,.088,.106,.045,.062,6)}
 if(p=='vdova'&&d=='hlava'){
  tlama(k,0,.063,.089,.032,.066,6);
  k.mat('kov').t('#675947',.203,.006,[0,.145,-.143],0,6.283,.85,0,20);
  for(let i=-6;i<=6;i++){
   const a=i*.23,r=.33+.063*cos(i*3);
   trn(k,'#978165',[sin(a)*.153,.145+cos(a)*.153,-.15],[sin(a)*r,.145+cos(a)*r,-.19],.012);
  }
  for(const j of s)for(let i=0;i<5;i++){
   const x=j*(.067+.007*i);
   k.mat('latka').h('#17151c',[[x,.176,.069],[x*1.32,.014,.105],[x*1.52,-.126,.102],[x*2,-.25-.074*sin(i*4),.14]],.01,.002,0,0,6,3)
  }
 }
 if(p=='nafouk'&&d=='telo'){
  tlama(k,0,.386,.308,.112,.206,10);
  for(const j of s)for(let i=0;i<5;i++){
   const y=.58-i*.083;
   k.mat('kost').h(popel,[[j*.255,y,.077],[j*.219,y+.018,.228],[j*.142,y-.028,.326],[j*.085,y-.082,.365]],.022,.001,0,0,6,4)
  }
 }
}
