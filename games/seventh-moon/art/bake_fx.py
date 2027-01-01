# Effects plates for Seventh Moon: a small 2D fluid solver burns explosions and dust into flipbooks,
# plus drawn plates (lightning, cracks, brush strokes). Output: fxA.webp fxB.webp fxC.webp
import numpy as np
from scipy.ndimage import map_coordinates as mc,gaussian_filter as gf,zoom
from PIL import Image,ImageDraw,ImageFilter
N=256
yy,xx=np.mgrid[0:N,0:N].astype(float);kx=np.fft.fftfreq(N)*2*np.pi;KX,KY=np.meshgrid(kx,kx);K2=KX**2+KY**2;K2[0,0]=1
def proj(u,v):
    U,V=np.fft.fft2(u),np.fft.fft2(v);D=(KX*U+KY*V)/K2;return np.real(np.fft.ifft2(U-KX*D)),np.real(np.fft.ifft2(V-KY*D))
def adv(f,u,v,dt):return mc(f,[yy-v*dt,xx-u*dt],order=1,mode='constant')
def noise(seed,s):
    r=np.random.default_rng(seed);n=np.zeros((N,N));a=1
    for k in s:
        n+=a*gf(r.standard_normal((N,N)),k,mode='wrap')*k*2;a*=.6
    return n
# volumes: a noise-eaten ball of smoke, marched front to back with its own shadow
def vol(seed,G=64):
    # worley-like billows: 1 at cell centres, falling off, three octaves
    from scipy.ndimage import distance_transform_edt as edt
    r=np.random.default_rng(seed);v=np.zeros((G,G,G));a=1;tot=0
    for n in(5,11,23):
        P=np.ones((3*G,)*3,bool) if 0 else None
        pts=(r.random((n**3//1,3))*.9+np.stack(np.meshgrid(*[np.arange(n)]*3,indexing='ij'),-1).reshape(-1,3))/n*G
        m=np.ones((G,G,G),bool);q=pts.astype(int)%G;m[q[:,0],q[:,1],q[:,2]]=False
        t=np.tile(m,(3,1,1))[G//2:G//2+2*G];t=np.tile(m,(3,3,3))[G-14:2*G+14,G-14:2*G+14,G-14:2*G+14];d=edt(t)[14:-14,14:-14,14:-14]
        v+=a*np.clip(1-d/(G/n*.86),0,1);tot+=a;a*=.52
    v=gf(v/tot,.7,mode='wrap');return (v-v.min())/(v.max()-v.min())
V1,V2=vol(1),vol(2)
def smp(V,x,y,z):return mc(V,[z%64,y%64,x%64],order=1,mode='grid-wrap')
def sim(seed,kind,S=128):
    boom=kind=='boom';gx=np.linspace(-1,1,S);ST=48;gz=np.linspace(-1,1,ST);Z,Yv,Xv=np.meshgrid(gz,gx,gx,indexing='ij');out=[];o=seed*17.3
    for f in range(64):
        t=f/63;R=.66*(1-np.exp(-t*(9 if boom else 6)))+.12+.06*t;rise=t*(.10 if boom else .03)
        y=Yv+rise;r0=np.sqrt(Xv**2+(y*(1 if boom else 1.3))**2+Z**2)+1e-6
        # noise travels outward with the cloud, so the billows roll rather than slide
        k=26/(.35+R);ph=t*6
        nx,ny,nz=Xv/r0,y/r0,Z/r0;big=smp(V2,nx*15+o,ny*15+ph*.5,nz*15+o)
        n=smp(V1,Xv*k+o,y*k+ph,Z*k+o*2);n2=smp(V2,Xv*k*2.1,y*k*2.1+ph*1.5,Z*k*2.1)
        b=.62*n+.38*n2;d=R*(.72+.42*big)+.26*(b-.5)*(.5+R)-r0;dens=np.clip(d*11,0,1)
        er=max(0,(t-.2)/.8);dens*=np.clip((b*1.35+.35-er*1.45)*4,0,1);dens*=np.clip((1-r0)*8,0,1)
        sh=np.zeros_like(dens)
        for q in range(1,7):sh+=np.roll(dens,(-q*1,q*4,q*3),(0,1,2))
        lit=np.exp(-sh*.5)*.85+.15*np.clip(.5-y/r0*.5,0,1)
        heat=np.clip(1.5-t*3.4+(.5-b)*2.0-(r0/R)**3*.35*(1-t),0,1.7) if boom else 0*dens
        T=np.ones((S,S));E=np.zeros((S,S));L=np.zeros((S,S));al=1-np.exp(-dens*(.42 if boom else .22))
        for q in range(ST):
            a=al[q]*T;E+=a*heat[q];L+=a*lit[q];T*=1-al[q]
        A=1-T;fade=1-np.clip((t-.7)/.3,0,1)**1.5
        out.append((np.clip(E*.62,0,1),np.clip(A*1.05,0,1)*fade,np.clip(L/(A+1e-3)*1.2,0,1)*(A>.01)))
    return out
def sheet(fr,ch,S=128):
    o=np.zeros((S*8,S*8,3))
    for i,f in enumerate(fr):
        for k in range(3):o[(i//8)*S:(i//8)*S+S,(i%8)*S:(i%8)*S+S,k]=zoom(f[k],S/f[k].shape[0],order=1)
    return o
A=sim(3,'boom');D=sim(8,'dust')
Image.fromarray((np.clip(sheet(A,3),0,1)*255).astype('uint8')).save('fxA.png')
# lightning: 64 different bolts drawn by midpoint displacement
r=np.random.default_rng(5)
def arc(i,S=256):
    im=Image.new('F',(S,S),0);im=Image.new('L',(S,S),0);dr=ImageDraw.Draw(im)
    def bolt(a,b,w,dep):
        p=[a,b];off=np.hypot(b[0]-a[0],b[1]-a[1])*.22
        for _ in range(6):
            q=[p[0]]
            for s,e in zip(p,p[1:]):
                n=np.array([e[1]-s[1],s[0]-e[0]]);n=n/(np.hypot(*n)+1e-6);m=(np.array(s)+e)/2+n*r.normal()*off;q+= [tuple(m),e]
            p=q;off*=.52
        dr.line(p,fill=255 if dep==0 else 170,width=w)
        if dep<2:
            for _ in range(3-dep):
                k=r.integers(8,len(p)-8);s=p[k];a=np.arctan2(b[1]-a[1] if 0 else p[-1][1]-s[1],p[-1][0]-s[0])+r.normal()*.8;L=r.uniform(24,70);bolt(s,(s[0]+np.cos(a)*L,s[1]+np.sin(a)*L),max(1,w-2),dep+1)
    bolt((S*.5+r.normal()*8,10),(S*.5+r.normal()*10,S-10),4,0);g=np.asarray(im,float)/255;return np.clip(gf(g,1)*1.2+gf(g,5)*.9+gf(g,13)*.7,0,1)
L=[(d[1],d[2],arc(i)) for i,d in enumerate(D)]
Image.fromarray((np.clip(sheet(L,3),0,1)*255).astype('uint8')).save('fxB.png')
# plate C, 4x4 cells of 256: drawn shapes, supersampled
S=512;cells=[]
Y,X=np.mgrid[0:S,0:S]/(S-1)*2-1;RR=np.hypot(X,Y);AA=np.arctan2(Y,X)
def rs(a):return np.clip(a,0,1)
def crack(seed):
    q=np.random.default_rng(seed);im=Image.new('L',(S,S),0);d=ImageDraw.Draw(im)
    def go(x,y,a,L,w):
        while L>0 and w>.6:
            s=q.uniform(8,20);nx,ny=x+np.cos(a)*s,y+np.sin(a)*s;d.line([(x,y),(nx,ny)],fill=255,width=int(max(1,w)));x,y=nx,ny;a+=q.normal()*.38;L-=s;w*=.93
            if q.random()<.22:go(x,y,a+q.choice([-1,1])*q.uniform(.5,1.1),L*.55,w*.7)
    n=11
    for i in range(n):go(S/2,S/2,i/n*6.283+q.normal()*.16,q.uniform(.6,.98)*S*.5,11)
    for k,R0 in enumerate([.2,.42]):
        for i in range(n):
            a=i/n*6.283;b=a+6.283/n*q.uniform(.5,1);p=[(S/2+np.cos(t)*R0*S/2*q.uniform(.92,1.1),S/2+np.sin(t)*R0*S/2*q.uniform(.92,1.1)) for t in np.linspace(a,b,5)];d.line(p,fill=230,width=4-k)
    g=np.asarray(im,float)/255;return rs(gf(g,.8)+gf(g,7)*.75+gf(g,20)*.5)*rs((1-RR)*5)
def brush(seed,ragged):# one stroke of a loaded brush, heavy at the head, dry at the tail
    q=np.random.default_rng(seed);n=zoom(q.random((90,5)),(S/90,S/5),order=1)[:S,:S];n2=zoom(q.random((170,9)),(S/170,S/9),order=1)[:S,:S];u=(X+1)/2;w=.62*np.sin(np.pi*np.clip(u,0,1)**.55)**.8;body=rs((w-np.abs(Y))*9);dry=rs((n*.6+n2*.6-.15-(1-u)*ragged)*4);return body*dry
cells.append(crack(2));cells.append(crack(9))
cells.append(rs(np.exp(-(Y/.035)**2)*(1-np.abs(X))**1.4+np.exp(-(Y/.13)**2)*(1-np.abs(X))**2*.45))# streak
cells.append(rs(np.exp(-np.abs(X)*26)*(1-np.abs(Y))**2+np.exp(-np.abs(Y)*26)*(1-np.abs(X))**2+np.exp(-RR*9)*1.2)*rs((1-RR)*6))# glint
cells.append(brush(3,.75));cells.append(brush(7,1.0))
rn=noise(4,[14,5,2]);rn=zoom(rn,2,order=1);ring=rs(np.exp(-((RR-.78+rn*.05)/.045)**2)+np.exp(-((RR-.72+rn*.09)/.13)**2)*.45);cells.append(ring*rs((1-RR)*12))
ink=rs((.62+rn*.30+.16*np.sin(AA*11+rn*3)-RR)*7);cells.append(ink)# splat
def shape(f,ss=S):
    im=Image.new('L',(ss,ss),0);f(ImageDraw.Draw(im),ss);return np.asarray(im.filter(ImageFilter.GaussianBlur(1.2)),float)/255
def moth(d,s):
    for k in(-1,1):
        p=[(s/2,s*.45),(s/2+k*s*.16,s*.2),(s/2+k*s*.43,s*.13),(s/2+k*s*.45,s*.36),(s/2+k*s*.26,s*.53),(s/2+k*s*.33,s*.8),(s/2+k*s*.16,s*.84),(s/2,s*.6)];d.polygon(p,fill=200)
        d.ellipse([s/2+k*s*.3-16,s*.24-16,s/2+k*s*.3+16,s*.24+16],fill=70)
    d.ellipse([s*.475,s*.3,s*.525,s*.72],fill=255)
def beetle(d,s):
    d.ellipse([s*.3,s*.3,s*.7,s*.85],fill=215);d.ellipse([s*.37,s*.15,s*.63,s*.38],fill=170);d.line([(s/2,s*.34),(s/2,s*.84)],fill=60,width=10)
    for k in(-1,1):
        for y in(.42,.56,.7):d.line([(s/2+k*s*.18,s*y),(s/2+k*s*.38,s*(y-.06)),(s/2+k*s*.45,s*(y+.08))],fill=190,width=10)
def petal(d,s):d.polygon([(s*.5+np.sin(t)*s*.2*np.sin(t/2)**1.2*(1 if 1 else 0),s*.5-np.cos(t)*s*.42) for t in np.linspace(0,6.283,60)],fill=235)
def chip(d,s):d.polygon([(s*.3,s*.18),(s*.72,s*.25),(s*.86,s*.6),(s*.52,s*.86),(s*.16,s*.62)],fill=235)
for f in(moth,beetle,petal,chip):cells.append(shape(f))
wisp=np.zeros((S,S))
for k in range(7):
    q=(Y+1)/2;cx=.22*np.sin(q*5+k)*q;wisp+=np.exp(-((X-cx)/(.03+.13*(1-q)**1.5+.02*k))**2)*rs(q*6)*(1-q)**.5*.3
cells.append(rs(wisp)*rs((1-RR)*8))
flame=rs((1.1-np.abs(X)/(.02+.55*rs((Y+1)/2)**.9*(1-rs((Y+1)/2)**6))+rn*.35))*rs((1-np.abs(Y))*6);cells.append(rs(flame))
sl=np.abs(np.sin(AA*37+np.sin(AA*13)*4))**18*rs((RR-.35)*1.6)*(.5+.5*np.sin(AA*7+1)**2);cells.append(rs(sl*1.6))# speed lines
cells.append(rs(np.exp(-(RR*2.6)**2)))
o=np.zeros((1024,1024))
for i,c in enumerate(cells):o[(i//4)*256:(i//4)*256+256,(i%4)*256:(i%4)*256+256]=zoom(c,.5,order=1)
Image.fromarray((rs(o)*255).astype('uint8')).save('fxC.png');print(len(cells))
for k in'ABC':Image.open(f'fx{k}.png').convert('RGB').save(f'fx{k}.webp',quality=82,method=6)
