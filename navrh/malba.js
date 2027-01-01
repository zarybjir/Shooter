// Povrchy počítané grafickou kartou při startu: podlahy čtvrtí (barva s výškou, normály s hrubostí), jemné detaily materiálů, obtisky na zem a částice.
import{T}from'./jadro.js';
let r=null;export const nastavMalbu=x=>r=x;
const S=`precision highp float;uniform float uT,uZ;uniform sampler2D uV;varying vec2 u;
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031+uZ*.017);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h2(vec2 p){return vec2(h1(p),h1(p+vec2(37.2,17.7)));}
float vn(vec2 p,float P){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);vec2 a=mod(i,P),b=mod(i+1.,P);return mix(mix(h1(a),h1(vec2(b.x,a.y)),f.x),mix(h1(vec2(a.x,b.y)),h1(b),f.x),f.y);}
float fb(vec2 p,float P){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*vn(p,P);p=p*2.+vec2(3.,7.);P*=2.;a*=.5;}return s;}
float fb3(vec2 p,float P){return(.57*vn(p,P)+.29*vn(p*2.+3.,P*2.)+.14*vn(p*4.+7.,P*4.));}
float rg(vec2 p,float P){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*(1.-abs(vn(p,P)*2.-1.));p=p*2.+5.;P*=2.;a*=.5;}return s;}
// voronoi: x vzdálenost ke hraně, y náhoda buňky, zw střed
vec4 vo(vec2 p,float P,float j){vec2 n=floor(p),f=fract(p),mg,mr;float md=8.;vec2 id;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),c=mod(n+g,P),o=.5+(h2(c)-.5)*j,q=g+o-f;float d=dot(q,q);if(d<md){md=d;mr=q;mg=g;id=c;}}md=8.;for(int y=-2;y<3;y++)for(int x=-2;x<3;x++){vec2 g=mg+vec2(x,y),c=mod(n+g,P),o=.5+(h2(c)-.5)*j,q=g+o-f;if(dot(mr-q,mr-q)>1e-5)md=min(md,dot(.5*(mr+q),normalize(q-mr)));}return vec4(md,h1(id+9.),mr);}
// praskliny: tenké linie na hranách zvlněné sítě
float pr(vec2 p,float P){vec2 w=vec2(fb3(p*1.5,P*1.5),fb3(p*1.5+9.,P*1.5))-.5;vec4 v=vo(p+w*.9,P,1.);return smoothstep(.02,.0,v.x)*smoothstep(.58,.72,vn(p*.5+3.,P*.5));}
mat2 rt(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}`;
// výška, náhoda kusu, maska A (spára, tráva), maska B (skvrna, vložka). Textura pokrývá 12 × 12 jednotek.
const POVRCH=S+`
// kameny ve štěrku: x klenutá výška, y náhoda kamínku
vec2 ste(vec2 p,float P){vec2 n=floor(p),f=fract(p);float b=0.,id=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),c=mod(n+g,P);vec2 d=g+.5+(h2(c)-.5)*.8-f;d*=rt(h1(c+4.)*6.28);d.y*=1.+.6*h1(c+7.);float R=.3+.34*h1(c+2.),z=R*sqrt(max(0.,1.-dot(d,d)/(R*R)));if(z>b){b=z;id=h1(c+11.);}}return vec2(b*1.6,id);}
// trs trávy: stébla do všech stran od středu buňky
float trs(vec2 p,float P){vec2 n=floor(p),f=fract(p);float b=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),c=mod(n+g,P);vec2 d=g+.5+(h2(c)-.5)-f;float l=length(d),a=atan(d.y,d.x)+l*(h1(c+3.)-.5)*2.2,k=pow(abs(sin(a*(6.+floor(4.*h1(c+5.)))+h1(c)*6.)),3.);b=max(b,(.35+.65*k)*smoothstep(1.05,.1,l+.25*h1(c+8.)));}return b;}
// spára: hlína s kamínky
float spara(vec2 p){return .2+.17*ste(p*84.,84.).x+.1*fb3(p*30.,30.);}
// kde kus chybí a je vidět podklad
float chybi(float id,float k){return step(1.-k,fract(id*37.7+.13));}`;
const VYSKY=POVRCH+`
vec4 mr(vec2 p,vec2 n,float po,float sp){p.x*=n.x;p.y*=n.y;float ra=floor(p.y);p.x+=po*mod(ra,2.);vec2 i=vec2(mod(floor(p.x),n.x),mod(ra,n.y)),f=fract(p);vec2 m=vec2(12./n.x,12./n.y);vec2 e=min(f,1.-f)*m;float o=(vn(u*96.,96.)-.5)*.05;float d=min(e.x,e.y)+o*.6;d=min(d,length(max(vec2(.09)-e,0.))>.0?.09-length(max(vec2(.09)-e,0.))+o*.5:d);return vec4(d,h1(i+3.),i);}
void main(){vec2 p=u;float h=.5,id=0.,A=0.,B=0.,f=fb(p*24.,24.),g=fb(p*6.,6.);int t=int(uT+.5);
 float odr=(f-.5)*.08+smoothstep(.55,.8,fb3(p*34.,34.))*.055;// vyštípané hrany
 if(t==0){// hřbitovní dlažba z nepravidelných břidlic, místy chybí a roste v ní tráva
  vec2 w=(vec2(fb3(p*9.,9.),fb3(p*9.+5.,9.))-.5)*.035;vec4 v=vo((p+w)*8.,8.,.86);id=v.y;float s=smoothstep(.012,.045,v.x-odr*.62)*(1.-chybi(id,.09));
  float vr=fb(p*14.+id*30.,999.)*4.;float st=(floor(vr)+smoothstep(.75,1.,fract(vr)))*.028;
  float hs=.58+.14*id+st+.06*f+dot(v.zw,h2(vec2(id*91.,3.))-.5)*.26-pr(p*12.,12.)*.14,ho=spara(p)+.1*trs(p*40.,40.);h=mix(ho,hs,s);A=1.-s;B=smoothstep(.48,.66,g+(1.-smoothstep(.0,.25,v.x))*.12);}
 else if(t==1){// zahrada: trsy trávy, holá hlína s kamínky, zapadlé placáky
  vec4 v=vo(p*6.+(g-.5)*.7,6.,.9);float s=smoothstep(.1,.15,v.x-odr)*step(.8,v.y),hu=smoothstep(.36,.56,fb(p*5.+3.,5.));id=v.y;
  float hl=.24+.22*g+.1*f+.17*ste(p*60.,60.).x*smoothstep(.45,.7,fb3(p*16.,16.)),tr=.32+.42*trs(p*30.,30.)+.22*trs(p*53.+3.,53.);A=hu*(1.-s);h=mix(hl,max(hl,tr),A);h=mix(h,.5+.12*f+.08*v.y+dot(v.zw,h2(vec2(v.y*50.,1.))-.5)*.2,s);B=s;}
 else if(t==2||t==7||t==8||t==10){float n=t==2?8.:t==7?6.:t==8?8.:6.;vec4 m=mr(p,vec2(n),0.,0.);id=m.y;bool hl=t==8||t==10;float bz=hl?.02:.05,rz=hl?.35:1.,e=m.x-odr*(hl?.18:.55),ch=hl?0.:chybi(id,t==2?.05:.04),s=smoothstep(.004,bz,e)*(1.-ch*smoothstep(-.1,.12,f-.42+.2*g));vec2 ti=h2(m.zw)-.5,fr=fract(p*n)-.5;
  float hs=.62+(hl?.03:.1)*m.y+dot(ti,fr)*(hl?.03:.17);A=1.-s;float par=mod(m.z+m.w,2.);
  if(t==2){hs+=.07*f;hs-=pr(p*9.,9.)*.16;vec2 c=abs(fract((p*n+1.)*.5)-.5)*2.;float d=c.x+c.y;B=smoothstep(.37,.35,d);float dr=smoothstep(.33,.352,d)*smoothstep(.40,.37,d);hs=mix(hs,.62+.05*f,B);hs-=dr*.26;id=mix(par*.5+id*.5,.99,0.);}
  else if(t==7){hs+=.09*f-.13*smoothstep(.55,.1,length(fr))*step(.35,id)*.6;hs-=pr(p*7.+3.,7.)*.17;vec2 c=abs(fr);float ra=max(c.x,c.y);hs-=smoothstep(.01,.0,abs(ra-.4))*.1*step(id,.6);B=smoothstep(.5,.72,fb(p*5.+2.,5.)+.2*(1.-smoothstep(.0,.2,m.x)));}
  else if(t==8){hs+=.01*f;id=par*.5+id*.5;vec2 c=abs(fract(p*n/4.)-.5);float d=.5-max(c.x,c.y);B=smoothstep(.016,.011,d)*s;hs-=pr(p*6.,6.)*.09;}
  else{hs+=.01*f;id=par*.5+id*.5;vec2 q=fr;float a=atan(q.y,q.x),l=length(q);float s8=cos(a*8.)*.5+.5,st=mix(.13,.36,pow(s8,4.)*(.55+.45*(cos(a*4.)*.5+.5)));B=smoothstep(st+.008,st-.008,l)*step(.5,par);hs-=pr(p*7.,7.)*.1;}
  h=mix(spara(p)*(hl?.9:1.)+(hl?.3:0.)*(1.-ch),hs,s);if(t==7)h=mix(h,max(h,.5+.12*fb3(vec2(p.x*14.,p.y*60.),60.)),B*smoothstep(.8,.45,h));}
 else if(t==3){// široká prkna, sesychání, suky, hřebíky
  float n=22.,y=p.y*n,ra=floor(y),fy=fract(y),d=3.,sx=p.x*d+h1(vec2(ra,1.))*d;float kx=floor(sx),fx=fract(sx);id=h1(vec2(mod(kx,d),ra+7.));float wy=(fb3(vec2(p.x*12.,ra),999.)-.5)*.012;float e=min(min(fy,1.-fy)*12./n+wy,min(fx,1.-fx)*12./d)-smoothstep(.6,.8,f)*.015;
  float w=fb3(vec2(p.x*7.,p.y*26.+id*4.),999.);vec2 kc=vec2(fx-.15-.7*h1(vec2(id,2.)),(fy-.2-.6*h1(vec2(id,3.)))*.136);float kn=length(kc*vec2(4.,4.)*vec2(.55,1.)),su=smoothstep(.13,.02,kn)*step(.45,h1(vec2(id,5.)));float gr=fb(vec2(p.x*8.,p.y*150.+w*9.+id*9.+su*4.),1200.);gr=mix(gr,.5+.5*sin(kn*90.),su*.8);
  h=smoothstep(.004,.03,e)*(.58+.14*id)+gr*.16-su*.05+(fy-.5)*(id-.5)*.22-.05*(4.*(fy-.5)*(fy-.5));h-=smoothstep(.66,.8,fb(vec2(p.x*5.,p.y*130.+id*20.),999.))*.2;A=1.-smoothstep(.0,.022,e);vec2 hr=vec2(min(fx,1.-fx)*12./d-.12,abs(abs(fy-.5)*12./n-.13));B=smoothstep(.026,.018,length(hr));h-=B*.08;}
 else if(t==4){// katakomby: velké otesané desky v řadách
  float n=8.,y=p.y*n+(vn(vec2(p.x*4.,3.),4.)-.5)*.1,ra=floor(y),d=5.;float sx=p.x*d+.5*mod(ra,2.)+.34*(h1(vec2(mod(ra,n),2.))-.5);float kx=floor(sx),fx=fract(sx),fy=fract(y);id=h1(vec2(mod(kx,d),mod(ra,n)));float e=min(min(fy,1.-fy)*12./n,min(fx,1.-fx)*12./d)-odr,s=smoothstep(.01,.06,e)*(1.-chybi(id,.06)*smoothstep(.0,.1,f-.4));
  float hs=.56+.15*id+.09*f+.05*g+dot(vec2(fx,fy)-.5,h2(vec2(id*77.))-.5)*.24-pr(p*8.,8.)*.16;{vec2 z=rt(h1(vec2(id,8.))*3.14)*(vec2(fx,fy)-.5);hs-=.022*smoothstep(.3,.9,sin(z.x*74.+f*9.))*step(.7,id)*smoothstep(.35,.6,f);}h=mix(spara(p),hs,s);A=1.-s;B=smoothstep(.47,.64,fb(p*5.+1.,5.));}
 else if(t==5||t==11){// cihly na plocho, sešlapané, mezi nimi vyplavená malta
  vec2 n=t==5?vec2(16.,34.):vec2(14.,28.);float y=p.y*n.y,ra=floor(y);float sx=p.x*n.x+.5*mod(ra,2.),kx=floor(sx),fx=fract(sx),fy=fract(y);id=h1(vec2(mod(kx,n.x),ra));float e=min(min(fy,1.-fy)*12./n.y,min(fx,1.-fx)*12./n.x)-odr*.45,s=smoothstep(.004,.035,e)*(1.-chybi(id,.035));
  float hs=.52+.17*id+.12*f+dot(vec2(fx,fy)-.5,h2(vec2(id*77.))-.5)*.14-smoothstep(.62,.72,fb3(p*40.,40.))*.09*id;h=mix(.3+.1*f+.1*ste(p*110.,110.).x,hs,s);A=1.-s;B=smoothstep(.48,.64,fb(p*4.+3.,4.));if(t==11)B=smoothstep(.55,.6,fb(p*5.+8.,5.)+f*.05);}
 else if(t==6){// rostlá skála: ulámané plotny v různé výšce a kapsy se štěrkem
  vec2 w=(vec2(fb3(p*7.,7.),fb3(p*7.+5.,7.))-.5)*.16;vec4 v=vo((p+w)*6.,6.,1.);vec4 v2=vo((p+w*.6)*15.+3.,15.,1.);id=v.y;float st=smoothstep(.0,.05,v.x-odr*.5),s2=smoothstep(.0,.035,v2.x);
  float hs=.42+.26*id+.1*v2.y*s2+dot(v.zw,h2(vec2(id*31.,2.))-.5)*.34+dot(v2.zw,h2(vec2(v2.y*31.,2.))-.5)*.14+.08*f-(1.-s2)*.05;float ka=smoothstep(.5,.62,fb(p*6.+8.,6.)+.06*(1.-st));h=mix(.22+.1*f,hs,st);h=mix(h,.3+.24*ste(p*46.,46.).x+.1*ste(p*90.+4.,90.).x,ka);A=ka;B=smoothstep(.42,.25,h)*(1.-ka);}
 else if(t==12){// kočičí hlavy zatopené ulice
  vec2 w=(vec2(fb3(p*8.,8.),fb3(p*8.+5.,8.))-.5)*.03;vec4 v=vo((p+w)*vec2(17.,17.),17.,.5);id=v.y;float e=v.x-odr*.35,s=smoothstep(.03,.1,e)*(1.-chybi(id,.03));float ky=1.-pow(clamp(length(v.zw)*1.55,0.,1.),3.);h=mix(spara(p)*.9,.42+.16*id+.17*ky+.07*f,s);A=1.-s;B=smoothstep(.46,.66,fb(p*6.+2.,6.));}
 else if(t==13){// bláto: měkké vlny, vyjeté koleje, otisky bot
  float ko=0.;for(int i=0;i<2;i++){float c=.27+.46*float(i)+(fb3(vec2(p.x*3.,float(i)*7.),3.)-.5)*.22,d1=abs(abs(p.y-c)-.052);ko=max(ko,smoothstep(.02,.004,d1)*smoothstep(.3,.6,fb3(vec2(p.x*5.,float(i)*3.),5.)));}h=.34+.3*g+.09*f-.13*ko;vec2 q=p*9.,c=floor(q);vec2 z=(fract(q)-.5-(h2(mod(c,9.))-.5)*.5)*rt(h1(mod(c,9.)+2.)*6.28);float bo=max(smoothstep(.13,.1,length(z*vec2(1.5,1.))),smoothstep(.1,.075,length((z-vec2(0.,.2))*vec2(1.5,1.2))))*step(.55,h1(mod(c,9.)+6.));h-=bo*.12;h+=.1*ste(p*50.,50.).x*smoothstep(.6,.7,fb3(p*13.,13.));A=smoothstep(.5,.68,fb(p*7.+3.,7.))*(1.-ko);h=mix(h,h+.2*trs(p*38.,38.),A);B=ko;id=g;}
 else if(t==14){// solná krusta: velké kry, tenké vyrostlé lemy, zrnitý povrch
  vec2 w=(vec2(fb3(p*8.,8.),fb3(p*8.+5.,8.))-.5)*.06;vec4 v=vo((p+w)*7.,7.,.95),v2=vo((p+w*1.6)*19.+7.,19.,1.);id=v.y;float l1=smoothstep(.07,.0,v.x-odr*.3)*(.5+.7*f),l2=smoothstep(.045,.0,v2.x)*smoothstep(.42,.6,fb3(p*9.,9.));A=max(l1,l2*.7);float zr=ste(p*120.,120.).x;h=.42+.1*id+.17*l1+.08*l2+.1*f+.09*zr+dot(v.zw,h2(vec2(id*31.,2.))-.5)*.14-.12*smoothstep(.6,.72,fb(p*11.,11.));B=smoothstep(.52,.7,fb(p*5.+4.,5.));}
 else if(t==15){// litinové pláty, slzy jen v sešlapaných pruzích, nýty
  vec4 m=mr(p,vec2(5.),0.,0.);id=m.y;vec2 q=abs(fract(p*5.)-.5);float ny=length(vec2(.44)-q);vec2 z=p*40.;float o=mod(floor(z.x)+floor(z.y),2.);vec2 c=fract(z)-.5;c=o>.5?vec2(c.x+c.y,c.x-c.y):vec2(c.x-c.y,c.x+c.y);float ko=smoothstep(1.,.7,length(c*vec2(2.,6.)))*smoothstep(.36,.56,fb3(p*6.,6.)+.3*(id-.5))*step(.3,id);vec2 fr=fract(p*5.)-.5;h=smoothstep(.002,.018,m.x)*(.44+.05*id)+.05*f+.1*ko+dot(h2(m.zw)-.5,fr)*.07;h+=.2*smoothstep(.034,.018,ny)-.05*smoothstep(.06,.04,ny);h-=smoothstep(.62,.7,fb(p*8.+2.,8.))*.06;A=1.-smoothstep(.002,.012,m.x);B=smoothstep(.5,.7,fb(p*6.+id*3.,999.));}
 else if(t==16){// sníh: závěje, vlnky od větru, slehlá krusta
  float d=fb3(p*3.+.5,3.),w2=p.y*10.+p.x*3.+(fb3(p*3.,3.)-.5)*4.,v1=pow(.5+.5*sin(6.2832*w2),2.),v2=pow(.5+.5*sin(6.2832*(w2*2.6+fb3(p*9.,9.)*3.)),2.);h=.25+.5*d+.1*v1*smoothstep(.36,.62,fb3(p*4.+3.,4.))+.035*v2*smoothstep(.5,.7,fb3(p*5.+9.,5.))+.03*f;B=step(.994,h1(floor(p*420.)));A=smoothstep(.52,.68,fb(p*6.+7.,6.));id=d;}
 else if(t==17){// louka: husté trsy různé délky, místy holá hlína a spadané listí
  float ho=smoothstep(.62,.74,fb(p*6.+5.,6.)),t1=trs(p*22.+(g-.5)*1.5,22.),t2=trs(p*41.+3.,41.),t3=trs(p*72.+7.,72.);float tr=.2+.16*g+.34*t1+.24*t2+.14*t3;vec2 ls=ste(p*30.+2.,30.);float li_=smoothstep(.2,.34,ls.x)*step(.62,ls.y)*smoothstep(.42,.58,fb(p*4.+1.,4.));A=1.-ho;h=mix(.22+.14*f+.12*ste(p*70.,70.).x,tr,A);h=mix(h,max(h,.5+.1*ls.x),li_);B=li_;id=ls.y;}
 else if(t==18){// štěrková cesta: drobný kámen, vyjeté koleje, trávou zarostlé kraje
  vec2 s1=ste(p*44.,44.),s2=ste(p*80.+3.,80.);float ko=smoothstep(.5,.62,fb3(p*5.+2.,5.));h=.26+.1*g+.3*s1.x+.2*s2.x*(1.-step(.3,s1.x)*.6)+.05*f-.07*ko;id=s1.x>.18?s1.y:s2.y;A=smoothstep(.66,.76,fb(p*9.+4.,9.));h=mix(h,h+.3*trs(p*46.,46.),A);B=ko;}
 else{// knihovna: parkety po čtvercích
  vec2 q=p*14.,c=floor(q),e=fract(q);float o=mod(c.x+c.y,2.);if(o>.5)e=e.yx;float k=floor(e.y*4.),fy=fract(e.y*4.);id=h1(mod(c,14.)*4.+k+.5);float dd=min(min(fy,1.-fy)*.214,min(e.x,1.-e.x)*.857)-odr*.1;vec2 gq=o>.5?p.yx:p;float gr=fb(vec2(gq.x*20.,gq.y*260.+id*7.),1800.),ch=chybi(id,.02);h=smoothstep(.0,.014,dd)*(.6+.09*id)+gr*.13;h=mix(h,.25+.1*f,ch);A=max(ch,1.-smoothstep(.0,.011,dd));h-=smoothstep(.6,.8,fb(p*9.,9.))*.05;B=ch;}
 gl_FragColor=vec4(h,id,A,B);}`;
const BARVY=POVRCH+`uniform float uR,uN;
vec3 mx3(vec3 a,vec3 b,vec3 c,float k){return k<.5?mix(a,b,k*2.):mix(b,c,k*2.-1.);}
float V(vec2 p){return texture2D(uV,p).x;}
void main(){vec2 p=u;float e=1./uR;vec4 v=texture2D(uV,p);float h=v.x,l=V(p-vec2(e,0.)),q=V(p+vec2(e,0.)),d=V(p-vec2(0.,e)),k=V(p+vec2(0.,e));
 // zastínění spár a ohlazené hrany z okolí bodu
 float o=0.,kv=0.;for(int i=0;i<8;i++){float a=float(i)*.785;vec2 z=vec2(cos(a),sin(a))*e*uR/1024.;float n1=V(p+z*4.),n2=V(p+z*9.),n3=V(p+z*20.);o+=max(0.,n1-h)*.8+max(0.,n2-h)+.6*max(0.,n3-h);kv+=h-.5*(n1+n2);}float ao=clamp(1.-o*.21,.2,1.);kv*=.125;float hrana=smoothstep(.01,.09,kv),dul=smoothstep(.0,.1,-kv);
 // stín od měsíce, který dopadá šikmo přes kameny
 float mes=0.;for(int i=1;i<9;i++){float s=float(i)*2.*uR/1024.;mes=max(mes,V(p+vec2(-.51,-.86)*e*s)-h-float(i)*.021);}ao*=1.-.5*smoothstep(.0,.11,mes);
 int t=int(uT+.5);float f=fb(p*48.,48.),g=fb(p*5.+7.,5.),jm=fb3(p*150.,150.),id=v.y,A=v.z,B=v.w,ro=.8;vec3 c;float sn=1.;
 vec3 hlina=mix(vec3(.21,.175,.14),vec3(.33,.285,.235),f)*(.72+.75*jm);vec2 kam=ste(p*84.,84.);hlina=mix(hlina,vec3(.33,.32,.31)*(.6+.7*kam.y),smoothstep(.35,.6,kam.x)*.8);
 vec3 mech=mix(vec3(.13,.16,.08),vec3(.24,.27,.13),jm)*(.7+.6*f);float hr=1.,sk=1.;
 if(t==0){c=mx3(vec3(.31,.33,.37),vec3(.38,.385,.40),vec3(.44,.42,.40),id)*(.8+.4*f);c=mix(c,hlina,A);c=mix(c,mech,A*smoothstep(.4,.56,g)*.9);c=mix(c,vec3(.27,.30,.21)*(.6+.8*jm),B*(1.-A)*.42);ro=mix(.62,.95,max(A,B*.6));sn=1.;}
 else if(t==1){c=mix(hlina,hlina*vec3(1.05,.92,.8),g);vec3 tr=mx3(vec3(.10,.125,.065),vec3(.20,.225,.115),vec3(.37,.35,.20),clamp((h-.3)*2.2,0.,1.))*(.75+.5*f);tr=mix(tr,tr*vec3(1.2,1.,.7),smoothstep(.5,.7,g));c=mix(c,tr,A);c=mix(c,vec3(.37,.375,.38)*(.65+.6*f),B);c=mix(c,mech,B*smoothstep(.48,.66,g)*.5);ro=mix(.95,.7,B);hr=.5;}
 else if(t==2){vec3 a=id>.5?vec3(.42,.395,.365):vec3(.285,.27,.275);c=a*(.78+.4*f)*(.86+.28*fract(id*7.));c=mix(c,vec3(.31,.16,.14)*(.8+.4*f),B*.85);c=mix(c,hlina,A);c*=mix(1.,.66,smoothstep(.45,.7,g)*.8);ro=mix(.45,.85,smoothstep(.3,.7,g));}
 else if(t==3){c=mx3(vec3(.23,.185,.15),vec3(.31,.25,.20),vec3(.36,.315,.265),id)*(.5+.75*h)*(.82+.36*f);c=mix(c,vec3(.34,.33,.31)*(.6+.6*h),smoothstep(.42,.7,g)*.55);c=mix(c,vec3(.05,.045,.04),A);c=mix(c,vec3(.16,.12,.10),B);ro=mix(.74,.5,B);sn=.8;}
 else if(t==4){c=mx3(vec3(.29,.30,.285),vec3(.355,.36,.335),vec3(.41,.395,.345),id)*(.78+.42*f);c=mix(c,hlina*vec3(.9,.95,.85),A);c=mix(c,vec3(.20,.225,.16)*(.6+.8*jm),B*(.4+.4*A));ro=mix(.66,.4,smoothstep(.45,.65,g));ro=mix(ro,.9,A);}
 else if(t==5){c=mx3(vec3(.27,.235,.22),vec3(.34,.285,.25),vec3(.31,.31,.31),id)*(.72+.5*f);c=mix(c,vec3(.17,.165,.155)*(.7+.6*jm),A);c=mix(c,vec3(.15,.185,.145)*(.7+.5*jm),B*.6);ro=mix(.6,.3,B);sk=.7;}
 else if(t==6){c=mx3(vec3(.25,.24,.245),vec3(.315,.295,.285),vec3(.37,.345,.32),id)*(.62+.6*h)*(.78+.44*f);vec2 z=ste(p*46.,46.);c=mix(c,mix(vec3(.23,.21,.19),vec3(.42,.40,.375),z.y)*(.5+.75*min(1.,z.x*1.6)),A);c=mix(c,vec3(.19,.225,.17)*(.6+.8*jm),smoothstep(.55,.7,g)*.5);ro=mix(.78,.34,B);sn=1.05;}
 else if(t==7){c=mx3(vec3(.40,.335,.255),vec3(.47,.395,.30),vec3(.44,.39,.32),id)*(.78+.36*f);c=mix(c,hlina,A);c=mix(c,vec3(.47,.395,.29)*(.85+.25*jm),B*.75);ro=.86;}
 else if(t==8){vec2 w=p*3.+(vec2(fb(p*6.,6.),fb(p*6.+4.,6.))-.5)*1.4;float zi=pow(1.-abs(fb(w*3.+id*3.,64.)*2.-1.),9.),z2=pow(1.-abs(fb(w*7.+id*9.,64.)*2.-1.),14.);vec3 a=id>.5?vec3(.44,.42,.405):vec3(.235,.215,.23);c=a*(.86+.24*f);c=mix(c,id>.5?vec3(.29,.275,.285):vec3(.42,.38,.36),zi*.6+z2*.35);c=mix(c,vec3(.40,.32,.19),B);c=mix(c,hlina*.8,A*(1.-B));float pra=smoothstep(.42,.7,g);ro=mix(.2,.66,pra);c=mix(c,vec3(.32,.30,.285),pra*.35);sn=.7;hr=.5;}
 else if(t==9){c=mx3(vec3(.255,.18,.125),vec3(.32,.23,.16),vec3(.375,.28,.195),id)*(.6+.6*h)*(.85+.3*f);c=mix(c,vec3(.05,.04,.035),A);float pra=smoothstep(.42,.68,g);ro=mix(.34,.78,pra);c=mix(c,vec3(.27,.235,.20)*(.8+.4*f),pra*.45);sn=.7;}
 else if(t==10){vec3 a=id>.5?vec3(.21,.22,.25):vec3(.145,.15,.18);float ze=smoothstep(.55,.8,h1(floor(p*620.)))*.08;c=a*(.8+.4*f)+ze*.6;c=mix(c,vec3(.27,.28,.30)*(.7+.5*f),B*.8);c=mix(c,vec3(.05),A*.8);float pra=smoothstep(.45,.72,g);ro=mix(.13,.5,pra);c=mix(c,vec3(.24,.245,.26),pra*.35);sn=.6;hr=.5;}
 else if(t==12){c=mx3(vec3(.25,.275,.28),vec3(.31,.33,.325),vec3(.38,.38,.35),id)*(.62+.5*h+.3*f);c=mix(c,hlina*vec3(.75,.85,.8),A);c=mix(c,vec3(.14,.20,.14)*(.6+.8*jm),B*(.3+.55*A));ro=mix(.42,.85,A);sn=.95;}
 else if(t==13){c=mix(vec3(.17,.155,.12),vec3(.33,.30,.24),clamp(h*1.25,0.,1.))*(.72+.5*f);c=mix(c,mix(vec3(.10,.13,.07),vec3(.25,.27,.15),clamp(h*1.8-.5,0.,1.)),A);c=mix(c,vec3(.36,.35,.33)*(.6+.7*kam.y),smoothstep(.6,.7,fb3(p*13.,13.))*smoothstep(.2,.5,ste(p*50.,50.).x));ro=mix(.42,.9,smoothstep(.3,.5,h));}
 else if(t==14){c=mx3(vec3(.36,.355,.385),vec3(.43,.415,.43),vec3(.48,.46,.455),id)*(.74+.3*h+.22*f);c=mix(c,vec3(.60,.585,.58),min(1.,A)*.55);c=mix(c,vec3(.31,.275,.29)*(.75+.5*f),B*.6);c+=step(.988,h1(floor(p*500.)))*.14;ro=mix(.5,.8,f);hr=.5;}
 else if(t==15){c=mx3(vec3(.21,.205,.205),vec3(.26,.25,.245),vec3(.30,.285,.275),id)*(.74+.44*f);c=mix(c,vec3(.275,.195,.145)*(.55+.8*jm)*(.7+.5*f),B*.75);c=mix(c,vec3(.045),A);ro=mix(.42,.88,B);sn=.85;hr=1.4;}
 else if(t==16){c=mix(vec3(.55,.60,.68),vec3(.70,.735,.78),clamp(h*1.2-.1,0.,1.))*(.92+.1*jm);c=mix(c,vec3(.58,.62,.68),A*.35);c+=B*.22;ro=mix(.8,.45,A);sn=1.5;hr=.2;}
 else if(t==17){vec3 tr=mx3(vec3(.085,.105,.055),vec3(.17,.215,.095),vec3(.33,.35,.17),clamp((h-.24)*1.9,0.,1.))*(.8+.45*f);tr=mix(tr,tr*vec3(1.3,1.04,.72),smoothstep(.48,.72,g));c=mix(hlina*.85,tr,A);vec3 lc=mx3(vec3(.30,.16,.07),vec3(.42,.26,.10),vec3(.50,.36,.15),fract(id*13.7));c=mix(c,lc*(.7+.5*jm),B*.9);ro=.95;hr=.45;sn=1.1;}
 else if(t==18){c=mx3(vec3(.30,.285,.27),vec3(.42,.395,.36),vec3(.54,.51,.46),fract(id*7.3))*(.55+.75*h+.25*f);c=mix(c,hlina*1.05,smoothstep(.42,.3,h)*.8);c=mix(c,c*vec3(.8,.78,.76),B*.6);c=mix(c,mech*1.1,A*.85);ro=.9;hr=.6;}
 else{c=mx3(vec3(.25,.215,.20),vec3(.31,.265,.245),vec3(.35,.315,.295),id)*(.7+.52*f);c=mix(c,vec3(.13,.11,.105)*(.7+.6*jm),A);float kr=B*(1.-smoothstep(.55,.95,h)*.45);c=mix(c,vec3(.15,.04,.035)*(.7+.5*f),kr*.8);ro=mix(.7,.3,kr);}
 c*=1.+hrana*.42*hr-dul*.34*sk;c*=.86+.28*jm;ro=mix(ro,ro*.8,hrana*.5);
 if(uN<.5)gl_FragColor=vec4(clamp(c,0.,1.),h);else{vec2 n=vec2(l-q,d-k)*sn*7.*(uR/1024.);n=n/sqrt(1.+dot(n,n));gl_FragColor=vec4(n*.5+.5,clamp(ro+(f-.5)*.12,.08,1.),ao);}}`;
const DETAIL=S+`float H(vec2 p,int t){if(t==0)return fb(p*20.,20.)*.8+.35*rg(p*44.,44.)-smoothstep(.62,.74,fb3(p*46.,46.))*.35;if(t==1)return fb(p*14.,14.)*.5-smoothstep(.6,.8,fb3(p*70.,70.))*.3-pr(p*7.,7.)*.5;if(t==2){float s=0.;for(int i=0;i<3;i++){vec2 q=i==1?p.yx:p;s+=smoothstep(.72,.8,vn(vec2(q.x*(6.+float(i)*4.),q.y*230.)+float(i)*9.,1200.))*.16;}return .5+fb(p*7.,7.)*.4-s;}
 if(t==3){vec2 q=p*64.+(vec2(fb3(p*8.,8.),fb3(p*8.+3.,8.))-.5)*2.;float a=abs(sin(q.x*3.1416)),b=abs(sin(q.y*3.1416));float k=step(.5,fract((floor(q.x)+floor(q.y))*.5));return mix(a,b,k)*.4+fb(p*10.,10.)*.9+.2*fb(p*90.,90.);}
 if(t==4){float w=fb3(vec2(p.x*6.,p.y*3.),6.);return fb(vec2(p.x*70.+w*6.,p.y*5.),400.)*.9-smoothstep(.62,.72,vn(vec2(p.x*60.+w*4.,p.y*3.),400.))*.35;}
 if(t==8){float n=6.,y=p.y*n,ra=floor(y);float sx=p.x*3.+.5*mod(ra,2.)+.24*(h1(vec2(ra,2.))-.5);float kx=floor(sx),fx=fract(sx),fy=fract(y),id=h1(vec2(mod(kx,3.),ra)),f=fb(p*18.,18.);float e=min(min(fy,1.-fy)/n,min(fx,1.-fx)/3.)+(f-.5)*.022;return smoothstep(.003,.022,e)*(.42+.24*id)+.34*f+dot(vec2(fx,fy)-.5,h2(vec2(id*77.))-.5)*.22-pr(p*6.,6.)*.2-smoothstep(.62,.75,fb3(p*30.,30.))*.12;}
 if(t==10){float w=fb3(vec2(p.x*7.,p.y*4.),7.);return fb(vec2(p.x*80.+w*14.,p.y*9.+w*2.),400.)*.75+.35*fb(p*8.,8.);}
 if(t==9){float n=7.,y=p.y*n,ra=floor(y),sx=p.x*7.+.5*mod(ra,2.),fx=fract(sx),fy=fract(y),id=h1(vec2(mod(floor(sx),7.),ra)),f=fb(p*24.,24.);float e=min(fx,1.-fx);return smoothstep(.0,.05,e)*(1.-fy)*.55*(.75+.4*id)+.3*f+.12;}
 if(t==5)return fb(p*9.,9.)*.6+.3*rg(p*16.,16.)*.6-smoothstep(.0,.35,.3-vo(p*46.,46.,1.).x)*.12;if(t==6)return rg(vec2(p.x*14.,p.y*14.),14.)*.6+fb(p*30.,30.)*.5;return fb(p*5.,5.)*.5+.12*rg(p*9.,9.);}
void main(){int t=int(uT+.5);float e=1./512.,h=H(u,t),x=H(u+vec2(e,0.),t)-h,y=H(u+vec2(0.,e),t)-h,g=fb(u*7.+3.,7.),f=fb(u*60.,60.);vec2 n=-vec2(x,y)*(t==3?5.:t==2?5.:7.);n=n/sqrt(1.+dot(n,n));if(t==8||t==9){vec2 q=-vec2(x,y)*11.;n=q/sqrt(1.+dot(q,q));}
 float a=t==10?.05+h*.95:t>7?.02+h*.95+(g-.5)*.3:t==0?.25+h*.55+(g-.5)*.6:t==1?.2+.75*h+(g-.5)*.9:t==2?.28+(g-.5)*.9+h*.35:t==3?.2+h*.4+(g-.5)*.5:t==4?.05+h*.95:t==5?.3+(g-.5)*.4+h*.42:.2+h*.6;float ro=t==2?.25+g*.9:.5+(f-.5)*.8;gl_FragColor=vec4(n*.5+.5,clamp(a,0.,1.),clamp(ro,0.,1.));}`;
const SUM=S+`void main(){gl_FragColor=vec4(smoothstep(.2,.8,fb(u*5.,5.)),smoothstep(.2,.8,fb(u*5.+9.,5.)),rg(u*6.,6.),fb(u*20.,20.));}`;
// obtisky na podlahu: atlas 4×4 v barvě
export const OB={koberec:0,kruh:1,mriz:2,prasklina:3,mech:4,listi:5,kosti:6,pavucina:7,louze:8,vosk:9,hlina:10,medailon:11,listy:12,rozbite:13,stin:14,okno:15};
const OBTISKY=S+`float us(vec2 p,vec2 a,vec2 b){vec2 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.));}
void main(){vec2 c=u*4.,k=floor(c);int t=int(k.x+(3.-k.y)*4.+.5);vec2 p=(fract(c)-.5)*2.;float l=length(p),a=atan(p.y,p.x),f=fb(p*9.+20.,999.),g=fb(p*2.6+k*7.,999.),al=0.;vec3 o=vec3(.3);
 if(t==0){vec2 q=abs(p*vec2(1.,1.62));float d=max(q.x,q.y);float ok=.94+(vn(p*60.,999.)-.5)*.05;vec3 cr=vec3(.33,.06,.07);o=cr*(.7+.6*f);float r=max(abs(p.x),abs(p.y*1.62));o=mix(o,vec3(.42,.32,.16),smoothstep(.02,.0,abs(r-.84))+smoothstep(.012,.0,abs(r-.76)));vec2 m=vec2(fract(p.x*3.)-.5,fract(p.y*4.9)-.5);float or=smoothstep(.05,.02,abs(length(m)-.28+.08*cos(atan(m.y,m.x)*4.)));o=mix(o,vec3(.40,.30,.15),or*step(r,.72)*.8);o*=.7+.35*sin(p.x*300.)*sin(p.y*300.);al=smoothstep(ok,ok-.02,max(abs(p.x),abs(p.y*1.62)))*(1.-smoothstep(.56,.7,g)*.85);o*=.6+.5*g;}
 else if(t==1){float s=0.;for(int i=0;i<3;i++){float R=i==0?.92:i==1?.8:.5;s=max(s,smoothstep(.022,.0,abs(l-R)));}for(int i=0;i<5;i++){float x=float(i)*2.513-1.571,y=x+2.513;s=max(s,smoothstep(.02,.0,us(p,.8*vec2(cos(x),sin(x)),.8*vec2(cos(y),sin(y)))));}float z=floor(a*24./6.2832),za=fract(a*24./6.2832)-.5;vec2 zq=vec2(za*.23,l-.86);float zn=0.;for(int i=0;i<3;i++){vec2 r1=(h2(vec2(z,float(i)))-.5)*vec2(.12,.08),r2=(h2(vec2(z,float(i)+5.))-.5)*vec2(.12,.08);zn=max(zn,smoothstep(.012,.0,us(zq,r1,r2)));}s=max(s,zn);o=vec3(.62,.5,.5)*(.7+.6*f);al=s*(.45+.7*g)*smoothstep(1.,.95,l);}
 else if(t==2){float R=.78;vec2 q=abs(fract(p*3.2)-.5);float m=min(q.x,q.y);float ty=smoothstep(.13,.17,max(q.x,q.y)*0.+.5-m*1.);float b=smoothstep(.30,.36,max(q.x,q.y));float ob=smoothstep(.06,.03,abs(l-.74));o=mix(vec3(.01),vec3(.24,.22,.21)*(.6+.7*f),max(b,ob));al=smoothstep(R+.02,R,l);}
 else if(t==3){float s=0.;vec2 w=(vec2(fb(p*3.,999.),fb(p*3.+4.,999.))-.5)*.7;float za=a+w.x*2.6;float n=7.,sa=abs(fract(za*n/6.2832)-.5)*6.2832/n*l;s=smoothstep(.03*(1.-l)+.004,.0,sa);vec4 v=vo((p+w)*3.4,999.,1.);s=max(s,smoothstep(.02,.0,v.x)*.8);o=vec3(.03,.028,.026);al=s*smoothstep(.95,.25,l);}
 else if(t==4){float d=1.-smoothstep(.25,.95,l+(g-.5)*1.5);float b=fb(p*26.,999.);o=mix(vec3(.10,.115,.065),vec3(.20,.215,.125),b)*(.6+.7*f);al=d*smoothstep(.3,.5,b+d*.35);}
 else if(t==5||t==12||t==13||t==6){float b=0.;o=vec3(.2);for(int i=0;i<46;i++){float z=float(i);vec2 r1=h2(vec2(z,t)),q0;float ro=pow(r1.x,.65)*.82,ra=r1.y*6.283;q0=vec2(cos(ra),sin(ra))*ro;vec2 q=(p-q0)*rt(h1(vec2(z,t+3))*6.283);float h=h1(vec2(z,t+9));
   if(t==5){float w=.075*(.7+.6*h);q/=w;float L=length(vec2(q.x*.62,q.y*(1.15+.25*q.x)));float e=smoothstep(1.,.85,L+(vn(q*3.+z,999.)-.5)*.3);if(e>.0){vec3 cl=mix(mix(vec3(.30,.16,.08),vec3(.38,.25,.11),h),vec3(.22,.12,.09),h1(vec2(z,1.)));cl*=.6+.5*vn(q*4.,999.)+.25*smoothstep(.12,.0,abs(q.y));o=mix(o,cl,e);b=max(b,e);}float sh=smoothstep(1.5,.9,length((q+vec2(.2,.25))*vec2(.62,1.)));b=max(b,sh*.35*(1.-e));if(e<.5&&b<.4)o=mix(o,vec3(.03),sh*.6);}
   else if(t==12&&i<11){q/=vec2(.13,.17);float d=max(abs(q.x),abs(q.y)),e=smoothstep(1.02,.97,d+(vn(q*5.+z,999.)-.5)*.1);if(e>0.){float ri=smoothstep(.12,.05,abs(fract(q.y*5.)-.5))*step(abs(q.x),.78)*step(.3,vn(vec2(q.x*14.,floor(q.y*5.)+z),999.));vec3 cl=vec3(.55,.47,.34)*(.65+.4*h)*(1.-.35*smoothstep(.5,1.,d));cl=mix(cl,vec3(.14,.09,.06),ri*.75);o=mix(o,cl,e);b=max(b,e);}else{float sh=smoothstep(1.25,1.,d);b=max(b,sh*.45);o=mix(o,vec3(.02),sh*step(b,.46));}}
   else if(t==13&&i<34){float w=.035+.085*h*h;q/=w;vec4 v=vec4(0.);float an=atan(q.y,q.x),R=.8+.3*vn(vec2(an*1.3+z*3.,z),999.);float d=length(q)/R,e=smoothstep(1.02,.94,d);if(e>0.){float sv=.55+.5*dot(normalize(q+.001),vec2(-.6,.6))*smoothstep(.3,1.,d);o=mix(o,vec3(.33,.32,.31)*sv*(.7+.6*vn(p*30.,999.)),e);b=max(b,e);}else{float sh=smoothstep(1.5,1.,length(q+vec2(-.3,.35))/R);b=max(b,sh*.5);if(b<.55)o=mix(o,vec3(.02),sh);}}
   else if(t==6&&i<12){float L=.1+.06*h,s=us(q,vec2(-L,0.),vec2(L,0.));float R=.022+.022*smoothstep(L*.7,L*1.05,abs(q.x))*(1.+.5*cos(q.y*90.));float e=smoothstep(R,R-.008,s);if(e>0.){float sv=.45+.6*sqrt(max(0.,1.-s*s/(R*R)));o=mix(o,vec3(.52,.46,.36)*sv*(.7+.5*vn(p*24.,999.)),e);b=max(b,e);}else{float sh=smoothstep(R*2.2,R,s);b=max(b,sh*.5);if(b<.55)o=mix(o,vec3(.02),sh);}}}al=b*smoothstep(1.,.9,l);}
 else if(t==7){vec2 q=p*.5+.5;float L=length(q),A=atan(q.y,q.x);float n=7.,ra=abs(fract(A*n/1.571)-.5)*1.571/n*L;float s=smoothstep(.006,.001,ra);float kr=L*9.+.55*cos((fract(A*n/1.571)-.5)*3.14);s=max(s,smoothstep(.09,.01,abs(fract(kr)-.5)*1.)*.8);o=vec3(.62,.63,.66);al=s*.55*smoothstep(1.02,.8,L)*step(.02,L);}
 else if(t==8){float d=1.-smoothstep(.45,.62,l*vec2(1.).x+(g-.5)*.8);o=vec3(.045,.05,.06);al=d*.82;}
 else if(t==9){float b=0.;for(int i=0;i<6;i++){vec2 q=p-(h2(vec2(float(i),4.))-.5)*1.1;float R=.16+.12*h1(vec2(float(i),6.));float d=length(q*vec2(.85,1.1))+(vn(q*7.+float(i),999.)-.5)*.12;float e=smoothstep(R,R-.03,d);if(e>b){float hl=.6+.5*smoothstep(R,R*.4,d);o=vec3(.62,.55,.42)*hl;b=e;}}al=b;}
 else if(t==10){float d=1.-smoothstep(.2,.95,l+(g-.5)*1.4);o=mix(vec3(.13,.10,.08),vec3(.24,.18,.13),f)*(.7+.6*vn(p*40.,999.));al=d*.92;}
 else if(t==11){o=mix(vec3(.30,.28,.27),vec3(.36,.34,.32),step(.5,fract(a*8./6.2832)))*(.65+.7*f);float s=0.;for(int i=0;i<4;i++){float R=i==0?.955:i==1?.83:i==2?.56:.23;s=max(s,smoothstep(.016,.004,abs(l-R)));}float st=cos(a*8.)*.5+.5,R=mix(.25,.8,pow(st,5.)*(.6+.4*step(0.,cos(a*4.))));float hv=smoothstep(R+.01,R-.01,l);vec3 mo=vec3(.42,.32,.17)*(.55+.6*f);o=mix(o,mix(vec3(.16,.14,.15),vec3(.50,.46,.40),step(0.,sin(a*8.)))*(.7+.5*f),hv);o=mix(o,mo,s);vec2 q=p*5.;float le=smoothstep(.62,.58,length(q*vec2(1.,.9)-vec2(0.,.1)));le=max(le,smoothstep(.3,.26,max(abs(q.x),abs(q.y+.55)*1.1)));float oc=smoothstep(.17,.14,length(vec2(abs(q.x)-.24,q.y-.05)));if(l<.22){o=mix(vec3(.17,.15,.15),vec3(.55,.48,.38)*(.7+.4*f),le);o=mix(o,vec3(.05),oc);}o*=1.-.6*pr(p*3.+30.,999.);al=smoothstep(.985,.975,l);}
 else if(t==14){o=vec3(0.);al=smoothstep(1.,.05,l)*.85;}
 else{vec2 q=vec2(p.x*2.1,p.y);float ob=q.y<.2?abs(q.x):length(vec2(q.x,(q.y-.2)*1.25));float in1=step(ob,.95)*step(-.95,q.y);vec2 m=vec2(q.x*2.2,q.y*3.);float ol=min(abs(fract(m.x)-.5),abs(fract(m.y+.5*floor(m.x))-.5));vec3 s=.5+.5*cos(6.283*(h1(floor(vec2(m.x+.5,m.y))+3.)+vec3(0.,.33,.67)));o=mix(vec3(.42,.38,.33),s,.25)*step(.05,ol);al=in1*step(.05,ol)*(.7+.3*f)*smoothstep(1.,.8,l);}
 gl_FragColor=vec4(sqrt(max(o,0.))*sqrt(sqrt(max(o,0.)))*1.18,clamp(al,0.,1.));}`;
// částice: atlas 4×4, šedá je hustota světla, alfa tvar
export const EFX={vybuch:0,kour:1,plamen:2,plamen2:3,cakanec:4,cakanec2:5,prsten:6,trhlina:7,duse:8,hvezda:9,list:10,kour2:11,srpek:12,strepina:13,zar:14,kapka:15};
const EFEKTY=S+`void main(){vec2 c=u*4.,k=floor(c);int t=int(k.x+(3.-k.y)*4.+.5);vec2 p=(fract(c)-.5)*2.;float l=length(p),a=atan(p.y,p.x),f=fb(p*3.+k*9.+30.,999.),g=fb(p*7.+k*5.+9.,999.),s=.5,al=0.;float ok=smoothstep(1.,.86,max(abs(p.x),abs(p.y)));
 if(t==0){float d=l+(f-.5)*.9+(g-.5)*.3;s=smoothstep(.75,.05,d);al=smoothstep(.85,.3,d);s=s*s*1.1+.08;}
 else if(t==1||t==11){vec2 q=p;float d=l+(f-.5)*1.1+(g-.5)*.35;al=smoothstep(.85,.1,d);al*=al;float sv=fb(p*3.+k*9.+30.+vec2(.12,-.16),999.);s=.42+(f-sv)*2.2+.2*p.y;al*=.85;}
 else if(t==2||t==3){float z=float(t)*7.;vec2 q=p;q.y=q.y*.5+.5;q.x+=(fb(vec2(q.x*2.,q.y*3.-z),999.)-.5)*.9*q.y;float w=.55*sqrt(max(0.,1.-q.y))*smoothstep(-.02,.22,q.y);float d=abs(q.x)/max(w,.001)+(fb(vec2(p.x*4.,p.y*2.6-z),999.)-.5)*.9;al=smoothstep(1.05,.35,d)*step(.0,q.y);s=smoothstep(.95,.0,d)*(1.-q.y*.65);al*=smoothstep(1.,.75,q.y);}
 else if(t==4||t==5){float b=0.;for(int i=0;i<26;i++){float z=float(i)+float(t)*40.;vec2 r=h2(vec2(z,2.));float R=i<5?.12+.2*r.x:.02+.05*r.x*r.x,ra=r.y*6.283,di=i<5?.22*h1(vec2(z,7.)):.3+.6*h1(vec2(z,7.));vec2 q=p-vec2(cos(ra),sin(ra))*di;q*=rt(ra);q.x*=i<5?1.:.45;b+=smoothstep(R*1.5,R*.2,length(q));}b+=(f-.5)*.5;al=smoothstep(.35,.5,b)*step(l,.97);s=.3+.35*smoothstep(.4,.9,b)+.2*(g-.5);}
 else if(t==6){float d=abs(l-.82);s=.9;al=exp(-d*d*1100.)*(.6+.8*f)+.22*smoothstep(.95,.5,l)*smoothstep(.2,.8,l)*f;}
 else if(t==7){vec2 w=(vec2(fb(p*3.,999.),fb(p*3.+4.,999.))-.5)*.8;float za=a+w.x*2.2,n=9.,sa=abs(fract(za*n/6.2832)-.5)*6.2832/n*l;float d=smoothstep(.09*(1.-l),.0,sa);s=d;al=max(d,smoothstep(.45,.0,l)*.8)*smoothstep(.98,.3,l);}
 else if(t==8){vec2 q=p;q.x+=sin(q.y*4.)*.12;float d=length(vec2(q.x*1.7,q.y*.85+q.x*q.x*.4))+(f-.5)*.5;al=smoothstep(.85,.15,d)*.8;s=smoothstep(.8,.0,d);}
 else if(t==9){float v=max(exp(-abs(p.x)*22.)*exp(-abs(p.y)*2.6),exp(-abs(p.y)*22.)*exp(-abs(p.x)*2.6));float d=exp(-l*l*14.);s=clamp(v+d,0.,1.);al=clamp(v*1.3+d*1.2,0.,1.)*smoothstep(1.,.7,l);}
 else if(t==10){vec2 q=p*rt(.7);float L=length(vec2(q.x*.95,q.y*(2.+.7*q.x)));al=smoothstep(.92,.85,L);s=.35+.35*vn(q*5.,999.)+.2*smoothstep(.08,.0,abs(q.y));}
 else if(t==12){float d=abs(l-.78+.1*cos(a));al=exp(-d*d*160.)*smoothstep(1.3,.1,abs(a));s=al;}
 else if(t==13){vec2 q=p*rt(.4);float d=max(abs(q.x)*.9+abs(q.y)*1.9,abs(q.y)*2.4);al=smoothstep(.95,.88,d);s=.5+.4*step(0.,q.y+q.x*.3);}
 else if(t==14){float d=exp(-l*l*5.)-.0067;s=1.;al=d*smoothstep(1.,.6,l);}
 else{float x=p.x;float w=x>0.?.34*(1.-x*.95):.34*sqrt(max(0.,1.-pow(-x/.6,2.)));float d=abs(p.y)/max(w,.02);al=smoothstep(1.3,.2,d)*step(-.62,x)*smoothstep(1.,.75,x);s=smoothstep(1.,.0,d)*.9+.1;}
 gl_FragColor=vec4(vec3(clamp(s,0.,1.)),clamp(al*ok,0.,1.));}`;
// ---------- spouštění ----------
const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));const me=new T.Mesh(g),sc=new T.Scene,ca=new T.Camera;me.frustumCulled=false;sc.add(me);const mm=new Map;
const mat=f=>{let m=mm.get(f);if(!m)mm.set(f,m=new T.ShaderMaterial({uniforms:{uT:{value:0},uZ:{value:1},uV:{value:null},uR:{value:1024},uN:{value:0}},vertexShader:'varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:f,depthTest:false,depthWrite:false,blending:T.NoBlending}));return m};
const kresli=(f,cil,vr,un)=>{const m=mat(f);for(const k in un)m.uniforms[k].value=un[k];me.material=m;const p=r.getRenderTarget();r.setRenderTarget(cil,vr);r.render(sc,ca);r.setRenderTarget(p)};
const nast=(t,op,an=8)=>{t.wrapS=t.wrapT=op?T.RepeatWrapping:T.ClampToEdgeWrapping;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.anisotropy=Math.min(an,r.capabilities.getMaxAnisotropy());return t};
const cil=(w,op,o={})=>{const t=new T.WebGLRenderTarget(w,w,{depthBuffer:false,...o});if(!o.type)nast(t.texture,op);else{t.texture.wrapS=t.texture.wrapT=T.RepeatWrapping;t.texture.minFilter=t.texture.magFilter=T.LinearFilter}return t};
const PORADI={bridlice:0,trava:1,dlazba:2,prkna:3,desky:4,cihly:5,jeskyne:6,piskovec:7,mramor:8,parkety:9,zrcadlo:10,krvava:11,dlazbaV:12,bahno:13,sul:14,plechy:15,snih:16,louka:17,sterk:18};
// čtyři podlahy patra jako dvě pole textur; po změně patra se přepočítají, takže v paměti jsou jen jedny
let PO=null;export function podlahy(jm,vel=1024){if(!PO){const n=()=>{const t=new T.WebGLArrayRenderTarget(vel,vel,4,{depthBuffer:false});nast(t.texture,true,16);return t};PO={a:n(),n:n(),v:cil(vel,true,{type:T.HalfFloatType})}}jm.forEach((j,i)=>{const t=PORADI[j];kresli(VYSKY,PO.v,0,{uT:t,uZ:t+1});for(const k of[0,1]){kresli(BARVY,k?PO.n:PO.a,i,{uT:t,uZ:t+1,uV:PO.v.texture,uR:vel,uN:k})}});mat(BARVY).uniforms.uV.value=null;return{a:PO.a.texture,n:PO.n.texture}}
export function detaily(){const t=new T.WebGLArrayRenderTarget(512,512,11,{depthBuffer:false});nast(t.texture,true,4);for(let i=0;i<11;i++)kresli(DETAIL,t,i,{uT:i,uZ:i+20});return t.texture}
// Hlína: čtverec 0,5 m, bod má milimetr. Počítá se jednou při startu. Zrnka jsou kulovité hrudky v pěti velikostech od 7 cm po 2 mm, každé má vlastní tvar a barvu.
const HLINA_V=S+`
vec4 zrna(vec2 p,float P,float hust){vec2 n=floor(p),f=fract(p);vec4 b=vec4(-1.,0.,0.,0.);for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),c=mod(n+g,P);float q=h1(c+9.);if(q>hust)continue;vec2 r=h2(c);float R=.3+.32*h1(c+5.);vec2 d=(f-g-.5-(r-.5)*.8)*rt(q*40.);d.y*=1.+.7*h1(c+21.);float an=atan(d.y,d.x),rr=.78+.22*sin(an*2.+q*61.)+.13*sin(an*5.+q*97.)+.07*sin(an*9.+q*23.);float l=length(d)/(R*rr);if(l<1.){float z=R*min(sqrt(1.-l*l)*(.8+.5*h1(c+2.)),.62+.3*dot(d/R,r-.5)*2.)+(r.y-.5)*.24;if(z>b.x)b=vec4(z,h1(c+13.),l,R);}}return b;}
void main(){vec2 p=u;float und=(fb(p*4.,4.)-.5)*1.1+(fb(p*11.+3.,11.)-.5)*.35,h=und,id=.5,vel=0.,l=1.;
 for(int i=0;i<5;i++){float P=i==0?7.:i==1?17.:i==2?41.:i==3?97.:223.;float hu=i==0?.3:i==1?.5:i==2?.72:i==3?.9:1.;vec4 z=zrna(p*P+vec2(3.7,1.3)*float(i),P,hu);if(z.x>-.9){float m=500./P/30.,k=und*(i<2?.7:1.)+z.x*m;if(k>h){h=k;id=z.y;vel=float(i);l=z.z;}}}
 // povrch větších hrud je sám zrnitý
 vec4 j=zrna(p*260.+7.,260.,.8);h+=max(0.,j.x)*.085+(fb(p*90.,90.)-.5)*.13;
 // vlásečnicové kořínky
 vec2 w=p+(vec2(fb3(p*5.,5.),fb3(p*5.+4.,5.))-.5)*.35;float ko=0.;for(int i=0;i<3;i++){vec2 q=w*rt(0.);if(i==1)q=w.yx;float s=abs(vn(q*vec2(6.,9.)+float(i)*11.,99.)-.5);ko=max(ko,smoothstep(.012,.003,s)*smoothstep(.55,.72,vn(w*5.+float(i)*3.,99.)));}
 h+=ko*.07;gl_FragColor=vec4(h*.35+.4,id,vel,ko);}`;
const HLINA_B=S+`uniform float uR,uN;
void main(){vec2 p=u;float e=1./uR;vec4 v=texture2D(uV,p);float h=v.x,sk=30./(.35*2.*500./uR);
 vec2 s=vec2(texture2D(uV,p-vec2(e,0.)).x-texture2D(uV,p+vec2(e,0.)).x,texture2D(uV,p-vec2(0.,e)).x-texture2D(uV,p+vec2(0.,e)).x)*sk;
 float o=0.;for(int i=0;i<10;i++){float a=float(i)*.628;vec2 d=vec2(cos(a),sin(a))*e;o+=max(0.,texture2D(uV,p+d*4.).x-h)*2.4+max(0.,texture2D(uV,p+d*12.).x-h)*1.2+max(0.,texture2D(uV,p+d*30.).x-h)*.6;}
 float ao=clamp(1.-o*1.5,.06,1.),id=v.y,ve=v.z,f=fb(p*160.,160.),ro=.93;
 vec3 c=id<.35?mix(vec3(.062,.044,.031),vec3(.115,.08,.052),id/.35):id<.8?mix(vec3(.115,.08,.052),vec3(.185,.13,.082),(id-.35)/.45):mix(vec3(.185,.13,.082),vec3(.28,.205,.135),(id-.8)*5.);
 c*=.62+.75*f;
 // křemínky, jíl a zuhelnatělé kousky mezi nejmenšími zrnky
 if(ve>2.5){if(id>.955){c=vec3(.5,.45,.37)*(.75+.5*f);ro=.42;}else if(id<.04)c=vec3(.02,.018,.017);else if(id>.6&&id<.65)c=vec3(.23,.105,.055);}
 else if(id>.9){c=vec3(.2,.19,.18)*(.7+.6*f);ro=.7;}
 c=mix(c,vec3(.34,.25,.15)*(.8+.4*f),v.w*.85);
 if(uN<.5)gl_FragColor=vec4(sqrt(clamp(c,0.,1.)),clamp(h,0.,1.));else{s/=sqrt(1.+dot(s,s));gl_FragColor=vec4(s*.5+.5,ro,ao);}}`;
export function hlinaTex(vel=512){const t=new T.WebGLArrayRenderTarget(vel,vel,2,{depthBuffer:false}),v=cil(vel,true,{type:T.HalfFloatType});nast(t.texture,true,16);kresli(HLINA_V,v,0,{uZ:41});for(const k of[0,1])kresli(HLINA_B,t,k,{uZ:42,uV:v.texture,uR:vel,uN:k});mat(HLINA_B).uniforms.uV.value=null;v.dispose();return t.texture}
// Povrchy hrobníka: čtverec asi 20 cm, na 512 bodech jsou vidět jednotlivé nitě, póry a vlákna. Počítá se jednou při startu stejným postupem jako hlína.
// 0 vlna, 1 kůže, 2 pleť, 3 plátno, 4 plst, 5 kov, 6 dřevo
const TELO_V=S+`
// nit: profil přes šířku a zákrut podél délky
vec2 nit(float w,float l,float zk,float id){float d=abs(w-.5)*2.,r=sqrt(max(0.,1.-d*d));return vec2(r,sin((l*zk+w*1.6+id*7.)*6.2832)*.5+.5);}
float vlas(vec2 p,float P,float s){float m=0.;for(int i=0;i<3;i++){vec2 q=i==0?p:i==1?p.yx+.37:vec2(p.x+p.y,p.y-p.x+.2);float w=(vn(q*P*.12+float(i)*5.+s,P*.12)-.5)*.5;float d=abs(vn(vec2(q.x*P*.16+w*3.,q.y*P+w*22.)+float(i)*17.,P*8.)-.5);m=max(m,smoothstep(.05,.0,d)*smoothstep(.45,.75,vn(q*P*.3+float(i)*3.+s,P*4.)));}return m;}
void main(){vec2 p=u;int t=int(uT+.5);float h=.5,id=.5,A=0.,B=0.,f=fb(p*48.,48.),g=fb(p*7.,7.);
 if(t==0){// vlna: kepr 2/2, vytahané chlupy, žmolky
  float P=52.;vec2 w=(vec2(vn(p*13.,13.),vn(p*13.+4.,13.))-.5)*.35,q=p*P+w,i=mod(floor(q),P),e=fract(q);float k=mod(i.x+i.y,4.);bool os=k<2.;vec2 n=os?nit(e.x,q.y,1.5,h1(vec2(i.x,3.))):nit(e.y,q.x,1.5,h1(vec2(7.,i.y)));
  float ob=os?sin((e.y+k)*1.5708):sin((e.x+k-2.)*1.5708);id=os?h1(vec2(i.x,1.)):h1(vec2(2.,i.y));h=.18+n.x*(.34+.2*abs(ob))+n.y*.1*n.x+f*.1;A=vlas(p,40.,1.);h+=A*.22;float zm=smoothstep(.62,.8,fb3(p*17.,17.))*smoothstep(.3,.6,vn(p*90.,90.));h+=zm*.16;B=zm;}
 else if(t==1){// kůže: zrno, póry, hluboké záhyby
  vec2 w=(vec2(fb3(p*9.,9.),fb3(p*9.+5.,9.))-.5)*.16;vec4 a=vo((p+w)*62.,62.,1.),b=vo((p+w*.6)*23.,23.,1.),c=vo((p+w*1.6)*vec2(5.,5.),5.,1.);h=.62+.16*smoothstep(0.,.22,a.x)+.05*f;h-=smoothstep(.07,.0,b.x)*.12;float po=smoothstep(.13,.05,length(a.zw))*step(.55,a.y);h-=po*.1;float z=smoothstep(.045,.0,c.x)*smoothstep(.56,.8,vn(p*6.+2.,6.));h-=z*.26;id=b.y;A=z;B=smoothstep(.5,.72,fb(p*6.+3.,6.)+.12*(h-.6));}
 else if(t==2){// pleť: jemná síť rýh, póry
  vec2 w=(vec2(vn(p*16.,16.),vn(p*16.+5.,16.))-.5)*.12;vec4 a=vo((p+w)*vec2(70.),70.,1.),b=vo((p+w)*31.,31.,1.);h=.6+.1*smoothstep(0.,.16,a.x)-.05*smoothstep(.05,.0,b.x)+.05*f;float po=smoothstep(.2,.06,length(b.zw))*step(.35,b.y);h-=po*.16;A=po;id=g;B=smoothstep(.54,.7,fb(p*4.+7.,4.));}
 else if(t==3){// plátno: řídká vazba, nestejně silné nitě, díry
  float P=44.;vec2 w=(vec2(vn(p*11.,11.),vn(p*11.+4.,11.))-.5)*.55,q=p*P+w,i=mod(floor(q),P),e=fract(q);float sx=.72+.5*h1(vec2(i.x,9.)),sy=.72+.5*h1(vec2(4.,i.y));vec2 a=nit((e.x-.5)/sx+.5,q.y,2.2,h1(vec2(i.x,3.))),b=nit((e.y-.5)/sy+.5,q.x,2.2,h1(vec2(7.,i.y)));float k=mod(i.x+i.y,2.)<1.?1.:-1.,na=sin(e.y*3.1416)*k,nb=-sin(e.x*3.1416)*k;float ha=a.x*(.5+.24*na)+a.y*.06*a.x,hb=b.x*(.5+.24*nb)+b.y*.06*b.x;h=max(ha,hb)*.8+f*.06;id=ha>hb?h1(vec2(i.x,1.)):h1(vec2(2.,i.y));A=vlas(p,34.,2.);h+=A*.2;B=smoothstep(.12,.02,max(ha,hb));}
 else if(t==4){// plst: slehlé chlupy všemi směry
  float s=0.;for(int i=0;i<5;i++){vec2 q=i==0?p:i==1?p.yx:i==2?vec2(p.x+p.y,p.y-p.x):i==3?vec2(p.x-p.y,p.x+p.y):vec2(p.x*2.+p.y,p.y*2.-p.x);float wv=vn(q*9.+float(i)*4.,99.);s=max(s,(1.-abs(vn(vec2(q.x*14.+wv*2.,q.y*120.+wv*26.)+float(i)*31.,999.)*2.-1.))*(.6+.4*vn(q*20.+float(i),99.)));}h=.25+.45*s*s+.2*f+.12*g;A=vlas(p,46.,3.);h+=A*.14;id=g;B=smoothstep(.55,.75,fb(p*5.+1.,5.));}
 else if(t==5){// kov: údery, škrábance, rez
  vec4 a=vo(p*17.,17.,1.);h=.66+.06*smoothstep(0.,.5,a.x)+.02*f;float sk=0.;for(int i=0;i<4;i++){vec2 q=i==0?p:i==1?p.yx:i==2?vec2(p.x+p.y,p.y-p.x):vec2(p.x*2.-p.y,p.y*2.+p.x);sk=max(sk,smoothstep(.02,.004,abs(vn(vec2(q.x*3.,q.y*70.)+float(i)*13.,999.)-.5))*smoothstep(.55,.7,vn(q*7.+float(i)*5.,99.)));}h-=sk*.1;float rz=smoothstep(.47,.66,fb(p*8.+2.,8.)+.1*(f-.5));h+=rz*(.12*f+.1*vn(p*150.,150.)-.06);A=rz;B=sk;id=a.y;}
 else{// dřevo: léta, praskliny, ohmatání
  float y=p.y*20.,w=fb3(vec2(p.x*3.,p.y*9.),9.);float l=fb(vec2(p.x*4.,p.y*140.+w*9.),999.);h=.45+.35*l+.08*f;float pr_=smoothstep(.62,.72,fb(vec2(p.x*3.,p.y*90.),999.));h-=pr_*.3;A=pr_;id=l;B=smoothstep(.4,.7,g);}
 gl_FragColor=vec4(h,id,A,B);}`;
const TELO_B=S+`uniform float uR,uN;
void main(){vec2 p=u;int t=int(uT+.5);float e=1./uR;vec4 v=texture2D(uV,p);float h=v.x,sk=t==0?9.:t==1?8.:t==2?4.5:t==3?10.:t==4?6.5:t==5?5.:6.;
 vec2 s=vec2(texture2D(uV,p-vec2(e,0.)).x-texture2D(uV,p+vec2(e,0.)).x,texture2D(uV,p-vec2(0.,e)).x-texture2D(uV,p+vec2(0.,e)).x)*sk;
 float o=0.;for(int i=0;i<8;i++){float a=float(i)*.785;vec2 d=vec2(cos(a),sin(a))*e;o+=max(0.,texture2D(uV,p+d*2.).x-h)*1.3+max(0.,texture2D(uV,p+d*6.).x-h)*.8;}
 float ao=clamp(1.-o*(t==2?.35:.42),.1,1.),id=v.y,A=v.z,B=v.w,f=fb(p*60.,60.),g=fb(p*5.+3.,5.),ro=.9;vec3 c=vec3(.5);
 // barva je násobek: .5 = beze změny, díl si odstín určuje sám
 if(t==0){c=vec3(.5)*(.72+.5*id)*(.8+.4*f);c=mix(c,vec3(.72,.7,.66),A*.45);c=mix(c,vec3(.66,.63,.6),B*.35);ro=.95;}
 else if(t==1){c=vec3(.5)*(.82+.3*id)*(.85+.3*f);c=mix(c,vec3(.86,.78,.68),B*.5*smoothstep(.55,.8,h));c*=.82+.36*smoothstep(.3,.7,fb(p*3.+1.,3.));c*=1.-A*.4;ro=.6-.18*B+.2*A;}
 else if(t==2){c=vec3(.52,.5,.49)*(.9+.2*f);c=mix(c,vec3(.62,.42,.38),smoothstep(.45,.7,id)*.35);c=mix(c,vec3(.5,.47,.36),B*.25);c*=1.-A*.28;ro=.58+.12*A;}
 else if(t==3){c=vec3(.5)*(.75+.45*id)*(.82+.36*f);c=mix(c,vec3(.42,.32,.2),smoothstep(.5,.75,g)*.5);c*=1.-B*.75;c=mix(c,vec3(.75),A*.3);ro=.94;}
 else if(t==4){c=vec3(.5)*(.7+.6*h)*(.9+.2*id);c=mix(c,vec3(.7,.66,.6),A*.35+B*.16);ro=.96;}
 else if(t==5){c=vec3(.5)*(.85+.3*id)*(.9+.2*f);c=mix(c,vec3(.8),B*.5);c=mix(c,vec3(.42,.2,.09)*(.6+.8*f),A*.85);ro=.34+.5*A+.08*f-.08*B;}
 else{c=mix(vec3(.3,.24,.18),vec3(.62,.55,.47),id)*(.85+.3*f);c*=1.-A*.6;ro=.66-.16*B;}
 if(uN<.5)gl_FragColor=vec4(clamp(c,0.,1.),h);else{s/=sqrt(1.+dot(s,s));gl_FragColor=vec4(s*.5+.5,ro,ao);}}`;
export function teloTex(vel=512){const t=new T.WebGLArrayRenderTarget(vel,vel,14,{depthBuffer:false}),v=cil(vel,true,{type:T.HalfFloatType});nast(t.texture,true,8);for(let i=0;i<7;i++){kresli(TELO_V,v,0,{uT:i,uZ:60+i});for(const k of[0,1])kresli(TELO_B,t,i*2+k,{uT:i,uZ:70+i,uV:v.texture,uR:vel,uN:k})}mat(TELO_B).uniforms.uV.value=null;v.dispose();return t.texture}
export const struktura=()=>{const t=cil(512,true);kresli(SUM,t,0,{uZ:3});return t.texture};
export const obtisky=()=>{const t=cil(2048,false);kresli(OBTISKY,t,0,{uZ:5});return t.texture};
export const efekty=()=>{const t=cil(1024,false);kresli(EFEKTY,t,0,{uZ:8});return t.texture};
