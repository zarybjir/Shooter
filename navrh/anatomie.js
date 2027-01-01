// Živé tvary postav: tažené těleso s vlastním průřezem, rukáv a nohavice se záhyby, svaly, ruka po článcích, boty, tvář.
// Všechno je bez svislé spáry v kloubu: horní i dolní konec dílu končí kulatě se stejným poloměrem, takže ohnutý loket i koleno drží pohromadě.
// zapec() na závěr zapíše do barev vrcholů zastínění koutů, odření hran, skvrny a bláto. Kreslení to nic nestojí, počítá se jednou při načtení.
const{sin,cos,PI,abs,max,min,sqrt,exp,hypot,round,floor}=Math,T2=2*PI,SV=[-1,1];
const cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t),g=(x,s)=>exp(-x*x/(s*s));
// P = řezy [vzdálenost dolů, šířka x, hloubka z, posun x, posun z], f(úhel od předku, 0–1, řez) násobí poloměr
export const loft=(k,c,P,o={})=>{const n=P.length-1,R=t=>{const q=min(n-1e-6,t*n),i=q|0,u=q-i,a=P[max(0,i-1)],b=P[i],d=P[i+1],e=P[min(n,i+2)],r=[];for(let j=0;j<5;j++)r.push(cr(a[j]??(j==2?a[1]:0),b[j]??(j==2?b[1]:0),d[j]??(j==2?d[1]:0),e[j]??(j==2?e[1]:0),u));return r},sm=P[n][0]>P[0][0]?-1:1;return k.pl(c,(v,u)=>{const r=R(v),a=(sm>0?u:1-u)*T2,m=o.f?o.f(a>PI?a-T2:a,v,r[0]):1;return[sin(a)*max(0,r[1])*m+r[3]+(o.x||0),-r[0]+(o.y||0),cos(a)*max(0,r[2])*m+r[4]+(o.z||0)]},o.m||n*3,o.n||13,o.k,o.zr)};
// těleso podél osy z (zvířata): řezy [z, šířka, výška, posun y, posun x], úhel 0 = hřbet
export const loftZ=(k,c,P,o={})=>{const n=P.length-1,R=t=>{const q=min(n-1e-6,t*n),i=q|0,u=q-i,a=P[max(0,i-1)],b=P[i],d=P[i+1],e=P[min(n,i+2)],r=[];for(let j=0;j<5;j++)r.push(cr(a[j]||0,b[j]||0,d[j]||0,e[j]||0,u));return r},sm=P[n][0]>P[0][0]?-1:1;return k.pl(c,(v,u)=>{const r=R(v),a=(sm>0?u:1-u)*T2,m=o.f?o.f(a>PI?a-T2:a,v,r[0]):1;return[sin(a)*max(0,r[1])*m+r[4],cos(a)*max(0,r[2])*m+r[3],r[0]]},o.m||n*3,o.n||13,o.k,o.zr)};
// srst: krátké chomáče na povrchu; f(i) vrací [bod, směr], l délka
export const srst=(k,C,n,f,l=.05,w=.012)=>{k.mat('srst');const V=C.map(()=>[]);for(let i=0;i<n;i++){const[p,d]=f(i),L=l*(.7+.6*abs(sin(i*7.3))),A=V[i%C.length],q=hypot(d[0],d[1],d[2])||1,e=[p[0]+d[0]/q*L,p[1]+d[1]/q*L,p[2]+d[2]/q*L],s=[d[1]/q*w,-d[0]/q*w,.0],u=[0,d[2]/q*w,-d[1]/q*w],a=[p[0]+s[0],p[1]+s[1],p[2]+s[2]],b=[p[0]-s[0],p[1]-s[1],p[2]-s[2]],c=[p[0]+u[0],p[1]+u[1],p[2]+u[2]];A.push(...a,...b,...e,...b,...c,...e,...c,...a,...e)}C.forEach((c,i)=>V[i].length&&k.add(new Float32Array(V[i]),c))};
// ---------- látka na končetinách ----------
let fz=0;const zah=(a,t,s,q)=>.5*sin(a*2+t*q+s)+.32*sin(a*3-t*q*1.6+s*2.3)+.2*sin(a*5+t*q*.7+s*4.1);
export const rukav=(k,c,l,r0,r1,o={})=>{const s=fz+=1.7,z=o.z||.95;loft(k,c,[[-.06,r0*.3],[-.043,r0*.82],[-.005,r0*1.12,r0*1.1*z],[l*.22,r0*1.02,r0*z],[l*.5,(r0+r1)*.5,(r0+r1)*.5*z],[l*.8,r1*1.05],[l,r1*1.06],[l+r1*.6,r1*.8],[l+r1*.92,r1*.2]],{n:o.d||13,m:11,f:(a,t)=>1+(o.zah??.13)*zah(a,t,s,13)*(.35+.65*g(t-.72,.24)+.3*g(t-.2,.12))})};
export const noha=(k,c,l,r0,r1,o={})=>{const s=fz+=2.1,v=o.sval||1;loft(k,c,[[-.055,r0*.35],[-.035,r0*.86],[.035,r0*1.05],[l*.3,r0*.98*v,r0*1.02*v],[l*.62,(r0+r1)*.5],[l-.06,r1*1.05],[l,r1*1.04],[l+r1*.55,r1*.8],[l+r1*.9,r1*.18]],{n:o.d||13,m:11,f:(a,t)=>1+(o.zah??.1)*zah(a,t,s,11)*(.25+.75*g(t-.78,.2)+.3*g(t-.14,.12))})};
// ---------- holé tělo ----------
// paže: rameno, dvouhlavý sval vpředu, trojhlavý vzadu; q = jak moc jsou svaly vidět
export const paze=(k,c,l,r,q=1)=>loft(k,c,[[-.055,r*.35],[-.036,r*.86],[.0,r*1.16,r*1.14],[l*.2,r*1.1,r*1.08],[l*.45,r*.86,r*1.0],[l*.7,r*.76,r*.86],[l*.92,r*.8,r*.74],[l+r*.3,r*.72,r*.68],[l+r*.7,r*.2]],{n:14,m:13,f:(a,t)=>1+q*(.13*g(a,.8)*g(t-.5,.18)+.11*g(abs(a)-PI,.8)*g(t-.42,.2)-.1*g(abs(a)-1.45,.4)*g(t-.5,.22)+.05*g(abs(a)-1.6,.7)*g(t-.2,.1))});
export const predlokti=(k,c,l,r,q=1)=>loft(k,c,[[-.05,r*.45],[-.03,r*.88],[.02,r*1.06,r],[l*.22,r*1.12,r*.98],[l*.5,r*.88,r*.76],[l*.8,r*.62,r*.52],[l,r*.6,r*.46],[l+.03,r*.3]],{n:13,m:12,f:(a,t)=>1+q*(.12*g(abs(a)-1.3,.55)*g(t-.36,.16)-.06*g(a,.35)*g(t-.6,.3))});
export const stehno=(k,c,l,r0,r1,q=1)=>loft(k,c,[[-.07,r0*.5],[-.04,r0*.95],[.04,r0*1.06,r0*1.1],[l*.3,r0*.98,r0*1.05],[l*.62,(r0+r1)*.5],[l*.86,r1*.98,r1*1.06],[l,r1*.98,r1*1.08],[l+r1*.6,r1*.72],[l+r1*.9,r1*.2]],{n:14,m:13,f:(a,t)=>1+q*(.1*g(abs(a)-.45,.38)*g(t-.6,.2)-.09*g(a,.24)*g(t-.6,.2)+.08*g(abs(a)-PI,.6)*g(t-.5,.25)+.13*g(a,.45)*g(t-.92,.06))});
export const lytko=(k,c,l,r0,r1,q=1)=>loft(k,c,[[-.05,r0*.45],[-.03,r0*.9],[.03,r0,r0*1.02],[l*.25,r0*1.04,r0*1.2,0,-r0*.16],[l*.5,r0*.84,r0*.94,0,-r0*.1],[l*.8,r1*1.0,r1*1.04],[l,r1*1.08,r1*1.02],[l+.03,r1*.4]],{n:13,m:12,f:(a,t)=>1+q*(.13*g(abs(a)-2.5,.5)*g(t-.33,.14)-.1*g(abs(a)-PI,.22)*g(t-.33,.13)+.07*g(a,.25)*g(t-.4,.4))});
// trup: P řezy odspodu nahoru [výška, šířka, hloubka, posun z]; o.zeb žebra, o.prs prsní svaly, o.bri břicho, o.pat páteř
export const trupF=o=>(a,t,s)=>{const y=-s,b=abs(a);let m=1;if(o.zeb)m+=o.zeb*.05*sin(y*88+b*1.3)*g(b-1.25,.62)*g(y-.2,.13);if(o.prs)m+=o.prs*(.1*g(b-.62,.42)*g(y-.29,.055)-.07*g(a,.16)*g(y-.27,.1)-.06*g(b-.6,.5)*g(y-.215,.018));if(o.bri)m+=o.bri*.22*g(a,1)*g(y-.06,.12);if(o.pat)m+=o.pat*(-.07*g(b-PI,.14)*g(y-.2,.2)+.07*g(b-2.4,.36)*g(y-.28,.09));if(o.kli)m+=o.kli*.09*g(b-.9,.5)*g(y-.37,.018);return m};
export const trupT=(k,c,P,o={})=>loft(k,c,P.map(([y,x,z,q])=>[-y,x,z,0,q||0]),{n:o.n||20,m:o.m||16,k:o.k,f:trupF(o)});
// ruka: dlaň, tři články prstů s klouby; zat = zatnutí 0–1, dr = drápy
export const ruka=(k,c,o={})=>{const v=o.v||1,z=o.zat??.35,dl=o.dl||1,te=o.te||1;loft(k,c,[[-.03,.022,.018],[-.01,.026,.02],[.03,.036,.021,0,.002],[.07,.042,.018],[.095,.038,.014],[.104,.02,.007]].map(q=>q.map((x,i)=>x*v*(i>0&&i<3?te:1))),{n:10,m:7,f:a=>1-.12*g(a,.7)});
 for(let i=0;i<4;i++){const x=(-.031+i*.0208)*v,l=[.078,.092,.096,.082][i]*v*dl,sm=(i-1.5)*.09,p=[[x,-.088*v,0]];let y=-.088*v,zz=0,X=x,u=0;for(let j=0;j<3;j++){const d=l*[.44,.32,.24][j];u+=(j?1.0:.55)*z+.06;y-=cos(u)*d;zz+=sin(u)*d;X+=sin(sm)*d;p.push([X,y,zz])}k.h(c,p,.0116*v*te,.0074*v*te,0,0,6,4);k.b(c,[x,-.09*v,-.004*v],[.0125*v*te,.013*v,.0125*v*te],0,0,0,1);if(o.dr){const e=p[3],f=p[2];k.h(o.dr,[e,[e[0]+(e[0]-f[0])*.7,e[1]+(e[1]-f[1])*.7,e[2]+(e[2]-f[2])*.7+.004],[e[0]+(e[0]-f[0])*1.5,e[1]+(e[1]-f[1])*1.3-.004*v,e[2]+(e[2]-f[2])*1.5+.014*v]],.0068*v,.001,.1,0,3,3)}}
 k.h(c,[[.024*v,-.018*v,.006*v],[.05*v,-.05*v,(.012+.012*z)*v],[(.058-.014*z)*v,-.085*v,(.02+.03*z)*v],[(.056-.026*z)*v,-.108*v,(.026+.036*z)*v]],.0145*v*te,.008*v*te,0,0,5,4)};
export const pest=(k,c,v=1)=>{k.b(c,[0,-.038*v,0],[.04*v,.05*v,.03*v],0,0,0,3);for(let i=0;i<4;i++){const y=(-.012-i*.0215)*v,r=[.0135,.0138,.013,.0115][i]*v;k.h(c,[[-.034*v,y,-.012*v],[-.04*v,y,.022*v],[-.024*v,y,.05*v],[.006*v,y,.056*v],[.03*v,y,.034*v],[.024*v,y,.014*v]],r,r*.82,0,0,7,4);k.b(c,[-.041*v,y,.024*v],r*1.12,0,0,0,1)}k.h(c,[[.03*v,.0,-.006*v],[.046*v,-.018*v,.026*v],[.026*v,-.032*v,.062*v],[-.004*v,-.034*v,.066*v]],.0158*v,.0105*v,0,0,6,4)};
// ---------- boty ----------
export const bota=(k,c,v=1,o={})=>{k.mat('kuze');const s=fz+=1.3;loft(k,c,[[-.05,.045,.047,0,-.018],[-.02,.05,.055,0,-.012],[.012,.05,.075,0,.008],[.036,.05,.112,0,.04],[.052,.047,.118,0,.045],[.058,.03,.09,0,.045]].map(q=>q.map(x=>x*v)),{n:16,m:10,f:(a,t)=>1+.05*zah(a,t,s,9)*g(t-.32,.25)-.06*g(abs(a)-1.57,.5)*g(t-.72,.25)});
 k.e('#17120f',[[-.034,-.09],[.034,-.09],[.04,-.03],[.034,.02],[.047,.09],[.038,.15],[0,.172],[-.038,.15],[-.047,.09],[-.034,.02],[-.04,-.03]].map(([x,z])=>[x*v,z*v]),.017*v,[0,-.055*v,0],[PI/2,0,0]);k.q('#17120f',[0,-.074*v,-.052*v],[.034*v,.01*v,.03*v]);k.h('#2a1e16',[[-.049*v,-.0,.008*v],[-.03*v,.022*v,.05*v],[0,.024*v,.066*v],[.03*v,.022*v,.05*v],[.049*v,-.0,.008*v]],.0075*v,.0075*v,0,0,7,3);if(o.k)k.mat('kov').b('#a4a8ae',[0,-.038*v,.142*v],[.04*v,.026*v,.034*v],0,.8,0,3)};
export const chodidlo=(k,c,v=1)=>{loft(k,c,[[-.03,.03,.034,0,-.02],[.0,.034,.042,0,-.012],[.028,.036,.075,0,.03],[.046,.042,.1,0,.045],[.056,.03,.08,0,.045]].map(q=>q.map(x=>x*v)),{n:14,m:8});for(let i=0;i<5;i++)k.h(c,[[(-.03+i*.016)*v,-.04*v,.12*v],[(-.036+i*.0185)*v,-.044*v,(.155-.007*i)*v],[(-.037+i*.019)*v,-.052*v,(.175-.009*i)*v]],.0095*v,.007*v,0,0,3,3)};
// ---------- tvář ----------
// c kůže; o: vek 0–1 (propadlé tváře a vrásky), nos, usta 0–1 otevření, brada, sir šířka, oci barva nebo 0, vic barva víček, rty, us uši, y posun, s velikost, zad:1 bez temene (pod čepici)
export const tvar=(k,c,o={})=>{const v=o.vek??.5,s=o.s||1,Y=o.y||0,w=o.sir||1,ob=o.brada??1,no=o.nos??1,us=o.usta||0,ot=o.ot?-1:1,mt=o.mat||'kuze',kk=o.kk||0;k.mat(mt);
 // řezy zdola: [y, šířka, předek, zadek]
 const P=[[-.022-.02*us,.022,.052,.0],[-.008-.02*us,.045*ob,.082*ob,-.008],[.018-.014*us,.058,.083,-.034],[.045,.066,.081,-.066],[.075,.074-.006*v,.08,-.088],[.1,.081,.08,-.102],[.128,.083,.081,-.108],[.155,.084,.086,-.112],[.185,.083,.08,-.11],[.21,.075,.062,-.098],[.232,.052,.032,-.07],[.243,.02,.002,-.034]],n=P.length-1;
 k.pl(c,(t,u)=>{const q=min(n-1e-6,t*n),i=q|0,f=q-i,R=[0,1,2,3].map(j=>cr(P[max(0,i-1)][j],P[i][j],P[i+1][j],P[min(n,i+2)][j],f)),a=u*T2,ca=cos(a),x=sin(a)*R[1]*w*(ca>0?1-.1*ca*ca:1),y=R[0];let z=ca>0?R[2]*ca**.62:-R[3]*ca;const ax=abs(x);
  if(ca>0){z+=.02*no*g(x,.0125)*g(y-.093,.03)+.03*no*g(x,.0135)*g(y-.082,.0165)+.0085*g(ax-.014,.009)*g(y-.076,.009);z-=(.021+.008*v)*g(ax-.034,.0165)*g(y-.121,.0145);z+=.0095*g(ax-.03,.024)*g(y-.142,.0085);z+=.0085*g(ax-.05,.018)*g(y-.093,.014);z-=.014*v*g(ax-.045,.018)*g(y-.05,.024);z+=.0075*g(x,.026)*g(y-.044,.0075)+.0065*g(x,.024)*g(y-.03+.012*us,.0075)-(.0075+.032*us)*g(x,.028+.004*us)*g(y-.0372+.006*us,.0035+.009*us);z+=.006*ob*g(x,.022)*g(y-.002,.014);z-=v*.0035*(g(ax-.028-.35*(.075-y),.005)*g(y-.055,.024));z-=v*.0018*sin(y*520)*g(y-.172,.018)*g(x,.05)}
  return[x*s*ot,Y+y*s,z*s*ot+(o.z||0)+(o.skl||0)*(.24-y)]},o.m||26,o.n||30,kk);
 const B=(c,p,r,ro,a=0,b=0,d=2)=>k.b(c,[p[0]*ot,p[1],p[2]*ot],r,[(ro?ro[0]:0)*ot,ro?ro[1]:0,ro?ro[2]*ot:0],a,b,d);
 if(us>.2)B('#120a0a',[0,Y+(.036-.006*us)*s,.062*s],[.022*s,(.006+.012*us)*s,.012*s],0,0,0,3);
 for(const q of SV){if(o.oci){k.mat('sklo');const x=q*.0335*w*s;B(o.oci,[x,Y+.1205*s,.0585*s],[.0128*s,.0128*s,.0128*s],0,.25,o.zar||0,3);if(o.zor!==0)B(o.zor||'#0c0a0a',[x,Y+.1205*s,.0705*s],[.0045*s,.0048*s,.003*s],0,.3,0,1);k.mat(mt);B(o.vic||c,[x,Y+.1275*s,.0592*s],[.0145*s,.0088*s,.0138*s],[.25,0,0],kk);B(o.vic||c,[x,Y+.112*s,.0585*s],[.0145*s,.0062*s,.0135*s],[-.2,0,0],kk)}
  if(o.us!==0)B(c,[q*.0845*w*s,Y+.108*s,-.012*s],[.0075*s,.022*s,.0135*s],[-.15,q*.35,0],kk)}
 k.mat(mt);if(o.krk!==0)loft(k,c,[[-.075,.04,.04,0,-.03],[-.03,.052,.052,0,-.024],[.0,.047,.048,0,-.026],[.04,.05,.05,0,-.022],[.085,.064,.056,0,-.018]].map(r=>r.map((x,i)=>x*s*(i==4?ot:1))),{n:12,m:6,y:Y,k:kk,f:a=>1+.07*g(abs(a)-.6,.25)})};
// plášť nebo košile z tažených řezů se záhyby: P jako u trupT, z síla záhybů, q hustota
export const saty=(k,c,P,o={})=>{const s=fz+=1.9;k.mat(o.mat||'latka');loft(k,c,P.map(([y,x,z,q])=>[-y,x,z,0,q||0]),{n:o.n||22,m:o.m||14,f:(a,t,r)=>1+(o.z??.05)*zah(a,t,s,o.q||9)*(o.w?o.w(-r):1)+(o.f?o.f(a,-r):0)})};
// část stejného tělesa mezi výškami y0 a y1, o něco silnější: pruhy na trikotu, opasky
export const pas=(k,c,P,y0,y1,o={})=>{const r=y=>{for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1];if((y-a[0])*(y-b[0])<=0){const t=(y-a[0])/(b[0]-a[0]||1);return[1,2,3].map(j=>(a[j]||0)+((b[j]||0)-(a[j]||0))*t)}}return P[0].slice(1)};const v=o.v??1.02,n=o.r||3;k.mat(o.mat||'latka');loft(k,c,Array.from({length:n},(_,i)=>{const y=y1+(y0-y1)*i/(n-1),q=r(y);return[-y,q[0]*v,q[1]*v,0,q[2]||0]}),{n:o.n||20,m:n,f:o.f?(a,t,s)=>o.f(a,t,s):null,k:o.k})};
// jizva nebo šev: čára s příčnými stehy
export const sev=(k,c,p,n=5,v=.012)=>{k.h(c,p,.003,.003,0,0,p.length*2,3);for(let i=0;i<n;i++){const t=(i+.5)/n*(p.length-1),q=min(p.length-2,t|0),f=t-q,a=p[q],b=p[q+1],x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f,z=a[2]+(b[2]-a[2])*f,l=hypot(b[0]-a[0],b[1]-a[1])||1,dx=-(b[1]-a[1])/l*v,dy=(b[0]-a[0])/l*v;k.h(c,[[x-dx,y-dy,z],[x,y,z+.003],[x+dx,y+dy,z]],.0024,.0024,0,0,2,3)}};
// vousy nebo vlasy: prameny z místa f(i) směrem dolů
export const vousy=(k,C,n,f,r=.012,kon=.002)=>{k.mat('srst');for(let i=0;i<n;i++)k.h(C[i%C.length],f(i,i/n),r,kon,0,0,4,3)};
// ---------- zapečené stíny a opotřebení ----------
const MK={kost:1,kov:2,latka:3,drevo:4,kuze:5,srst:10},sumn=(x,y,z)=>.5*sin(x*21+y*13+1.3*sin(z*17))+.3*sin(y*37-z*29+2*sin(x*19))+.2*sin(z*61+x*53+y*47);
const DAL=[1.7,3,4.8],VAH=[1,.75,.5];
// g hotový tvar, o.blato výška nad spodkem dílu, kam sahá bláto, o.sila stínu
export function zapec(G,o={}){const p=G.attributes.position.array,nr=G.attributes.normal.array,cl=G.attributes.color.array,ae=G.attributes.ae.array,I=G.index.array,n=p.length/3;if(!n)return G;
 G.computeBoundingBox();const b=G.boundingBox,mi=[b.min.x,b.min.y,b.min.z],D=[b.max.x-mi[0],b.max.y-mi[1],b.max.z-mi[2]],h=min(.05,max(.014,max(...D)/30)),N=D.map(d=>min(96,Math.ceil(d/h)+3)),V=new Float32Array(N[0]*N[1]*N[2]),ix=(x,y,z)=>{const a=floor((x-mi[0])/h+1.5),c=floor((y-mi[1])/h+1.5),d=floor((z-mi[2])/h+1.5);return a<0||c<0||d<0||a>=N[0]||c>=N[1]||d>=N[2]?-1:(d*N[1]+c)*N[0]+a};
 // zaplnění mřížky plochou trojúhelníků
 for(let t=0;t<I.length;t+=3){const a=I[t]*3,c=I[t+1]*3,d=I[t+2]*3,ux=p[c]-p[a],uy=p[c+1]-p[a+1],uz=p[c+2]-p[a+2],vx=p[d]-p[a],vy=p[d+1]-p[a+1],vz=p[d+2]-p[a+2],X=uy*vz-uz*vy,Y=uz*vx-ux*vz,Z=ux*vy-uy*vx,S=.5*sqrt(X*X+Y*Y+Z*Z),m=min(9,Math.ceil(sqrt(S)/h*1.2)),q=S/(m*(m+1)/2)/(h*h);for(let i=0;i<m;i++)for(let j=0;j<m-i;j++){const u=(i+.33)/m,v=(j+.33)/m,k=ix(p[a]+ux*u+vx*v,p[a+1]+uy*u+vy*v,p[a+2]+uz*u+vz*v);if(k>=0)V[k]+=q}}
 for(let i=0;i<V.length;i++)V[i]=min(1,V[i]*.8);
 // zakřivení: kam leží sousedé proti normále
 const K=new Float32Array(n),W=new Float32Array(n);for(let t=0;t<I.length;t+=3)for(let j=0;j<3;j++){const a=I[t+j],c=I[t+(j+1)%3],x=p[c*3]-p[a*3],y=p[c*3+1]-p[a*3+1],z=p[c*3+2]-p[a*3+2],l=sqrt(x*x+y*y+z*z)||1;K[a]+=(x*nr[a*4]+y*nr[a*4+1]+z*nr[a*4+2])/127/l;W[a]++;K[c]-=(x*nr[c*4]+y*nr[c*4+1]+z*nr[c*4+2])/127/l;W[c]++}
 const si=o.sila??1,bl=o.blato||0,dno=mi[1];
 for(let i=0;i<n;i++){const m=ae[i*4+2]>>4,zr=ae[i*4+1];if(zr>90)continue;const x=p[i*3],y=p[i*3+1],z=p[i*3+2],nx=nr[i*4]/127,ny=nr[i*4+1]/127,nz=nr[i*4+2]/127;let a=0;
  const tx=abs(ny)<.8?nz:0,ty=abs(ny)<.8?0:-nz,tz=abs(ny)<.8?-nx:ny,tl=sqrt(tx*tx+ty*ty+tz*tz)||1,sx=(ny*tz-nz*ty)/tl,sy=(nz*tx-nx*tz)/tl,sz=(nx*ty-ny*tx)/tl;
  for(let s=0;s<5;s++){const e=s?.75:0,ca=s==1?1:s==2?-1:0,cb=s==3?1:s==4?-1:0,dx=nx+e*(ca*tx/tl+cb*sx),dy=ny+e*(ca*ty/tl+cb*sy),dz=nz+e*(ca*tz/tl+cb*sz),l=1/(sqrt(dx*dx+dy*dy+dz*dz)||1);let o2=0;for(let r=0;r<3;r++){const d=h*DAL[r]*l,k=ix(x+dx*d,y+dy*d,z+dz*d);if(k>=0){const q=V[k]*VAH[r];if(q>o2)o2=q}}a+=o2*(s?.19:.24)}
  const kr=W[i]?K[i]/W[i]:0,ry=min(1,max(0,kr*2.6)),hr=min(1,max(0,-kr*2.2-.12)),su=sumn(x*o.m||x,y,z);
  let st=1-si*(.62*min(1,a)+.36*ry),R=cl[i*4]/255,Gg=cl[i*4+1]/255,B=cl[i*4+2]/255;
  // špína v koutech je teplejší a tmavší, hrany kovu, kosti a dřeva se odřou
  const te=1-st;R*=st+.1*te;Gg*=st+.03*te;B*=st;
  if(m==MK.kov||m==MK.drevo||m==MK.kost){const q=hr*(m==MK.kost?.22:.42)*(.6+.4*su);R+=(1-R)*q;Gg+=(1-Gg)*q*.95;B+=(1-B)*q*.86}
  if(m==MK.kuze){const q=.5+.5*su;R*=.9+.16*q;Gg*=.86+.2*q;B*=.88+.18*(1-q)}else if(m==MK.latka){const q=.84+.2*(.5+.5*su);R*=q;Gg*=q;B*=q}else if(m==MK.kost){const q=max(0,su-.1)*.4;R*=1-q*.35;Gg*=1-q*.55;B*=1-q*.8}
  if(bl){const q=min(1,max(0,(bl-(y-dno))/bl+.22*su))*.72;R=R*(1-q)+.17*q;Gg=Gg*(1-q)+.13*q;B=B*(1-q)+.095*q}
  cl[i*4]=round(min(1,R)*255);cl[i*4+1]=round(min(1,Gg)*255);cl[i*4+2]=round(min(1,B)*255)}
 return G}
