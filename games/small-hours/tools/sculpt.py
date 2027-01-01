# Sculpts the cast as signed distance fields, then carves, meshes, simplifies and packs them.
import numpy as np, json, sys, struct, zlib
from skimage.measure import marching_cubes
import fast_simplification as fs
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter,map_coordinates
V=lambda *a:np.array(a,np.float32)
def ln(p):return np.sqrt((p*p).sum(-1))
def ell(p,c,r):
    r=V(*r);q=(p-V(*c));k0=ln(q/r);k1=ln(q/(r*r));return k0*(k0-1)/np.maximum(k1,1e-6)
def sph(p,c,r):return ln(p-V(*c))-r
def cap(p,a,b,ra,rb=None):
    rb=ra if rb is None else rb;a=V(*a);b=V(*b);ba=b-a;h=np.clip(((p-a)@ba)/(ba@ba),0,1)
    return ln(p-a-h[...,None]*ba)-(ra+(rb-ra)*h)
def box(p,c,b,r=.01):
    q=np.abs(p-V(*c))-V(*b)+r;return ln(np.maximum(q,0))+np.minimum(q.max(-1),0)-r
def cyl(p,c,r,h,rd=.008,r2=None):
    q=p-V(*c);rr=r if r2 is None else r+(r2-r)*np.clip((q[...,1]+h)/(2*h),0,1)
    dx=np.hypot(q[...,0],q[...,2])-rr+rd;dy=np.abs(q[...,1])-h+rd
    return np.minimum(np.maximum(dx,dy),0)+np.hypot(np.maximum(dx,0),np.maximum(dy,0))-rd
def su(a,b,k):
    h=np.clip(.5+.5*(b-a)/k,0,1);return b+(a-b)*h-k*h*(1-h)
def ss(a,b,k): # a minus b
    return -su(-a,b,k)
def rotx(p,c,a):
    q=p-V(*c);s,co=np.sin(a),np.cos(a);o=q.copy();o[...,1]=co*q[...,1]+s*q[...,2];o[...,2]=-s*q[...,1]+co*q[...,2];return o+V(*c)
def rotz(p,c,a):
    q=p-V(*c);s,co=np.sin(a),np.cos(a);o=q.copy();o[...,0]=co*q[...,0]+s*q[...,1];o[...,1]=-s*q[...,0]+co*q[...,1];return o+V(*c)
def hexc(h):h=h.lstrip('#');c=np.array([int(h[i:i+2],16)/255 for i in(0,2,4)]);return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
# chisel: planar cells pressed into the surface like gouge cuts
rng=np.random.default_rng(7);SEED=rng.uniform(-1.2,2.2,(60000,3)).astype(np.float32)
def chisel(p,scale,amp,f,band=.03):
    m=np.abs(f)<band
    if not m.any():return f
    t=chisel.trees.setdefault(scale,cKDTree(SEED[:int(6000*scale)]))
    d,_=t.query(p[m],k=2,workers=-1);g=f.copy();g[m]+=amp*(1-np.clip((d[:,1]-d[:,0])/.03,0,1))*1.0-amp*.5;return g
chisel.trees={}
class Fig:
    def __init__(s,**k):
        s.o=dict(h=1.66,skin='#a8744c',hair='#1a1412',hairs='short',top='#ddd6c4',bot='#39424a',acc='#7d2230',outfit='suit',w=1.,belly=0.,arms='down',nose=1.,jaw=1.,age=0,hat=None,prop=None,fem=False,scale=1.);s.o.update(k)
    # ---------------- head in local space: centre of skull at origin, chin ~ -.155, top ~ +.15
    def head(s,p):
        o=s.o;L=[]
        fem=o['fem'];j=o['jaw'];
        k=ell(p,(0,.03,-.012),(.118,.132,.132))
        k=su(k,ell(p,(0,-.06,.028),(.083*j,.092,.088)),.05)
        k=su(k,ell(p,(0,-.126,.062),(.036*j,.026,.03)),.035)
        for x in(-1,1):
            k=su(k,ell(p,(x*.062,-.035,.072),(.034,.03,.03)),.03)          # cheeks
            k=ss(k,ell(p,(x*.046,.012,.118),(.033,.021,.026)),.022)        # sockets
            k=su(k,ell(p,(x*.046,.009,.094),(.0235,.0165,.018)),.005)      # lids
            k=su(k,ell(p,(x*.047,.042,.108),(.036,.0085,.012)),.014)       # brow
        n=o['nose']
        k=su(k,cap(p,(0,.03,.112),(0,-.028,.139+.008*(n-1)),.0095,.0145*n),.014)
        for x in(-1,1):k=su(k,sph(p,(x*.0135*n,-.033,.127),.0098*n),.007)
        k=su(k,ell(p,(0,-.073,.108),(.030,.0085,.014)),.008)
        k=su(k,ell(p,(0,-.0865,.105),(.026,.0095,.014)),.008)
        k=ss(k,box(p,(0,-.0795,.126),(.030,.0026,.022),.002),.003)
        if o['age']>0:
            for x in(-1,1):k=ss(k,cap(p,(x*.034,-.04,.123),(x*.045,-.083,.108),.0035),.01)
            for y in(.066,.08):k=ss(k,box(p,(0,y,.125),(.04,.0012,.02),.001),.006)
        L.append((k,0))
        for x in(-1,1):
            e=ell(p,(x*.118,-.012,-.008),(.014,.034,.022));e=ss(e,ell(p,(x*.134,-.01,.0),(.009,.02,.011)),.006);L.append((e,0))
        L.append((cap(p,(0,-.10,-.018),(0,-.25,-.03),.05 if not fem else .041,.058 if not fem else .046),0))
        H=o['hairs'];sk=ell(p,(0,.045,-.022),(.13,.136,.14))
        face=box(p,(0,-.045,.16),(.098,.117,.125),.05);edge=np.clip((face-.004)/.045,0,1)
        g=lambda f,fr=34,a=.0045:f+a*.8*edge*np.sin(p[...,0]*fr*6+np.sin(p[...,1]*22)*1.3)*np.clip((p[...,1]+.2)*8,0,1)
        if H=='short':
            L.append((g(ss(sk,face,.02)+.002),1))
            if not o['hat']:L.append((g(su(ell(p,(.03,.15,.055),(.085,.036,.062)),ell(p,(-.06,.135,.04),(.05,.03,.06)),.03)),1))
        elif H=='slick':L.append((g(ss(ell(p,(0,.052,-.026),(.128,.134,.142)),box(p,(0,-.06,.16),(.1,.15,.11),.05),.015),50,.003),1))
        elif H=='bald':
            b=ss(ell(p,(0,.02,-.026),(.131,.115,.135)),face,.02);b=ss(b,ell(p,(0,.16,.02),(.15,.11,.17)),.02);L.append((g(b),1))
        elif H=='waves':
            b=ss(sk,box(p,(0,-.05,.165),(.088,.118,.12),.05),.02)
            for x in(-1,1):
                for y,zz,r in((.07,.055,.045),(.0,.03,.044),(-.07,.012,.046),(-.125,-.01,.04)):b=su(b,ell(p,(x*.112,y,zz),(r*.75,r,r)),.016)
            b=su(b,ell(p,(0,-.09,-.1),(.11,.08,.06)),.04);b=su(b,ell(p,(.045,.14,.06),(.085,.04,.06)),.02)
            L.append((g(b,26,.006),1))
        elif H=='bun':
            b=ss(ell(p,(0,.045,-.022),(.128,.133,.14)),box(p,(0,-.06,.16),(.094,.135,.115),.06),.02)
            b=su(b,sph(p,(0,.06 if o['age'] else .03,-.175),.066),.02);L.append((g(b,44,.003),1))
        elif H=='bob':
            b=ss(ell(p,(0,.03,-.02),(.142,.15,.148)),box(p,(0,-.07,.17),(.09,.135,.12),.03),.01);b=su(b,ss(cyl(p,(0,-.06,-.03),.137,.075,.03),box(p,(0,-.08,.16),(.09,.2,.145),.02),.01),.03);L.append((g(b,40,.003),1))
        elif H=='veil':
            b=ss(ell(p,(0,.035,-.02),(.147,.155,.15)),ell(p,(0,-.02,.15),(.09,.118,.1)),.01);b=su(b,ss(cyl(p,(0,-.17,-.045),.15,.13,.04,.14),ell(p,(0,-.1,.14),(.1,.16,.13)),.02),.05);L.append((b,4))
            L.append((ss(ell(p,(0,.02,-.005),(.133,.143,.143)),ell(p,(0,-.02,.13),(.086,.108,.1)),.008),5))
        elif H=='braids':
            b=ss(sk,box(p,(0,-.05,.165),(.094,.11,.12),.05),.02)
            for x in(-1,1):
                for i in range(6):b=su(b,sph(p,(x*(.125+.004*i),-.03-.034*i,-.01+.012*i),.026-.0015*i),.01)
            L.append((g(b,40,.003),1))
            for x in(-1,1):L.append((ell(p,(x*.146,-.215,.05),(.03,.014,.014)),3))
        t=o['hat']
        if t=='fedora':
            b=cyl(p,(0,.085,-.01),.222,.007);b=su(b,ss(ell(p,(0,.15,-.012),(.13,.105,.15)),cap(p,(0,.27,-.14),(0,.262,.13),.03),.02),.012);L.append((b,4));L.append((cyl(p,(0,.107,-.011),.139,.015,.004),3))
        elif t=='cap':
            b=su(ell(p,(0,.12,-.01),(.15,.06,.15)),cyl(p,(0,.085,-.005),.133,.028),.015);L.append((b,4));L.append((ell(rotx(p,(0,.07,.13),.35),(0,.07,.125),(.1,.008,.07)),3));L.append((sph(p,(0,.1,.135),.016),5))
        elif t=='straw':
            b=cyl(p,(0,.085,-.01),.215,.008);b=su(b,cyl(p,(0,.13,-.01),.128,.045,.012),.006);L.append((b,4));L.append((cyl(p,(0,.108,-.01),.1325,.016,.003),3))
        elif t=='salakot':
            q=p-V(0,.12,-.01);r=np.hypot(q[...,0],q[...,2]);b=np.maximum(np.abs(q[...,1]-(.13-.42*r-.3*r*r))*.85-.008,r-.285);L.append((b,4));L.append((sph(p,(0,.26,-.01),.02),3))
        elif t=='flower':
            for a in range(6):L.append((ell(p,(.112+.022*np.cos(a*1.047),.085+.024*np.sin(a*1.047),.062),(.017,.018,.011)),5))
            L.append((sph(p,(.114,.085,.07),.01),3))
        elif t=='turban':L.append((su(cyl(p,(0,.1,-.01),.142,.04,.035),ell(p,(0,.14,-.02),(.12,.06,.12)),.03),4))
        elif t=='halo':
            q=p-V(0,.06,-.15);r=np.hypot(q[...,0],q[...,1]);L.append((np.maximum(np.abs(q[...,2])-.006,np.abs(r-.2)-.014+.006*np.sin(np.arctan2(q[...,1],q[...,0])*24)),5))
            b=cyl(p,(0,.085,-.01),.22,.008);b=su(b,ell(p,(0,.13,-.01),(.125,.09,.13)),.012);L.append((b,4))
        if o['prop']=='glasses':
            for x in(-1,1):
                q=p-V(x*.046,.008,.138);r=np.hypot(q[...,0],q[...,1]);L.append((np.hypot(r-.029,q[...,2])-.0034,3));L.append((cap(p,(x*.075,.01,.136),(x*.122,.012,.0),.003),3))
            L.append((cap(p,(-.018,.012,.14),(.018,.012,.14),.003),3))
        return L
    # ---------------- body: feet at y=0, neck base at y=1.30 for h 1.66
    def body(s,p):
        s.J={};o=s.o;L=[];f=o['outfit'];w=o['w'];b=o['belly'];x=p[...,0];y=p[...,1];z=p[...,2]
        th=np.arctan2(x,z)
        fold=lambda n,a,y0,y1:a*np.sin(th*n+np.sin(y*7)*.5)*np.clip((y1-y)/(y1-y0),0,1)
        if f in('suit','shirt','uniform','work','barong'):
            for sx in(-1,1):
                L.append((cap(p,(sx*.082*w,.74,0),(sx*.095*w,.10,.005),.098*w,.073),2))
                L.append((su(ell(p,(sx*.098*w,.045,.045),(.058,.042,.115)),cyl(p,(sx*.098*w,.012,.04),.06,.012),.01) if 1 else 0,3 if f!='work' else 0))
            t=su(ell(p,(0,1.08,0),(.2*w,.235,.135)),ell(p,(0,.84,.005),(.172*w+b*.5,.19,.13+b)),.09)
            if f in('suit','uniform'):t=su(t,cyl(p,(0,.74,0),.185*w+b*.4,.085,.02,.17*w+b*.4)+np.abs(z)*.18,.05)
            if f=='barong':t=su(t,cyl(p,(0,.74,0),.19*w+b*.5,.13,.01,.172*w+b*.4)+np.abs(z)*.16,.05)
            for sx in(-1,1):t=su(t,sph(p,(sx*.185*w,1.185,0),.075),.06)
            if f=='uniform':
                for sx in(-1,1):L.append((box(p,(sx*.19*w,1.262,0),(.055,.01,.035),.008),5))
            if f in('shirt','work'):t=np.maximum(t,.775-y)
            t=su(t,cyl(p,(0,1.235,-.012),.088,.05,.03,.066),.06)
            L.append((t,1));
            L.append((np.maximum(cyl(p,(0,1.298,-.012),.074,.03,.01,.066),-(ell(p,(0,1.335,.05),(.034,.05,.05)))),5 if f=='suit' else 1))
        else:
            long=f in('gown','terno','saya','habit','soutane')
            r0=dict(gown=.235,terno=.27,saya=.25,habit=.24,soutane=.215,dress=.21,child=.20).get(f,.22)*o['w'];yb=.015 if long else (.42 if f=='dress' else .4)
            sk=cyl(p,(0,(yb+.86)/2,0),r0,(.86-yb)/2,.02,.125*w)
            if f in('gown',):sk=np.maximum(sk,sk)+.0
            sk=sk+fold(11 if f!='soutane' else 8,.013,yb,.8)
            if not long:
                for sx in(-1,1):
                    L.append((cap(p,(sx*.06,.55,0),(sx*.06,.1,0),.05,.038),0));L.append((ell(p,(sx*.062,.04,.035),(.042,.036,.088)),3))
            else:L.append((ell(p,(.06,.03,r0*.86),(.04,.03,.05)),3))
            L.append((sk,2))
            cw=.155*w if f!='soutane' else .185*w
            t=su(ell(p,(0,1.09,0),(cw,.2,.115)),ell(p,(0,.9,0),(.118*w+b*.5,.14,.1+b)),.07)
            if o['fem'] and f!='child':
                for sx in(-1,1):t=su(t,sph(p,(sx*.062,1.075,.075),.062),.035)
            for sx in(-1,1):t=su(t,sph(p,(sx*.15*w,1.2,0),.058),.05)
            if f=='terno':
                for sx in(-1,1):
                    q=rotz(p,(sx*.2,1.24,0),sx*.25);L.append((np.maximum(ell(q,(sx*.225,1.25,0),(.062,.125,.135)),-(ell(q,(sx*.27,1.22,0),(.05,.1,.115))))+.003*np.sin(z*190),5))
            if f=='saya':
                L.append((np.maximum(cyl(p,(0,1.14,-.005),.21,.07,.02,.12)+np.abs(z)*.25,-(1.0-y))+fold(9,.005,1.0,1.3),5))
            L.append((t,1))
        # arms
        sw=.2*w if f in('suit','shirt','uniform','work','barong') else .158*w;A=o['arms'];ra=.056 if not o['fem'] else .042;
        if f=='child':ra=.04
        bare=f in('gown','work','saya','dress','child')
        def arm(sx,el,ha,lay=1):
            U,W=(2,4) if sx<0 else (3,5);a=(sx*sw,1.19,0);s.J[U]=a;s.J[W]=tuple(float(q) for q in el);L.append((np.minimum(cap(p,a,el,ra,ra*.86),sph(p,a,ra*1.16)),1,U))
            if f=='terno':lay=0
            L.append((cap(p,el,ha,ra*(.84 if lay else .72),ra*(.72 if lay else .55)),0 if bare else 1,W))
            d=V(*ha)-V(*el);d/=np.linalg.norm(d);c=V(*ha)+d*.045
            if not bare and f!='terno':L.append((cap(p,V(*ha)-d*.008,V(*ha)+d*.008,ra*.76),5 if f in('suit','soutane') else 1,W))
            lat=np.cross(d,V(0,0,1) if abs(d[2])<.7 else V(0,1,0));lat/=np.linalg.norm(lat);nn=np.cross(lat,d);nn=nn if nn[2]<0 else -nn
            lat=lat if (lat[0]*sx)>=0 else -lat;h=su(ell(p,c-d*.004,(.027,.03,.027)),cap(p,c-lat*.008+d*.012,c+lat*.01+d*.012,.019),.012)
            for i,le in enumerate((.04,.046,.043,.034)):
                b0=c+d*.018+lat*((i-1.5)*-.0135);m0=b0+d*le*.55;h=su(h,su(cap(p,b0,m0,.0088,.0082),cap(p,m0,m0+d*le*.4+nn*.012,.0082,.0068),.003),.0035)
            h=su(h,cap(p,c+lat*.02-d*.006,c+lat*.034+d*.024+nn*.006,.0098,.0075),.008);L.append((h,0,W));return c+d*.03
        D=lambda sx:arm(sx,(sx*(sw+.055),.96,-.01),(sx*(sw+.04),.75,.045))
        if A=='down':D(-1);D(1)
        elif A=='hips':
            for sx in(-1,1):arm(sx,(sx*(sw+.14),.98,-.03),(sx*(sw-.01),.87,.07))
        elif A=='fold':
            arm(-1,(-(sw+.045),.97,.03),(.02,.985,.185+b*.7));arm(1,(sw+.045,.97,.03),(-.02,1.02,.165+b*.7))
        elif A=='clasp':
            arm(-1,(-(sw+.04),.96,.0),(-.045,.9,.17+b));arm(1,(sw+.04,.96,.0),(.045,.9,.17+b))
        elif A=='chest':D(-1);arm(1,(sw+.06,.97,.02),(.05,1.08,.155))
        elif A=='point':D(-1);arm(1,(sw+.05,1.02,.12),(sw-.02,1.09,.32))
        elif A=='smoke':
            arm(-1,(-(sw+.04),.95,.02),(.06,.93,.15));c=arm(1,(sw+.055,.99,.06),(sw-.035,1.19,.17));L.append((cap(p,c+V(-.01,.02,.01),c+V(-.03,.075,.05),.0065),5,5))
        elif A=='pocket':D(1);arm(-1,(-(sw+.09),.95,-.01),(-(sw-.03),.79,.09))
        elif A=='carry':
            arm(-1,(-(sw+.04),.95,.03),(-.1,.96,.22));arm(1,(sw+.04,.95,.03),(.1,.96,.22))
        P=o['prop']
        if P=='ledger':L.append((box(p,(0,1.0,.29),(.13,.09,.022),.006),3))
        if P=='tray':L.append((cyl(p,(0,1.0,.3),.15,.008),5));L.append((cyl(p,(.05,1.05,.3),.028,.045),3))
        if P=='cane':L.append((cap(p,(sw+.055,.72,.075),(sw+.07,.02,.09),.013),3));L.append((sph(p,(sw+.055,.735,.075),.024),5))
        if P=='torch':L.append((cap(p,(-(sw+.04),.72,.06),(-(sw+.04),.7,.2),.02,.03),3))
        if P=='camera':L.append((box(p,(0,.99,.17+b),(.055,.04,.035),.008),3))
        if P=='towel':L.append((np.maximum(box(p,(-.16*w,1.2,.0),(.04,.06,.14),.02),-1),5))
        if P=='spade':L.append((cap(p,(sw+.07,1.25,.1),(sw+.075,.1,.1),.014),3));L.append((box(p,(sw+.075,.1,.1),(.05,.09,.01),.008),5))
        if P=='stole':
            for sx in(-1,1):L.append((np.maximum(box(p,(sx*.085,.95,.15),(.03,.28,.015),.008),-1),3))
        if P=='medals':
            for i in range(3):L.append((cyl(rotx(p,(-.1+i*.03,1.1,.13),1.45),(-.1+i*.03,1.1,.132),.0125,.008),5));L.append((box(p,(-.1+i*.03,1.128,.128),(.008,.016,.012),.002),3))
        # turned base
        L.append((su(cyl(p,(0,-.02,.01),.265,.022,.01),cyl(p,(0,-.052,.01),.285,.014,.006),.006),6))
        return L
    def mesh(s,fn,lo,hi,step,tris,ch,head):
        # every material on every limb is its own closed piece, like a jointed doll
        ax=[np.arange(l,h,step,np.float32) for l,h in zip(lo,hi)];P=np.stack(np.meshgrid(*ax,indexing='ij'),-1)
        bn=lambda q:q[2] if len(q)>2 else (1 if head else 0);key=lambda q:q[1]*8+bn(q)
        L=fn(P);ks=sorted({key(q) for q in L});G={k:np.stack([q[0] for q in L if key(q)==k]).min(0) for k in ks};parts=[]
        soft=gaussian_filter(np.stack(list(G.values())).min(0),.011/step)
        for k in ks:
            F=chisel(P,ch[0],ch[1],G[k]) if k//8==6 else G[k];st,o0=step,V(*lo)
            if not head and k in(4,5): # hands get a finer grid, for the fingers
                w=P[G[k]<step*2];a,b=w.min(0)-.01,w.max(0)+.01;st=.0042;Q=np.stack(np.meshgrid(*[np.arange(a[i],b[i],st,np.float32) for i in range(3)],indexing='ij'),-1);F=np.stack([q[0] for q in fn(Q) if key(q)==k]).min(0);o0=a
            if F.min()>=0:continue
            v,f,_,_=marching_cubes(F,0,spacing=(st,)*3);v=v.astype(np.float32)+o0;f=f.astype(np.int32);same=[a for a in ks if a!=k and a%8==k%8]
            if same:
                E=np.stack([q[0] for q in fn(v) if key(q) in same]).min(0);hid=E<-.011;f=f[~hid[f].all(1)]
            if len(f):parts.append([k,v,f])
        tot=sum(len(q[2]) for q in parts);out=[];base=0
        for k,v,f in parts:
            n=max(int(tris*(len(f)/tot)**.85*1.12),60)
            if len(f)>n+20:v,f=fs.simplify(v,f,target_count=n,agg=3)
            u,i=np.unique(f,return_inverse=True);v=v[u];f=i.reshape(-1,3)
            fnm=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]);nv=np.zeros_like(v);[np.add.at(nv,f[:,i],fnm) for i in range(3)];nv/=np.maximum(ln(nv)[:,None],1e-9)
            e=v+nv*.01;F0=np.stack([a[0] for a in fn(e) if key(a)==k]).min(0)
            if np.median(F0)<0:nv=-nv;f=f[:,::-1]
            A=lambda q:np.stack([a[0] for a in fn(q) if key(a)==k]).min(0)
            if k//8!=6:
                h=.004 if head else .008;gr=np.stack([A(v+V(*(h*(j==i) for j in range(3))))-A(v-V(*(h*(j==i) for j in range(3)))) for i in range(3)],-1);gn=ln(gr)[:,None];gr=gr/np.maximum(gn,1e-9);ok=(gr*nv).sum(-1)>.2;nv[ok]=gr[ok]
            cu=map_coordinates(soft,((v-V(*lo))/step).T,order=1,mode='nearest')
            out.append((v,nv,np.full(len(v),k),f+base,cu));base+=len(v)
        return tuple(np.concatenate([o[i] for o in out]) for i in range(5))
CAST=json.load(open('cast.json'))
def bake(k):
    F=Fig(**CAST[k]);hv=F.mesh(F.head,(-.3,-.262,-.24),(.3,.33,.28),.0038,9000,(3,.003),1);bv=F.mesh(F.body,(-.44,-.075,-.34),(.44,1.34,.46),.0085,9000,(1.4,.005),0)
    v=np.concatenate([bv[0],hv[0]+V(0,1.475,.01)]);n=np.concatenate([bv[1],hv[1]]);m=np.concatenate([bv[2],hv[2]]);f=np.concatenate([bv[3],hv[3]+len(bv[0])]);c=np.concatenate([bv[4],hv[4]]);return v,n,m,f,c,F.J
if __name__=='__main__':
    only=sys.argv[1:] or list(CAST);import os;os.makedirs('figs',exist_ok=True);JF='figs/joints.json';JJ=json.load(open(JF)) if os.path.exists(JF) else {}
    for k in only:
        v,n,m,f,c,J=bake(k);q=np.round((v+V(.6,.1,.6))/2.2*65535).clip(0,65535).astype('<u2');nn=np.round(n*127).astype('i1');cc=np.round(c/.0125*127).clip(-127,127).astype('i1');JJ[k]={str(a):[round(float(x),3) for x in b] for a,b in J.items()}
        assert len(v)<65536 and m.max()<64
        b=struct.pack('<II',len(v),len(f)*3)+q.tobytes()+f.astype('<u2').tobytes()+nn.tobytes()+m.astype('u1').tobytes()+cc.tobytes();open(f'figs/{k}.bin','wb').write(b);print(k,len(v),len(f),len(b)//1024,'KB',flush=True)
    json.dump(JJ,open(JF,'w'),separators=(',',':'))
