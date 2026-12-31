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
float pr(vec2 p,float P){vec2 w=vec2(fb3(p*1.5,P*1.5),fb3(p*1.5+9.,P*1.5))-.5;vec4 v=vo(p+w*.9,P,1.);return smoothstep(.028,.0,v.x)*smoothstep(.45,.62,vn(p*.5+3.,P*.5));}
mat2 rt(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}`;
// výška, náhoda kusu, maska A (spára, tráva), maska B (kámen, vložka)
const VYSKY=S+`
vec4 mr(vec2 p,vec2 n,float po,float sp){p.x*=n.x;p.y*=n.y;float ra=floor(p.y);p.x+=po*mod(ra,2.)+(po>.4?0.:0.);vec2 i=vec2(mod(floor(p.x),n.x),mod(ra,n.y)),f=fract(p);vec2 m=vec2(12./n.x,12./n.y);vec2 e=min(f,1.-f)*m;float o=(vn(u*96.,96.)-.5)*.05;float d=min(e.x,e.y)+o*.6;d=min(d,length(max(vec2(.09)-e,0.))>.0?.09-length(max(vec2(.09)-e,0.))+o*.5:d);return vec4(d,h1(i+3.),i);}
void main(){vec2 p=u;float h=.5,id=0.,A=0.,B=0.,f=fb(p*24.,24.),g=fb(p*6.,6.);int t=int(uT+.5);
 if(t==0){vec2 w=(vec2(fb3(p*12.,12.),fb3(p*12.+5.,12.))-.5)*.05;vec4 v=vo((p+w)*12.,12.,.92);id=v.y;float e=v.x+(f-.5)*.05;float st=fb3(vec2(p.x*36.,p.y*12.),36.);h=smoothstep(.02,.085,e)*(.52+.22*id)+.18*f+st*.1+dot(v.zw,h2(vec2(id*91.,3.))-.5)*.35;h-=pr(p*14.,14.)*.16;A=1.-smoothstep(.03,.085,e);}
 else if(t==1){float k=0.;for(int i=0;i<4;i++){float a=float(i)*.785;vec2 q=i==1?vec2(p.x+p.y,p.y-p.x):i==3?vec2(p.x-p.y,p.y+p.x):p;if(i==2)q=q.yx;k=max(k,vn(vec2(q.x*160.,q.y*26.)+float(i)*13.,520.)*vn(q*40.+float(i)*3.,520.));}B=0.;vec4 v=vo(p*7.+(g-.5)*.8,7.,.9);float ma=step(.7,v.y);float s=smoothstep(.09,.15,v.x+(f-.5)*.07)*ma;float hu=smoothstep(.38,.62,g);h=.25+.3*g+.2*f;A=hu*(1.-s);h=mix(h,h+.32*k,A);h=mix(h,.55+.16*f+.1*v.y,s);B=s;id=v.y;}
 else if(t==2||t==7||t==8||t==10){float n=t==2?10.:t==7?8.:t==8?12.:8.;vec4 m=mr(p,vec2(n),0.,0.);id=m.y;float bz=t==8||t==10?.018:.05,e=smoothstep(.004,bz,m.x);vec2 ti=(h2(m.zw)-.5),fr=fract(p*n)-.5;h=e*(.62+(t==8||t==10?.03:.16)*m.y)+dot(ti,fr)*(t==8||t==10?.02:.16);A=1.-smoothstep(.006,bz*.9,m.x);float par=mod(m.z+m.w,2.);
  if(t==2){h+=.13*f;h-=pr(p*12.,12.)*.2;float od=smoothstep(.55,.75,fb3(p*20.,20.))*smoothstep(.22,.05,m.x);h-=od*.16;vec2 c=abs(fract((p*n+1.)*.5)-.5)*2.;float d=c.x+c.y;B=smoothstep(.36,.33,d);float dr=smoothstep(.31,.345,d)*smoothstep(.40,.36,d);h=mix(h,.6+.05*f,B);h-=dr*.3;id=mix(par*.5+id*.5,.99,0.);}
  else if(t==7){h+=.12*f+.1*rg(p*16.,16.)*.6;h-=pr(p*8.+3.,8.)*.18;vec2 c=abs(fr);float ra=max(c.x,c.y);h-=smoothstep(.012,.0,abs(ra-.36))*.14;B=smoothstep(.5,.68,fb(p*5.+2.,5.))*smoothstep(.75,.35,h);h=mix(h,.62+.1*fb3(vec2(p.x*20.,p.y*90.),90.),B);}
  else if(t==8){h+=.01*f;id=par*.5+id*.5;vec2 c=abs(fract(p*n/3.)-.5);float d=.5-max(c.x,c.y);B=smoothstep(.026,.02,d);h+=B*.03;h-=pr(p*9.,9.)*.1;}
  else{h+=.01*f;id=par*.5+id*.5;vec2 q=fr;float a=atan(q.y,q.x),l=length(q);float s8=cos(a*8.)*.5+.5,st=mix(.13,.36,pow(s8,4.)*(.55+.45*step(.5,fract(a/1.5708+.125)*0.+(cos(a*4.)*.5+.5))));B=smoothstep(st+.008,st-.008,l)*step(.5,par);h-=pr(p*8.,8.)*.1;}}
 else if(t==3){float n=36.,y=p.y*n,ra=floor(y),fy=fract(y),d=4.,sx=p.x*d+h1(vec2(ra,1.))*d;float kx=floor(sx),fx=fract(sx);id=h1(vec2(mod(kx,d),ra+7.));float e=min(min(fy,1.-fy)*12./n,min(fx,1.-fx)*12./d);vec2 q=vec2(p.x*7.+id*50.,0.);float w=fb3(vec2(p.x*8.,p.y*36.+id*4.),144.);float gr=fb(vec2(p.x*10.,p.y*220.+w*7.+id*9.),1200.);vec2 kc=vec2(fx-.2-.6*h1(vec2(id,2.)),(fy-.5)*.22);float kn=length(kc*vec2(12./d,12./n*4.));float su=smoothstep(.16,.02,kn)*step(.62,h1(vec2(id,5.)));gr=mix(gr,.5+.5*sin(kn*70.),su*.7);h=smoothstep(.0,.03,e)*(.6+.16*id)+gr*.2-su*.08+(fy-.5)*(id-.5)*.2;h-=smoothstep(.62,.8,fb(vec2(p.x*6.,p.y*160.),160.))*.12;A=1.-smoothstep(.0,.022,e);vec2 hr=vec2(min(fx,1.-fx)*12./d-.1,abs(fy-.5)*12./n-.09);B=smoothstep(.024,.016,length(hr));h-=B*.1;}
 else if(t==4){float n=9.,y=p.y*n,ra=floor(y),d=6.;float sx=p.x*d+.5*mod(ra,2.)+.22*(h1(vec2(ra,2.))-.5);float kx=floor(sx),fx=fract(sx),fy=fract(y);id=h1(vec2(mod(kx,d),ra));float o=(f-.5)*.09,e=min(min(fy,1.-fy)*12./n,min(fx,1.-fx)*12./d)+o;h=smoothstep(.02,.1,e)*(.55+.22*id)+.2*f+.08*rg(p*20.,20.);h+=dot(vec2(fx,fy)-.5,h2(vec2(id*77.))-.5)*.2;h-=pr(p*10.,10.)*.18;A=1.-smoothstep(.03,.09,e);B=smoothstep(.48,.66,fb(p*7.+1.,7.));}
 else if(t==5||t==11){vec2 n=t==5?vec2(26.,52.):vec2(16.,30.);float y=p.y*n.y,ra=floor(y);float sx=p.x*n.x+.5*mod(ra,2.),kx=floor(sx),fx=fract(sx),fy=fract(y);id=h1(vec2(mod(kx,n.x),ra));float o=(f-.5)*.05,e=min(min(fy,1.-fy)*12./n.y,min(fx,1.-fx)*12./n.x)+o;h=smoothstep(.006,.045,e)*(.5+.28*id)+.2*f;h-=smoothstep(.62,.72,fb3(p*40.,40.))*.12*id;A=1.-smoothstep(.01,.04,e);B=smoothstep(.5,.62,fb(p*4.+3.,4.));if(t==11)B=smoothstep(.54,.6,fb(p*5.+8.,5.)+f*.06);}
 else if(t==6){vec2 w=(vec2(fb3(p*8.,8.),fb3(p*8.+5.,8.))-.5)*.12;vec4 v=vo((p+w)*13.,13.,1.);float bl=smoothstep(.0,.3,v.x);h=.2+bl*.36+.3*rg(p*9.,9.)*.8+.18*f-.12;h-=pr(p*11.,11.)*.14;id=v.y;A=smoothstep(.5,.68,fb(p*9.+4.,9.));B=smoothstep(.35,.2,h);}
 else if(t==12){vec2 w=(vec2(fb3(p*9.,9.),fb3(p*9.+5.,9.))-.5)*.02;vec4 v=vo((p+w)*20.,20.,.55);id=v.y;float e=v.x;h=.08+.62*smoothstep(.01,.3,e)+.1*f+.08*id;A=1.-smoothstep(.03,.1,e);B=smoothstep(.5,.7,fb(p*7.+2.,7.));}
 else if(t==13){float r=sin(6.2832*(p.y*26.+(fb3(p*5.,5.)-.5)*5.));h=.42+.17*r+.14*f+.2*(g-.5);A=smoothstep(.55,.72,fb(p*8.+3.,8.));B=step(.985,h1(floor(p*150.)));h+=B*.12;id=g;}
 else if(t==14){vec2 w=(vec2(fb3(p*10.,10.),fb3(p*10.+5.,10.))-.5)*.04;vec4 v=vo((p+w)*9.,9.,.95);id=v.y;float e=v.x;A=smoothstep(.09,.0,e);h=.4+.34*A+.12*f+.08*id-.12*smoothstep(.6,.75,fb(p*14.,14.));B=smoothstep(.55,.75,fb(p*5.+4.,5.));}
 else if(t==15){vec4 m=mr(p,vec2(6.),0.,0.);id=m.y;vec2 q=abs(fract(p*6.)-.5);float ny=length(vec2(.44)-q);vec2 z=p*48.;float o=mod(floor(z.x)+floor(z.y),2.);vec2 c=fract(z)-.5;c=o>.5?vec2(c.x+c.y,c.x-c.y):vec2(c.x-c.y,c.x+c.y);float ko=smoothstep(1.,.75,length(c*vec2(2.,7.)));h=smoothstep(.002,.02,m.x)*.45+.05*f+.16*ko;h+=.3*smoothstep(.034,.02,ny);A=1.-smoothstep(.002,.012,m.x);B=smoothstep(.5,.72,fb(p*7.+id*3.,7.));}
 else if(t==16){h=.35+.5*fb3(p*4.,4.)+.05*f;A=0.;B=step(.992,h1(floor(p*300.)));id=g;}
 else{float s=.25*12./12.;vec2 q=p*24.,c=floor(q),e=fract(q);float o=mod(c.x+c.y,2.);if(o>.5)e=e.yx;float k=floor(e.y*4.),fy=fract(e.y*4.);id=h1(mod(c,24.)*4.+k+.5);float dd=min(min(fy,1.-fy)*.125,min(e.x,1.-e.x)*.5);vec2 gq=o>.5?p.yx:p;float gr=fb(vec2(gq.x*30.,gq.y*420.+id*7.),1800.);h=smoothstep(.0,.012,dd)*(.62+.1*id)+gr*.13;A=1.-smoothstep(.0,.009,dd);h-=smoothstep(.6,.8,fb(p*9.,9.))*.05;}
 gl_FragColor=vec4(h,id,A,B);}`;
const BARVY=S+`uniform float uR,uN;
vec3 mx3(vec3 a,vec3 b,vec3 c,float k){return k<.5?mix(a,b,k*2.):mix(b,c,k*2.-1.);}
void main(){vec2 p=u;float e=1./uR;vec4 v=texture2D(uV,p);float h=v.x,l=texture2D(uV,p-vec2(e,0.)).x,q=texture2D(uV,p+vec2(e,0.)).x,d=texture2D(uV,p-vec2(0.,e)).x,k=texture2D(uV,p+vec2(0.,e)).x;
 float o=0.;for(int i=0;i<8;i++){float a=float(i)*.785;o+=max(0.,texture2D(uV,p+vec2(cos(a),sin(a))*e*7.).x-h)+.6*max(0.,texture2D(uV,p+vec2(cos(a),sin(a))*e*18.).x-h);}float ao=clamp(1.-o*.32,.15,1.);
 int t=int(uT+.5);float f=fb(p*48.,48.),g=fb(p*5.+7.,5.),id=v.y,A=v.z,B=v.w,ro=.8;vec3 c;float sn=1.;
 if(t==0){c=mx3(vec3(.30,.31,.34),vec3(.37,.37,.39),vec3(.42,.40,.39),id)*(.72+.5*f);c=mix(c,vec3(.20,.17,.14)*(.7+.6*f),A);float m=smoothstep(.42,.62,g+A*.25);c=mix(c,vec3(.19,.22,.13)*(.6+.8*f),m*(.25+.65*A));ro=mix(.62,.95,max(A,m*.6));sn=1.1;}
 else if(t==1){c=vec3(.22,.18,.14)*(.6+.9*f);vec3 tr=mx3(vec3(.13,.15,.09),vec3(.21,.22,.14),vec3(.31,.29,.19),clamp(h*1.6-.4,0.,1.));c=mix(c,tr*(.7+.6*f),A);c=mix(c,vec3(.36,.36,.36)*(.65+.6*f),B);c=mix(c,vec3(.2,.23,.13),B*smoothstep(.5,.7,g)*.6);ro=mix(.95,.7,B);sn=1.2;}
 else if(t==2){vec3 a=id>.5?vec3(.47,.44,.41):vec3(.27,.26,.28);c=a*(.74+.45*f)*(.85+.3*fract(id*7.));c=mix(c,vec3(.33,.13,.12)*(.8+.4*f),B*.9);c=mix(c,vec3(.17,.15,.14),A*.9);c*=mix(1.,.6,smoothstep(.45,.7,g)*.8);ro=mix(.5,.85,smoothstep(.3,.7,g));}
 else if(t==3){c=mx3(vec3(.26,.19,.14),vec3(.33,.25,.19),vec3(.38,.31,.25),id)*(.45+.85*h)*(.8+.4*f);c=mix(c,vec3(.33,.31,.29)*(.6+.6*h),smoothstep(.45,.7,g)*.5);c=mix(c,vec3(.06,.05,.05),A);c=mix(c,vec3(.16,.13,.12),B);ro=mix(.72,.5,B);sn=.9;}
 else if(t==4){c=mx3(vec3(.27,.29,.27),vec3(.34,.35,.32),vec3(.38,.38,.34),id)*(.7+.55*f);c=mix(c,vec3(.14,.14,.12),A*.9);c=mix(c,vec3(.17,.22,.12)*(.6+.8*f),B*(.35+.5*A));ro=mix(.6,.35,smoothstep(.45,.65,g));ro=mix(ro,.9,B*.5);}
 else if(t==5){c=mx3(vec3(.27,.25,.25),vec3(.34,.29,.26),vec3(.30,.31,.32),id)*(.62+.65*f);c=mix(c,vec3(.12,.12,.12),A);c=mix(c,vec3(.14,.19,.14),B*.55);ro=mix(.55,.2,B);}
 else if(t==6){c=mx3(vec3(.23,.21,.22),vec3(.30,.27,.27),vec3(.35,.32,.30),id)*(.45+.95*h)*(.75+.5*f);c=mix(c,vec3(.19,.23,.17)*(.6+.8*f),A*.5);c+=vec3(.05,.09,.09)*step(.985,h1(floor(p*260.)))*A;ro=mix(.75,.3,B);sn=1.3;}
 else if(t==7){c=mx3(vec3(.42,.34,.25),vec3(.50,.41,.30),vec3(.46,.40,.32),id)*(.7+.5*f);c=mix(c,vec3(.20,.15,.11),A*.85);c=mix(c,vec3(.52,.43,.31)*(.85+.25*f),B*.9);ro=.86;}
 else if(t==8){vec2 w=p*3.+(vec2(fb(p*6.,6.),fb(p*6.+4.,6.))-.5)*1.4;float zi=pow(1.-abs(fb(w*3.+id*3.,64.)*2.-1.),9.),z2=pow(1.-abs(fb(w*7.+id*9.,64.)*2.-1.),14.);vec3 a=id>.5?vec3(.52,.49,.47):vec3(.19,.17,.19);c=a*(.85+.25*f);c=mix(c,id>.5?vec3(.33,.31,.32):vec3(.50,.45,.42),zi*.7+z2*.35);c=mix(c,vec3(.45,.35,.19),B);c=mix(c,vec3(.10,.09,.09),A*.8*(1.-B));ro=mix(.17,.6,smoothstep(.5,.75,g));c*=mix(1.,.72,smoothstep(.5,.75,g));sn=.7;}
 else if(t==9){c=mx3(vec3(.30,.20,.13),vec3(.38,.26,.17),vec3(.45,.32,.21),id)*(.5+.75*h)*(.85+.3*f);c=mix(c,vec3(.05,.04,.035),A);ro=mix(.32,.75,smoothstep(.45,.68,g));c*=mix(1.,.7,smoothstep(.45,.68,g));sn=.7;}
 else if(t==10){vec3 a=id>.5?vec3(.16,.17,.20):vec3(.10,.10,.13);float ze=smoothstep(.55,.8,h1(floor(p*620.)))*.12;c=a*(.8+.4*f)+ze*.6;c=mix(c,vec3(.30,.31,.32)*(.7+.5*f),B);c=mix(c,vec3(.05),A*.8);ro=mix(.1,.45,smoothstep(.52,.75,g));sn=.6;}
 else if(t==12){c=mx3(vec3(.23,.27,.27),vec3(.30,.33,.32),vec3(.36,.37,.33),id)*(.55+.6*h+.35*f);c=mix(c,vec3(.10,.12,.10),A);c=mix(c,vec3(.12,.22,.15)*(.6+.8*f),B*(.35+.5*A));ro=mix(.32,.8,A);sn=1.1;}
 else if(t==13){c=mix(vec3(.22,.24,.20),vec3(.38,.37,.29),clamp(h*1.1,0.,1.))*(.7+.5*f);c=mix(c,vec3(.10,.20,.13)*(.6+.8*f),A*.75);c=mix(c,vec3(.62,.60,.52),B);ro=mix(.42,.8,A);sn=1.1;}
 else if(t==14){c=mx3(vec3(.56,.45,.44),vec3(.66,.55,.53),vec3(.72,.62,.59),id)*(.6+.4*h+.3*f);c=mix(c,vec3(.80,.72,.69),A*.7);c=mix(c,vec3(.44,.28,.29)*(.7+.5*f),B*.7);ro=mix(.35,.7,f);sn=1.2;}
 else if(t==15){c=mx3(vec3(.20,.19,.19),vec3(.25,.23,.22),vec3(.28,.26,.25),id)*(.7+.5*f);c=mix(c,vec3(.34,.18,.09)*(.6+.8*f),B*.75);c=mix(c,vec3(.05),A);c+=.06*smoothstep(.5,.75,h);ro=mix(.34,.85,B);sn=.9;}
 else if(t==16){c=vec3(.80,.84,.90)*(.86+.14*h);c+=B*.2;ro=.72;sn=.8;}
 else{c=mx3(vec3(.24,.20,.19),vec3(.30,.25,.23),vec3(.34,.30,.28),id)*(.6+.7*f);c=mix(c,vec3(.10,.08,.08),A);float kr=B*(1.-smoothstep(.55,.95,h)*.45);c=mix(c,vec3(.20,.035,.03)*(.7+.5*f),kr*.85);ro=mix(.7,.18,kr);}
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
const PORADI={bridlice:0,trava:1,dlazba:2,prkna:3,desky:4,cihly:5,jeskyne:6,piskovec:7,mramor:8,parkety:9,zrcadlo:10,krvava:11,dlazbaV:12,bahno:13,sul:14,plechy:15,snih:16};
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
