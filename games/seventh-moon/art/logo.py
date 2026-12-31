from cut import *
import sys
r=random.Random(21)
def stroke(a,b,w0,w1,flare=.45,bow=0):
    """one carved stem: waisted in the middle, chiselled wide at both ends, ends cut on a slant"""
    a,b=np.array(a,float),np.array(b,float);n=26;t=np.linspace(0,1,n)[:,None];v=b-a;L=np.hypot(*v);N=np.array([-v[1],v[0]])/L;p=a+v*t+N*(np.sin(math.pi*t)*bow)
    def w(x):
        m=w0+(w1-w0)*x;return m*(1+flare*(abs(2*x-1)**3.2))
    return ribbon(p,w)
def cutpoly(P):return Polygon(P)
H=300
def S():
    p=spline([(150,62),(120,22),(72,18),(34,52),(48,104),(92,140),(138,180),(144,236),(104,282),(52,280),(10,232)],10)
    return ribbon(p,lambda t:20+34*math.sin(math.pi*min(1,max(0,t)))**1.3+(10 if t<.03 or t>.97 else 0)).union(cutpoly([(136,66),(168,84),(160,14),(142,30)])).union(cutpoly([(2,214),(-6,292),(16,278),(26,236)])),160
def E():
    g=stroke((38,0),(34,300),44,48)
    for y,l,w in((12,136,24),(146,112,20),(288,146,26)):
        g=g.union(stroke((30,y+4),(l,y-3),w*.8,w*.8,.1)).union(cutpoly([(l-20,y-w*.45),(l+10,y-26 if y>200 else y-w*.5),(l+3,y+w*.5 if y>200 else y+28),(l-14,y+w*.35)]))
    return g,152
def V():return stroke((14,2),(96,298),50,30,.22).union(stroke((178,2),(94,298),24,24,.5)),184
def N():return stroke((26,300),(30,0),24,26,.6).union(stroke((24,4),(168,296),46,46,.12)).union(stroke((166,300),(170,0),24,26,.6)),196
def T():return stroke((86,8),(82,300),46,46).union(stroke((2,16),(172,10),24,24,.1)).union(cutpoly([(-4,2),(18,4),(16,60),(-2,44)])).union(cutpoly([(156,0),(178,-2),(176,42),(158,58)])),174
def HH():return stroke((32,0),(28,300),44,46).union(stroke((168,0),(172,300),44,46)).union(stroke((36,150),(166,138),24,24,.05)),204
def M():return stroke((34,300),(44,0),26,28,.55).union(stroke((38,4),(128,250),48,40,.12)).union(stroke((214,4),(126,250),26,26,.2)).union(stroke((212,0),(224,300),46,52,.35)),252
from shapely.geometry import box
LIM={}
def tidy(g,x0=-20,x1=400):
    g=g.intersection(Polygon([(x0,3),(x1,0),(x1,297),(x0,300)]));return g.buffer(6,join_style=2).buffer(-14,join_style=2).buffer(8,join_style=2,mitre_limit=2.5)
def row(L,x,y,s,gap):
    o=[]
    for f,k in L:
        g,w=f();g=affinity.scale(rough(tidy(g,*LIM.get(f,(-20,400))),1.5,.9,r),s,s,origin=(0,0));o.append(affinity.translate(g,x,y));x+=w*s+gap+k
    return o,x
LIM={N:(13,184),M:(20,252),E:(4,400),T:(-4,178)};top,x1=row([(S,2),(E,-4),(V,-10),(E,2),(N,4),(T,-6),(HH,0)],0,0,.44,17)
# second line: M, the moon, the serpent, N
s=1.0;y=172
g,w=M();g=tidy(g,*LIM[M]).difference(box(66,250,186,320));Mg=affinity.translate(rough(g,1.6,1.1,r),0,y);mx,my,mr=404,y+150,128
moon=rough(Point(mx,my).buffer(mr,64),.5,.5,r)
# craters and hatching carved out of the moon
cuts=[]
for cx,cy,cr in((-40,-34,30),(30,20,40),(-26,58,18),(56,-56,14),(-72,20,12)):
    for k in range(int(cr/5)):
        rr=cr-k*6.5
        if rr<4:break
        a0=r.uniform(.5,.9);cuts.append(gouge([(mx+cx+math.cos(a)*rr,my+cy+math.sin(a)*rr*.86) for a in np.linspace(a0,a0+2.7,16)],4.2,.3,r))
for k in range(6):
    rr=mr-11-k*8;a0=.25+k*.06;cuts.append(gouge([(mx+math.cos(a)*rr,my+math.sin(a)*rr) for a in np.linspace(a0,a0+1.75-k*.2,30)],4.4,.3,r))
moon=moon.difference(unary_union(cuts))
# the serpent is the second O: a ring of body with the head reaching back for the moon
cx,cy,cr=716,y+158,112
A=np.linspace(math.radians(214),math.radians(214+338),150);ring=np.array([(cx+math.cos(a)*(cr+(6*math.sin(3*a))),cy+math.sin(a)*(cr+4)) for a in A])
wb=lambda t:(62*min(1,t/.10+.72))*(1-t**3.4)+3
body=ribbon(ring,wb)
Nn=norms(ring);sc=[];fin=[]
for i in range(9,146,5):
    t=i/149;W=wb(t);p=ring[i];tn=(ring[min(149,i+2)]-ring[i-2]);tn=tn/np.hypot(*tn);nn=Nn[i]
    if W>13:
        for q in(-.12,.16) if W>30 else(0,):
            o=p+nn*W*q*1.0;ww=W*.15;pts=[o+nn*ww*math.cos(b)*-1+tn*ww*1.15*math.sin(b) for b in np.linspace(0,math.pi,9)];sc.append(gouge(pts,min(5,W*.085),.2,r))
        o=p+nn*W*.31;sc.append(gouge([o,o+nn*W*.12+tn*2],min(5,W*.09),.1,r))
    if 22<i<140 and i%10<5 and W>9:
        o=p-nn*W*.46;h=W*.34+6;h*=1.15+.35*math.sin(i*1.9);c1=spline([o-tn*9,o-nn*h*.55-tn*3,o-nn*h+tn*12],7);c2=spline([o-nn*h+tn*12,o-nn*h*.42+tn*6,o+tn*7],7);fin.append(Polygon([*map(tuple,c1),*map(tuple,c2)]).buffer(0))
outer=unary_union([body,*fin]);belly=ribbon(ring+Nn*np.array([wb(t)*.23 for t in np.linspace(0,1,150)])[:,None],lambda t:4.2*(1-t**2))
serp=outer.difference(unary_union([*sc,belly.intersection(Polygon([(cx-400,cy-400),(cx+400,cy-400),(cx+400,cy+400),(cx-400,cy+400)]))]))
# head: open jaws facing left, toward the moon. Drawn in its own space, then scaled onto the neck.
hx,hy=ring[0];K=1.3;hx-=4;hy-=8
def Hh(P):return Polygon([(hx+a*K,hy+b*K) for a,b in P]).buffer(0)
def curve(P,n=8):return[tuple(q) for q in spline(P,n)]
def rib(P,w,n=12):return ribbon(np.array([(hx+a*K,hy+b*K) for a,b in curve(P,n)]),lambda t:w(t)*K)
upper=Hh(curve([(40,6),(34,-24),(14,-42),(-10,-44),(-30,-38),(-52,-42),(-72,-44),(-88,-36),(-92,-22)])+[(-90,-14),(-82,6),(-76,-12),(-66,-8),(-58,8),(-52,-8),(-40,-7),(-33,6),(-27,-7),(-12,-4),(4,10),(24,22)])
lower=Hh(curve([(38,2),(26,30),(2,50),(-26,56),(-52,52),(-70,40),(-76,28)])+[(-73,8),(-64,28),(-54,26),(-47,10),(-40,27),(-28,25),(-22,12),(-15,23),(2,14),(14,6)])
eye=Hh(curve([(-34,-28),(-18,-36),(0,-32)],6)+curve([(0,-32),(-14,-22),(-34,-28)],6));pup=Hh([(-20,-34),(-12,-33),(-14,-24),(-20,-25)])
brow=rib([(-44,-40),(-20,-48),(6,-48),(30,-62)],lambda t:9*math.sin(math.pi*(.15+.85*t))+2)
nos=Hh(curve([(-86,-30),(-78,-38),(-70,-35),(-78,-30)],5))
horns=[rib([(8,-40),(34,-54),(52,-78),(50,-104)],lambda t:15*(1-t)+1),rib([(24,-26),(52,-34),(78,-54),(86,-78)],lambda t:14*(1-t)+1)]
gills=[rib([(30,-6+k*14),(54,-14+k*18),(76,-10+k*26),(92,-22+k*34)],lambda t:13*math.sin(math.pi*min(1,t*.9+.12))**.8+.5) for k in range(3)]
wh=[rib(P,lambda t:6.5*(1-t)+.8) for P in([(-84,-38),(-104,-56),(-100,-84),(-78,-92),(-68,-78)],[(-60,46),(-72,66),(-62,88),(-40,86)])]
beard=[rib([(-20+k*16,50-k*5),(-14+k*18,66-k*4),(-24+k*20,82-k*3)],lambda t:9*(1-t)+.6) for k in range(3)]
cut2=[rib(P,lambda t:4.4*math.sin(math.pi*t)+.2) for P in([(-66,-32),(-48,-26),(-30,-18),(-6,-14),(12,-18)],[(18,-30),(26,-14),(22,4)],[(8,-26),(14,-12),(10,2)],[(-60,42),(-36,46),(-8,40),(14,24)])]
head=unary_union([upper,lower,brow,*horns,*gills,*wh,*beard]).difference(unary_union([eye.difference(pup),nos,*cut2,rib([(-40,-34),(-16,-40),(10,-38),(26,-48)],lambda t:3.4*math.sin(math.pi*t)+.2)]))
seams=unary_union([rib([(28,-20),(36,0),(30,24)],lambda t:4*math.sin(math.pi*t)+.4)]);head=head.difference(seams)
tongue=rib([(10,10),(-20,14),(-48,4),(-74,10),(-100,-2)],lambda t:13*(1-t)**.55+1).union(rib([(-88,5),(-100,10),(-114,20)],lambda t:5*(1-t)+.6))
gap=unary_union([upper,lower,tongue]).buffer(7)
serp=serp.difference(unary_union([Polygon(a.exterior) for a in polys(head.buffer(.1))]).buffer(7))
moon=moon.difference(unary_union([head,tongue]).buffer(8))
g,w=N();g=tidy(g,*LIM[N]);nx=884;Ng=affinity.translate(rough(affinity.scale(g,1.12,1,origin=(0,0)),1.6,1.1,r),nx,y)
Wt=nx+196*1.12
tw=x1-17;k=(Wt)/tw
YS=.76;top=[affinity.scale(g,k,k*YS,origin=(0,0)) for g in top];
dy=172-(300*.44*k*YS)-40
top=[affinity.translate(g,0,dy) for g in top]
ink=[*top,Mg,moon,serp,head,Ng];red=tongue
B=unary_union([*ink,red]).bounds;pad=14;vb=(B[0]-pad,B[1]-pad,B[2]-B[0]+2*pad,B[3]-B[1]+2*pad)
halo=unary_union([Polygon(a.exterior).buffer(0) if 0 else a for a in polys(unary_union([*ink,red]).buffer(9,join_style=1))]);body='<path fill="#12151f" d="'+d(halo)+'"/><path fill="{c}" fill-rule="evenodd" d="'+''.join(d(g) for g in ink)+'"/><path fill="{r}" d="'+d(red)+'"/>'
def svg(c,rd,bg=None):return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb[0]:.0f} {vb[1]:.0f} {vb[2]:.0f} {vb[3]:.0f}">'+(f'<rect x="{vb[0]}" y="{vb[1]}" width="{vb[2]}" height="{vb[3]}" fill="{bg}"/>' if bg else '')+body.format(c=c,r=rd)+'</svg>'
open('logo.svg','w').write(svg('#efe6cf','#d2492f'));open('logo_t.svg','w').write(svg('#efe6cf','#d2492f','#12151f'));print(vb,len(body))
