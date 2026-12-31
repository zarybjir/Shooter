// Hrobník: vlastní model hrdiny. Těžký kabát až pod kolena, plášť s hlínou v lemu, široký klobouk, který drží tvář ve stínu, rudý šátek přes bradu,
// lano se zvonkem přes rameno, lucerna u pasu. Díly přepisují D.hrob, zbraně zůstávají v zbrojnice.js. Počátky jsou v kloubech, končetiny míří po -Y, dopředu je +Z.
const{sin,cos,PI,abs,min,max,exp}=Math;let sem=77;const R=()=>(sem=(sem*16807)%2147483647)/2147483647,j=v=>(R()-.5)*v,cl=(x,a,b)=>x<a?a:x>b?b:x,hl=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const KAB='#4a4038',KAT='#352c27',KAL='#5d5044',PLA='#38322f',PLS='#4b443f',KUZ='#3d2a1e',KUT='#251a14',KUS='#6b4a33',RUD='#7d141c',RUT='#560c13',KOV='#5b5e64',MOS='#9a7440',PLE='#a08466',PLT='#7c6048',VOS='#4a423c',VOT='#2b2522',OBV='#b8ab92',KOS='#d9ccb0',HLI='#4d3b2c',LAN='#a89268';
// hodnota z tabulky [y, …] mezi řádky
const tab=(T,y)=>{let i=0;while(i<T.length-2&&y>T[i+1][0])i++;const a=T[i],b=T[i+1],t=cl((y-a[0])/(b[0]-a[0]),0,1),q=t*t*(3-2*t);return a.map((x,k)=>x+(b[k]-x)*q)};
// ostré záhyby látky: hřebeny a měkká údolí, řasí se od stažených míst
const zah=(a,v,n,s=0)=>{const q=sin(a*n+s+1.7*sin(v*2.3+s))*.5+.5;return q**1.8-.35+.32*sin(a*(n*.53)+s*2.1+v*3.1)};
// ---------- trup ----------
const TR=[[-.16,.178,.15],[-.05,.158,.132],[.03,.152,.126],[.14,.174,.138],[.26,.2,.146],[.35,.212,.138],[.41,.176,.118],[.46,.108,.09],[.5,.082,.08]];
// bod na povrchu kabátu: a úhel (0 = dopředu), y výška, o odsazení
const tel=(a,y,o=0)=>{const[,w,d]=tab(TR,y),s=sin(a),c=cos(a),e=1.18,x=Math.sign(s)*abs(s)**(1/e)*(w+o),z=Math.sign(c)*abs(c)**(1/e)*(d+o)*(c<0?1.02:1);return[x,y,z-.004]};
const telZ=(a,y,o=0)=>{const sev=hl(.28,.02,y)*(1-hl(-.02,-.16,y)*.3);return tel(a,y,o+.0085*zah(a,y*7,9,1.3)*sev+.006*zah(a+y*2.2,y*3,5,.4)*(1-sev))};
// řemen nebo lano po povrchu mezi body [a,y]
const poTele=(k,c,b,r,o,m='kuze',ploch=0)=>{k.mat(m);const n=26,P=[];for(let i=0;i<=n;i++){const t=i/n*(b.length-1),q=min(b.length-2,t|0),u=t-q,A=b[q],B=b[q+1];P.push(tel(A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u,o))}if(!ploch){k.h(c,P,r,r,0,0,n,6);return P}
 k.pl(c,(u,v)=>{const t=u*n,q=min(n-1,t|0),f=t-q,p=P[q],w=P[q+1],y=(v-.5)*2*r,b=1-(2*v-1)**4;return[p[0]+(w[0]-p[0])*f+Math.sign(p[0])*.004*b,p[1]+(w[1]-p[1])*f+y,p[2]+(w[2]-p[2])*f+(p[2]>0?1:-1)*.007*b]},n,4);return P};
// tři prameny, na lehkém modelu stačí dva
const provaz=(k,c,P,r,z=9)=>{k.mat('latka');const n=P.length-1,m=k.hu>.8?3:2;for(let q=0;q<m;q++)k.h(c,P.map((p,i)=>{const a=i/n*z*2*PI+q*2.094;return[p[0]+cos(a)*r*.55,p[1]+sin(a)*r*.55,p[2]+cos(a+1)*r*.3]}),r*.62,r*.62,0,0,Math.round(Math.max(14,n*(k.hu>.8?3:1.4))),4)};
const zvonek=(k,x,y,z,s=1,rx=0)=>{k.mat('kov');k.o('#c09a58',[[.004,.0],[.012,-.002],[.017,-.014],[.019,-.032],[.026,-.046],[.029,-.05],[.026,-.052]].map(([a,b])=>[a*s,b*s]),[x,y,z],[rx,0,0],1,.95,0,18);k.t('#8a6c3c',.008*s,.0022*s,[x,y+.006*s,z],0,6.283,.9,0,10);k.b('#3a3026',[x,y-.05*s,z],[.007*s,.008*s,.007*s],0,.8,0,3)};
const knof=(k,p,r=.0095)=>{k.mat('kov');k.c(MOS,r,r*1.08,.005,p,[PI/2,0,0],.92,0,9);k.t('#c79a55',r*.72,.0011,[p[0],p[1],p[2]+.0028],0,6.283,.92,0,10)};
const steh=(k,a,b,n,c='#8d7d66')=>{k.mat('latka');for(let i=0;i<n;i++){const t=(i+.3)/n,u=(i+.75)/n,f=q=>a.map((x,m)=>x+(b[m]-x)*q);k.h(c,[f(t),f(u)],.0016,.0016,0,0,2,3)}};
const svicka=(k,x,y,z,h,s=1)=>{k.mat('kost');k.c('#d8caa8',.0125*s,.0135*s,h,[x,y,z],0,0,.03,10);for(let i=0;i<4;i++){const a=i*1.7+x*40;k.h('#e4d8ba',[[x+cos(a)*.0125*s,y+h*.45,z+sin(a)*.0125*s],[x+cos(a)*.0145*s,y+h*(.2-.1*(i%3)),z+sin(a)*.0145*s]],.0035*s,.005*s,0,.03,3,4)}k.c('#17110d',.0014,.0018,.012,[x,y+h*.5+.005,z],[.2,0,.15],0,0,4)};
// ---------- klobouk ----------
// Krempa je prosezená, vpředu stažená přes oči a vzadu zvednutá; na okraji má natržení.
const krem=(u,v,o=0)=>{const a=u*2*PI,r0=.104+.2*v*(1+.07*sin(a*2+.6)+.05*sin(a*3+2)),natr=v>.86?.02*max(0,sin(a*7+1.3))**9+.028*max(0,sin(a*3.5+.4))**24:0,r=r0-natr;return[sin(a)*r*1.05,-.006+(.046*sin(a)**2-.066*max(0,cos(a))**1.5+.022*max(0,-cos(a)))*v**1.7+.011*sin(a*5+.7)*v**2+.006*sin(a*11)*v**3+o,cos(a)*r*1.0+.006]};
function klob(k){k.mat('latka');const c='#2e2724',l='#4c423a';
 k.pl(c,(u,v)=>krem(u,v,.0045),64,9);k.pl('#1f1a18',(u,v)=>krem(1-u,v,-.0045),64,7);
 k.mat('latka').h(l,Array.from({length:65},(_,i)=>krem(i/64,1,0)),.0052,.0052,0,0,72,5);
 // hlava klobouku: promáčklá shora, pomačkaná po stranách
 k.pl(c,(u,v)=>{const a=u*2*PI,h=v*.2,q=tab([[0,.113],[.04,.115],[.09,.107],[.14,.1],[.175,.09],[.19,.066],[.196,.03],[.2,.002]],h),pr=hl(.13,.2,h),x=sin(a),z=cos(a),st=1-.13*hl(.05,.16,h)*max(0,sin(a*1+PI/2))**6;return[x*q[1]*(1-.1*pr)*1.0+.006*sin(h*40+a*2)*hl(.02,.08,h),h-.05*pr*exp(-((x*q[1]/.034)**2))+.008*sin(a*3+1)*pr,z*q[1]*1.1*st-.018*hl(.05,.2,h)+.004*sin(a*5+h*30)]},40,18);
 k.mat('latka');steh(k,[.07,.13,.087],[.104,.055,.055],5,'#a2917a');steh(k,[.074,.075,.098],[.104,.11,.046],4,'#a2917a');
 // stuha z provázku, hřebíky z rakví a vosk
 for(let q=0;q<3;q++)provaz(k,LAN,Array.from({length:25},(_,i)=>{const a=i/24*6.283;return[sin(a)*.119,.012+q*.0125+.004*sin(a*3+q),cos(a)*.127-.002]}),.0062,16);
 k.mat('kov');for(const[a,h,n]of[[.55,.07,.3],[.68,.074,.1],[.82,.07,-.12]]){const x=sin(a)*.126,z=cos(a)*.133;k.c('#7a6a58',.0022,.0014,.075,[x,.03,z],[-.1,a,n],.85,0,4);k.c('#8f8070',.0055,.005,.003,[x-sin(n)*.037,.03+.0375,z],[0,0,n],.85,0,7)}
 zvonek(k,-.112,.008,.072,.62,.1);k.mat('latka');k.h(LAN,[[-.108,.022,.066],[-.113,.016,.072],[-.112,.012,.072]],.0016,.0016,0,0,4,4)}
// ---------- hlava ----------
// Vyzáblá tvář: silné obočí, zlomený nos, propadlé líce. Tvar je jedna plocha, vousy a vlasy jsou prameny.
function tvar(u,v){const w0=2*u-1,a=Math.sign(w0)*abs(w0)**1.45*PI,y=-.012+.262*v,q=tab([[-.012,.03,.052,.03],[.01,.05,.076,.052],[.04,.064,.086,.074],[.075,.0745,.089,.088],[.11,.08,.09,.096],[.145,.082,.089,.1],[.18,.081,.087,.1],[.215,.07,.074,.088],[.238,.046,.05,.058],[.25,.003,.012,.01]],y),[,w,p,z]=q,s=sin(a),c=cos(a),x=s*w,e=y,ax=abs(x);
 let zz=c>0?c**.82*p:c*z;if(c>0){const g=(m,sx,sy,x0,y0)=>m*exp(-(((ax-x0)/sx)**2+((e-y0)/sy)**2)),n=(m,sx,sy,y0)=>m*exp(-((x/sx)**2+((e-y0)/sy)**2));
  zz+=g(.0135,.026,.009,.03,.157);// nadočnicový oblouk
  zz-=g(.0215,.0165,.012,.031,.138);// očnice
  zz+=g(.0125,.019,.014,.05,.108);// lícní kost
  zz-=g(.0165,.017,.022,.046,.072);// propadlá líc
  zz+=n(.014,.011,.022,.136)+n(.02,.012,.02,.114)+n(.024,.0145,.0125,.1);// hřbet a špička nosu
  zz-=n(.007,.006,.006,.146);zz+=n(.01,.026,.008,.078)+n(.008,.022,.006,.066)-n(.0065,.024,.0035,.0725);// rty
  zz+=n(.014,.022,.014,.038);zz-=n(.006,.03,.007,.054)}
 return[x*(1+(c>0?.0:.02)),y,zz-.002]}
function hlava(k){k.mat('kuze');k.znak=9;k.c(PLT,.046,.056,.13,[0,-.01,-.012],[.12,0,0],0,0,14);for(const s of[-1,1])k.h(PLT,[[s*.044,.05,-.03],[s*.03,.0,.012],[s*.012,-.045,.04]],.009,.007,0,0,6,6);
 k.pl(PLE,tvar,58,44);
 for(const s of[-1,1]){// přivřené oči hluboko pod obočím, vaky pod očima, uši
  k.b('#a89c88',[s*.031,.1365,.072],[.0118,.0082,.0105],0,0,0,6);k.b('#15100c',[s*.0298,.1362,.0808],[.0052,.005,.0028],0,0,0,5);k.b('#e8dcc0',[s*.0285+.0012,.1378,.0831],[.0011,.0011,.0008],0,0,.6,2);
  k.pl(PLT,(u,v)=>{const x=.0165+u*.029,b=sin(u*PI);return[s*x,.1475-.0095*v*b-.001*u,.0835+.0065*b-.0045*u+.0025*sin(v*PI)]},10,5);k.h(PLT,[[s*.0175,.1335,.0835],[s*.031,.1285,.0852],[s*.0445,.1325,.076]],.0038,.003,0,0,8,6);k.h('#5c4433',[[s*.019,.1245,.0885],[s*.033,.1185,.0868],[s*.046,.1245,.077]],.0032,.0016,0,0,7,5);
  k.h(PLE,[[s*.006,.154,.0985],[s*.022,.1605,.1],[s*.042,.1585,.0905],[s*.056,.148,.074]],.0085,.0055,0,0,9,7);k.h('#6b4f3b',[[s*.0045,.166,.0985],[s*.006,.152,.1]],.0017,.0012,0,0,4,4);
  k.mat('srst');for(let i=0;i<8;i++){const t=i/7,x=.0095+t*.043;k.h(i%4==0?VOS:VOT,[[s*x,.1555+.0055*sin(t*3)-.003*t,.1055-.023*t*t],[s*(x+.006),.1605+.004*sin(t*3)-.005*t,.107-.026*t*t],[s*(x+.0125),.1605-.0075*t,.102-.028*t*t]],.0042,.002,0,0,3,4)}k.mat('kuze');
  k.pl(PLT,(u,v)=>{const a=-1.2+u*4.4,r=.6+.4*v;return[s*(.081+.012*v+.004*sin(a)),.128+.028*sin(a)*r+.002,-.012+.017*cos(a)*r]},9,3);k.b(PLT,[s*.0845,.126,-.01],[.006,.02,.012],0,0,0,4)}
 k.h('#c79c80',[[.052,.176,.082],[.047,.15,.09],[.05,.112,.092],[.044,.09,.082]],.0024,.0016,0,0,9,4);
 k.b('#1c0f0c',[0,.0722,.0915],[.0165,.0016,.006],0,0,0,3);for(const s of[-1,1])k.b('#33211a',[s*.0062,.0945,.1145],[.0034,.0022,.005],0,0,0,3);
 k.znak=0;
 // vous: tmavý základ a přes něj husté tenké prameny, u brady prošedivělé
 k.mat('srst');k.pl('#1d1815',(u,v)=>{const t=2*u-1,a=t*1.3,l=.05+.075*(1-t*t);return[sin(a)*(.07-.014*v)*(1-.35*v*v),.074+.02*abs(t)**1.6-l*v,.012+cos(a)*(.071+.006*sin(v*2))-.012*v*v]},20,8);
 for(const s of[-1,1])for(let i=0;i<9;i++){const t=i/8;k.h(i%5==2?'#6d6358':i%2?VOT:VOS,[[s*(.002+.009*t),.0865-.0035*t,.108-.002*t],[s*(.018+.016*t),.081-.004*t,.1045-.006*t],[s*(.034+.018*t),.06-.02*t+j(.008),.088-.012*t]],.0058,.0022,0,0,4,4)}
 for(let r=0;r<4;r++)for(let i=0;i<17;i++){const t=(i/16-.5)*2+j(.05),a=t*1.28,rr=.068+.004*r,y0=.07+.02*abs(t)**1.5-.013*r,d=.05+.062*(1-t*t)+j(.03),x=sin(a)*rr;k.h((i*3+r)%11==0?'#6d6358':(i+r)%3==0?VOS:VOT,[[x,y0,.014+cos(a)*(.07+.003*r)],[x*1.02+j(.01),y0-d*.5,.018+cos(a)*(.073+.003*r)+.004],[x*.62+j(.016),y0-d,.012+cos(a)*.07+j(.014)]],.0085,.0022,0,0,4,4)}
 // vlasy pod kloboukem do týla
 k.pl('#1d1815',(u,v)=>{const a=1.3+u*3.68,q=.084+.012*v;return[sin(a)*q,.2-.16*v,cos(a)*q*1.04-.002]},20,5);for(let r=0;r<2;r++)for(let i=0;i<20;i++){const a=1.3+i/19*3.68+j(.05),l=.16+.035*r+j(.06),q=.0885+.006*r;k.h(i%7==0?'#7d7266':i%3?VOT:VOS,[[sin(a)*q*.96,.205,cos(a)*q*1.02],[sin(a+j(.06))*q*1.07,.12,cos(a)*q*1.1],[sin(a+j(.12))*q*1.04,.2-l,cos(a)*q*1.02-.006+j(.01)]],.0125,.0028,0,0,4,4)}
 // rudý šátek: tři ovinutí přes bradu a krk
 k.mat('latka');for(const[y,r,h,c,n]of[[-.032,.112,.05,RUT,1],[.0,.104,.044,RUD,2.2],[.022,.094,.034,RUT,4]])k.pl(c,(u,v)=>{const a=u*2*PI,b=(v-.5)*2,q=r*(1+.05*(1-b*b))+.0055*sin(a*5+n*3+b*2)+.004*sin(a*13+n)+(b<-.6?.004:0);return[sin(a)*q*1.02,y+b*h*.5+.012*cos(a+n*.4)*-1+.006*sin(a*3+n),cos(a)*q*.98-.004]},48,7)}
// volný konec šátku za krkem, pohání ho pružina látky
function vlas(k){k.mat('latka');for(const[x,l,w,c,f]of[[.03,.62,.085,RUD,0],[-.035,.47,.07,RUT,2]])k.pl(c,(u,v)=>{const s=(u-.5)*2,V=v*(1-.1*max(0,sin(u*9+f))**4);return[x+s*w*(.55+.5*v)*.5+.03*sin(v*5+f),-.15-l*V,-.085-.09*sin(v*1.7)-.012*sin(s*4+v*7+f)-.03*v]},9,16)}
// ---------- trup a kabát ----------
function trup(k){k.mat('latka');k.pl(KAB,(u,v)=>telZ((u-.5)*2*PI,-.16+.63*v),64,26);
 // přední klopa přes hrudník, dvě řady knoflíků, prošitý okraj
 const kl=(u,v)=>{const y=.33-v*.49,a0=-.42-.1*v,a1=.62-.28*(1-v)**2;return telZ(a0+(a1-a0)*u,y,.0135+.004*sin(u*PI))};k.pl(KAL,kl,16,18);k.h(KAT,Array.from({length:15},(_,i)=>kl(1,i/14)),.0055,.0055,0,0,22,5);k.h(KAT,Array.from({length:15},(_,i)=>kl(0,i/14)),.005,.005,0,0,22,5);k.h(KAT,Array.from({length:12},(_,i)=>kl(i/11,1)),.0055,.0055,0,0,14,5);
 for(let i=0;i<5;i++)for(const u of[.17,.8]){const p=kl(u,.14+i*.185);knof(k,[p[0],p[1],p[2]+.004],.0105)}
 // široké límce klop
 k.mat('latka');for(const s of[-1,1]){const f=(u,v)=>{const y=.445-v*.24,a=s*(.12+.1*v+u*(.62-.36*v)*(1-v*.15));const p=tel(a,y,.022+.013*sin(u*PI)*(1-v)+.004*u);return p};k.pl(KAT,(u,v)=>f(s>0?u:1-u,v),9,10);k.h('#5a4c40',Array.from({length:12},(_,i)=>f(1,i/11)),.0034,.0034,0,0,14,4)}
 // stojací límec, vzadu vyšší
 for(const[o,c,q]of[[0,KAB,0],[-.009,KAT,1]])k.pl(c,(u0,v)=>{const u=q?1-u0:u0,a=.62+u*5.04,b=cos(a),r=.098+.034*v+o+.006*sin(a*4)*v;return[sin(a)*r*1.12,.425+(.1-.045*max(0,b)+.02*max(0,-b))*v,cos(a)*r*.98-.012-.012*v]},30,6);
 // lano přes rameno se zvonkem: pět závitů napříč hrudí
 for(let q=0;q<4;q++){const o=.03+.006*(q%2),d=q*.021,P=[];for(let i=0;i<=30;i++){const t=i/30*2*PI,s=sin(t),c=cos(t),y=.17+.2*(-s*.78+.0)-d+.03,a=t;P.push(tel(a,cl(y+.03*c,-.06,.42),o+.004*sin(i*2.1+q)))}provaz(k,q%2?LAN:'#8f7b56',P,.0105,20)}
 zvonek(k,.146,-.035,.118,1.15,.12);k.mat('latka').h(LAN,[[.13,.03,.13],[.142,.0,.13],[.146,-.028,.12]],.004,.003,0,0,6,5);
 // řemen s náboji a svíčkami opačným směrem
 poTele(k,KUZ,[[-2.6,.3],[-1.2,.33],[-.55,.27],[.05,.17],[.6,.07],[1.3,.0],[2.2,-.02]],.021,.02,'kuze',1);for(let i=0;i<6;i++){const p=tel(-.62+i*.17,.285-i*.034,.033);k.mat('kuze').t(KUT,.0145,.0035,[p[0],p[1]-.004,p[2]],[PI/2,0,0],6.283,0,0,10);k.mat('kov').c('#a97c3e',.0108,.0108,.05,[p[0],p[1]+.004,p[2]],[-.08,0,.06],.92,0,10);k.c('#7d2a1c',.0104,.0098,.012,[p[0]-.002,p[1]+.034,p[2]-.003],[-.08,0,.06],.1,0,10)}
 // záplata, stehy a hlína
 k.mat('latka').pl('#66574a',(u,v)=>telZ(-1.05-u*.5,.1-v*.12,.0075),6,6);const p1=telZ(-1.05,.1,.011),p2=telZ(-1.55,.1,.011),p3=telZ(-1.55,-.02,.011),p4=telZ(-1.05,-.02,.011);steh(k,p1,p2,6);steh(k,p2,p3,6);steh(k,p3,p4,6);steh(k,p4,p1,6)}
// ---------- plášť přes ramena ----------
function cape(k){k.mat('latka');
 // dvě vrstvy s hlubokým řasením; přes pravou ruku je kratší, aby nepřekážel zbrani
 const v1=(dl,ro,o,s,tr)=>(u,v)=>{const a=.5+u*5.28,r=ro+.175*v**.5+.02*v,pr=sin(a)<0?.8:1,z=zah(a,v*1.6,11,s)*.026*v**.8,L=dl*pr*(1-tr*max(0,sin(a*6.3+s))**5-.07*max(0,sin(a*17+s))**3);return[sin(a)*(r+z)*1.17,.075-L*v**1.25+.022*(1-v)*abs(sin(a)),cos(a)*(r+z)*.83+.012+o*cos(a)]};
 const A=v1(.45,.1,0,.7,.14),B=v1(.27,.094,.006,2.3,.05);
 k.pl(PLA,A,84,13);k.pl('#1d1918',(u,v)=>{const p=A(1-u,v);return[p[0]*.965,p[1]-.002,p[2]*.965]},56,6);k.pl(PLS,B,84,9);k.h('#5e5348',Array.from({length:85},(_,i)=>B(i/84,1)),.0036,.0036,0,0,96,4);
 // spona: řetízek mezi dvěma kotouči s klíčem
 k.mat('kov');for(const s of[-1,1]){k.c(MOS,.021,.023,.007,[s*.066,.022,.106],[PI/2-.2,0,0],.92,0,16);k.t('#c79a55',.0145,.0018,[s*.066,.0215,.1105],[-.2,0,0],6.283,.92,0,14);k.b('#3a2f22',[s*.066,.0215,.111],[.006,.006,.003],0,.8,0,3)}
 for(let i=0;i<9;i++){const t=i/8,x=-.045+t*.09;k.t('#8a7a5c',.0062,.0018,[x,.014-.017*sin(t*PI),.114+.004*sin(t*PI)],[0,i%2?1.2:.1,.4],6.283,.9,0,7)}}
// ---------- ruce ----------
const rk=(k,c,l,r0,r1,s,n=5)=>k.pl(c,(u,v)=>{const a=u*2*PI,y=-.07+(l+.075)*v,q=cl(y/l,0,1),r=(r0+(r1-r0)*q)*(y<0?Math.sqrt(max(0,1-(y/.075)**2)):1)+.0075*zah(a+q*2.4,q*5,n,s)*hl(-.02,.05,y)+.005*sin(q*19+a+s)*q;return[sin(a)*r,-y,cos(a)*r*.96]},28,16);
function ram(k){k.mat('latka');rk(k,KAB,.3,.079,.064,.6,4);k.pl(KAT,(u,v)=>{const a=-.9+u*1.8+PI,y=.2+v*.085,r=.071;return[sin(a)*r,-y,cos(a)*r]},8,4);steh(k,[-.055,-.2,-.047],[.055,-.2,-.047],6);
 // šátek uvázaný nad loktem
 k.t(RUT,.069,.0095,[0,-.13,0],[PI/2+.12,.1,0],6.283,0,0,18);k.t(RUD,.07,.008,[0,-.143,0],[PI/2-.08,.05,0],6.283,0,0,18)}
function pre(k){k.mat('latka');rk(k,KAB,.19,.066,.062,2.1,4);
 // široká ohrnutá manžeta se dvěma knoflíky
 for(const[o,c,f]of[[0,KAL,0],[-.007,KAT,1]])k.pl(c,(u0,v)=>{const u=f?1-u0:u0,a=u*2*PI,y=.108+v*.098,r=.0735+.013*v+o+.003*sin(a*3+v*4);return[sin(a)*r,-y,cos(a)*r*.96]},30,5);k.t(KAT,.0865,.0046,[0,-.206,0],[PI/2,0,0],6.283,0,0,24);k.t(KAT,.0735,.004,[0,-.108,0],[PI/2,0,0],6.283,0,0,24);for(const y of[.135,.175]){const a=2.2;knof(k,[0,0,0],.0001);k.mat('kov').c(MOS,.0085,.009,.006,[sin(a)*.083,-y,cos(a)*.08],[PI/2,a,0],.92,0,9);k.mat('latka')}
 // zápěstí omotané plátnem
 for(let i=0;i<5;i++)k.t(i%2?OBV:'#9d9079',.0405-.001*i,.0066,[0,-.215-i*.0115,0],[PI/2+.16*(i%2?1:-1),0,i],6.283,0,0,16)}
// pěst kolem násady: kloubky, články prstů, nehty; rukavice bez prstů a obvaz
function ruk(k){const v=1.14,P=(x,y,z)=>[x*v,y*v,z*v];k.mat('kuze').b(KUZ,P(-.012,-.04,.0),[.036*v,.05*v,.029*v],[0,.25,0],0,0,8);k.b(KUZ,P(.012,-.026,-.012),[.032*v,.036*v,.024*v],0,0,0,6);
 for(let i=0;i<4;i++){const y=-.009-i*.0215,q=i==3?.86:1,l=[1,1.06,1.03,.88][i];k.znak=0;k.mat('kuze').h(KUZ,[P(-.036,y+.002,-.006),P(-.0425,y,.014)],.0148*v*q,.0142*v*q,0,0,4,8);k.b(KUS,P(-.0425,y,.012),[.0125*v*q,.012*v*q,.0125*v*q],0,0,0,4);k.znak=9;k.h(PLE,[P(-.0425,y,.016),P(-.032,y-.001,.043*l),P(-.008,y-.0015,.055*l)],.0118*v*q,.0112*v*q,0,0,6,8);k.h(PLE,[P(-.008,y-.0015,.055*l),P(.017,y-.002,.051*l),P(.031,y-.002,.034)],.0112*v*q,.0088*v*q,0,0,6,8);k.b('#c9b194',P(.0325,y-.002,.0305),[.004*v,.0065*v*q,.006*v],[0,.6,0],0,0,3);for(const z of[[-.034,.041],[-.009,.0545]])k.h(PLT,[P(z[0]-.004,y+.009,z[1]*l+.0065),P(z[0],y,z[1]*l+.0105),P(z[0]-.004,y-.009,z[1]*l+.0065)],.0021*v,.0021*v,0,0,4,4)}
 k.znak=0;k.mat('kuze').h(KUZ,[P(.028,.006,-.01),P(.043,-.012,.012)],.0162*v,.0145*v,0,0,4,8);k.znak=9;k.mat('kuze').h(PLE,[P(.043,-.012,.012),P(.0395,-.031,.042),P(.017,-.047,.0655)],.0136*v,.0102*v,0,0,8,8);k.b('#c9b194',P(.0125,-.0495,.0705),[.0068*v,.005*v,.0052*v],[.4,0,0],0,0,3);
 k.znak=0;k.mat('latka');for(let i=0;i<3;i++)k.t(i%2?'#9d9079':OBV,.0375*v,.0048*v,P(-.004,-.0+i*-.011,-.002),[PI/2+.3,.35*(i-1),0],6.283,0,0,16);k.mat('kuze').t(KUT,.0365*v,.0055*v,P(0,.012,-.004),[PI/2,0,0],6.283,0,0,16);k.mat('kov').q(MOS,P(-.035,.012,.004),[.0035,.0075,.0085],0,.92)}
// ---------- pánev a opasek ----------
function pan(k){k.mat('latka');k.pl(KAT,(u,v)=>{const a=u*2*PI,y=.12-v*.3,r=tab([[-.18,.1],[-.1,.15],[-.02,.166],[.06,.158],[.12,.15]],y)[1]+.005*zah(a,y*6,8,2);return[sin(a)*r,y,cos(a)*r*.83]},40,10);
 const ob=(a,y,o=0)=>[sin(a)*(.17+o),y,cos(a)*(.143+o)];k.mat('kuze');k.pl(KUZ,(u,v)=>{const a=u*2*PI,b=(v-.5)*2;return ob(a,.045+b*.03+.004*sin(a*3),.006+.006*(1-b*b))},48,5);for(const y of[.071,.019])k.h(KUT,Array.from({length:41},(_,i)=>ob(i/40*6.283,y+.004*sin(i/40*18.85),.0095)),.0026,.0026,0,0,60,4);
 // přezka ve tvaru klíčové dírky
 k.mat('kov');k.q('#6d6a62',[0,.046,.158],[.045,.036,.0055],0,.92,0,.94);k.t(MOS,.03,.0055,[0,.046,.1645],0,6.283,.95,0,26);k.b('#120e0c',[0,.054,.165],[.0085,.0085,.003],0,.3,0,4);k.q('#120e0c',[0,.037,.165],[.0042,.013,.003],0,.3,0,.7);for(const x of[-1,1])for(const y of[-1,1])k.b('#c79a55',[x*.036,.046+y*.028,.164],[.0042,.0042,.003],0,.95,0,3);
 // brašny s chlopní, řemínkem a hlínou
 const bras=(a,y,w,h,t)=>{const p=ob(a,y,.034),r=[0,a,0],f=(x,Y,z)=>{const s=sin(a),c=cos(a);return[p[0]+x*c+z*s,p[1]+Y,p[2]-x*s+z*c]};k.mat('kuze');k.pl(KUS,(u,v)=>{const b=u*2*PI,q=1-.1*(2*v-1)**2;return f(cos(b)*w*(abs(cos(b))**-.35<9?abs(cos(b))**-.35:1)*q*.94,h*(1-2*v),sin(b)*t*q+.004*sin(v*9+b*3))},20,7);k.pl(KUT,(u,v)=>f((u-.5)*2*w*1.04*(1-.12*v*v),h*1.02-v*h*1.15*(1-.25*(2*u-1)**2),t*(.2+.98*sin(min(1,v*3)*PI/2))+.004),10,8);k.q(KUZ,f(0,-.004,t+.008),[w*.17,h*.62,.0035],r);k.mat('kov').q(MOS,f(0,-h*.12,t+.013),[w*.26,.0105,.003],r,.92);k.t('#c79a55',w*.2,.0022,f(0,-h*.12,t+.0165),r,6.283,.92,0,10)};
 bras(1.02,-.025,.04,.05,.026);bras(-1.1,-.02,.046,.055,.03);bras(2.25,-.01,.036,.042,.022);
 // hřebíky z rakví, kladívko, svazek klíčů a svíčky
 k.mat('kuze');for(let i=0;i<4;i++){const a=-.62+i*.075,p=ob(a,.03,.022);k.mat('kuze').t(KUT,.008,.0026,p,[PI/2,0,0],6.283,0,0,8);k.mat('kov').c('#8a7c6c',.0026,.0012,.085,[p[0],p[1]-.012,p[2]],[0,0,j(.12)],.85,0,5);k.c('#a29482',.0066,.006,.0036,[p[0],p[1]+.031,p[2]],0,.85,0,8)}
 {const p=ob(-1.75,-.02,.03);k.mat('drevo').h('#7a5a3c',[[p[0],p[1]+.07,p[2]],[p[0]-.006,p[1]-.05,p[2]],[p[0]-.01,p[1]-.17,p[2]-.004]],.0105,.012,0,0,8,8);k.mat('kov').q('#6c6f75',[p[0],p[1]+.078,p[2]+.004],[.016,.0165,.04],[0,.1,0],.9,0,.92);k.b('#83868c',[p[0],p[1]+.078,p[2]+.046],[.0165,.017,.006],0,.9,0,5)}
 {const p=ob(.62,-.005,.024);k.mat('kov').t('#8a8276',.021,.0026,[p[0],p[1]-.02,p[2]+.004],[0,.6,0],6.283,.9,0,18);for(let i=0;i<4;i++){const q=(i-1.5)*.2,x=p[0]+sin(q)*.02,y=p[1]-.041;k.h('#7d7468',[[x,y,p[2]+.006],[x+sin(q)*.05,y-.055,p[2]+.01]],.0025,.0025,.9,0,3,5);k.t('#7d7468',.0072,.0021,[x+.0,y+.004,p[2]+.006],[0,.4,0],6.283,.9,0,9);k.q('#7d7468',[x+sin(q)*.047+.005,y-.049,p[2]+.01],[.006,.006,.0018],0,.9)}}
 {const p=ob(1.62,.0,.03);svicka(k,p[0],p[1]-.03,p[2],.09);svicka(k,p[0]+.004,p[1]-.035,p[2]-.028,.07);k.mat('kuze').t(KUT,.026,.004,[p[0],p[1]-.022,p[2]-.013],[PI/2,0,0],6.283,0,0,14)}}
// ---------- nohy ----------
const nh=(k,c,l,T,s,n=5)=>k.pl(c,(u,v)=>{const a=u*2*PI,y=-.055+(l+.085)*v,r=tab(T,y)[1]+.009*zah(a+y*4,y*9,n,s)*hl(0,.08,y);return[sin(a)*r,-y,cos(a)*r*1.03]},28,20);
function ste(k){k.mat('latka');nh(k,'#3a332e',.46,[[-.055,.02],[-.02,.085],[.05,.099],[.18,.094],[.32,.08],[.43,.075],[.49,.068]],.4);k.mat('kuze');k.pl(KUS,(u,v)=>{const a=-1+u*2,y=.36+v*.13,r=.084+.006*sin(v*PI);return[sin(a)*r,-y,cos(a)*r*1.06]},9,7);k.mat('kuze').t(KUT,.084,.0055,[0,-.372,0],[PI/2+.05,0,0],6.283,0,0,20);steh(k,[-.06,-.38,.068],[-.058,-.47,.066],6);steh(k,[.06,-.38,.068],[.058,-.47,.066],6)}
function hol(k){k.mat('latka');nh(k,'#3a332e',.17,[[-.055,.02],[-.02,.068],[.04,.074],[.11,.08],[.17,.079],[.23,.07]],1.7);k.mat('kuze');
 // vysoká bota: shrnutá holeň, tkanička a řemeny
 k.pl(KUT,(u,v)=>{const a=u*2*PI,y=.125+v*.335,r=tab([[.12,.086],[.15,.08],[.22,.075],[.3,.065],[.38,.057],[.46,.055]],y)[1]+.005*sin(y*62+a*1.3)*hl(.44,.3,y)*hl(.13,.2,y)+.003*sin(a*3+y*20);return[sin(a)*r,-y,cos(a)*r*1.05]},30,20);k.pl(KUZ,(u,v)=>{const a=u*2*PI,y=.112+v*.05,r=.087+.007*sin(v*PI)-.004*v;return[sin(a)*r,-y-.007*sin(a*2+1),cos(a)*r*1.05]},28,5);
 for(let i=0;i<6;i++){const y=.2+i*.036,r=.0735-i*.0032;for(const s of[-1,1]){k.mat('kuze').h('#77604a',[[s*.017,-y,r*1.05],[0,-y-.015,r*1.05+.007],[-s*.017,-y-.03,r*1.03]],.0024,.0024,0,0,5,4);k.mat('kov').b(MOS,[s*.0185,-y,r*1.045],[.0034,.0034,.0025],0,.9,0,3)}}
 for(const[y,r]of[[.185,.0815],[.33,.0655]]){k.mat('kuze').t(KUZ,r,.0072,[0,-y,0],[PI/2+.04,0,0],6.283,0,0,22);k.mat('kov').q(MOS,[r*.72,-y,r*.76],[.0115,.0115,.003],[0,.78,0],.92);k.q(KUT,[r*.73,-y,r*.775],[.006,.006,.003],[0,.78,0],.2)}}
function bot(k){k.mat('kuze');const v=1.08,P=([x,y,z])=>[x*v,y*v,z*v];
 // nárt a špička jako jedna plocha, silná podrážka s podpatkem a cvočky, zaschlá hlína
 k.pl(KUT,(u,w)=>{const a=u*2*PI,z=-.075+w*.255,q=tab([[-.075,.012,.03],[-.055,.042,.075],[-.01,.05,.084],[.05,.05,.064],[.1,.054,.05],[.145,.047,.044],[.175,.026,.03],[.182,.002,.012]],z),y=sin(a)*.5+.5;return P([cos(a)*q[1]+.002*sin(z*70+a),-.066+q[2]*y+.0035*sin(z*85)*hl(.02,.08,z)*hl(.13,.09,z)*y,z])},24,24);
 const pod=(o,h,c)=>k.e(c,[[-.036,-.078],[.036,-.078],[.043,-.03],[.037,.03],[.052,.09],[.044,.15],[.0,.184],[-.044,.15],[-.052,.09],[-.037,.03],[-.043,-.03]].map(([x,z])=>[(x*(1+o))*v,z*(1+o*.4)*v]),h*v,[0,-.064*v,0],[PI/2,0,0]);pod(.06,.012,'#17110d');k.q('#17110d',P([0,-.083,-.05]),[.036*v,.011*v,.03*v]);k.h(KUS,Array.from({length:25},(_,i)=>{const a=i/24*6.283;return P([sin(a)*(.05-.004*cos(a)),-.0625,.05+cos(a)*.128])}),.0026,.0026,0,0,34,4);
 k.mat('kuze').t(KUZ,.052*v,.007*v,P([0,-.005,.008]),[PI/2-.75,0,0],6.283,0,0,18);k.mat('kov').q(MOS,P([.04,-.02,.047]),[.0035,.0105,.0105],[0,.3,0],.92);k.b('#6a6d73',P([0,-.052,.16]),[.043*v,.017*v,.022*v],0,.9,0,5);
 k.mat('hlina');for(let i=0;i<22;i++){const a=i*2.4,q=.005+R()*.009;k.r(HLI,P([sin(a)*.05,-.058+j(.022),.05+cos(a)*.12]),[q*1.5,q,q*1.3],[i,0,i],0,0,0,.45)}}
// ---------- šosy kabátu: pruhy s lemem, spodní díl je roztřepený a zablácený ----------
function cip(k){k.mat('latka');const f=(u,v,o=0)=>{const s=(u-.5)*2;return[s*(.138+.035*v),-.37*v,.026*(1-s*s)+.016*sin(s*5+1)*v+.01*sin(s*9+v*3)*v+o]};k.pl(KAB,f,12,9);k.pl(KAT,(u,v)=>f(1-u,v,-.007),6,5)}
function cip2(k){k.mat('latka');const f=(u,v,o=0)=>{const s=(u-.5)*2,t=1-.1*max(0,sin(u*13+1))**3-.13*max(0,sin(u*7+4))**8;return[s*(.173+.032*v),-.4*v*t,.026*(1-s*s)+.016*sin(s*5+1+v)+.018*sin(s*9+3+v*2)*(.6+.6*v)+o]};k.pl(KAB,f,16,11);k.pl(KAT,(u,v)=>f(1-u,v,-.007),8,6);k.h('#2c2420',Array.from({length:17},(_,i)=>f(i/16,1)),.0036,.0036,0,0,22,4);}
// ---------- lucerna: skutečné sklo v kleci, plamen dokreslí obraz.js ----------
function lamp(k){k.mat('kov');const c='#54504a';k.t(c,.04,.0034,[0,-.022,0],0,6.283,.85,0,22);k.o(c,[[.006,0],[.012,-.004],[.018,-.012],[.036,-.022],[.05,-.034],[.052,-.038],[.03,-.04]],[0,-.056,0],0,1,.85,0,16);for(let i=0;i<6;i++){const a=i*PI/3;k.q('#1b1613',[sin(a)*.021,-.07,cos(a)*.021],[.0028,.005,.002],[0,a,0],.3)}
 k.o(c,[[.05,0],[.054,-.004],[.054,-.012],[.044,-.018],[.04,-.032],[.03,-.036],[0,-.036]],[0,-.2,0],0,1,.85,0,16);for(let i=0;i<6;i++){const a=i*PI/3+.52;k.h('#6d665c',[[sin(a)*.047,-.094,cos(a)*.047],[sin(a)*.051,-.147,cos(a)*.051],[sin(a)*.05,-.2,cos(a)*.05]],.0033,.0033,.88,0,5,5)}for(const y of[-.122,-.172])k.t('#6d665c',.0505,.0024,[0,y,0],[PI/2,0,0],6.283,.88,0,20);
 k.mat('kost').c('#e6d8b4',.014,.0155,.045,[0,-.18,0],0,0,.25,10);k.b('#ffb14e',[0,-.143,0],[.0095,.024,.0095],0,0,1,5);k.b('#fff2cc',[0,-.15,0],[.0052,.0125,.0052],0,0,1,3)}
export const HROBNIK={pan,trup,cape,hlava,vlas,klob,ram,pre,ruk,ste,hol,bot,cip,cip2,lamp};
