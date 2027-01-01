# portrét Nell do rozhovorů: odmaskuje světlé pozadí, nasvítí ji lampou a soumrakem a posadí před rozostřený dům
# spouští se z kořene repozitáře, /tmp/dvur.jpg je snímek dvora 1280 x 800 pro rozostřené pozadí
import numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as nd
F='dokumentace/nell_predloha.jpg'
i=Image.open(F).convert('RGB');q=i.width//4
import os
for n,k in(('1-zepredu',0),('2-zleva',1),('3-zezadu',2),('4-tvar',3)):i.crop((k*q+(4 if k==3 else 0),0,(k+1)*q,i.height)).save(f'/tmp/nell-{n}.png')
f=i.crop((3*q+4,190,4*q,i.height));a=np.asarray(f).astype(float)/255
L=a.mean(2);H,W=L.shape
# pozadí: světlá šedá spojená s horním okrajem
sat=a.max(2)-a.min(2);b=(L>.70)&(sat<.07);lab,n=nd.label(b);ok=set(np.unique(lab[:40]))|set(np.unique(lab[:H//2,:6]))|set(np.unique(lab[:H//2,-6:]));vel=nd.sum(b,lab,range(n+1));ok|={x for x in range(1,n+1) if vel[x]>120 and sat[lab==x].mean()<.045};bg=np.isin(lab,[x for x in ok if x]);
bgc=np.array([a[...,c][bg].mean() for c in range(3)])
d=nd.distance_transform_edt(~bg);al=np.clip((bgc.mean()-.03-L)/.30,0,1)
al=np.where(bg,al*.0+np.clip((bgc.mean()-.06-L)/.3,0,1),np.where(d<16,np.maximum(al,np.clip((d-9)/7,0,1)),1))
# světlé okraje vlasů odbarví od pozadí
fg=(a-(1-al[...,None])*bgc)/np.maximum(al[...,None],.08);fg=np.clip(np.where(al[...,None]>.02,fg,0),0,1)
lin=fg**2.2
x=np.linspace(-1,1,W)[None,:];y=np.linspace(0,1,H)[:,None]
g=nd.gaussian_filter(L,26);gx=nd.sobel(g,1);gx/=abs(gx).max()
warm=np.array([1.0,.66,.36]);cold=np.array([.36,.46,.78])
w=np.clip(.52+.42*x-gx*.5,0,1)[...,None];c=np.clip(.45-.42*x+gx*.5,0,1)[...,None]
lit=lin*(warm*w**1.5*1.35+cold*c*.42+.02)
lit*=(1-.55*np.clip(y-.45,0,1)**1.1)[...,None]
bgI=Image.open('/tmp/dvur.jpg').convert('RGB')
bgI=bgI.crop((560,0,1180,800)).resize((int(H*620/800),H)).crop((0,0,W,H)) if H*620/800>=W else bgI.crop((700,0,1280,800)).resize((W,H))
B=(np.asarray(bgI.filter(ImageFilter.GaussianBlur(26))).astype(float)/255)**2.2*.3
o=lit*al[...,None]+B*(1-al[...,None])
v=1-.72*np.clip((x**2*.75+(y-.42)**2*1.5),0,1);o*=v[...,None]
o=o*1.5;o=o/(1+o*.28);o=np.clip(o,0,1)**(1/2.2)
m=o.mean(2,keepdims=True);o=m+(o-m)*.82
rng=np.random.default_rng(3);o+=rng.normal(0,.012,(H,W,1))
r=Image.fromarray((np.clip(o,0,1)*255).astype('uint8'));k=min(W,int(H*.78));r=r.crop(((W-k)//2,0,(W-k)//2+k,int(k/.78))).resize((468,600),Image.LANCZOS);r.save('navrh/img/nell.webp',quality=86);print(os.path.getsize('navrh/img/nell.webp'),W,H)
