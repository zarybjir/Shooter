// Malba stromu dovedností a kovaných medailonů. Počítá výškové pole scény (kůra, hlína, kameny, kosti), z něj stíny, zastínění a světlo.
// Přeložit a spustit z kořene repozitáře (tvar stromu bere z navrh/stromTvar.js):
//   gcc -O3 -march=native -ffast-math -fopenmp nastroje/strom_malba.c -o /tmp/malba -lm
//   node nastroje/strom_data.mjs > /tmp/strom.txt
//   /tmp/malba strom /tmp/strom.txt 2 /tmp/strom.ppm        (2 = dvojnásobné rozlišení, 0.5 = rychlý náhled)
//   /tmp/malba medailony - 1 /tmp/medailony.raw             (čtyři políčka 256 × 256, holé bajty RGBA)
//   python3 -c "from PIL import Image as I;I.open('/tmp/strom.ppm').resize((2000,1250),I.LANCZOS).save('navrh/img/strom.webp',quality=84,method=6);I.frombytes('RGBA',(1024,256),open('/tmp/medailony.raw','rb').read()).save('navrh/img/medailony.webp',quality=90,method=6)"
// Souřadnice: x vpravo, y dolů (jako v prohlížeči), z k divákovi. Všechny míry jsou v jednotkách plátna 2000 × 1250.
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <omp.h>
typedef float F;typedef struct{F x,y,z;}V;
#define PI 3.14159265f
#define FOR(i,n) for(int i=0;i<(n);i++)
static inline F mn(F a,F b){return a<b?a:b;}static inline F mx(F a,F b){return a>b?a:b;}static inline F cl(F v,F a,F b){return v<a?a:v>b?b:v;}
static inline F mix(F a,F b,F t){return a+(b-a)*t;}static inline F hl(F a,F b,F v){F t=cl((v-a)/(b-a),0,1);return t*t*(3-2*t);}
static inline V v3(F x,F y,F z){V r={x,y,z};return r;}static inline V pl(V a,V b){return v3(a.x+b.x,a.y+b.y,a.z+b.z);}static inline V kr(V a,F s){return v3(a.x*s,a.y*s,a.z*s);}static inline V sou(V a,V b){return v3(a.x*b.x,a.y*b.y,a.z*b.z);}static inline F sk(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}static inline V jed(V a){return kr(a,1/sqrtf(sk(a,a)+1e-12f));}static inline V mixv(V a,V b,F t){return v3(mix(a.x,b.x,t),mix(a.y,b.y,t),mix(a.z,b.z,t));}
static inline F smin(F a,F b,F k){F h=mx(k-fabsf(a-b),0)/k;return mn(a,b)-h*h*k*.25f;}static inline F smax(F a,F b,F k){return -smin(-a,-b,k);}
// ---------- šum ----------
static inline unsigned hs(int x,int y,int z){unsigned h=x*374761393u+y*668265263u+z*2147483647u*3u+z*1274126177u;h=(h^(h>>13))*1274126177u;return h^(h>>16);}
static inline F hf(int x,int y,int z){return(hs(x,y,z)&0xffffff)/16777215.f;}
static F sum3(F x,F y,F z){F fx=floorf(x),fy=floorf(y),fz=floorf(z);int i=fx,j=fy,k=fz;x-=fx;y-=fy;z-=fz;x=x*x*x*(x*(x*6-15)+10);y=y*y*y*(y*(y*6-15)+10);z=z*z*(3-2*z);
 F a=mix(mix(hf(i,j,k),hf(i+1,j,k),x),mix(hf(i,j+1,k),hf(i+1,j+1,k),x),y),b=mix(mix(hf(i,j,k+1),hf(i+1,j,k+1),x),mix(hf(i,j+1,k+1),hf(i+1,j+1,k+1),x),y);return mix(a,b,z)*2-1;}
static F fbm(F x,F y,F z,int n){F s=0,a=.5f;FOR(i,n){s+=a*sum3(x,y,z);x=x*2.03f+17.1f;y=y*2.03f+3.7f;z=z*2.03f+9.2f;a*=.5f;}return s;}
static unsigned rs=12345;static F R(void){rs^=rs<<13;rs^=rs>>17;rs^=rs<<5;return(rs&0xffffff)/16777216.f;}
// ---------- plátno ----------
static int W,H;static F M;static F SX=2000,SY=1250,ZEM=965;
static F*Z,*AO,*ST;static V*AL,*C,*NO;static F*LE;// Z výška, AL barva povrchu, LE lesk
#define DAL (-1e5f)
// ---------- větve ----------
typedef struct{F x,y,z,r,u;}B;typedef struct{B*b;int n,druh,k;F l,sem;struct{F u,a,r;}suk[3];int ns;F kruc;}E;
static E ed[4000];static int ne;static F uz[80][2],uzZ[80];static int nu;
static B naE(const E*e,F t){F q=t*(e->n-1);int i=q;if(i>e->n-2)i=e->n-2;q-=i;B a=e->b[i],b=e->b[i+1],r={mix(a.x,b.x,q),mix(a.y,b.y,q),mix(a.z,b.z,q),mix(a.r,b.r,q),mix(a.u,b.u,q)};return r;}
static E*nova(int n,int druh,int k){E*e=&ed[ne++];memset(e,0,sizeof*e);e->n=n;e->b=malloc(n*sizeof(B));e->druh=druh;e->k=k;e->sem=ne*7.31f;e->kruc=(R()-.5f)*.012f;return e;}
static void delka(E*e){F u=0;FOR(i,e->n){if(i)u+=hypotf(e->b[i].x-e->b[i-1].x,e->b[i].y-e->b[i-1].y);e->b[i].u=u;}e->l=u;}
// ozdobná suchá větvička: roste s kroucením, větví se a na konci se ztratí
static void vetvicka(F x,F y,F z,F a,F r,F l,int hl_,int koren){if(ne>3900||r<.5f)return;int n=mx(6,l/9);E*e=nova(n,koren?3:2,-9);F kr_=(R()-.5f)*.9f,st=l/(n-1),b=a,sm=koren?PI/2:-PI/2;FOR(i,n){F t=i/(F)(n-1);e->b[i]=(B){x,y,z,mx(.62f,r*(1-t*.86f)*(1+.12f*(R()-.5f))),0};b+=kr_/n*1.6f+(R()-.5f)*.42f;F u=remainderf(sm-b,2*PI);b+=u*.035f*(koren?.6f:1);x+=cosf(b)*st;y+=sinf(b)*st;z+=(R()-.5f)*st*.5f;if(koren&&y<ZEM+26)b+=(cosf(b)>0?1:-1)*.3f;if(!koren&&y>ZEM-130&&l>40)b+=(cosf(b)>0?-1:1)*.2f;}delka(e);
 if(hl_>0){int m=1+R()*2.6f+(l>110);FOR(q,m){F t=.25f+R()*.65f;B p=naE(e,t),p2=naE(e,mn(1,t+.05f));F c=atan2f(p2.y-p.y,p2.x-p.x)+(R()<.5f?-1:1)*(.4f+R()*.6f);vetvicka(p.x,p.y,p.z,c,p.r*(.55f+.2f*R()),l*(.35f+.4f*R()),hl_-1,koren);}}}
static F*bez;static void nacti(const char*f){FILE*g=fopen(f,"r");int m;F a,b;if(!g||fscanf(g,"%f %f %f %d %d",&SX,&SY,&ZEM,&nu,&m)!=5){puts("chybí data stromu");exit(1);}FOR(i,nu){if(fscanf(g,"%f %f",&a,&b)!=2)exit(1);uz[i][0]=a;uz[i][1]=b;uzZ[i]=i<54?(i/18==0?14:i/18==1?-12:7)+14*(hf(i,4,2)-.5f):i<56?-6:i>=65?15+5*hf(i,4,2):9+4*hf(i,4,2);}
 F zK=0;FOR(q,m){int od,k;F p[8],r0,r1;if(fscanf(g,"%d %d",&od,&k)!=2)exit(1);FOR(i,8)if(fscanf(g,"%f",p+i)!=1)exit(1);if(fscanf(g,"%f %f",&r0,&r1)!=2)exit(1);
  int kmen=k<0,ko=k>=56&&k<65;E*e=nova(kmen?60:34,kmen?0:ko?3:1,k);F z0=od>=0?uzZ[od]:ko?14:zK,z1=k>=0?uzZ[k]:0;
  FOR(i,e->n){F t=i/(F)(e->n-1),s=1-t;B*o=&e->b[i];o->x=s*s*s*p[0]+3*s*s*t*p[2]+3*s*t*t*p[4]+t*t*t*p[6];o->y=s*s*s*p[1]+3*s*s*t*p[3]+3*s*t*t*p[5]+t*t*t*p[7];o->z=mix(z0,z1,hl(0,1,t));o->r=mix(r0,r1,t);}if(kmen){int m=12;B*b=malloc((e->n+m)*sizeof(B));FOR(i,m){F t=i/(F)m;b[i]=(B){720+.16f*(1-t)*(1092-ZEM)-12*sinf(PI*t)*sinf(PI*t),mix(1092,ZEM,t),9,mix(6,78,powf(t,1.25f)),0};}memcpy(b+m,e->b,e->n*sizeof(B));FOR(i,e->n){F u=ZEM-b[m+i].y;b[m+i].r+=62*expf(-u/52)+9*expf(-(e->n-1-i)*4/50.f)-(i?0:0);}e->b=b;e->n+=m;FOR(i,m)b[i].r=mix(5,b[m].r,powf(i/(F)m,1.35f));FOR(q2,5)for(int i=1;i<40;i++){b[i].x=.5f*b[i].x+.25f*(b[i-1].x+b[i+1].x);b[i].r=.5f*b[i].r+.25f*(b[i-1].r+b[i+1].r);}}delka(e);
  FOR(i,e->n){B*o=&e->b[i];F w=.09f*sum3(o->u*.035f,e->sem,0)+.05f*sum3(o->u*.09f,e->sem,5);o->r*=1+w;if(!kmen)o->r+=(ko?.35f:.42f)*r0*expf(-o->u/(r0*1.5f));}
  int s=kmen?3:od<0&&!ko?2:R()<.55f?1:0;e->ns=s;FOR(i,s){F t=kmen?(.52f+.17f*i):.25f+.5f*R();B o=naE(e,t);e->suk[i].u=o.u;e->suk[i].a=kmen?(F[]){-.55f,.62f,-.15f}[i]:(R()-.5f)*1.6f;e->suk[i].r=o.r*(kmen?(F[]){.36f,.25f,.2f}[i]:.55f);}}
 fclose(g);}
static void ozdoby(void){int n0=ne;
 // mohutné větve bez uzlů za korunou, ať strom není svícen
 F T[][6]={{708,752,-2.28f,30,330,-46},{738,748,-.92f,28,340,-50},{690,800,-2.75f,22,250,-40},{752,790,-.42f,20,250,-44},{716,730,-1.75f,24,400,-60},{470,694,-2.05f,17,300,-30},{960,694,-1.02f,17,310,-34},{380,690,-2.7f,15,300,-26},{1060,690,-.5f,15,290,-30},{560,700,-1.35f,15,300,-40},{872,700,-1.75f,15,310,-40}};
 FOR(i,(int)(sizeof T/sizeof*T))vetvicka(T[i][0],T[i][1],T[i][5],T[i][2],T[i][3],T[i][4],3,0);
 // drobné větvičky z větví s uzly
 FOR(i,n0){E*e=&ed[i];if(e->druh==1){int m=e->l/(e->k%18==0?34:26)+1;if(e->k%18==0&&e->k<54)m+=3;FOR(q,m){F t=.12f+.85f*R();B p=naE(e,t),d=naE(e,mn(1,t+.04f));F a=atan2f(d.y-p.y,d.x-p.x)+(R()<.5f?-1:1)*(.45f+R()*.75f);vetvicka(p.x,p.y,p.z-6*R(),a,mx(1.6f,p.r*(.3f+.22f*R())),38+R()*(60+p.r*4),2,0);}}
  if(e->druh==0){F P[][4]={{.68f,-2.95f,11,95},{.77f,-.2f,9,80},{.86f,-2.7f,12,150},{.89f,-.55f,11,150},{.6f,-.35f,8,46}};FOR(q,5){B p=naE(e,P[q][0]);F s=P[q][1]<-1.5f?-1:1;vetvicka(p.x+s*p.r*.8f,p.y,8,P[q][1],P[q][2],P[q][3],2,0);}}
  if(e->druh==3){int m=e->l/17+2;FOR(q,m){F t=.1f+.9f*R();B p=naE(e,t),d=naE(e,mn(1,t+.04f));F a=atan2f(d.y-p.y,d.x-p.x)+(R()<.5f?-1:1)*(.35f+R()*.8f);vetvicka(p.x,p.y,p.z-3,a,mx(1.3f,p.r*(.28f+.25f*R())),40+R()*(70+p.r*6),2,1);}}}
 // z konců větví s uzly pokračují tenké vršky
 FOR(i,54){int j=i%18;if(j==8||j==17||j==11||j==12||j==13||j==14||j==15||j==16)FOR(q,2)vetvicka(uz[i][0],uz[i][1],uzZ[i]-4,-PI/2+(R()-.5f)*1.7f,4.2f,70+R()*70,2,0);}
 for(int i=56;i<65;i++)FOR(q,3)vetvicka(uz[i][0],uz[i][1],6,PI/2+(R()-.5f)*2.6f,4.5f,60+R()*70,2,1);
 // hlavní kořeny u paty kmene
 F K[][5]={{668,ZEM-14,2.75f,26,190},{776,ZEM-14,.4f,26,200},{694,ZEM-4,2.1f,20,170},{752,ZEM-4,1.05f,20,170},{720,ZEM,1.6f,22,110},{640,ZEM-4,3.0f,17,200},{804,ZEM-4,.16f,17,210},{664,ZEM+8,1.95f,17,235},{782,ZEM+6,1.2f,17,235},{612,ZEM+18,1.7f,13,220},{846,ZEM+18,1.45f,13,220}};
 FOR(i,11)vetvicka(K[i][0],K[i][1]+18,i>6?29:i>1&&i<5?22:13,K[i][2],K[i][3],K[i][4],3,1);}
// kůra: hluboké rýhy podél větve, příčné praskliny, suky. Vrací posun povrchu (podíl poloměru) a hloubku rýhy 0 až 1 v *ry
static F kura(const E*e,F u,F a,F r,F*ry){F o=e->druh==0?1:cl(r/40,.05f,1);a+=u*e->kruc;F c=cosf(a),s=sinf(a),kk=mix(1.1f,3.7f,o),f=mix(.075f,.022f,o);F h=0,su=0;
 FOR(i,e->ns){F da=remainderf(a-u*e->kruc-e->suk[i].a,2*PI)*r,du=u-e->suk[i].u,q=sqrtf(da*da+du*du*.7f)/e->suk[i].r;if(q<3){su+=.17f*expf(-(q-1.05f)*(q-1.05f)*7)-.3f*expf(-q*q*3.2f)+.03f*sinf(q*17)*expf(-q*q*.8f);a+=.55f*expf(-q*q*.9f)*(da>0?1:-1)*mn(1,fabsf(da)/e->suk[i].r);c=cosf(a);s=sinf(a);}}
 F w=.6f*sum3(c*1.5f+e->sem,s*1.5f,u*f*.8f),n1=sum3(c*kk+w+e->sem,s*kk+w,u*f),n2=sum3(c*kk*2.1f+w,s*kk*2.1f+e->sem,u*f*2.3f+4),n3=sum3(c*kk*4.7f,s*kk*4.7f+w,u*f*8+e->sem);
 F r1=hl(.02f,.34f,fabsf(n1)),r2=hl(.0f,.4f,fabsf(n2)),pr=hl(-.62f,-.35f,n3);F v=r1*(.62f+.38f*r2)*(.8f+.2f*pr);h=v+.12f*n3+.10f*sum3(c*kk*11,s*kk*11,u*f*26+e->sem);*ry=v;
 return(h-.62f)*mix(.13f,.2f,o)+su*(r>9?1:.5f);}
// ---------- dlaždice s úseky ----------
#define TI 24
static int tw,th;static int**ts;static int*tn;
static void dlazdice(void){tw=SX/TI+2;th=SY/TI+2;ts=calloc(tw*th,sizeof(int*));tn=calloc(tw*th,sizeof(int));for(int fa=0;fa<2;fa++){if(fa){FOR(i,tw*th){ts[i]=malloc((tn[i]+1)*sizeof(int));tn[i]=0;}}
 FOR(i,ne)FOR(j,ed[i].n-1){B a=ed[i].b[j],b=ed[i].b[j+1];F r=mx(a.r,b.r)*1.5f+3;int x0=(mn(a.x,b.x)-r)/TI,x1=(mx(a.x,b.x)+r)/TI,y0=(mn(a.y,b.y)-r)/TI,y1=(mx(a.y,b.y)+r)/TI;for(int y=mx(0,y0);y<=mn(th-1,y1);y++)for(int x=mx(0,x0);x<=mn(tw-1,x1);x++){int k=y*tw+x;if(fa)ts[k][tn[k]]=i*128+j;tn[k]++;}}}}
typedef struct{const E*e;F s,d2,z,r,u;}Q;
static int blizke(F x,F y,Q*q,int m){int tx=x/TI,ty=y/TI;if(tx<0||ty<0||tx>=tw||ty>=th)return 0;int k=ty*tw+tx,n=0,po=-1;F nej=1e18;FOR(i,tn[k]){int c=ts[k][i],ei=c>>7,j=c&127;const E*e=&ed[ei];B a=e->b[j],b=e->b[j+1];F dx=b.x-a.x,dy=b.y-a.y,l=dx*dx+dy*dy+1e-9f,t=((x-a.x)*dx+(y-a.y)*dy)/l;F t2=cl(t,0,1),px=x-a.x-dx*t2,py=y-a.y-dy*t2,d=px*px+py*py;if(ei!=po){if(n&&q[n-1].d2>q[n-1].r*q[n-1].r*2.1f+4)n--;if(n>=m)break;po=ei;nej=1e18;n++;}if(d<nej){nej=d;Q*o=&q[n-1];o->e=e;o->d2=d;F li=sqrtf(l);o->s=((x-a.x)*dy-(y-a.y)*dx)/li;o->z=mix(a.z,b.z,t2);o->r=mix(a.r,b.r,t2);o->u=mix(a.u,b.u,j==0&&t<0||j==e->n-2&&t>1?cl(t,-40,40):t2);}}
 if(n&&q[n-1].d2>q[n-1].r*q[n-1].r*2.1f+4)n--;return n;}
static F pole(Q*q,int n,F z,int kur,int*ktery){F d=1e9,rp=0,nd=1e9;FOR(i,n){F dz=z-q[i].z,l=sqrtf(q[i].d2+dz*dz),ry;F di=l-q[i].r;if(kur&&di<q[i].r*.35f)di-=kura(q[i].e,q[i].u,atan2f(q[i].s,dz),q[i].r,&ry)*q[i].r;if(di<nd){nd=di;if(ktery)*ktery=i;}if(i==0){d=di;rp=q[i].r;}else{F k=mx(.8f,.62f*mn(rp,q[i].r));d=smin(d,di,k);rp=mx(rp,q[i].r);}}return d;}
static void strom(void){
#pragma omp parallel for schedule(dynamic,8)
 FOR(iy,H){Q q[40];FOR(ix,W){F x=(ix+.5f)/M,y=(iy+.5f)/M;int n=blizke(x,y,q,40);if(!n)continue;F z=-1e9,zd=1e9;FOR(i,n){z=mx(z,q[i].z+q[i].r*1.25f);zd=mn(zd,q[i].z-q[i].r*.6f);}zd=mx(zd,Z[iy*W+ix]-2);int tr=0;FOR(st,90){F d=pole(q,n,z,1,0);if(d<.12f){tr=1;break;}z-=mx(d*.72f,.1f);if(z<zd)break;}if(!tr)continue;int k=0;pole(q,n,z,1,&k);int p=iy*W+ix;if(z<Z[p])continue;Q*o=&q[k];F ry;F a=atan2f(o->s,z-o->z);kura(o->e,o->u,a,o->r,&ry);
  F sv=.5f+.5f*fbm(x*.03f,y*.03f,o->e->sem,3),li=hl(.12f,.42f,fbm(x*.021f+40,y*.021f,1.7f,4)+.18f*fbm(x*.2f,y*.2f,3,2));V c=mixv(v3(.012f,.0095f,.009f),mixv(v3(.082f,.064f,.052f),v3(.128f,.110f,.096f),sv),hl(.05f,.85f,ry));if(o->e->druh!=3)c=mixv(c,mixv(v3(.062f,.080f,.060f),v3(.165f,.178f,.165f),hl(-.1f,.3f,fbm(x*.09f,y*.09f,8,3))),li*.42f*hl(3,16,o->r));else c=mixv(c,kr(v3(.17f,.125f,.090f),.25f+.75f*ry),.5f);
  if(o->e->druh==2)c=kr(c,mix(.95f,.6f,hl(-10,-50,o->z)));
  Z[p]=z;AL[p]=c;LE[p]=.10f+.12f*ry;}}}
// ---------- věci z jednoduchých ploch: výška nad podkladem ----------
static inline F elipsa(F x,F y,F a,F b,F h){F q=1-x*x/(a*a)-y*y/(b*b);return q>0?h*sqrtf(q):-1e3f;}
// lebka zepředu; poloměr hlavy 1, vrací výšku, *t tmavost důlků
static F lebka(F x,F y,F*t){F m=fabsf(x);F h=elipsa(x,y+.12f,.82f,.86f,.85f);h=smax(h,elipsa(m-.42f,y-.40f,.27f,.24f,.72f),.12f);h=smax(h,elipsa(x,y-.62f,.42f,.42f,.66f),.12f);h=smax(h,elipsa(m-.36f,y-.0f,.33f,.13f,.93f),.1f);
 *t=0;if(h<0)return h;F o=hypotf((m-.345f)/.235f,(y-.17f+.06f*m)/.215f),n=hypotf(x/(.105f*(1+(y-.44f)*1.6f)),(y-.45f)/.155f);F d=1-hl(.72f,1.05f,o),e=1-hl(.7f,1.05f,n);h-=.42f*d+.26f*e;*t=mx(d,e);
 if(y>.66f&&y<.98f){F q=fabsf(sinf(x*21));F z=(1-hl(0,.35f,q))*.1f+(fabsf(y-.81f)<.02f?.13f:0);h-=z*hl(.42f,.36f,m);*t=mx(*t,z*4);}F sv=fabsf(y+.35f-.16f*sinf(x*9+1)-.05f*sinf(x*31));if(sv<.018f){h-=.02f;*t=mx(*t,.4f);}return h;}
static void bod(int p,F z,V c,F l){if(z>Z[p]){Z[p]=z;AL[p]=c;LE[p]=l;}}
#define OBL(x0,y0,x1,y1) _Pragma("omp parallel for schedule(dynamic,8)") for(int iy=(int)mx(0,(y0)*M);iy<(int)mn(H,(y1)*M);iy++)for(int ix=(int)mx(0,(x0)*M);ix<(int)mn(W,(x1)*M);ix++)
#define BOD F x=(ix+.5f)/M,y=(iy+.5f)/M;int p=iy*W+ix;(void)x;(void)y;(void)p;
// havran z boku, h výška těla; o = kam se dívá
static void havran(F X,F Y,F h,int o,F z0){OBL(X-h*1.6f,Y-h*1.5f,X+h*1.6f,Y+h*.7f){BOD F u=(x-X)/h*o,v=(Y-y)/h;F c=.62f,s=.785f,bx=(u+.02f)*c+(v-.52f)*s,by=(v-.52f)*c-(u+.02f)*s;F z=elipsa(bx,by,.56f,.27f,.27f);z=smax(z,elipsa(u-.42f,v-1.0f,.20f,.185f,.2f),.12f);F bt=(u-.56f)/.36f;if(bt>0&&bt<1){F q=fabsf(v-.99f+.10f*bt*bt)/(.085f*(1-bt)+.012f);if(q<1)z=mx(z,.10f*(1-bt)*sqrtf(1-q*q));}
  F tt=-(u+.18f)/.80f,ty=(v-(.30f-.62f*tt))/(.10f+.05f*tt);if(tt>0&&tt<1&&fabsf(ty)<1)z=mx(z,.10f*sqrtf(1-ty*ty)+.02f*sinf(ty*9));F wx=bx+.12f,wy=by+.02f;F k=elipsa(wx*c-wy*.1f,wy,.46f,.19f,.33f);if(k>0)k+=.012f*sinf((wx*3+wy*22));z=mx(z,k);for(int i=0;i<2;i++){F q=fabsf(u-.08f-.16f*i-.1f*v);if(q<.022f&&v>-.03f&&v<.34f)z=mx(z,.05f);}
  if(z>0){V b=mixv(v3(.012f,.013f,.017f),v3(.030f,.034f,.046f),cl(.5f+sum3(bx*7,by*26,2),0,1));if(hypotf(u-.47f,v-1.03f)<.032f)b=v3(.35f,.36f,.38f);bod(p,z0+z*h,b,.16f);}}}
static const V KOST={.235f,.205f,.158f};
static V kostb(F x,F y,F t){V c=mixv(KOST,v3(.085f,.066f,.048f),cl(.45f+1.5f*fbm(x*.09f,y*.09f,2,4),0,1));return mixv(c,v3(.035f,.028f,.025f),cl(t,0,1));}
static void lebky(F X,F Y,F r,F a,F z){F c=cosf(a),s=sinf(a);OBL(X-r*1.3f,Y-r*1.4f,X+r*1.3f,Y+r*1.4f){BOD F dx=(x-X)/r,dy=(y-Y)/r,t;F h=lebka(dx*c+dy*s,dy*c-dx*s,&t);if(h>0)bod(p,z+h*r+.5f*fbm(x*.3f,y*.3f,1,3),kostb(x,y,t),.25f);}}
static void kost(F x0,F y0,F x1,F y1,F r,F z){OBL(mn(x0,x1)-r*4,mn(y0,y1)-r*4,mx(x0,x1)+r*4,mx(y0,y1)+r*4){BOD F dx=x1-x0,dy=y1-y0,l=dx*dx+dy*dy,t=cl(((x-x0)*dx+(y-y0)*dy)/l,0,1),d=hypotf(x-x0-dx*t,y-y0-dy*t),li=sqrtf(l),nx=-dy/li,ny=dx/li,rr=r*(.8f+1.1f*powf(fabsf(2*t-1),6));F h=d<rr?sqrtf(rr*rr-d*d):-1e3f;for(int q=0;q<4;q++){F bx=(q&1?x1:x0)+nx*r*(q&2?1:-1)*1.05f,by=(q&1?y1:y0)+ny*r*(q&2?1:-1)*1.05f;h=smax(h,elipsa(x-bx,y-by,r*1.5f,r*1.5f,r*1.5f),r*.6f);}if(h>0)bod(p,z+h+.4f*fbm(x*.25f,y*.25f,4,3),kostb(x,y,0),.22f);}}
static void zebra(F X,F Y,F r,F a,F z){FOR(i,5){F y0=Y+i*r*.42f;OBL(X-r*1.7f,y0-r*.7f,X+r*1.7f,y0+r*1.3f){BOD F dx=(x-X)*cosf(a)+(y-Y)*sinf(a),dy=(y-Y)*cosf(a)-(x-X)*sinf(a)-i*r*.42f,q=fabsf(dx)/r,yy=.62f*r*powf(cl(q,0,1.25f),2.2f)*(1-.05f*i),w=r*.105f*(1-q*.45f),d=fabsf(dy-yy)*.8f;if(q<1.2f-.08f*i&&d<w)bod(p,z+sqrtf(w*w-d*d)+r*.25f*(1-q*q),kostb(x,y,0),.2f);}}kost(X,Y-r*.2f,X-sinf(a)*r*2.1f,Y+cosf(a)*r*2.1f,r*.13f,z+r*.22f);}
// ---------- hlína v řezu ----------
static F okrajZ(F x){F m=fabsf(x-720)/150;return ZEM+5*fbm(x*.02f,3,0,3)-15*expf(-m*m);}// mírně navršená hlína u kmene
static void hlina(void){
#pragma omp parallel for schedule(dynamic,8)
 for(int iy=(int)((ZEM-32)*M);iy<H;iy++)FOR(ix,W){BOD F ok=okrajZ(x);if(y<ok+2*fbm(x*.3f,y*.3f,0,2))continue;F d=y-ok,v=d+26*fbm(x*.0055f,y*.004f,2,4);
  // vrstvy: drn, humus, jíl, štěrk
  V hu=v3(.060f,.046f,.036f),ji=v3(.125f,.094f,.068f),se=v3(.098f,.088f,.080f),c=mixv(hu,ji,hl(58,104,v));c=mixv(c,se,hl(178,216,v));c=mixv(c,v3(.045f,.036f,.031f),hl(8,0,fabsf(v-150))*.6f);c=mixv(v3(.030f,.028f,.024f),c,hl(2,24,d));
  F n=fbm(x*.045f,y*.06f,1,6),n2=fbm(x*.23f,y*.23f,6,4);F z=-6+13*n+4.5f*n2+3*fabsf(sum3(x*.02f,y*.12f,3));c=kr(c,.82f+.75f*n+.55f*n2);
  // kameny
  F K[2][2]={{46,.40f},{19,.52f}};FOR(q,2){F S=K[q][0];int gx=floorf(x/S),gy=floorf(y/S);for(int a=-1;a<2;a++)for(int b=-1;b<2;b++){int i=gx+a,j=gy+b;F po=hf(i,j,11+q);if(po>K[q][1]*(.35f+.9f*hl(30,230,d)))continue;F X=(i+.2f+.6f*hf(i,j,1+q))*S,Y=(j+.2f+.6f*hf(i,j,3+q))*S,r=S*(.16f+.26f*hf(i,j,5+q)),an=hf(i,j,7)*3.1f,ca=cosf(an),sa=sinf(an);if(Y<ok+r*1.3f)continue;F dx=(x-X)*ca+(y-Y)*sa,dy=(y-Y)*ca-(x-X)*sa;F wo=1+.22f*sum3(dx/r*1.3f,dy/r*1.3f,i*3.1f+j);F h=elipsa(dx/wo,dy/wo,r*1.18f,r*.82f,r*.75f);if(h<0){if(h>-1e2f)z-=0;continue;}h=mn(h,r*(.5f+.08f*sum3(dx/r*2,dy/r*2,j)))+1.2f*fbm(x*.16f,y*.16f,i,4);if(h-6+n*6>z){z=h-6+n*6;F g=.09f+.12f*hf(i,j,9);c=kr(mixv(v3(1,.97f,.94f),v3(1,.88f,.74f),hf(i,j,10)),g*(1+.7f*fbm(x*.12f,y*.12f,i+j,4)));}}}
  c=kr(c,.92f-.30f*hl(1180,1500,x));Z[p]=z;AL[p]=c;LE[p]=.05f;}}
// rakev z boku, natočená; víko je odchlíplé a prkna popraskaná
static void rakev(void){F X=722,Y=1150,a=-.052f,ca=cosf(a),sa=sinf(a),A=232,Bb=54;OBL(X-A-20,Y-Bb-40,X+A+20,Y+Bb+40){BOD F dx=(x-X)*ca+(y-Y)*sa,dy=(y-Y)*ca-(x-X)*sa;F b=Bb*(1-.30f*hl(.35f,1,-dx/A)-.12f*hl(.5f,1,dx/A)),dd=mn(A-fabsf(dx)-2*sum3(dy*.1f,1,2),b-fabsf(dy)-1.5f*sum3(dx*.05f,dy*.02f,4));if(dd<0)continue;F ram=1-hl(9,12,dd);F pr=dy/(b*.5f),fp=fabsf(pr-roundf(pr))*b*.5f;F vl=fbm(dx*.018f,dy*.4f,floorf(pr+.5f)*7,5);F z=15+3*mn(dd,4)*.8f+vl*3.4f+ram*5;if(!ram)z-=6*(1-hl(.6f,2.6f,fp));V c=mixv(v3(.060f,.043f,.032f),v3(.155f,.112f,.078f),cl(.5f+vl*1.1f,0,1));if(!ram)c=kr(c,.25f+.75f*hl(.5f,3,fp));
  // proražená díra v prknech
  F di=hypotf((dx+104)/34,(dy+5)/21)+.42f*fbm(dx*.09f,dy*.03f,9,4);if(di<1&&!ram){z=mix(-34,z,hl(.86f,1,di));c=kr(c,.10f+.9f*hl(.86f,1,di));}
  F le=.08f;// kování a kříž
  F ko=1e9;for(int s=-1;s<2;s+=2){ko=mn(ko,fabsf(dx-s*A*.66f)-6);}F kz=mn(mx(fabsf(dx-20)-5,fabsf(dy)-33),mx(fabsf(dx-20)-20,fabsf(dy+11)-5));if(ko<0||kz<0){F h=mn(4,-mn(ko,kz)*2);z=22+h+1.2f*fbm(dx*.2f,dy*.2f,3,3);if(ko<0&&hypotf(remainderf(dy,22),fabsf(dx)-A*.66f)<2.8f)z+=2.5f;c=mixv(v3(.12f,.125f,.13f),v3(.16f,.10f,.065f),hl(-.1f,.3f,fbm(dx*.06f,dy*.06f,1,4)));le=.55f;}
  bod(p,z,c,le);}}
// ---------- kameny nad zemí ----------
static F krabice(F x,F y,F a,F b,F r){F dx=fabsf(x)-a+r,dy=fabsf(y)-b+r;return hypotf(mx(dx,0),mx(dy,0))+mn(mx(dx,dy),0)-r;}
static F oblouk(F x,F y,F w,F h){// náhrobek s lomeným obloukem, pata v nule, nahoru záporné y
 F t=h-w*1.35f;F d=mx(mx(fabsf(x)-w,y),-y-h);if(-y>t){F r=w*1.72f;d=mx(hypotf(fabsf(x)+r-w,-y-t)-r,y);}return d;}
static F krizS(F x,F y,F s){F d=mn(krabice(x,y+s*1.0f,s*.13f,s*1.02f,1),krabice(x,y+s*1.38f,s*.56f,s*.13f,1));F r=hypotf(x,y+s*1.38f);return mn(d,fabsf(r-s*.34f)-s*.065f);}
static void kamen(int druh,F X,F Y,F s,F a,F zz){F ca=cosf(a),sa=sinf(a);OBL(X-s*1.4f,Y-s*3.2f,X+s*1.4f,Y+14){BOD F dx=(x-X)*ca+(y-Y)*sa,dy=(y-Y)*ca-(x-X)*sa,d;F hr=1.6f*fbm(x*.09f,y*.09f,X,4);if(druh==0)d=oblouk(dx,dy,s*.62f,s*1.9f)+hr;else if(druh==1)d=krizS(dx,dy,s)+hr*.6f;else d=krabice(dx,dy+s*.35f,s*.8f,s*.4f,2)+hr;F so=krabice(dx,dy+s*.03f,s*(druh==2?.95f:.8f),s*.14f,1.5f)+hr*.5f;F dd=mn(d,so);if(dd>0||y>ZEM+30)continue;F bv=druh==1?s*.09f:s*.13f,q=cl(-d/bv,0,1),z=zz+bv*sqrtf(1-(1-q)*(1-q));if(so<0)z=mx(z,zz+s*.16f*sqrtf(cl(-so/3,0,1))+s*.03f);F t=1;
  if(druh==0&&d<0){F v=oblouk(dx,dy+s*.14f,s*.45f,s*1.56f);if(v<0){z-=mn(5,-v*1.4f);t=.86f;F k=krizS(dx,dy+s*.72f,s*.36f);if(k<0)z+=mn(4,-k*1.8f);for(int i=0;i<3;i++){F ry=fabsf(dy+s*(.56f-.13f*i));if(ry<1.4f&&fabsf(dx)<s*(.3f-.05f*i)&&sum3(dx*.55f,i*9,X)>-.25f){z-=2.4f;t=.45f;}}}}
  F n=fbm(x*.055f,y*.055f,X*.1f,5),pu=fabsf(fbm(x*.03f,y*.018f,X,4));if(pu<.012f){z-=2.5f;t*=.4f;}z+=2.4f*n+1.1f*fbm(x*.35f,y*.35f,2,3);V c=kr(mixv(v3(.088f,.092f,.10f),v3(.056f,.064f,.055f),hl(-.05f,.3f,fbm(x*.04f,y*.03f,5+X,4))),t*(1+.8f*n));bod(p,z,c,.07f);}}
// ---------- pozadí ----------
static const V KRAJ={.0033f,.0030f,.0052f};// #0b0a10 ve světle
static F HOR=872;
static F mesX=508,mesY=318,mesR=128;
static V obloha(F x,F y){F t=cl(y/HOR,0,1);V c=mixv(v3(.0075f,.0105f,.021f),v3(.034f,.046f,.066f),powf(t,1.6f));F d=hypotf(x-mesX,y-mesY);
 // mraky protažené větrem
 F wx=x*.0024f,wy=y*.0062f,w=fbm(wx*.8f,wy*.7f,3,4),m=fbm(wx+w*1.1f+3,wy+w*.8f,.5f,7),ob=hl(-.13f,.27f,m),m2=fbm(wx*2.6f+w+9,wy*2.4f,4,6);
 F zar=expf(-d/150)*.105f+expf(-d/420)*.052f;c=pl(c,kr(v3(.74f,.92f,1.16f),zar*(.28f+1.5f*ob*(.62f+1.3f*m2))));c=mixv(c,v3(.022f,.028f,.040f),ob*.38f*hl(90,520,d));
 if(d<mesR+2){F e=cl(mesR+1-d,0,1),nz=sqrtf(mx(0,1-d*d/(mesR*mesR)));F ma=hl(-.2f,.22f,fbm(x*.013f,y*.013f,2.4f,5))-.6f,kr_=fbm(x*.05f,y*.05f,7,4);F j=(.112f+.075f*ma-.02f*kr_)*(.62f+.38f*nz);j*=1-.74f*hl(-.10f,.26f,m+.25f*m2);c=mixv(c,pl(kr(c,.55f),kr(v3(.86f,.95f,1.06f),j)),e);}
 F lem=expf(-powf((d-mesR)/46,2))*0;(void)lem;
 // hvězdy
 int gx=x/7,gy=y/7;if(hf(gx,gy,77)>.9925f){F hx=(gx+.5f)*7,hy=(gy+.5f)*7,q=hypotf(x-hx,y-hy);c=pl(c,kr(v3(.8f,.9f,1),.16f*hf(gx,gy,78)*expf(-q*q*1.6f)*(1-ob)*(1-t)));}return c;}
// obrysy krajiny: kostel, holé stromy, plot, kříže. vrací krytí
static F dum(F x,F y,F X,F w,F y0,F vs,F st){// zeď se sedlovou střechou, pata HOR
 F d=fabsf(x-X);if(d<w&&y>y0)return 1;F t=(y0-y)/st;(void)vs;return t>=0&&t<1&&d<w*1.08f*(1-t);}
static F kostel(F x,F y,F X,F s,F*okno){F q=(x-X)/s,v=(HOR+6-y)/s;*okno=0;F k=0;// věž
 F d=fabsf(q);if(d<16&&v>0&&v<118)k=1;if(v>=118&&v<222&&d<17*(1-(v-118)/104))k=1;if(d<19&&v>114&&v<119)k=1;for(int i=-1;i<2;i+=2){F a=fabsf(q-i*14.5f);if(a<2.6f&&v>0&&v<130)k=1;if(v>=130&&v<148&&a<2.8f*(1-(v-130)/18))k=1;}if(fabsf(q)<.9f&&v<240&&v>200)k=1;if(fabsf(q)<5&&fabsf(v-231)<.9f)k=1;
 F ql=q-56;if(ql>-42&&ql<42&&v>0&&v<56)k=1;if(ql>-42&&ql<42&&v>=56&&v<92&&ql<42-(v-56)*.35f)k=1;FOR(i,5){F a=fabsf(ql+34-i*17);if(a<2.4f&&v>0&&v<62)k=1;if(v>=62&&v<76&&a<2.4f*(1-(v-62)/14))k=1;}
 F qa=q-112;if(fabsf(qa)<15&&v>0&&v<44)k=1;if(v>=44&&v<66&&fabsf(qa)<16*(1-(v-44)/22))k=1;
 FOR(i,4){F a=fabsf(ql+25.5f-i*17);F vr=v<36?3.2f:3.2f*sqrtf(mx(0,1-powf((v-36)/8,2)));if(a<vr&&v>16&&v<44)*okno=1;}if(d<3&&v>84&&v<104)*okno=.5f;F ro=hypotf(q,v-62);if(ro<8)*okno=.8f*(fabsf(ro-4)>.8f)*(fabsf(sinf(atan2f(v-62,q)*3))>.2f);if(d<4.6f&&v<22)*okno=0;return k;}
static F strS(F x,F y,F X,F s,F se){// holý strom v dálce
 F v=(HOR+4-y)/s;if(v<0||v>120)return 0;F q=(x-X)/s+3*sum3(v*.05f,se,0),k=0;if(fabsf(q)<3.2f*(1-v/130)+(v<10?(10-v)*.3f:0)&&v<96)k=1;FOR(i,14){F v0=20+i*5.4f,l=(v0<60?34:26)*(.6f+.7f*hf(i,(int)se,1)),s2=(i&1)?1:-1,t=q*s2/l;if(t>0&&t<1){F yy=v0+l*.62f*powf(t,.8f)+5*sum3(t*6,i,se);if(fabsf(v-yy)<1.5f*(1-t)+.3f)k=1;F t2=(t-.4f)/.5f;if(t2>0&&t2<1&&fabsf(v-(v0+l*.40f+t2*l*.62f+3*sum3(t2*5,i+9,se)))<.95f*(1-t2)+.2f)k=1;}}return k;}
static void pozadi(void){
#pragma omp parallel for schedule(dynamic,8)
 FOR(iy,H)FOR(ix,W){BOD V c=obloha(x,y);F mr=.55f+.45f*fbm(x*.0035f,y*.012f,9,5),zs=0;V ml=v3(.058f,.072f,.094f);
  F ho=HOR-20-22*fbm(x*.004f,1,0,4)-26*expf(-powf((x-1700)/300,2));F mh=hl(560,HOR,y);c=mixv(c,ml,mh*.55f*(.6f+.8f*mr));
  // vzdálený les a kostel
  F le=ho-14*fabsf(fbm(x*.045f,2,0,5))*3;V tm=v3(.0125f,.0165f,.0245f);if(y>le)c=mixv(c,mixv(tm,ml,.55f),.9f);
  F o;F k=kostel(x,y,1636,1.72f,&o);if(k>0){F mh2=hl(HOR-330,HOR+10,y);V kc=mixv(v3(.0085f,.0115f,.0185f),ml,.10f+.52f*mh2*(.7f+.6f*mr));kc=kr(kc,1+.25f*fbm(x*.06f,y*.05f,2,4));if(o>0)kc=pl(kc,kr(v3(.235f,.125f,.045f),o*(.30f+.1f*mr)));c=mixv(c,kc,.97f);}
  F T[][3]={{1452,1.35f,3},{1905,1.7f,8},{1540,.8f,14},{120,1.15f,21},{1330,.9f,33},{215,.75f,41}};FOR(i,6)if(strS(x,y,T[i][0],T[i][1],T[i][2])>0)c=mixv(c,mixv(tm,ml,.18f+.5f*hl(HOR-150,HOR,y)*mr*1.6f),.92f);
  // zem nahoře: ustupuje k obzoru
  if(y>HOR-8+5*fbm(x*.02f,5,0,3)){F hl_=cl((y-HOR+8)/(ZEM-HOR+8),0,1.2f),d=1/(hl_+.09f);F n=fbm(x*.022f*sqrtf(d),hl_*22,1,5),n2=fbm(x*.14f*sqrtf(d),hl_*70,3,4);V g=mixv(v3(.030f,.038f,.045f),v3(.024f,.027f,.024f),hl_);g=kr(g,1+1.1f*n+.7f*n2);c=mixv(mixv(c,ml,.3f),g,hl(0,.5f,hl_)*.75f+.25f);}
  C[p]=c;(void)zs;}
}
// plot a kříže v mlze (kreslí se jako obrysy před pozadím)
static void obrys(void){V ml=v3(.050f,.063f,.084f);
#pragma omp parallel for schedule(dynamic,8)
 for(int iy=(int)(700*M);iy<(int)(960*M);iy++)FOR(ix,W){BOD F k=0,mh;FOR(i,26){F X=60+i*78+40*hf(i,3,3),s=13+9*hf(i,4,3),Y=HOR+8+34*hf(i,5,3);if(fabsf(X-720)<110||fabsf(x-X)>40)continue;s*=.75f+(Y-HOR)/45;F a=.16f*(hf(i,6,3)-.5f),dx=(x-X)+(y-Y)*a,dy=y-Y;F d=hf(i,7,3)<.5f?krizS(dx,dy,s):oblouk(dx,dy,s*.6f,s*1.5f);if(d<0)k=mx(k,.5f+.5f*(Y-HOR)/42);}
  // kovaný plot vpravo vzadu
  if(x>1180&&x<1990){F fy=HOR+10,px=remainderf(x,13),v=fy-y;if(fabsf(px)<1.1f&&v>0&&v<50)k=mx(k,.55f);if(v>=50&&v<60&&fabsf(px)<2.8f*(1-(v-50)/10))k=mx(k,.55f);if(v>0&&(fabsf(v-10)<1.2f||fabsf(v-42)<1.2f))k=mx(k,.55f);F sl=remainderf(x,156);if(fabsf(sl)<5.5f&&v>0&&v<66)k=mx(k,.6f);if(fabsf(sl)<7.5f&&v>62&&v<68)k=mx(k,.6f);}
  if(k>0){mh=hl(HOR-60,HOR+30,y);V c=mixv(v3(.0095f,.012f,.018f),ml,.62f*(1-k)+.22f*mh);C[p]=mixv(C[p],c,.94f);}}}
// ---------- světlo ----------
typedef struct{F x,y,z,s;}SV;static SV sv[]={{604,948,60,1},{626,938,66,.8f},{583,953,70,.7f},{838,950,62,1},{861,941,56,.85f},{1006,944,50,.8f},{884,955,72,.55f}};static const int nsv=7;
static inline F zna(int x,int y){return x<0||y<0||x>=W||y>=H?DAL:Z[y*W+x];}
static void svetla(void){V L=jed(v3(-.60f,-.66f,.40f));NO=malloc(sizeof(V)*W*H);
#pragma omp parallel for schedule(dynamic,8)
 FOR(iy,H)FOR(ix,W){int p=iy*W+ix;F z=Z[p];if(z==DAL)continue;F l=zna(ix-1,iy),r=zna(ix+1,iy),u=zna(ix,iy-1),d=zna(ix,iy+1);F gx=0,gy=0,li=6/M;F a=z-l,b=r-z;if(fabsf(a)>li&&fabsf(b)>li)gx=l==DAL?3:r==DAL?-3:.5f*(cl(a,-3,3)+cl(b,-3,3));else gx=fabsf(a)>li?b*M:fabsf(b)>li?a*M:(a+b)*.5f*M;a=z-u;b=d-z;if(fabsf(a)>li&&fabsf(b)>li)gy=u==DAL?3:d==DAL?-3:.5f*(cl(a,-3,3)+cl(b,-3,3));else gy=fabsf(a)>li?b*M:fabsf(b)>li?a*M:(a+b)*.5f*M;NO[p]=jed(v3(-gx,-gy,1));
  // stín měsíce
  F s=1,x=ix,y=iy,h=z+1.2f;F kx=L.x/hypotf(L.x,L.y),ky=L.y/hypotf(L.x,L.y),kz=L.z/hypotf(L.x,L.y);F t=1.5f;for(int i=0;i<46&&t<150*M;i++){F q=zna(x+kx*t,y+ky*t),hh=h+kz*t/M;if(q>hh&&q-hh<95){F o=(q-hh)/(t/M*.10f+1.5f);s=mn(s,1-cl(o,0,1));if(s<.02f)break;}t*=1.10f;t+=.6f;}ST[p]=s;
  // zastínění koutů: dvě velikosti
  F ao=0,ro=hf(ix,iy,5)*6.283f;FOR(j,10){F an=ro+j*.6283f,cx=cosf(an),cy=sinf(an),m=0;F dl[]={1.6f,3.6f,7.5f,14,26};FOR(i,5){F q=zna(ix+cx*dl[i]*M,iy+cy*dl[i]*M)-z;if(q>0&&q<80)m=mx(m,q/hypotf(q,dl[i])*(1-i*.11f));}ao+=m;}AO[p]=cl(1-ao/10*1.18f,0,1);}
 // osvětlení
#pragma omp parallel for schedule(dynamic,8)
 FOR(iy,H)FOR(ix,W){BOD if(Z[p]==DAL)continue;V n=NO[p],a=AL[p];F ao=AO[p];F pod=hl(ZEM+4,ZEM+90,y);F m=mx(0,sk(n,L))*ST[p]*mix(1,.17f,pod);V hv=jed(pl(L,v3(0,0,1)));F spe=powf(mx(0,sk(n,hv)),22)*LE[p]*ST[p]*mix(1,.4f,pod);
  // světlo zezadu olizuje hrany odvrácené od diváka
  F hr=powf(1-cl(n.z,0,1),2.6f)*cl(.18f+-(n.x*.62f+n.y*.72f)*1.15f,0,1)*mix(1,.05f,pod);F obl=.5f-.5f*n.y;
  V E=kr(v3(.74f,.90f,1.14f),m*2.15f);E=pl(E,kr(v3(.80f,.96f,1.22f),hr*4.2f*(.35f+.65f*ST[p])));E=pl(E,kr(mixv(v3(.13f,.12f,.13f),v3(.23f,.30f,.43f),obl),ao*ao*mix(.86f,1.25f,pod)));
  // u hlíny pomáhá měkké světlo zepředu, ať jsou kosti a rakev čitelné
  E=pl(E,kr(v3(.80f,.74f,.68f),pod*ao*(.30f+.75f*mx(0,sk(n,jed(v3(-.45f,-.6f,.66f)))))));
  FOR(i,nsv){V d=v3(sv[i].x-x,sv[i].y-6-y,sv[i].z-Z[p]*.6f);F r2=sk(d,d);if(r2>160000)continue;F u=mx(0,sk(n,jed(d))*.8f+.2f);E=pl(E,kr(v3(1.0f,.54f,.235f),sv[i].s*u*(.35f+.65f*ao)*5.4f/(1+r2/2900)*mix(1,.62f,hl(ZEM,ZEM+60,y))));}
  V c=sou(a,E);c=pl(c,kr(v3(.75f,.9f,1.1f),spe*1.1f+hr*.022f));
  // mlha u země a slábnoucí větve v pozadí
  F mz=hl(-14,-70,Z[p])*.30f*(y<ZEM-6);c=mixv(c,v3(.040f,.052f,.074f),mz);C[p]=c;}}
// ---------- tráva, svíčky, mlha ----------
static void tah(F x0,F y0,F cx,F cy,F x1,F y1,F w,V c0,V c1,F zr){F l=hypotf(x1-x0,y1-y0)*1.2f;int n=l*M*1.6f+3;FOR(i,n){F t=i/(F)(n-1),s=1-t,x=s*s*x0+2*s*t*cx+t*t*x1,y=s*s*y0+2*s*t*cy+t*t*y1,r=w*(1-t*.85f)*M*.5f;V c=mixv(c0,c1,t);int X0=(x*M-r-1),X1=x*M+r+1,Y=y*M;if(Y<0||Y>=H)continue;for(int X=mx(0,X0);X<=mn(W-1,X1);X++){F k=cl(r+.5f-fabsf(X+.5f-x*M),0,1);if(k>0&&Z[Y*W+X]<zr)C[Y*W+X]=mixv(C[Y*W+X],c,k);}}}
static F teplo(F x,F y){F t=0;FOR(i,nsv){F d=(sv[i].x-x)*(sv[i].x-x)+(sv[i].y-y)*(sv[i].y-y)*2;t+=sv[i].s/(1+d/900);}return t;}
static void trava(F y0,F y1,int n,F v){FOR(i,n){F t=i/(F)n,x=R()*SX,y=mix(y0,y1,t);if(y0>=ZEM-6)y=okrajZ(x)+3+R()*4;F hu=.5f+.5f*fbm(x*.012f,y*.05f,3,3);if(R()>hu*1.5f)continue;F pa=fabsf(x-720);if(pa<86&&y>ZEM-12&&R()<.7f)continue;F h=v*(.45f+R()*.9f)*(.6f+.8f*hu)*mix(.45f,1,t),a=(R()-.5f)*1.0f+.12f;F te=teplo(x,y-8);F s=.6f+.8f*R();V c0=v3(.008f*s,.010f*s,.009f*s),c1=pl(kr(v3(.024f,.032f,.034f),s*(.6f+.7f*R())),kr(v3(.21f,.115f,.045f),mn(1.2f,te)*.8f*s));if(R()<.06f)c1=pl(c1,v3(.05f,.062f,.072f));tah(x,y,x+a*h*.25f,y-h*.65f,x+a*h,y-h,1.4f+.8f*R(),c0,c1,y0>=ZEM-6?1e5f:(y-ZEM)*3.2f+9);}}
static void plam(F X,F Y,F s){for(int iy=mx(0,(Y-70*s)*M);iy<mn(H,(Y+60*s)*M);iy++)for(int ix=mx(0,(X-70*s)*M);ix<mn(W,(X+70*s)*M);ix++){BOD F dx=(x-X)/s,dy=(Y-y)/s;F w=3.0f*powf(cl(1-dy/15,0,1),.8f)*hl(-2.5f,3.5f,dy),f=dy>-2&&dy<15?hl(w,w*.35f,fabsf(dx+.12f*dy*sinf(X))):0;V c=mixv(v3(1.25f,.62f,.20f),v3(1.5f,1.22f,.80f),hl(.4f,1,f)*hl(12,3,dy));C[p]=mixv(C[p],c,f*.95f);F g=expf(-(dx*dx+(dy-5)*(dy-5))/110)*.26f+expf(-hypotf(dx,dy-5)/17)*.10f;C[p]=pl(C[p],kr(v3(1,.52f,.20f),g*.62f));}}
static void svicky(void){FOR(i,nsv){F X=sv[i].x,s=.8f+.45f*sv[i].s,vy=(12+15*hf(i,2,8))*s,w=4.4f*s,Y=sv[i].y+9;OBL(X-w-6,Y-vy-3,X+w+8,Y+6){BOD F dx=x-X,o=dx/w;F vr=Y-vy+2.0f*sum3(dx*.4f,i,1)-(fabsf(o)>.6f?1.2f:0);F st=w*(1+.16f*sum3(y*.18f,i*3,2)+(y>Y-3?.35f*(y-Y+3)/3:0));if(fabsf(dx)<st&&y>vr&&y<Y+3){F t=(y-vr)/vy;F pr=expf(-t*2.0f);V c=pl(kr(v3(.30f,.265f,.215f),(.36f+.4f*hl(1,-1,o+.2f))),kr(v3(1.0f,.52f,.20f),.85f*pr*(1-.3f*o*o)));C[p]=c;}}plam(X,Y-vy-2,s);}}
static void mlha(F y0,F y1,F sil,F se){
#pragma omp parallel for schedule(dynamic,8)
 for(int iy=(int)(y0*M);iy<(int)(mn(SY,y1)*M);iy++)FOR(ix,W){BOD F t=(y-y0)/(y1-y0),o=sinf(PI*cl(t,0,1));F n=fbm(x*.0042f+se,y*.016f,se,5)+.35f*fbm(x*.014f,y*.03f,se+4,4);F k=cl(o*o*(.42f+1.25f*n)*sil,0,.85f);F te=mn(1,teplo(x,y)*.16f);C[p]=mixv(C[p],mixv(v3(.062f,.078f,.102f),v3(.15f,.10f,.062f),te),k);}}
// ---------- dokončení ----------
static void zare_(void){// měkká záře nejjasnějších míst
 int q=mx(1,4*M),w=W/q,h=H/q;V*a=calloc(w*h,sizeof(V)),*b=calloc(w*h,sizeof(V));FOR(y,h)FOR(x,w){V s=v3(0,0,0);FOR(j,q)FOR(i,q){V c=C[(y*q+j)*W+x*q+i];F l=mx(c.x,mx(c.y,c.z)),k=mx(0,l-.22f)/(l+1e-5f);s=pl(s,kr(c,k));}a[y*w+x]=kr(s,1.f/(q*q));}
 FOR(pr,3){int r=7;FOR(k,2){FOR(y,h)FOR(x,w){V s=v3(0,0,0);for(int i=-r;i<=r;i++){int X=k?x:cl(x+i,0,w-1),Y=k?cl(y+i,0,h-1):y;s=pl(s,a[Y*w+X]);}b[y*w+x]=kr(s,1.f/(2*r+1));}V*t=a;a=b;b=t;}}
 FOR(iy,H)FOR(ix,W){F x=cl(ix/(F)q-.5f,0,w-1.01f),y=cl(iy/(F)q-.5f,0,h-1.01f);int i=x,j=y;x-=i;y-=j;V c=mixv(mixv(a[j*w+i],a[j*w+i+1],x),mixv(a[(j+1)*w+i],a[(j+1)*w+i+1],x),y);C[iy*W+ix]=pl(C[iy*W+ix],kr(c,.75f));}}
static inline F gam(F v){v=mx(v,0);return v<.0031308f?12.92f*v:1.055f*powf(v,1/2.4f)-.055f;}
static inline F ton(F c){c*=1.55f;return c*(1+c*.28f)/(1+c*.95f);}
// mírné zesílení kontrastu kolem tmavších středních tónů
static inline F kont(F v){return v*(.70f+.62f*hl(0,.16f,v));}
static void uloz(const char*f){FILE*g=fopen(f,"wb");fprintf(g,"P6\n%d %d\n255\n",W,H);unsigned char*o=malloc(W*3);FOR(iy,H){FOR(ix,W){BOD V c=C[p];c=v3(ton(c.x),ton(c.y),ton(c.z));c=v3(kont(c.x),kont(c.y),kont(c.z));F l=.3f*c.x+.59f*c.y+.11f*c.z;c=mixv(v3(l,l,l),c,1.10f);F e=mn(mn(x,SX-x),mn(y,SY-y)),k=hl(0,74,e+14*fbm(x*.012f,y*.012f,3,3)*hl(0,30,e));F vi=1-.30f*hl(.55f,1.05f,hypotf((x-760)/1150,(y-600)/800));c=mixv(KRAJ,kr(c,vi),k);F s=(hf(ix,iy,91)-.5f)*.6f/255;o[ix*3]=cl(gam(c.x)+s,0,1)*255+.5f;o[ix*3+1]=cl(gam(c.y)+s,0,1)*255+.5f;o[ix*3+2]=cl(gam(c.z)+s,0,1)*255+.5f;}fwrite(o,1,W*3,g);}fclose(g);}
static void platno(void){long n=(long)W*H;Z=malloc(n*4);AO=calloc(n,4);ST=calloc(n,4);LE=calloc(n,4);AL=calloc(n,sizeof(V));C=calloc(n,sizeof(V));for(long i=0;i<n;i++)Z[i]=DAL;}
// ---------- medailony ----------
static F hvezdaK(F a,int n){return remainderf(a,2*PI/n);}
static void medailony(const char*f){SX=1024;SY=256;M=4;W=4096;H=1024;platno();float*AF=calloc(W*H,4);
#pragma omp parallel for schedule(dynamic,8)
 FOR(iy,H)FOR(ix,W){F X=(ix+.5f)/M,y=(iy+.5f)/M-128;int d=X/256,p=iy*W+ix;F x=X-d*256-128,r=hypotf(x,y),a=atan2f(x,-y);F OT=79.4f;F z=DAL,le=.62f;V c=v3(.15f,.155f,.165f);F n=fbm(X*.05f,y*.05f,d*5,5),nn=fbm(X*.3f,y*.3f,d,3);V zel=mixv(v3(.040f,.042f,.048f),v3(.085f,.086f,.092f),cl(.5f+n*1.4f,0,1)),rez=mixv(zel,v3(.085f,.048f,.029f),hl(.10f,.38f,fbm(X*.035f,y*.035f,d+9,5))*.75f),moz=mixv(v3(.165f,.118f,.066f),v3(.055f,.052f,.043f),hl(-.05f,.35f,n));
  #define VAL(rs,w,h,b) {F q=fabsf(r-(rs));if(q<(w)){F zz=(b)+(h)*sqrtf(1-q*q/((w)*(w)));if(zz>z)z=zz;}}
  #define NYT(px,py,rr,h,b,cc) {F q=hypotf(x-(px),y-(py));if(q<(rr)){F zz=(b)+(h)*sqrtf(1-q*q/((rr)*(rr)));if(zz>z){z=zz;c=cc;}}}
  c=rez;if(d==0){// prstenec s nýty
   F ou=106+1.0f*fbm(cosf(a)*3,sinf(a)*3,2,3);if(r>OT&&r<ou){F q=mn(r-OT,ou-r);z=10*sqrtf(cl(1-powf(1-cl(q/7,0,1),2),0,1));if(r>86&&r<100)z-=3.2f*hl(0,2,mn(r-86,100-r));}VAL(OT+3.4f,3.4f,7,8)VAL(102,3.6f,5,8);FOR(i,8){F b=(i+.5f)*PI/4,px=sinf(b)*93,py=-cosf(b)*93;NYT(px,py,6.2f,6.5f,8,moz)}}
  else if(d==1){// čtyřlístek: čtyři laloky a hroty mezi nimi
   F b=hvezdaK(a,4),lx=sinf(b)*r,ly=cosf(b)*r;F lal=hypotf(lx,ly-52)-61,h4=hvezdaK(a+PI/4,4),hx=fabsf(sinf(h4)*r),hy=cosf(h4)*r;F hr=mx(hx*.95f+(hy-117)*.42f,70-hy),sd=mn(lal,hr);sd+=.8f*n;if(sd<0&&r>OT){F q=mn(-sd,r-OT);z=11*sqrtf(cl(1-powf(1-cl(q/8,0,1),2),0,1));if(q>9)z-=3.5f*hl(9,12,q);}F li=fabsf(lal+4.5f);if(li<3.4f&&r>OT+5)z=mx(z,9+5*sqrtf(1-li*li/11.6f));VAL(OT+3.8f,3.8f,8,9);if(hy>94&&hr<0){}FOR(i,4){F g=i*PI/2+PI/4;NYT(sinf(g)*96,-cosf(g)*96,6.4f,7,9,moz)NYT(sinf(g-PI/4)*101,-cosf(g-PI/4)*101,4.4f,5,9,moz)}}
  else if(d==2){// šestilist s kružbou, na vrcholech svícnové hroty
   F b=hvezdaK(a,6),lx=sinf(b)*r,ly=cosf(b)*r;F lal=hypotf(lx,ly-60)-47,ho=hvezdaK(a+PI/6,6),hx=fabsf(sinf(ho)*r),hy=cosf(ho)*r;F hrt=mx(mx(hx-5.8f*cl((126-hy)/22,0,1)-1.2f*(hy>96&&hy<100),72-hy),hy-126),kr2=r-98,sd=mn(mn(lal,hrt),kr2);sd+=.6f*n;if(sd<0&&r>OT){F q=mn(-sd,r-OT);z=12*sqrtf(cl(1-powf(1-cl(q/6.5f,0,1),2),0,1));
     // vyřezané trojlístky v lalocích
     F t=1e9;FOR(i,3){F g=i*2.0944f;t=mn(t,hypotf(lx-sinf(g)*5.2f,ly-94+cosf(g)*5.2f)-4.6f);}if(t<0)z-=7*hl(0,-2.4f,t);}
   F li=fabsf(lal+3.6f);if(li<3.1f&&r>OT+5&&kr2>-14)z=mx(z,11+5*sqrtf(1-li*li/9.7f));VAL(OT+4.2f,4.2f,9,10);if(r>OT+1&&r<OT+7.6f){c=moz;z+=.9f*sinf(a*48);}FOR(i,6){F g=i*PI/3+PI/6;NYT(sinf(g)*100,-cosf(g)*100,6.6f,8,10,moz)NYT(sinf(g)*121,-cosf(g)*121,3.6f,4,7,moz)}}
  else{// trnový věnec s lebkou nahoře
   FOR(v,3){F fa=v*2.0944f,rr=95+7.5f*sinf(a*5+fa),hz=9+6*cosf(a*5+fa),w=6.8f+.8f*sum3(a*6,v,3);F q=fabsf(r-rr)*.93f;if(q<w){F zz=hz+w*sqrtf(1-q*q/(w*w))+1.3f*sum3(a*9+r*.1f,r*.5f,v)+.9f*nn;if(zz>z){z=zz;c=mixv(v3(.022f,.017f,.015f),v3(.105f,.082f,.066f),cl(.45f+n+.5f*nn+(1-q/w)*.3f,0,1));le=.28f;}}}
   FOR(i,22){F g=(i+.35f*hf(i,1,4))*2*PI/22,s=(i&1)?1:-1;F bx=sinf(g)*(s>0?101:92),by=-cosf(g)*(s>0?101:92);if(s<0)continue;F sm=g+(hf(i,2,4)-.5f)*1.1f,dx=x-bx,dy=y-by,t=(dx*sinf(sm)-dy*cosf(sm))/(23+4*hf(i,3,4)),q=fabsf(dx*cosf(sm)+dy*sinf(sm)),w=4.6f*(1-t);if(t>-.1f&&t<1&&q<w){F zz=13+w*sqrtf(1-q*q/(w*w))+t*3;if(zz>z){z=zz;c=mixv(v3(.11f,.092f,.075f),v3(.30f,.27f,.23f),cl(t,0,1));le=.4f;}}}
   VAL(OT+3.6f,3.6f,8,9);if(r>OT&&r<OT+7){c=rez;le=.5f;}
   // lebka a dvě kosti
   for(int s=-1;s<2;s+=2){F g=s*.52f,cx=sinf(g)*99,cy=-cosf(g)*99,ux=cosf(g),uy=sinf(g),t=(x-cx)*ux+(y-cy)*uy,q=fabsf(-(x-cx)*uy+(y-cy)*ux),w=4.4f+(fabsf(t)>13?3.4f*sqrtf(cl(1-powf((fabsf(t)-18)/5.4f,2),0,1)):0);if(fabsf(t)<23.4f&&q<w){F zz=17+w*sqrtf(1-q*q/(w*w));if(zz>z){z=zz;c=kostb(X*3,y*3,0);le=.3f;}}}
   F t;F h=lebka(x/26,(y+97)/26,&t);if(h>0){F zz=14+h*22+.5f*nn;if(zz>z){z=zz;c=kr(kostb(X*2,y*2,t),1.7f);le=.32f;}}}
  if(z>DAL){z+=.55f*nn+.7f*n;if(r<OT)z=DAL;}
  if(z>DAL){Z[p]=z;AL[p]=c;LE[p]=le;AF[p]=1;}}
 V L=jed(v3(-.55f,-.66f,.62f));NO=malloc(sizeof(V)*W*H);V*O=calloc(W*H,sizeof(V));
#pragma omp parallel for schedule(dynamic,8)
 FOR(iy,H)FOR(ix,W){int p=iy*W+ix;F z=Z[p];if(z==DAL)continue;
  #define G(a) (a==DAL?-14.f:a)
  F gx=(G(zna(ix+2,iy))-G(zna(ix-2,iy)))*.25f*M,gy=(G(zna(ix,iy+2))-G(zna(ix,iy-2)))*.25f*M;V n=jed(v3(-cl(gx,-5,5),-cl(gy,-5,5),1));F s=1;F kx=L.x/hypotf(L.x,L.y),ky=L.y/hypotf(L.x,L.y),kz=L.z/hypotf(L.x,L.y);for(F t=2;t<40*M;t=t*1.12f+.8f){F q=zna(ix+kx*t,iy+ky*t),h=z+.6f+kz*t/M;if(q>h)s=mn(s,1-cl((q-h)/(t/M*.12f+.8f),0,1));}F ao=0;FOR(j,12){F an=j*.5236f,m=0;F dl[]={1.5f,3.5f,7,13};FOR(i,4){F q=zna(ix+cosf(an)*dl[i]*M,iy+sinf(an)*dl[i]*M)-z;if(q>0)m=mx(m,q/hypotf(q,dl[i]));}ao+=m;}ao=cl(1-ao/12*1.25f,0,1);
  F m=mx(0,sk(n,L))*s;V hv=jed(pl(L,v3(0,0,1)));F sp=powf(mx(0,sk(n,hv)),34)*LE[p]*s,sp2=powf(mx(0,sk(n,hv)),7)*LE[p]*s;F hr=powf(1-n.z,2)*cl(-(n.x*.6f+n.y*.75f),0,1);V E=kr(v3(.86f,.95f,1.08f),m*2.5f);E=pl(E,kr(mixv(v3(.32f,.25f,.20f),v3(.36f,.42f,.52f),.5f-.5f*n.y),ao*ao*.95f));F te=mx(0,sk(n,jed(v3(.45f,.75f,.4f))));E=pl(E,kr(v3(1,.58f,.30f),te*ao*.85f));V c=sou(AL[p],E);c=pl(c,kr(v3(.8f,.9f,1.05f),sp*1.7f+sp2*.16f+hr*.10f));O[p]=c;}
 FILE*g=fopen(f,"wb");FOR(y,256)FOR(x,1024){V s=v3(0,0,0);F a=0;FOR(j,4)FOR(i,4){int p=(y*4+j)*W+x*4+i;if(AF[p]>0){s=pl(s,v3(ton(O[p].x),ton(O[p].y),ton(O[p].z)));a++;}}if(a>0)s=kr(s,1/a);unsigned char o[4]={cl(gam(s.x),0,1)*255+.5f,cl(gam(s.y),0,1)*255+.5f,cl(gam(s.z),0,1)*255+.5f,a/16*255+.5f};fwrite(o,1,4,g);}fclose(g);}
int main(int n,char**a){if(n<5){puts("malba strom|medailony data měřítko výstup");return 1;}if(!strcmp(a[1],"medailony")){medailony(a[4]);return 0;}
 double t0=omp_get_wtime();nacti(a[2]);M=atof(a[3]);W=SX*M;H=SY*M;platno();rs=20261231;ozdoby();dlazdice();
 pozadi();obrys();mlha(HOR-120,HOR+50,.75f,3);
 // náhrobky vzadu, potom vpředu
 kamen(0,1140,ZEM-34,40,.05f,-120);kamen(1,365,ZEM-30,42,-.07f,-120);kamen(0,238,ZEM-24,46,.06f,-110);kamen(1,1262,ZEM-22,46,.05f,-100);kamen(0,505,ZEM-16,52,-.06f,-80);kamen(0,938,ZEM-6,78,.045f,-52);kamen(1,1395,ZEM-10,48,-.04f,-90);
 hlina();rakev();
 lebky(566,1090,20,.35f,-5);lebky(1222,1130,24,-.5f,-6);lebky(236,1172,23,.3f,-7);lebky(1514,1172,23,.6f,-8);lebky(1256,1160,17,1.3f,-6);lebky(894,1080,16,-.25f,-5);
 kost(150,1062,226,1084,4.4f,-3);kost(1056,1214,1126,1194,4.6f,-3);kost(1186,1042,1240,1070,3.8f,-3);kost(1420,1100,1486,1072,4.2f,-4);kost(1612,1128,1668,1158,4.2f,-3);kost(330,1220,392,1212,4,-3);zebra(1346,1104,31,.62f,-8);zebra(118,1128,25,-.5f,-8);zebra(1742,1186,28,1.2f,-9);
 fprintf(stderr,"plochy %.1f s\n",omp_get_wtime()-t0);strom();havran(1262,ZEM-114,24,-1,-85);havran(560,712,29,1,60);havran(1003,702,25,-1,52);fprintf(stderr,"strom %.1f s, větví %d\n",omp_get_wtime()-t0,ne);svetla();fprintf(stderr,"světlo %.1f s\n",omp_get_wtime()-t0);
 trava(HOR+12,ZEM-6,9000,20);svicky();trava(ZEM,ZEM,5200,25);mlha(ZEM-95,ZEM+26,.30f,11);zare_();uloz(a[4]);fprintf(stderr,"hotovo %.1f s\n",omp_get_wtime()-t0);return 0;}
