from cut import *
from serp import head as mkhead
import json
r=random.Random(5);W,H=2600,1200
INK='#12151f';BONE='#e9dfc6';RED='#cf4a30';DIM='#59627a';OCH='#e8c987'
L={}
def layer(n,items):L[n]=items
def P(g,c):return f'<path fill="{c}" fill-rule="evenodd" d="{d(g)}"/>' if not g.is_empty else ''
U=unary_union
mx,my,mr=1700,372,196
# ---------- sky: rings of cuts around the moon, thinning out with distance
sky=[];rr=mr+34
while rr<1950:
    k=(rr-mr)/1700;a=r.uniform(0,.2);seg=(70+rr*.10)
    while a<math.tau:
        ln=seg*r.uniform(.5,1.5)/rr;gap=(16+k*150)*r.uniform(.6,1.6)/rr
        x,y=mx+math.cos(a+ln/2)*rr,my+math.sin(a+ln/2)*rr
        if -60<x<W+60 and -60<y<H*.72 and r.random()>k*.55:
            wob=r.uniform(-2,2);n=max(6,int(ln*rr/16));sky.append(gouge([(mx+math.cos(b)*(rr+wob*math.sin(b*9)),my+math.sin(b)*(rr+wob)) for b in np.linspace(a,a+ln,n)],max(1.6,7.2-k*7),.3,r))
        a+=ln+gap
    rr+=19+k*22
near=[g for g in sky if Point(mx,my).distance(g)<mr+210]
stars=[]
for _ in range(70):
    x,y=r.uniform(0,W),r.uniform(0,560)
    if math.hypot(x-mx,y-my)<520:continue
    s=r.uniform(3,9);stars.append(Polygon([(x,y-s),(x+s*.28,y-s*.28),(x+s,y),(x+s*.28,y+s*.28),(x,y+s),(x-s*.28,y+s*.28),(x-s,y),(x-s*.28,y-s*.28)]))
layer('sky',[P(U([Point(mx,my).buffer(mr+400)]),'#171b28'),P(U(sky),DIM),P(U(near),'#8b8f98'),P(U(stars),BONE)])
# ---------- moon
moon=Point(mx,my).buffer(mr,64);cu=[]
for cx,cy,cr in((-62,-52,46),(46,30,60),(-40,88,28),(88,-84,22),(-112,30,18),(10,-120,16)):
    for k in range(int(cr/7)):
        q=cr-k*8
        if q<5:break
        a0=r.uniform(.5,.9);cu.append(gouge([(mx+cx+math.cos(a)*q,my+cy+math.sin(a)*q*.86) for a in np.linspace(a0,a0+2.7,16)],5,.3,r))
for k in range(9):
    q=mr-13-k*9.5;a0=.15+k*.05;cu.append(gouge([(mx+math.cos(a)*q,my+math.sin(a)*q) for a in np.linspace(a0,a0+1.9-k*.17,34)],5.2,.3,r))
mg=rough(moon,.4,.4,r).difference(U(cu));layer('moon',[P(mg,BONE)]);layer('blood',[P(moon.buffer(3),'#5c1d17'),P(mg,'#c4442c')])
# ---------- far mountains cut as rice terraces
def ridge(pts,base):
    p=spline(pts,20);return Polygon([*map(tuple,p),(p[-1][0],base),(p[0][0],base)]).buffer(0),p
hills=[]
for pts,c in(([(1180,860),(1380,790),(1560,820),(1760,730),(1980,640),(2160,690),(2340,590),(2700,650)],'#3b4458'),):
    g,p=ridge(pts,1000);hills.append(P(g.buffer(5),INK));cc=[]
    for k in range(1,24):
        off=k*15+k*k*.35;q=p.copy();q[:,1]+=off+4*np.sin(q[:,0]*.013+k);i=0
        while i<len(q)-4:
            n=r.randint(5,16);s=q[i:i+n]
            if len(s)>3:cc.append(gouge(s,3.6+k*.12,.3,r))
            i+=n+r.randint(1,4)
    hills.append(P(U(cc).intersection(g),DIM));hills.append(P(ribbon(p,lambda t:5,.6,r),'#8b8f98'))
layer('hills',hills)
# ---------- serpent
def body(path,w,name,flip=1,n=60,sc=1,hump=False):
    q=spline(path,n);T=len(q);Nn=norms(q);t=np.linspace(0,1,T);wd=np.array([w(x) for x in t]);sil=ribbon(q,wd);cuts=[];fins=[];
    s=np.concatenate([[0],np.cumsum(np.hypot(*np.diff(q,axis=0).T))]);nxt=20;fi=0
    while nxt<s[-1]-14:
        i=int(np.searchsorted(s,nxt));i=min(T-3,max(2,i));Wd=wd[i];o=q[i];nn=Nn[i]*flip;tn=q[i+2]-q[i-2];tn/=np.hypot(*tn)
        rows=max(2,int(Wd/26))
        for m in range(rows):
            f=-.42+(.62)*(m+.5*(fi%2))/rows
            if f>.2:continue
            ww=Wd*.62/rows*.52;c=o+nn*Wd*f;pts=[c+nn*ww*math.cos(b)+tn*ww*1.25*math.sin(b) for b in np.linspace(0,math.pi,9)];cuts.append(gouge(pts,min(6.5,ww*.42),.3,r))
        a=o+nn*Wd*.27;cuts.append(gouge([a,a+nn*Wd*.09+tn*3,a+nn*Wd*.19+tn*9],min(7,Wd*.055),.2,r))
        if fi%3==0:
            b=o-nn*Wd*.47;h=Wd*(.42+.14*math.sin(fi*1.7));c1=spline([b-tn*Wd*.16,b-nn*h*.5-tn*4,b-nn*h+tn*Wd*.24],8);c2=spline([b-nn*h+tn*Wd*.24,b-nn*h*.38+tn*Wd*.10,b+tn*Wd*.12],8);fn=Polygon([*map(tuple,c1),*map(tuple,c2)]).buffer(0);fins.append(fn)
            cuts.append(gouge([b-nn*h*.15,b-nn*h*.45+tn*2,b-nn*h*.7+tn*Wd*.12],4,.2,r))
        nxt+=max(9,Wd*.15);fi+=1
    bl=ribbon(q+(Nn*flip)*(wd*.235)[:,None],lambda x:5.5,.4,r);outer=U([sil,*fins])
    return outer,outer.difference(U([*cuts,bl]))
def shade(g,out,ang):# dark side: long cuts along the lower edge are left as ink
    return g
NK=lambda t:150-64*t**1.4
o1,b1=body([(610,1240),(560,1040),(640,820),(800,640),(880,470),(850,300),(930,170),(1080,150),(1210,232)],NK,'neck',1,40)
K=2.45;hd=mkhead(0,0,K)
def place(g):return affinity.translate(affinity.rotate(affinity.scale(g,-1,1,origin=(0,0)),14,origin=(0,0)),1262,300)
HD={k:place(v) for k,v in hd.items()}
sil=HD['sil'];nb=b1.difference(sil.buffer(13))
layer('neck',[P(o1.buffer(11),INK),P(nb,BONE)])
layer('mouth',[P(HD['mouth'].buffer(6),INK)])
layer('head',[P(sil.difference(HD['mouth'].buffer(-4)).buffer(10),INK),P(HD['tongue'].buffer(7),INK),P(HD['tongue'],RED),P(rough(HD['head'],.5,.4,r),BONE)])
# humps breaking the surface behind
hu=[]
for x0,x1,h,w in((150,470,330,120),(-120,120,240,100),(900,1190,260,104)):
    o,b=body([(x0,1200),(x0+(x1-x0)*.12,1200-h*.72),((x0+x1)/2,1200-h),(x1-(x1-x0)*.12,1200-h*.72),(x1,1200)],lambda t,w=w:w*(.72+.28*math.sin(math.pi*t)),'h',1,30);hu+=[P(o.buffer(9),INK),P(b,BONE)]
layer('humps',hu)
# ---------- sea: carved swells
sea=[P(Polygon([(-20,960),(400,948),(900,962),(1400,950),(2620,960),(2620,1220),(-20,1220)]),INK)];wv=[];cr=[]
for k in range(13):
    y=962+k*19+k*k*.55;x=-40+r.uniform(0,60)
    while x<W:
        ln=r.uniform(60,150)*(1+k*.07);am=5+k*1.1;p=[(x+ln*u,y-am*math.sin(math.pi*u)**1.3+2*math.sin(u*9)) for u in np.linspace(0,1,14)];(cr if r.random()<.16+.012*k else wv).append(gouge(p,4+k*.42,.3,r));x+=ln+r.uniform(6,40)
def foam(x,y,w):
    o=[];a=x-w
    while a<x+w:# rolling curls
        q=r.uniform(15,30);dr=r.choice((-1,1));n=22;pts=[]
        for u in np.linspace(0,1,n):
            th=math.pi*(1.02-1.75*u);rad=q*(1-.62*u);pts.append((a+dr*(math.cos(th)*rad),y-q*.55-math.sin(th)*rad*1.05))
        o.append(gouge(pts,q*.42,.2,r))
        if r.random()<.5:o.append(gouge([(a-q*1.2,y+6),(a,y-2),(a+q*1.2,y+5)],6,.2,r))
        a+=q*r.uniform(1.2,1.7)
    for m in range(8):o.append(Point(x+r.uniform(-w,w)*1.05,y-r.uniform(46,104)).buffer(r.uniform(2,5),3))
    return o
fo=[g for x,w in((575,130),(170,70),(450,64),(110,56),(910,70),(1175,64)) for g in foam(x,968,w)]
layer('sea',sea+[P(U(wv),DIM),P(U(cr),BONE),P(U(fo),BONE)])
# ---------- shore village, with people making noise
sh=[];g,p=ridge([(1240,1230),(1360,1120),(1540,1052),(1760,1010),(2000,962),(2260,940),(2660,900)],1260);sh.append(P(g.buffer(8),INK));cc=[]
for k in range(1,16):
    q=p.copy();q[:,1]+=k*20+k*k*.3;i=0
    while i<len(q)-4:
        n=r.randint(4,13);s=q[i:i+n]
        if len(s)>3:cc.append(gouge(s,5,.3,r))
        i+=n+r.randint(1,5)
sh.append(P(U(cc).intersection(g),DIM));sh.append(P(ribbon(p,lambda t:7,.8,r),BONE))
gy=lambda x:float(np.interp(x,p[:,0],p[:,1]))
def hut(x,s,lit=1):
    y=gy(x)+4;X=lambda a,b:(x+a*s,y+b*s);o=[]
    for a in(-46,-18,18,46):o.append(Polygon([X(a-4,0),X(a+4,0),X(a+3.4,-44),X(a-3.4,-44)]))
    wall=Polygon([X(-54,-40),X(54,-40),X(50,-86),X(-50,-86)]);win=Polygon([X(-12,-48),X(12,-48),X(11,-78),X(-11,-78)]);roof=Polygon([X(-84,-74),X(84,-74),X(60,-104),X(14,-168),X(0,-182),X(-14,-168),X(-60,-104)]);
    fr=[ribbon(np.array([X(a,-172+abs(a)*.4),X(a*2.4,-128),X(a*4.6,-78)]),lambda t:3.4*s*(.5+t)) for a in(-15,-11,-7,-3.4,0,3.4,7,11,15)]
    sl=[ribbon(np.array([X(-52,b),X(52,b)]),lambda t:2.4*s) for b in(-50,-60,-70)]
    full=U([*o,wall,roof]);return[P(full.buffer(7),INK),P(U(o),BONE),P(wall.difference(U([win,*sl])).difference(roof.buffer(3)),BONE),P(win.difference(roof),RED if lit else INK),P(roof.difference(U(fr)),BONE)]
for x,s in((2110,.98),(2420,1.22),(1890,.72)):sh+=hut(x,s)
def man(x,s,pose,face=-1,skirt=0):
    y=gy(x)+3;X=lambda a,b:(x+a*s*face,y+b*s);c=lambda pts,w,e=.45:ribbon(spline([X(*q) for q in pts],8),lambda t:w*s*(1-e*t)*(1+.18*math.sin(math.pi*t)))
    pg=lambda P:Polygon([X(*q) for q in P]).buffer(0);o=[]
    if skirt:o.append(pg([(-8,-44),(9,-44),(17,-2),(6,1),(-14,0)]))
    else:o+=[c([(-4,-40),(-15,-24),(-10,-12),(-17,0)],12),c([(5,-40),(15,-26),(12,-12),(20,0)],12),pg([(-17,-3),(-6,-3),(-4,2),(-19,2)]),pg([(14,-3),(26,-3),(28,2),(13,2)]),pg([(-4,-42),(6,-42),(5,-20),(-2,-18)])]
    o+=[pg([(-9,-40),(9,-40),(14,-68),(6,-75),(-7,-75),(-14,-66)]),pg([(-3,-73),(4,-73),(4,-80),(-3,-80)]),pg(spline([(-7,-84),(-5,-94),(3,-97),(10,-91),(11,-85),(8,-77),(0,-76),(-7,-84)],5)),pg([(-8,-90),(11,-93),(11,-89),(-8,-85)]),pg([(-7,-90),(-20,-84),(-15,-79),(-22,-73),(-10,-79)])]
    cu=[pg([(-9,-42),(10,-43),(10,-40.5),(-9,-39.5)]),pg([(-9,-85.5),(11,-89),(11,-87),(-9,-83.5)]),c([(-5,-70),(-1,-60),(-4,-50)],2.2)]
    if skirt:cu+=[c([(-3,-38),(-5,-20),(-7,-4)],2.6),c([(4,-38),(6,-20),(9,-4)],2.6)]
    up=[c([(11,-68),(23,-78),(20,-94),(24,-106)],9),c([(-11,-68),(-25,-76),(-21,-92),(-4,-101)],9)]
    if pose=='gong':
        g=Point(*X(26,-124));o+=up+[g.buffer(20*s,10),c([(-6,-100),(4,-108),(9,-113)],4.5,0),Point(*X(10,-114)).buffer(4.5*s,4)];cu+=[g.buffer(14.5*s,10).difference(g.buffer(12*s,10)),g.buffer(5.5*s,8).difference(g.buffer(3*s,8))]
    if pose=='pot':
        o+=up+[pg([(12,-104),(42,-108),(44,-116),(39,-130),(19,-128),(11,-114)]),c([(-6,-100),(4,-108),(12,-114)],4.5,0)];cu+=[pg([(14,-112),(43,-115),(43,-112.5),(14,-109.5)])]
    if pose=='point':o+=[c([(11,-68),(28,-76),(44,-90),(52,-95)],8),c([(-11,-68),(-21,-56),(-9,-46)],8)]
    if pose=='spear':o+=[c([(11,-68),(23,-62),(25,-76)],8),c([(-11,-68),(-21,-54),(-10,-44)],8),c([(21,3),(25,-70),(28,-146)],3.6,0),pg([(23,-142),(28,-172),(33,-142),(28,-136)])]
    if pose=='child':o+=[c([(11,-66),(20,-80),(17,-96)],8),c([(-11,-66),(-22,-80),(-18,-96)],8)]
    b=U(o);return[P(b.buffer(6),INK),P(b.difference(U(cu)),BONE)]
for x,s,k,f in((1424,1.0,'point',-1),(1506,1.34,'gong',-1),(1604,1.2,'pot',-1),(1688,1.38,'spear',-1),(1772,.78,'child',-1),(1996,1.16,'gong',-1),(2246,1.24,'pot',-1),(2322,.76,'child',-1)):sh+=man(x,s,k,f,k=='pot' or k=='child')
# sound: short rays off the gongs
ry=[]
for x,s in((1506,1.34),(1996,1.16)):
    cx,cy=x-26*s,gy(x)-121*s
    for a in np.linspace(math.pi*.75,math.pi*1.75,7):ry.append(gouge([(cx+math.cos(a)*u*s,cy+math.sin(a)*u*s) for u in(30,40,52)],5,.2,r))
layer('shore',sh);layer('rays',[P(U(ry),RED)])
json.dump({'W':W,'H':H,'layers':L},open('scene.json','w'))
hd=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">'
for k,v in L.items():open(f'L_{k}.svg','w').write(hd+''.join(v)+'</svg>')
order=['sky','hills','humps','neck','mouth','moon','head','sea','shore','rays']
open('scene.svg','w').write(hd+f'<rect width="{W}" height="{H}" fill="{INK}"/>'+''.join(f'<g id="{k}">{"".join(L[k])}</g>' for k in order)+'</svg>');print({k:sum(map(len,v))//1024 for k,v in L.items()})
