import{odstin}from'./patina.js';import{klouby,palec,VOLNA,VR}from'./uchopy.js';
export const portret=new URLSearchParams(globalThis.location?.search).get('model')!=='classic';
// Hrobník: vlastní model hrdiny podle předlohy v dokumentace/hrobnik_predloha.jpg. Kožený kabát s krátkým pláštěm, bandalír s kolíky a náboji, stříbrný kříž,
// šedý plnovous, klobouk, lopata na zádech a havran na rameni. Díly přepisují D.hrob, zbraně zůstávají v zbrojnice.js. Počátky jsou v kloubech, končetiny míří po -Y, dopředu je +Z.
const{sin,cos,PI,abs,min,max,exp,floor}=Math;let sem=77;const R=()=>(sem=(sem*16807)%2147483647)/2147483647,j=v=>(R()-.5)*v,cl=(x,a,b)=>x<a?a:x>b?b:x,hl=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const KAB='#4c3626',KAT='#2a1e16',KAL='#5c432f',PLA='#4c3626',KUZ='#54391f',KUT='#2c1f16',KUS='#7a4f30',RUD=portret?'#862f29':'#59544b',RUT=portret?'#591e1c':'#454139',VES='#51483a',KAH='#403830',KLO='#4d3d2f',RUK='#5e4730',MOS='#a88150',STR='#b4b8c0',PLE='#a5826a',PLT='#836452',VOS='#857e73',VOT='#544e46',VOL='#38322d',OBV='#8f866f',HLI='#4d3b2c',LAN='#a89268';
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
const provaz=(k,c,P,r,z=9)=>{const l0=k.lt;k.lt='platno';k.mat('latka');const n=P.length-1,m=k.hu>.8?3:2;for(let q=0;q<m;q++)k.h(c,P.map((p,i)=>{const a=i/n*z*2*PI+q*2.094;return[p[0]+cos(a)*r*.55,p[1]+sin(a)*r*.55,p[2]+cos(a+1)*r*.3]}),r*.62,r*.62,0,0,Math.round(Math.max(14,n*(k.hu>.8?3:1.4))),4);k.lt=l0};
const zvonek=(k,x,y,z,s=1,rx=0)=>{k.mat('kov');k.o('#c09a58',[[.004,.0],[.012,-.002],[.017,-.014],[.019,-.032],[.026,-.046],[.029,-.05],[.026,-.052]].map(([a,b])=>[a*s,b*s]),[x,y,z],[rx,0,0],1,.95,0,18);k.t('#8a6c3c',.008*s,.0022*s,[x,y+.006*s,z],0,6.283,.9,0,10);k.b('#3a3026',[x,y-.05*s,z],[.007*s,.008*s,.007*s],0,.8,0,3)};
const knof=(k,p,r=.0095)=>{k.mat('kov');k.c(MOS,r,r*1.08,.005,p,[PI/2,0,0],.92,0,9);k.t('#c79a55',r*.72,.0011,[p[0],p[1],p[2]+.0028],0,6.283,.92,0,10)};
const steh=(k,a,b,n,c='#8d7d66')=>{k.mat('latka');for(let i=0;i<n;i++){const t=(i+.3)/n,u=(i+.75)/n,f=q=>a.map((x,m)=>x+(b[m]-x)*q);k.h(c,[f(t),f(u)],.0016,.0016,0,0,2,3)}};
const svicka=(k,x,y,z,h,s=1)=>{k.mat('kost');k.c('#d8caa8',.0125*s,.0135*s,h,[x,y,z],0,0,.03,10);for(let i=0;i<4;i++){const a=i*1.7+x*40;k.h('#e4d8ba',[[x+cos(a)*.0125*s,y+h*.45,z+sin(a)*.0125*s],[x+cos(a)*.0145*s,y+h*(.2-.1*(i%3)),z+sin(a)*.0145*s]],.0035*s,.005*s,0,.03,3,4)}k.c('#17110d',.0014,.0018,.012,[x,y+h*.5+.005,z],[.2,0,.15],0,0,4)};
// ---------- klobouk ----------
// Krempa je prosezená, vpředu stažená přes oči a vzadu zvednutá; na okraji má natržení.
const krem=(u,v,o=0)=>{const a=u*2*PI,r0=.104+.155*v*(1+.07*sin(a*2+.6)+.05*sin(a*3+2)),natr=v>.86?.016*max(0,sin(a*7+1.3))**9+.02*max(0,sin(a*3.5+.4))**24:0,r=r0-natr;return[sin(a)*r*1.08,-.006+(.034*sin(a)**2-.009*max(0,cos(a))**1.5+.004*max(0,-cos(a)))*v**1.7+.009*sin(a*5+.7)*v**2+.005*sin(a*11)*v**3+o,cos(a)*r*1.0+.006]};
function klob(k){k.lt='plst';k.mat('latka');const c=KLO;
 k.pl(c,(u,v)=>krem(u,v,.0045),64,9);k.pl('#33281f',(u,v)=>krem(1-u,v,-.0045),64,7);
 k.mat('latka').h('#5a4838',Array.from({length:65},(_,i)=>krem(i/64,1,0)),.0046,.0046,0,0,72,5);
 // hlava klobouku: podélný důlek a dva promáčknuté boky vpředu, pomačkaná
 k.pl(c,(u,v)=>{const a=u*2*PI,h=v*.215,q=tab([[0,.111],[.04,.113],[.09,.106],[.15,.1],[.187,.092],[.203,.068],[.211,.03],[.215,.002]],h),pr=hl(.13,.215,h),x=sin(a),z=cos(a),st=1-.2*hl(.07,.18,h)*max(0,z)**1.4*abs(x)**.7*1.3;return[x*q[1]*(1-.08*pr)*st+.007*sin(h*40+a*2)*hl(.02,.08,h),h-.046*pr*exp(-((x*q[1]/.032)**2))*(1-.35*z)+.007*sin(a*3+1)*pr,z*q[1]*1.12*st-.012*hl(.05,.2,h)+.005*sin(a*5+h*30)]},44,20);
 k.mat('latka');steh(k,[.075,.135,.083],[.106,.06,.055],5,'#a2917a');
 // kožený pásek s přezkou
 k.mat('kuze');k.pl(KUT,(u,v)=>{const a=u*2*PI,b=1-(2*v-1)**4;return[sin(a)*(.1135+.004*b),.008+.034*v+.004*sin(a*2+1),cos(a)*(.122+.004*b)-.001]},52,4);k.mat('kov');k.q('#8f7a58',[-.109,.026,.052],[.0028,.0145,.0125],[0,.42,0],.92);k.q(KUT,[-.111,.026,.0525],[.0024,.009,.008],[0,.42,0],.2)}
// ---------- hlava ----------
// Tvář starého muže: všechny vrásky, vaky a záhyby jsou posun povrchu, ne přidané tvary. Je nesouměrná, nos je zlomený.
const G2=(x,y,a,b)=>exp(-((x/a)**2+(y/b)**2)),sm3=(x,y,z)=>sin(x*61+y*17)*sin(y*53+z*23+1)*sin(z*67+x*29+2),nah=(x,y)=>sin(x*113+sin(y*91)*2)*sin(y*127+sin(x*83)*2);
// vzdálenost bodu od úsečky, pro rýhy
const rh=(x,y,ax,ay,bx,by,w)=>{const dx=bx-ax,dy=by-ay,t=cl(((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy),0,1),d=Math.hypot(x-ax-dx*t,y-ay-dy*t);return exp(-((d/w)**2))*(1-.6*abs(2*t-1)**3)};
const SIR=[[-.014,.03],[.004,.054],[.03,.0665],[.06,.0725],[.09,.0755],[.12,.0775],[.15,.0785],[.185,.078],[.215,.067]];
// Rysy tváře jsou zapsané ve vlastní míře; sem se převádí skutečná výška podle změřené předlohy: oči v polovině hlavy, dlouhý nos.
const VY=[[-.014,-.002],[.004,.031],[.0286,.0665],[.0594,.0895],[.070,.0985],[.092,.117],[.1155,.1355],[.1326,.1555],[.158,.18],[.185,.203],[.25,.25]],wy=y=>{let i=0;while(i<VY.length-2&&y>VY[i+1][0])i++;const a=VY[i],b=VY[i+1];return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0])},SX=1.13;
function tvar(u,v,out){const w0=2*u-1,a=Math.sign(w0)*abs(w0)**1.5*PI,y=-.014+.264*v,q=tab([[-.014,.03,.052,.034],[.004,.054,.078,.056],[.03,.0665,.086,.073],[.06,.0725,.0855,.086],[.09,.0755,.086,.094],[.12,.0775,.0865,.0985],[.15,.0785,.0875,.101],[.185,.078,.086,.1],[.215,.067,.074,.089],[.238,.045,.05,.06],[.25,.004,.012,.012]],y),[,w,p,z]=q,s=sin(a),c=cos(a),x=s*w,ax=abs(x),sg=Math.sign(x)||1;
 let zz=c>0?c**.8*p:c*z,ry=0;if(c>-.05){const X1=x,Y1=y;{const x=X1/SX,ax=abs(x),y=wy(Y1),k=hl(-.05,.3,c),e=y-.0025*sg*hl(.01,.05,ax),nx=x-.0022*hl(.135,.1,y);let d=0;
  // kost: obočí sražené ke kořeni nosu, očnice, lícní kosti, plné tváře, čelist
  if(portret)d+=.0032*G2(ax-.044,e-.088,.021,.029)-.003*G2(ax-.034,e-.16,.026,.008);
  d+=.0155*G2(ax-.03,e-.1565-.1*(ax-.03),.024,.0085)+.006*G2(x,e-.158,.016,.012);d-=.013*G2(ax-.0315,e-.1355,.0195,.0135)+.004*G2(ax-.017,e-.139,.008,.009);d+=.0065*G2(ax-.05,e-.108,.02,.0145);d+=.003*G2(ax-.047,e-.074,.019,.025);d+=.0085*G2(ax-.046,e-.016,.022,.018);d-=.0025*G2(ax-.066,e-.165,.016,.02);
  // nos: hřbet s hrbem, špička, křídla
  d+=.0165*G2(nx,y-.134,.0085,.018)+.0185*G2(nx-.0006,y-.117,.0102,.0125)+.0255*G2(nx,y-.0985,.0135,.0125)+.0085*G2(abs(nx)-.0135,y-.0935,.0062,.0065);d-=.006*G2(abs(nx)-.0215,y-.0935,.004,.008);d-=.0075*G2(nx,y-.0862,.013,.0032);
  // ústa a brada
  d+=.0085*G2(x,y-.0745,.024,.006)+.0075*G2(x,y-.0605,.02,.0052)-.0085*rh(x,y,-.022,.0665,.022,.0672,.0022)-.005*G2(ax-.0245,y-.066,.004,.005);d+=.013*G2(x,y-.031,.019,.0125)-.0055*G2(x,y-.049,.022,.0045);
  // rýhy: od nosu k ústům, vaky pod očima, vějířky, čelo, svislé vrásky mezi obočím, koutky
  const R1=(...q)=>{const h=rh(ax,e,...q);ry=Math.max(ry,h*(q[5]||1));return h};
  d-=.0040*R1(.0195,.0935,.0345,.054,.0028)-.0042*rh(ax,e,.0245,.097,.041,.058,.006);d+=.0022*G2(ax-.0315,e-.1215,.0145,.0052);d-=.0019*R1(.0165,.1245,.031,.1165,.0019)+.0019*R1(.031,.1165,.047,.122,.0019);d-=.0008*R1(.02,.1155,.034,.1085,.0016);d-=.002*R1(.036,.1085,.05,.104,.0015);
  for(const[b,f]of[[.143,.151],[.137,.136],[.131,.121]])d-=.0014*R1(.0475,b,.0655,f,.0015);for(let i=0;i<4;i++){const yy=.176+i*.0088+.0022*sin(x*70+i*2)+.0016*sin(x*150+i);d-=.0011*exp(-(((y-yy)/.0016)**2))*hl(.062,.03,ax);ry=Math.max(ry,.4*exp(-(((y-yy)/.0016)**2))*hl(.062,.03,ax))}
  d-=.0052*R1(.0062,.1465,.0085,.168,.0021);d-=.003*R1(.0245,.0655,.0315,.0455,.002);
  // drobná nerovnost pleti
  d+=.00085*nah(x*1.0,y)+.0011*sm3(x,y,zz);zz+=d*k}}
 if(out){out[0]=ry;out[1]=c}return[x*(1+.02*sm3(x+.1,y,zz)),y,zz-.002]}
// odstín pleti po bodech: zarudlý nos a líce, tmavé očnice, strniště, špína v rýhách, stařecké skvrny
const mix3=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t),O2=[0,0],plet=(u,v,p)=>{tvar(u,v,O2);const x=p[0]/SX,y=wy(p[1]),ax=abs(x);let c=[.71,.535,.43];c=mix3(c,[.72,.40,.33],.62*G2(x,y-.1,.017,.02)+.42*G2(ax-.047,y-.103,.02,.017)+.35*G2(ax-.08,y-.12,.02,.03));c=mix3(c,[.36,.25,.225],.34*G2(ax-.031,y-.137,.0195,.0135)+.35*G2(ax-.031,y-.118,.016,.006));c=mix3(c,[.33,.285,.25],.55*hl(.1,.06,y)*hl(.0,.03,ax+hl(.08,.05,y)*.03));c=mix3(c,[.50,.30,.26],.7*G2(x,y-.0665,.02,.0085));const sk=hl(.35,.75,nah(x*.55+.3,y*.5)*.5+.5);c=mix3(c,[.42,.29,.2],sk*.14);c=mix3(c,[.27,.18,.14],O2[0]*.6);c=mix3(c,[.27,.21,.16],.35*hl(.55,.85,nah(x*.24+2,y*.22+1)*.5+.5));const sp=hl(.15,.75,nah(x*.17+5,y*.2+.4)*.5+.5)*hl(-.02,.03,abs(x-.03)-.012+abs(y-.1)*.3);c=mix3(c,[.24,.18,.135],sp*.42);return portret?odstin(...p,c):c};plet.bod=1;
// bod tváře nad místem x, y (obrácené tvar)
const naTvari=(x,y)=>{const w=tab(SIR,y)[1],a=Math.asin(cl(x/w,-.98,.98));return[.5+.5*Math.sign(a)*(abs(a)/PI)**(1/1.5),(y+.014)/.264]};
// Oko: koule zapuštěná v očnici, víčka jsou jedna plocha s tváří. u jde kolem štěrbiny, v od okraje víčka ven; horní víčko kryje vršek duhovky.
const OKO={R:.0118,sx:.8,Z:.0648,w:.0134,h:.0034,d:.0041};
function oci_(k){for(const s of[-1,1]){const{R:Rr,sx,w,h,d}=OKO,X=s*.0357,Y=.1158+(s>0?.0007:-.0004),Z=OKO.Z,ko=(x,y,q)=>Z+Math.sqrt(Math.max(0,q*q-(x*sx)**2-y*y));
 const kul=(u,v)=>{const x=(u-.5)*2*w*1.12,y=(v-.5)*.022;return[X+x,Y-y,ko(x,y,Rr)]},po=[s*.0004,-.0004];
 const bar=(u,v,p)=>{const x=p[0]-X-po[0],y=p[1]-Y-po[1],q=Math.hypot(x,y)/.0056,a=Math.atan2(y,x),st=.42+.58*hl(h+.0004,-.0015,p[1]-Y);if(q<.4)return[.018,.015,.013];if(q<1)return(q>.88?[.10,.09,.08]:mix3([.33,.35,.32],[.44,.37,.25],hl(.75,.45,q)).map(c=>c*(.78+.3*sin(a*17)*sin(a*7+1)))).map(c=>c*st);return mix3([.50,.445,.385],[.46,.25,.2],hl(.55,1,abs(p[0]-X)/w)*.65).map(c=>c*st)};bar.bod=1;k.znak=0;k.mat('kost');k.pl(bar,kul,30,22);
 k.b('#cfc8ba',[X-.0017,Y+.0012,ko(-.0017,.0012,Rr)+.0002],[.0007,.0006,.0003],0,0,.4,2);
 k.znak=9;k.mat('kuze');
 const vic=(u,v0)=>{const v=v0**1.5,a=u*2*PI,ca=cos(a),sa=sin(a),ya=sa>0?h*sa**.8*(1-.18*ca*s):-d*abs(sa)**1.1*(1+.15*ca*s),xi=w*ca,yi=ya+.0013*ca*s,xo=.0265*ca,yo=sa>0?.0135*sa:.0175*sa,x=xi+(xo-xi)*v,y=yi+(yo-yi)*v,t=.0001+.0016*hl(0,.05,v),zl=ko(x,y,Rr+t),[tu,tv]=naTvari(X+x,Y+y),zf=tvar(tu,tv)[2],e=.0016,m=(zl-zf)/e,z=zf+e*(m>12?m:Math.log(1+Math.exp(m)))*(1-hl(.72,1,v)),kr=sa>0?.0014*exp(-(((v-.36)/.075)**2))*sa:.0010*exp(-(((v-.42)/.09)**2))*-sa;return[X+x,Y+y,z-kr+.0007-.0014*hl(.8,1,v)]};
 const q=(u,v,p)=>{const[tu,tv]=naTvari(p[0],p[1]);return mix3(plet(tu,tv,p),[.40,.235,.20],.7*(1-hl(.05,.3,v**1.5)))};q.bod=1;k.pl(q,(u,v)=>vic(1-u,v),44,15);
 if(k.vl){k.znak=0;k.mat('srst');for(let i=0;i<20;i++){const u=.03+.44*i/19,p=vic(u,.12),ca=cos(u*2*PI);k.vl(VOT,[p,[p[0]+ca*.002,p[1]-.0009,p[2]+.0028],[p[0]+ca*.0036,p[1]-.0002,p[2]+.0046]],.0007,.0003,2)}k.mat('kuze');k.znak=9}}}
function vousy(k){
 // vous: tmavý základ a přes něj husté tenké prameny, u brady prošedivělé
 k.mat('srst');k.pl('#1d1815',(u,v)=>{const t=2*u-1,a=t*1.3,l=.05+.075*(1-t*t);return[sin(a)*(.07-.014*v)*(1-.35*v*v),.074+.02*abs(t)**1.6-l*v,.012+cos(a)*(.071+.006*sin(v*2))-.012*v*v]},20,8);
 for(const s of[-1,1])for(let i=0;i<9;i++){const t=i/8;k.h(i%5==2?'#6d6358':i%2?VOT:VOS,[[s*(.002+.009*t),.0865-.0035*t,.108-.002*t],[s*(.018+.016*t),.081-.004*t,.1045-.006*t],[s*(.034+.018*t),.06-.02*t+j(.008),.088-.012*t]],.0058,.0022,0,0,4,4)}
 for(let r=0;r<4;r++)for(let i=0;i<17;i++){const t=(i/16-.5)*2+j(.05),a=t*1.28,rr=.068+.004*r,y0=.07+.02*abs(t)**1.5-.013*r,d=.05+.062*(1-t*t)+j(.03),x=sin(a)*rr;k.h((i*3+r)%11==0?'#6d6358':(i+r)%3==0?VOS:VOT,[[x,y0,.014+cos(a)*(.07+.003*r)],[x*1.02+j(.01),y0-d*.5,.018+cos(a)*(.073+.003*r)+.004],[x*.62+j(.016),y0-d,.012+cos(a)*.07+j(.014)]],.0085,.0022,0,0,4,4)}
 // vlasy pod kloboukem do týla
 k.pl('#1d1815',(u,v)=>{const a=1.3+u*3.68,q=.084+.012*v;return[sin(a)*q,.2-.16*v,cos(a)*q*1.04-.002]},20,5);for(let r=0;r<2;r++)for(let i=0;i<20;i++){const a=1.3+i/19*3.68+j(.05),l=.16+.035*r+j(.06),q=.0885+.006*r;k.h(i%7==0?'#7d7266':i%3?VOT:VOS,[[sin(a)*q*.96,.205,cos(a)*q*1.02],[sin(a+j(.06))*q*1.07,.12,cos(a)*q*1.1],[sin(a+j(.12))*q*1.04,.2-l,cos(a)*q*1.02-.006+j(.01)]],.0125,.0028,0,0,4,4)}}
// jednotlivé vlasy: vyrůstají z tváře, padají dolů a stáčejí se do pramenů
// Každý vlas je stužka. Plnovous roste od kotlet pod lícní kostí přes čelist, uprostřed je nejsvětlejší a je kudrnatý; vlasy jsou stažené za uši.
function chlupy(k){const hi=k.hu>.8,hu=hi?k.hu*1.6:k.hu*.62,w=hi&&portret?.00084:hi?.00112:.0038,n=hi?6:4,BB=['#cec9bd','#aba79d','#87837c','#56514c'],bv=t=>{const q=R()+abs(t)*.42;return q<.3?BB[0]:q<.62?BB[1]:q<.95?BB[2]:BB[3]};
 // podklad, aby mezi prameny neprosvítala kůže
 k.pl('#655e55',(u,v)=>{const t=2*u-1,at=abs(t),a=t*1.42,y0=.013+.062*at**1.7,l=.064+.087*(1-at)**.7,[tu,tv]=naTvari(sin(a)*.066,y0),p=tvar(tu,tv);return[p[0]*(1-.42*v*v)+Math.sign(t)*.004*sin(v*PI),y0-l*v,p[2]-.002+.012*sin(v*PI)*(1-at*.6)+.011*v*v]},24,9);
 const N=Math.round((hi&&portret?2540:2000)*hu);for(let i=0;i<N;i++){const t=(R()-.5)*2,at=abs(t),y0=-.012+(.026+.066*at**1.7)*R()**.75,x0=sin(t*1.42)*tab(SIR,cl(y0,-.014,.2))[1]*.985;if(at<.42&&y0>.019)continue;const[tu,tv]=naTvari(x0,y0),p=tvar(tu,tv),nx=sin(t*1.42),nz=cos(t*1.42),l=(.049+.103*(1-at)**.7)*(.62+.57*R()),f=R()*6.28,kr=.0052+.005*R(),q=(y,o,b)=>[p[0]*(1-b)+nx*o+kr*sin(f+y*95),p[1]-y,p[2]+nz*o+kr*cos(f+y*95)*.7];k.vl(bv(t),[[p[0],p[1],p[2]-.001],q(l*.14,.009,0),q(l*.42,.0125,.08),q(l*.72,.009,.24),q(l,.018,.29)],w*(.8+R()*.6),w*.3,n)}
 // vousy na kotletách: krátké a řidší
 for(let i=0;i<Math.round(420*hu);i++){const s=R()<.5?-1:1,y=.04+.062*R(),x=s*(.0715+.004*R()),[tu,tv]=naTvari(x,y),p=tvar(tu,tv);k.vl(R()<.5?BB[2]:BB[3],[[p[0],p[1],p[2]+j(.022)-.006],[p[0]+s*.005,p[1]-.008,p[2]+j(.006)],[p[0]+s*.005+j(.004),p[1]-.02,p[2]+j(.012)]],w,w*.35,3)}
 // knír: od nosu do stran, ret zůstává vidět
 for(let i=0;i<Math.round(560*hu);i++){const s=R()<.5?-1:1,t=R(),x=.0015+.03*t,y=.0535-.011*t*t+j(.0085)-.002,[tu,tv]=naTvari(s*x,y),p=tvar(tu,tv),l=.6+.6*R();k.vl(R()<.45?'#7b6955':R()<.5?BB[1]:BB[3],[[p[0],p[1],p[2]-.001],[p[0]+s*.0035*l,p[1]-.004*l,p[2]+.0065],[p[0]+s*(.0085+.004*t)*l,p[1]-(.0115+.004*t)*l,p[2]+.006-.003*t],[p[0]+s*(.013+.008*t)*l+j(.003),p[1]-(.0175+.012*t)*l,p[2]+.001-.007*t]],w,w*.35,n)}
 // obočí: rovné, husté, na vnější straně rozcuchané
 for(const s of[-1,1])for(let i=0;i<Math.round(230*hu);i++){const t=R(),x=.0105+t*.046,y=.1295+.0052*t**.7-.0035*t*t+j(.0072)*(1-.45*t),[tu,tv]=naTvari(s*x,y),p=tvar(tu,tv);k.vl(R()<.2?BB[1]:R()<.5?'#5d4d3f':'#3f342b',[[p[0],p[1],p[2]-.001],[p[0]+s*.004+j(.002),p[1]+.0032*(1-t)+j(.002),p[2]+.0042],[p[0]+s*(.0105+.004*t+j(.004)),p[1]+.004-.006*t+j(.005),p[2]+.003-.003*t]],w*.85,w*.35,3)}
 // vlasy: čepec stažený dozadu, prameny za ušima až na ramena
 const VB=['#3a3028','#4c4036','#5d5146','#857a6e'],vb=()=>{const q=R();return q<.4?VB[0]:q<.72?VB[1]:q<.92?VB[2]:VB[3]},hv=(a,y,o)=>{const q=tab([[.02,.07],[.08,.079],[.14,.0825],[.2,.076],[.24,.05],[.258,.004]],y)[1]+o;return[sin(a)*q,y,cos(a)*q*1.2-.004]};
 k.pl('#2c241d',(u,v)=>{const a=1.62+u*3.04,y=.25-.235*v;return hv(a,y,.006+.004*sin(v*PI))},24,10);k.pl('#2c241d',(u,v)=>hv(-1.75+u*3.5,.2+.052*v,.006),22,5);
 for(let i=0;i<Math.round(1150*hu);i++){const a0=(1.72+R()*2.84),y0=.215-.12*R(),sd=a0<PI?-1:1,l=.13+.13*R(),f=R()*6.28,m=.0035+.0065*R(),q=(t,o)=>{const y=y0-l*t,a=a0+sd*-.1*t*(abs(a0-PI)>.9?1:0),p=hv(cl(a,1.62,4.66),max(.03,y),o+.004);return[p[0]*(y<.03?1+.9*(.03-y):1)+m*sin(f+t*9)*(.3+t),y,p[2]+m*cos(f+t*8)*(.3+t)-(y<.0?.25*(0-y):0)]};k.vl(vb(),[q(0,.001),q(.25,.004),q(.5,.007),q(.75,.008),q(1,.006)],w*1.25,w*.4,n)}
 // spánky: prameny sčesané přes horní okraj ucha
 for(let i=0;i<Math.round(260*hu);i++){const s=R()<.5?-1:1,y=.128+.075*R(),a=1.12+.3*R();const q=(t,o)=>{const p=hv(a+t*1.05,y-.03*t*t-.012*t,o+.002);return[s*p[0],p[1],p[2]]};k.vl(R()<.35?VB[3]:vb(),[q(0,-.002),q(.35,.004),q(.7,.006),q(1,.005)],w*1.1,w*.4,n)}}
function hlava(k){k.mat('kuze');k.znak=9;k.c(PLT,.046,.056,.13,[0,-.01,-.012],[.12,0,0],0,0,14);for(const s of[-1,1])k.h(PLT,[[s*.044,.05,-.03],[s*.03,.0,.012],[s*.012,-.045,.04]],.009,.007,0,0,6,6);
 const hustota=k.vl&&portret&&k.hu>.7?156:84;
 k.pl(k.vl?plet:PLE,(u,v)=>tvar(u,v),k.vl?hustota:58,k.vl?hustota:44);oci_(k);k.znak=9;k.mat('kuze');
 for(const s of[-1,1]){// ucho: boltec, vnitřní val, lalůček; vysoké jako vzdálenost od obočí ke špičce nosu
  const uc=(a,q,h)=>{const y=.088+(sin(a)>0?.0335:.031)*sin(a)*q,z=-.012+(.0205-.004*hl(0,-1,sin(a)))*cos(a)*q-.10*(y-.088);return[s*(.0775+h+.05*max(0,-(z+.004))),y,z]};
  k.pl(PLT,(u,v)=>uc(u*2*PI*-s,1-v*.98,.004-.009*hl(.12,.6,v)+.0035*exp(-(((v-.42)/.1)**2))*max(0,cos(u*2*PI*-s+2.6))),30,9);k.h('#a5735c',Array.from({length:17},(_,i)=>uc(-2.0+4.9*i/16+.55,1,.0045)),.0047,.0036,0,0,22,6);k.h('#94624e',Array.from({length:9},(_,i)=>uc(.1+3.0*i/8+.2,.62,.0035)),.0034,.002,0,0,12,5);k.b('#9c6a55',uc(-1.7,.86,.002),[.0042,.0085,.0072],[0,0,s*.1],0,0,5);k.b('#4a2c22',uc(.6+PI*.0,.12,-.0012),[.003,.0085,.006],0,0,0,4);k.b('#1a0f0b',[s*.0082-.002,.0612,.1035],[.0042,.0022,.0045],0,0,0,3)}
 k.znak=0;
 k.mat('srst');if(k.vl)chlupy(k);else vousy(k);
 k.lt='platno';
 // rudý šátek: tři ovinutí přes bradu a krk
 k.mat('latka');for(const[y,r,h,c,n]of[[-.075,.118,.05,RUT,1],[-.048,.108,.046,RUD,2.2],[-.026,.094,.036,RUT,4]])k.pl(c,(u,v)=>{const a=u*2*PI,b=(v-.5)*2,q=r*(1+.05*(1-b*b))+.0055*sin(a*5+n*3+b*2)+.004*sin(a*13+n)+(b<-.6?.004:0);return[sin(a)*q*1.02,y+b*h*.5+.012*cos(a+n*.4)*-1+.006*sin(a*3+n),cos(a)*q*.98-.004]},48,7)}
// volný konec šátku za krkem, pohání ho pružina látky
function vlas(k){k.mat('latka');for(const[x,l,w,c,f]of[[.03,.62,.085,RUD,0],[-.035,.47,.07,RUT,2]])k.pl(c,(u,v)=>{const s=(u-.5)*2,V=v*(1-.1*max(0,sin(u*9+f))**4);return[x+s*w*(.55+.5*v)*.5+.03*sin(v*5+f),-.15-l*V,-.085-.09*sin(v*1.7)-.012*sin(s*4+v*7+f)-.03*v]},9,16)}
// ---------- trup a kabát ----------
const otv=y=>.62-.3*hl(-.16,.44,y);
function trup(k){k.lt='vlna';k.mat('latka');k.pl(VES,(u,v)=>telZ((u-.5)*2*PI,-.16+.6*v),64,24);
 // vesta: prošitý střed a knoflíky
 k.h('#463e2e',Array.from({length:14},(_,i)=>tel(.05,-.14+i*.042,.0075)),.0032,.0032,0,0,16,4);for(let i=0;i<6;i++){const p=tel(-.04,-.1+i*.075,.006);knof(k,p,.0085)}
 // kožený kabát, vpředu otevřený, okraje s lemem
 k.lt='kuze';k.mat('latka');const kb=(u,v,o=0)=>{const y=-.16+.61*v,a0=otv(y),a=a0+u*(2*PI-2*a0);return telZ(a,y,.017+.006*sin(min(1,min(u,1-u)*14)*PI/2)+o)};k.pl(KAB,kb,64,24);for(const u of[0,1]){k.h(KAT,Array.from({length:16},(_,i)=>kb(u,i/15,-.001)),.0062,.0062,0,0,22,5)}
 for(let i=0;i<4;i++){const p=kb(.028,.06+i*.15);knof(k,[p[0],p[1],p[2]+.006],.0125)}k.mat('latka');
 // široké klopy přeložené ven
 for(const s of[-1,1]){const f=(u,v)=>{const y=.45-.34*v,w=.62*(1-v)**.55*(v>.24&&v<.32?.86:1)+.03;return tel(s*(otv(y)-.03+u*w),y,.034+.012*sin(u*PI)*(1-v*.6))};k.pl(KAL,(u,v)=>f(s>0?u:1-u,v),10,14);k.h('#4a3323',Array.from({length:16},(_,i)=>f(1,i/15)),.0036,.0036,0,0,20,4);steh(k,f(.86,.05),f(.86,.9),16,'#b08a5e')}
 // zvednutý límec
 for(const[o,c,q]of[[0,KAB,0],[-.009,KAT,1]])k.pl(c,(u0,v)=>{const u=q?1-u0:u0,a=.72+u*4.84,b=cos(a),r=.103+.046*v+o+.006*sin(a*4)*v;return[sin(a)*r*1.16,.425+(.085-.05*max(0,b)+.02*max(0,-b))*v,cos(a)*r*.98-.012-.014*v]},30,6);
 // kříž na řetízku
 k.mat('kost');const kz=tel(.06,.235,.03),ko=(s)=>{const A=[s*.075,.43,.085],B=[kz[0],kz[1]+.052,kz[2]+.002];for(let i=0;i<13;i++){const t=(i+.5)/13;k.t('#8d9198',.0056,.0017,[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t-.012*sin(t*PI),A[2]+(B[2]-A[2])*t+.03*sin(t*PI)],[0,i%2?1.3:.1,s*.5],6.283,.95,0,7)}};ko(-1);ko(1);
 k.mat('kost');k.t(STR,.0075,.0022,[kz[0],kz[1]+.046,kz[2]],0,6.283,.95,0,10);k.q(STR,[kz[0],kz[1],kz[2]],[.0072,.04,.0042],0,.95);k.q(STR,[kz[0],kz[1]+.013,kz[2]],[.026,.0072,.0042],0,.95);for(const[x,y]of[[0,.041],[0,-.041],[.027,.013],[-.027,.013]])k.b(STR,[kz[0]+x,kz[1]+y,kz[2]],[.0095,.0095,.005],0,.95,0,4);k.b('#6d7178',[kz[0],kz[1]+.013,kz[2]+.004],[.0075,.0075,.003],0,.95,0,4);
 // bandalír: od pravého ramene k levému boku, nahoře tři dřevěné kolíky, dole náboje
 const B=[[-.95,.44],[-.62,.38],[-.3,.29],[.1,.18],[.5,.085],[1.0,.0],[1.7,-.05],[2.7,-.02]];poTele(k,KUS,B,.0265,.042,'kuze',1);poTele(k,KUT,B.map(([a,y])=>[a,y+.021]),.0022,.05);poTele(k,KUT,B.map(([a,y])=>[a,y-.021]),.0022,.05);
 const na=t=>{const q=min(B.length-2,t|0),f=t-q;return tel(B[q][0]+(B[q+1][0]-B[q][0])*f,B[q][1]+(B[q+1][1]-B[q][1])*f,.056)};
 for(let i=0;i<3;i++){const p=na(1.62+i*.42),d=[.62,.7,.1],q=t=>[p[0]+d[0]*t,p[1]+d[1]*t,p[2]+d[2]*t];k.mat('drevo').h('#a57c4c',[q(.05),q(0),q(-.045)],.0138,.0132,0,0,5,7);k.h('#b98f5c',[q(-.045),q(-.07),q(-.098)],.013,.0012,0,0,5,7);k.c('#c9a26c',.0138,.0138,.003,q(.0505),[0,0,-.72],0,0,9);k.mat('kuze').t(KUZ,.0155,.0036,q(.012),[PI/2-.1,.0,-.72],6.283,0,0,10)}
 for(let i=0;i<6;i++){const p=na(3.12+i*.2);k.mat('kost').c('#80622f',.0112,.0112,.02,[p[0]+.008,p[1]+.02,p[2]],[.0,0,-.5],.94,0,10);k.c('#5a2219',.0108,.0108,.036,[p[0]-.006,p[1]-.005,p[2]],[0,0,-.5],.05,0,10);k.mat('kuze').t(KUT,.0132,.0036,[p[0]-.004,p[1]-.002,p[2]],[PI/2,0,-.5],6.283,0,0,9)}
 {const p=na(.75);k.mat('kov').q('#9a8a6a',p,[.019,.0225,.0035],[-.1,-.45,-.6],.92);k.q(KUS,[p[0],p[1],p[2]+.0025],[.0115,.0145,.003],[-.1,-.45,-.6],0)}k.lt='vlna'}
// ---------- plášť přes ramena ----------
function cape(k){k.lt='kuze';k.mat('latka');const A=(u,v)=>{const a=.6+u*5.08,z=zah(a,v*1.6,9,.7)*.02*v**.8,q=.1+.165*v**.6+z;return[sin(a)*q*1.2,.07-.3*v**1.4*(1-.1*max(0,sin(a*6.3))**5),cos(a)*q*.85+.01]};k.pl(PLA,A,72,11);k.pl(KAT,(u,v)=>{const p=A(1-u,v);return[p[0]*.965,p[1]-.002,p[2]*.965]},48,6);k.lt='vlna'}
// ---------- ruce ----------
const rk=(k,c,l,r0,r1,s,n=5)=>k.pl(c,(u,v)=>{const a=u*2*PI,y=-.07+(l+.075)*v,q=cl(y/l,0,1),r=(r0+(r1-r0)*q)*(y<0?Math.sqrt(max(0,1-(y/.075)**2)):1)+.0075*zah(a+q*2.4,q*5,n,s)*hl(-.02,.05,y)+.005*sin(q*19+a+s)*q;return[sin(a)*r,-y,cos(a)*r*.96]},28,16);
function ram(k){k.lt='kuze';k.mat('latka');rk(k,KAB,.3,.079,.064,.6,4);ramM(k)}
function ramM(k){k.lt='kuze';k.mat('latka');k.pl(KAL,(u,v)=>{const a=-.9+u*1.8+PI,y=.2+v*.1,r=.0755;return[sin(a)*r,-y,cos(a)*r]},8,4);steh(k,[-.055,-.2,-.051],[.055,-.2,-.051],6,'#b08a5e')}
function pre(k){k.lt='kuze';k.mat('latka');rk(k,KAB,.19,.066,.062,2.1,4);preM(k)}
function preM(k){k.lt='kuze';k.mat('latka');
 // manžeta se stažením na řemínek
 for(const[o,c,f]of[[0,KAL,0],[-.006,KAT,1]])k.pl(c,(u0,v)=>{const u=f?1-u0:u0,a=u*2*PI,y=.142+v*.064,r=.0565+.004*v+o+.0025*sin(a*3+v*4);return[sin(a)*r,-y,cos(a)*r*.96]},30,4);k.t(KAT,.0608,.0022,[0,-.206,0],[PI/2,0,0],6.283,0,0,24);k.t(KAT,.0568,.002,[0,-.142,0],[PI/2,0,0],6.283,0,0,24);
 k.mat('kuze');k.pl(KUT,(u,v)=>{const a=u*2*PI,r=.0605+.002*(1-(2*v-1)**2);return[sin(a)*r,-.166-.016*v,cos(a)*r*.96]},24,2);k.mat('kov').q('#9a8a6a',[.0445,-.174,.0405],[.0105,.0125,.003],[0,.83,0],.92);k.lt='vlna'}
// Ruka kolem násady: prst je jedna plocha, u kloubů zesílí a zvrásní, dlaň má polštářky, šlachy a rukavici bez prstů.
const lom=(B,t)=>{const n=B.length-1,q=Math.min(n-1,t*n|0),f=t*n-q,g=k=>B[cl(k,0,n)],o=[0,0,0];for(let a=0;a<3;a++){const p0=g(q-1)[a],p1=g(q)[a],p2=g(q+1)[a],p3=g(q+2)[a];o[a]=p1+.5*f*(p2-p0+f*(2*p0-5*p1+4*p2-p3+f*(3*(p1-p2)+p3-p0)))}return o};
const kozR=(t0)=>{const f=(u,v,p)=>{const t=t0(u,v),kl=G2(t-.36,0,.06,1)+G2(t-.7,0,.05,1),s=abs(sin(u*PI*2));let c=mix3([.40,.30,.205],[.52,.40,.285],.75*kl);c=mix3(c,[.17,.12,.085],.75*hl(.985,1,s)+.4*hl(.45,.85,nah(p[0]*1.7,p[1]*1.6+p[2])*.5+.5)+.3*kl*(.5+.5*sin(t*150))**3);return c};f.bod=1;return f};
const pletR=(t0)=>{const f=(u,v,p)=>{const t=t0(u,v),kl=G2(t-.36,0,.05,1)+G2(t-.7,0,.045,1);let c=mix3([.585,.475,.385],[.60,.40,.32],.5*kl+.3*hl(.82,1,t));c=mix3(c,[.27,.2,.155],.62*kl*(.5+.5*sin(t*210))**2+.42*hl(.35,.8,nah(p[0]*1.7,p[1]*1.6+p[2])*.5+.5)+.25*hl(-.2,.2,sin(u*6.28)*sin(u*6.28)-.6));return c};f.bod=1;return f};
const kuzR=(()=>{const f=(u,v,p)=>{const kl=G2(v-.36,0,.045,1)+G2(v-.7,0,.045,1),hr=hl(-.2,.8,-cos(u*2*PI));let c=mix3([.63,.53,.46],[.66,.47,.41],.6*kl+.45*hl(.86,1,v));c=mix3(c,[.34,.25,.21],.5*kl*hr*(.5+.5*sin(v*230))**2+.3*hl(.45,.85,nah(p[0]*1.7,p[1]*1.6+p[2])*.5+.5));return c};f.bod=1;return f})();
// Prst ze tří článků: J = [kořen, klouby, špička] spočítané v uchopy.js. Na hřbetě kostnaté klouby s vráskami, na bříšku polštářky oddělené ohyby,
// článek se ke středu zužuje, špička je zploštělá s nehtem v lůžku. ru = kam až sahá rukavice (podíl délky), palec má jen dva volné články.
function prst(k,J,r0,r1,ru,pal=0){const m=J.length-1,B=[J[0]];for(let i=0;i<m;i++){const a=J[i],b=J[i+1];B.push(a.map((x,q)=>x+(b[q]-x)*.5));if(i<m-1){const c=J[i+2];B.push(b.map((x,q)=>x*.86+(a[q]+c[q])*.07))}else B.push(b)}
 const kl1=(pal?1:1)/m,kl2=2/m,le=Math.hypot(...J[m].map((x,q)=>x-J[m-1][q])),sp=r1*1.05/le/m,
  // hustší řádky u špičky
  tv=v=>v<.74?v/.74*(1-sp):1-sp+sp*sin((v-.74)/.26*PI/2),
  kloub=(t,w)=>G2(t-kl1,0,w,1)+(m>2?.85*G2(t-kl2,0,w*.92,1):0),
  G=(t,u,rv,vy=0)=>{t=cl(t,0,1);const p=lom(B,t),e=lom(B,min(1,t+.02)),z=lom(B,max(0,t-.02)),T=[e[0]-z[0],e[1]-z[1],e[2]-z[2]],l=Math.hypot(...T)||1;T.forEach((x,i)=>T[i]=x/l);
   const Y=[0,1,0],d=T[1];for(let i=0;i<3;i++)Y[i]-=T[i]*d;const n=Math.hypot(...Y)||1;Y.forEach((x,i)=>Y[i]=x/n);const N=[Y[1]*T[2]-Y[2]*T[1],Y[2]*T[0]-Y[0]*T[2],Y[0]*T[1]-Y[1]*T[0]],a=u*2*PI,s=sin(a),c=cos(a),hr=max(0,-c),br=max(0,c),bo=abs(s),
    q=(t*m)%1,pol=t<1-1e-6?sin(PI*q)**.8:0,kl=kloub(t,.05),oh=kloub(t,.022),
    sk=t>1-sp?Math.sqrt(max(0,1-((t-1+sp)/sp)**2)):1,ko=t<.05?Math.sqrt(max(0,1-(1-t/.05)**2)):1,ks=hl(1-1.0/m,1,t),
    // hřbet: kloub vystoupí, mezi klouby propadne; bříško: polštářky a zářez v ohybu; bok: kloub širší, špička užší
    R=(r0+(r1-r0)*t)*rv*sk*ko*(1+hr*(.17*kl-.07*pol-.13*ks)+br*(.12*pol-.13*oh+.05*ks)+bo*(.09*kl-.045*pol-.07*ks))+.0006*kloub(t,.03)*hr**2*sin(t*m*60)*sk+vy;
   return[p[0]+(Y[0]*s+N[0]*c)*R,p[1]+(Y[1]*s+N[1]*c)*R,p[2]+(Y[2]*s+N[2]*c)*R]};
 const kuze=(u,v,p)=>{const t=tv(v),c=cos(u*2*PI),hr=max(0,-c),br=max(0,c),kl=kloub(t,.045),oh=kloub(t,.013),ks=hl(1-.8/m,1,t);let b=mix3([.62,.51,.435],[.67,.46,.39],.55*kl*hr+.5*ks*br);b=mix3(b,[.33,.225,.18],.75*oh*br+.6*kloub(t,.032)*hr**2*(.5+.5*sin(t*m*60))**3+.28*hl(.5,.85,nah(p[0]*1.7,p[1]*1.6+p[2])*.5+.5));return b};kuze.bod=1;
 k.znak=9;k.mat('kuze');k.pl(k.vl?kuze:PLE,(u,v)=>G(tv(v),u,1),16,30);
 // nehet v lůžku: boky a kořen zanořené pod kůži, bílý okraj vpředu
 const neh=(u,v)=>v>.86?[.72,.66,.58]:mix3([.70,.52,.45],[.74,.62,.55],G2(v-.08,0,.12,1));const nf=(u,v)=>neh(u,v);nf.bod=1;
 k.pl(k.vl?nf:'#b9958a',(u,v)=>{const x=(u-.5)*2,t=1-.62/m+(.62/m-sp*.3)*v,w=.118*(1-.18*v);return G(t,.5+x*w,1,(1-x*x)*.0009+(v<.12?-.0008:.0003)-.0011*x*x)},7,8);
 // prst rukavice s roztřepeným zahnutým lemem
 k.znak=0;k.pl(k.vl?kozR((u,v)=>v*ru):RUK,(u,v)=>G(v*ru*(1-.02*sin(u*31)*hl(.8,1,v)),u,(1.15+.02*sin(v*19))*(v>.92?1-.12*((v-.92)/.08)**2:1)),16,14)}
function ruk(k){const v=1.12*VR,P=(x,y,z)=>[x*v,y*v,z*v];
 // dlaň od zápěstí ke kloubům: hřbet míří na -X, polštář palce je nahoře na vnitřní straně
 const ob=(a,z,o=0)=>{const t=(z+.108)/.128,s=sin(a),c=cos(a),hy=tab([[0,.0255],[.2,.0265],[.45,.037],[.8,.0425],[1,.0405]],t)[1]+o,hx=tab([[0,.0185],[.2,.0175],[.5,.0175],[.85,.0135],[1,.0125]],t)[1]+o,pal=.0095*max(0,c)*G2(s-.55,z+.045,.5,.03)+.005*max(0,c)*G2(s+.6,z+.04,.45,.03),sl=.0016*max(0,-c)*max(0,cos(s*7.2))**4*hl(.3,.7,t);/* hřbet silnější, vnitřní plocha dlaně zůstává, kde byla */return[-.0225+c*hx*(c<0?1.34:1)+pal-sl,-.0405-.002*(1-t)+s*hy,z]};
 k.mat('kuze');k.pl(RUK,(u,v)=>{const q=Math.sqrt(max(0,1-hl(.9,1,v)**2)),p=ob(u*2*PI,-.108+.128*v);return P(-.0225+(p[0]+.0225)*q,-.0405+(p[1]+.0405)*(.3+.7*q),p[2])},26,20);
 // tvar podle zbraně: Telo a Ruce sem dají spočítaný úchop, jinak je ruka volně pokrčená
 const U=k.uch||VOLNA;for(let i=0;i<4;i++){const r=[.0113,.0117,.0113,.0101][i]*VR*1.14;prst(k,klouby(i,U.f[i],U.u&&k.zrc<0),r,r*.84,i==0?.44:.4)}
 prst(k,palec(U.p,k.zrc>0&&!k.pesQ,U.u&&!U.t&&!(k.zrc>0&&!k.pesQ)),.0145*VR*1.1,.0112*VR*1.14,.58,1);k.mat('kuze');
 // řemínek a obvaz přes dlaň
 k.mat('kuze');
 // šikmý obvaz od palce k hraně dlaně, řemínek na zápěstí a holé zápěstí
 k.lt='platno';k.mat('latka');for(const[o,c,d]of[[0,OBV,0],[.0014,'#bba885',.007],[.0024,'#c6b99f',-.009]])k.pl(c,(u,w)=>{const a=-u*2*PI;return P(...ob(a,cl(-.034+d+.03*sin(a)+(w-.5)*(.026-abs(d))+.0012*sin(a*9+w*4),-.1,.012),.0018+o+.0014*sin(w*PI)))},32,4);
 k.lt='vlna';k.mat('kuze');k.pl(KUT,(u,w)=>P(...ob(-u*2*PI,-.084+(w-.5)*.017,.0014+.0018*sin(w*PI))),24,4);k.q(KUS,P(-.0425,-.041,-.084),[.0032,.0125,.0068],0);k.znak=9;k.pl(k.vl?kuzR:PLE,(u,w)=>P(...ob(-u*2*PI,-.09-.04*w,-.0012+.002*w)),20,5);k.znak=0}
// ---------- pánev a opasek ----------
function pan(k){k.mat('latka');k.pl(KAH,(u,v)=>{const a=u*2*PI,y=.12-v*.3,r=tab([[-.18,.1],[-.1,.15],[-.02,.166],[.06,.158],[.12,.15]],y)[1]+.005*zah(a,y*6,8,2);return[sin(a)*r,y,cos(a)*r*.83]},40,10);
 const ob=(a,y,o=0)=>[sin(a)*(.17+o),y,cos(a)*(.143+o)];k.mat('kuze');k.pl(KUZ,(u,v)=>{const a=u*2*PI,b=(v-.5)*2;return ob(a,.045+b*.03+.004*sin(a*3),.006+.006*(1-b*b))},48,5);for(const y of[.071,.019])k.h(KUT,Array.from({length:41},(_,i)=>ob(i/40*6.283,y+.004*sin(i/40*18.85),.0095)),.0026,.0026,0,0,60,4);
 // přezka
 k.mat('kov');k.q('#8f7f62',[0,.046,.158],[.036,.031,.005],0,.92);k.q(KUZ,[0,.046,.1605],[.024,.02,.005],0,0);k.c('#b09a72',.0032,.0032,.034,[.006,.046,.1665],[0,0,PI/2],.95,0,6);
 // brašny s chlopní, řemínkem a hlínou
 const bras=(a,y,w,h,t)=>{const p=ob(a,y,.034),r=[0,a,0],f=(x,Y,z)=>{const s=sin(a),c=cos(a);return[p[0]+x*c+z*s,p[1]+Y,p[2]-x*s+z*c]};k.mat('kuze');k.pl(KUS,(u,v)=>{const b=u*2*PI,q=1-.1*(2*v-1)**2;return f(cos(b)*w*(abs(cos(b))**-.35<9?abs(cos(b))**-.35:1)*q*.94,h*(1-2*v),sin(b)*t*q+.004*sin(v*9+b*3))},20,7);k.pl(KUT,(u,v)=>f((u-.5)*2*w*1.04*(1-.12*v*v),h*1.02-v*h*1.15*(1-.25*(2*u-1)**2),t*(.2+.98*sin(min(1,v*3)*PI/2))+.004),10,8);k.q(KUZ,f(0,-.004,t+.008),[w*.17,h*.62,.0035],r);k.mat('kov').q(MOS,f(0,-h*.12,t+.013),[w*.26,.0105,.003],r,.92);k.t('#c79a55',w*.2,.0022,f(0,-h*.12,t+.0165),r,6.283,.92,0,10)};
 bras(1.02,-.025,.04,.05,.026);bras(-1.1,-.02,.046,.055,.03);bras(2.25,-.01,.036,.042,.022);
 // druhý řemen přes bok a jeho konec
 k.mat('kuze');k.pl(KUS,(u,v)=>{const a=u*2*PI,b=(v-.5)*2;return ob(a,-.012+.03*sin(a+.5)+b*.017,.012+.004*(1-b*b))},48,4);k.h(KUS,[ob(.35,.03,.02),ob(.42,-.03,.03),ob(.4,-.1,.032),ob(.45,-.15,.034)],.0105,.008,0,0,8,5)}
// ---------- nohy ----------
const nh=(k,c,l,T,s,n=5)=>k.pl(c,(u,v)=>{const a=u*2*PI,y=-.055+(l+.085)*v,r=tab(T,y)[1]+.009*zah(a+y*4,y*9,n,s)*hl(0,.08,y);return[sin(a)*r,-y,cos(a)*r*1.03]},28,20);
function ste(k){k.mat('latka');nh(k,KAH,.46,[[-.055,.02],[-.02,.085],[.05,.099],[.18,.094],[.32,.08],[.43,.075],[.49,.068]],.4);steM(k)}
function steM(k){k.mat('kuze');k.pl(KUS,(u,v)=>{const a=-1+u*2,y=.36+v*.13,r=.084+.006*sin(v*PI);return[sin(a)*r,-y,cos(a)*r*1.06]},9,7);k.mat('kuze').t(KUT,.084,.0055,[0,-.372,0],[PI/2+.05,0,0],6.283,0,0,20);steh(k,[-.06,-.38,.068],[-.058,-.47,.066],6);steh(k,[.06,-.38,.068],[.058,-.47,.066],6);k.pl(KUS,(u,v)=>{const a=u*2*PI,b=1-(2*v-1)**2;return[sin(a)*(.0985+.003*b),-.175-.024*v+.012*sin(a+.6),cos(a)*(.1015+.003*b)]},28,3);k.mat('kov').q('#9a8a6a',[.055,-.186,.09],[.0135,.0165,.0035],[0,.55,0],.92)}
function hol(k){k.mat('latka');nh(k,KAH,.17,[[-.055,.02],[-.02,.068],[.04,.074],[.11,.08],[.17,.079],[.23,.07]],1.7);holM(k)}
function holM(k){k.mat('kuze');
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
// ---------- havran: tělo, hlava a křídla jsou zvlášť, počátek těla je v drápech ----------
const PER='#151821',PEL='#252b36';
function hav(k){k.lt='plst';k.mat('latka');
 k.pl(PER,(u,v)=>{const a=u*2*PI,z=.085-.2*v,q=tab([[-.115,.012,.01],[-.08,.03,.026],[-.02,.05,.054],[.03,.052,.058],[.065,.036,.042],[.085,.004,.004]],z),y=.128+.42*z+.0018*sin(z*230+a*2)*max(0,cos(a));return[sin(a)*q[1],y+cos(a)*q[2]*-1,z]},18,14);
 // ocas: pět per, hrdlo s trčícím peřím
 for(let i=0;i<5;i++){const s=i-2;k.pl(i%2?PEL:PER,(u,v)=>[s*.012+(u-.5)*.026+s*.012*v,.088-.075*v-.004*abs(s)+.004*(1-(2*u-1)**2),-.09-.135*v*(1-.05*abs(s))],3,5)}
 for(let i=0;i<12;i++){const a=(i-5.5)*.24,q=.03;k.h(PEL,[[sin(a)*q,.172,.055+cos(a)*.012],[sin(a)*(q+.012),.15,.068+cos(a)*.018],[sin(a)*(q+.012),.128,.068+cos(a)*.016]],.0065,.001,0,0,4,4)}
 k.mat('kuze');for(const s of[-1,1]){k.h('#24201e',[[s*.02,.09,-.002],[s*.021,.045,-.012],[s*.022,.008,0]],.0075,.0042,0,0,5,5);for(const a of[-.5,0,.5,PI])k.h('#24201e',[[s*.022,.008,0],[s*.022+sin(a)*.017,.009,cos(a)*.017],[s*.022+sin(a)*.03,-.004,cos(a)*.03]],.0038,.0012,0,0,4,4)}k.lt='vlna'}
function havH(k){k.lt='plst';k.mat('latka');k.pl(PER,(u,v)=>{const a=u*2*PI,z=-.036+.078*v,q=tab([[-.036,.01],[-.02,.03],[.0,.035],[.02,.0295],[.036,.018],[.042,.011]],z)[1];return[sin(a)*q,cos(a)*-q*1.02+.016-.1*z*z*9,z]},14,10);k.c(PER,.027,.04,.06,[0,-.016,-.014],[-.35,0,0],0,0,10);
 k.mat('kost');for(const[s,r,c]of[[1,.0118,'#23242a'],[-1,.0085,'#1b1b20']])k.pl(c,(u,v)=>{const a=u*2*PI,q=r*Math.sqrt(max(0,1-v**1.6)),z=.036+.066*v;return[sin(a)*q*.72,.013+s*.0045+cos(a)*-q*.8-(s>0?.013*v**2.6:.003*v),z-(s<0?.006*v:0)]},8,7);for(const s of[-1,1]){k.b('#0b0b0e',[s*.0265,.024,.018],[.0055,.0068,.0068],0,0,0,4);k.b('#d8dce6',[s*.031,.027,.0205],[.0011,.0013,.0013],0,0,.3,2)}k.lt='vlna'}
// složené křídlo míří dozadu; počátek je v rameni, pohyb.js ho rozevírá
function havK(k){k.lt='plst';k.mat('latka');const s=k.zrc||1;for(let i=0;i<7;i++){const y=.012-.0085*i,l=.12+.018*i;k.pl(i%2?PEL:PER,(u,v)=>[s*(.012+.005*i*.4+.012*sin(v*PI)-.02*v*v),y-(u-.5)*.028-.34*l*v*(.7+.06*i),.02-l*1.18*v-.012*(1-(2*u-1)**2)*v],3,6)}k.lt='vlna'}
export const HROBNIK={pan,trup,cape,hlava,vlas,klob,ram,pre,ruk,ste,hol,bot,cip,cip2,lamp};
// Souvislé rukávy a nohavice pro telo.js: jedna plocha přes kloub, u lokte a kolene nakupené záhyby
export const RUKAVY={
 ruka(k,a1,a2,s){k.lt='kuze';k.mat('latka');const L=a1+a2-.075;k.pl(KAB,(u,v)=>{const a=u*2*PI,y=.07-(L+.07)*v,lo=exp(-(((y+a1)/.075)**2)),r=tab([[-L,.051],[-a1-.12,.0565],[-a1,.068],[-.16,.073],[-.05,.083],[.02,.082],[.05,.06],[.07,.022]],y)[1];return[sin(a)*(r+.008*zah(a+y*5,y*9,4,s)*hl(.04,-.03,y)+lo*.0095*sin(y*95+sin(a+s)*2.2)*(.6-.4*cos(a))),y,cos(a)*(r*.97+.008*zah(a+y*5,y*9,4,s)*hl(.04,-.03,y)+lo*.0095*sin(y*95+sin(a+s)*2.2)*(.6-.4*cos(a)))]},30,34)},
 noha(k,s1,s2,s){k.lt='vlna';k.mat('latka');const L=s1+.215;k.pl(KAH,(u,v)=>{const a=u*2*PI,y=.07-(L+.07)*v,lo=exp(-(((y+s1)/.08)**2)),r=tab([[-L,.071],[-s1-.13,.083],[-s1-.03,.08],[-s1+.05,.079],[-.28,.09],[-.12,.1],[.0,.1],[.05,.08],[.07,.03]],y)[1],z=.0095*zah(a+y*3.5,y*7,4,s*2)+lo*.0085*sin(y*80+sin(a*1+s)*2.4)+.007*hl(-s1-.06,-s1-.18,y)*sin(y*105+a);return[sin(a)*(r+z),y,cos(a)*(r*1.03+z)]},30,38)}};
export const TELO_D={...HROBNIK,hav,havH,havK,preM,ramM,steM,holM};
