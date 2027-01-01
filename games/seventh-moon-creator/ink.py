# Three original tattoo sets in the plane of the resting body (front | back), one per colour channel. Same plane as muscle.py
import numpy as np,math
from PIL import Image,ImageDraw,ImageFilter
S=18.;X1,Y0,Y1=48.,10.,152.;W,H=int(X1*S),int((Y1-Y0)*S)
def P(x,y):return(x*S,(Y1-y)*S)
class C:
    def __init__(s):s.i=[Image.new('L',(W,H)) for _ in range(2)];s.d=[ImageDraw.Draw(i) for i in s.i]
    def poly(s,f,pts):s.d[f].polygon([P(*p) for p in pts],fill=255)
    def line(s,f,pts,w):s.d[f].line([P(*p) for p in pts],fill=255,width=max(1,int(w*S)),joint='curve')
    def dot(s,f,x,y,r):a,b=P(x,y);s.d[f].ellipse([a-r*S,b-r*S,a+r*S,b+r*S],fill=255)
    def ring(s,f,x,y,r,w,a0=0,a1=360):a,b=P(x,y);s.d[f].arc([a-r*S,b-r*S,a+r*S,b+r*S],a0,a1,fill=255,width=int(w*S))
AX=(.7295,-.6840);OR=(19.5,138.5);def_=None
def arm(t,u):return(OR[0]+AX[0]*t-AX[1]*u*1.0,OR[1]+AX[1]*t+AX[0]*u) # t along the arm, u across
def band(c,f,t,w,kind,uu=(-7.5,7.5),step=1.5,at=arm):
    a,b=uu
    if kind=='line':c.poly(f,[at(t,a),at(t,b),at(t+w,b),at(t+w,a)]);return
    u=a;k=0
    while u<b:
        if kind=='teeth':c.poly(f,[at(t,u),at(t,u+step),at(t+w,u+step/2)])
        if kind=='zig':c.line(f,[at(t,u),at(t+w,u+step/2),at(t,u+step)],.26)
        if kind=='diamond':c.poly(f,[at(t,u+step/2),at(t+w/2,u+step),at(t+w,u+step/2),at(t+w/2,u)])
        if kind=='wave':c.line(f,[at(t+w*(.5-.5*math.cos(q*math.pi/6)),u+step*q/12) for q in range(13)],.3)
        if kind=='dot':x,y=at(t+w/2,u+step/2);c.dot(f,x,y,w/2)
        u+=step;k+=1
hor=lambda t,u:(u,t)
def crocodile():
    c=C()
    for f in(0,1):
        for t,w,k,s in((4.5,.35,'line',1),(5.2,1.5,'teeth',1.3),(7,.3,'line',1),(7.7,1.3,'diamond',1.5),(9.4,.3,'line',1),(10.1,1.5,'teeth',1.3),(12.1,.5,'line',1),(27,.35,'line',1),(27.8,1.5,'teeth',1.2),(29.7,.3,'line',1),(30.5,1.3,'diamond',1.3),(32.3,.3,'line',1),(38,.4,'line',1),(38.9,1.4,'teeth',1.),(40.8,.35,'line',1)):band(c,f,t,w,k,step=s)
    # chest plate: rows of scales running from the shoulder to the breastbone
    for r in range(6):
        y0=139.6-r*2.05;x0=1.6+r*.25;x1=18.5-r*1.2
        x=x0
        while x<x1:y=y0-.0*x-((x-9)**2)*.006;c.poly(0,[(x,y),(x+1.5,y),(x+.75,y-1.45)]);x+=1.75
        c.line(0,[(x0+q*(x1-x0+.8)/10,y0+.42-((x0+q*(x1-x0+.8)/10-9)**2)*.006) for q in range(11)],.22)
    for r in range(13):
        y=143-r*3.2;w=6.4-abs(r-4)*.35;c.poly(1,[(0,y),(w*.55,y+.2),(w*.55+1.2,y-1),(0,y-1.7)]);c.poly(1,[(w*.55+1.9,y+.1),(w*.55+3.1,y-.9),(w*.55+1.9,y-1.9)])
    for f in(0,1):
        for y,w,k,s in((40,.4,'line',1),(38.8,-1.6,'teeth',1.3),(36.6,.4,'line',1),(22,.4,'line',1),(21,-1.5,'teeth',1.2)):band(c,f,y,w,k,(8,23),s,hor)
    return c
def tide():
    c=C()
    for f in(0,1):
        for i,t in enumerate((3,5.2,7.4,9.6,11.8,14)):band(c,f,t,1.3,'wave',step=3.2)
        band(c,f,16.4,.5,'line');band(c,f,17.8,.9,'dot',step=1.9)
        for t in(28,30,32,34):band(c,f,t,1.1,'wave',step=2.6)
        band(c,f,36.2,.4,'line')
    for r in range(7):
        R=4+r*2.1;pts=[(19-R*math.cos(a)*1.0,139-R*math.sin(a)) for a in np.linspace(.05,1.5,26)]
        pts=[(x+.45*math.sin(i*1.25),y+.45*math.cos(i*1.25)) for i,(x,y) in enumerate(pts)];c.line(0,[p for p in pts if p[0]>1.2],.42)
        c.line(1,[(min(20,1.2+R*math.sin(a)*1.05),141-R*math.cos(a)*1.9+.5*math.sin(a*14)) for a in np.linspace(.02,1.35,40)],.42)
    for f in(0,1):
        for y in(44,41,38,35,20,17.6):band(c,f,y,1.1,'wave',(8,23),2.7,hor)
    return c
def eclipse():
    c=C()
    c.ring(0,0,130.5,4.4,.55);c.ring(0,0,130.5,3.5,.25);c.d[0].pieslice([-3*S,(Y1-133.5)*S,3*S,(Y1-127.5)*S],-90,90,fill=255)
    for i in range(7):
        a=math.radians(-80+i*26.7);r0,r1=5.3,8.6 if i%2 else 7.3;u=(math.cos(a),math.sin(a));v=(-u[1],u[0]);c.poly(0,[(u[0]*r0+v[0]*.75,130.5+u[1]*r0+v[1]*.75),(u[0]*r0-v[0]*.75,130.5+u[1]*r0-v[1]*.75),(u[0]*r1,130.5+u[1]*r1)])
    # the serpent that swallows it, over both shoulders and down the back
    sp=[(9.5+4.5*math.sin(t*1.25),146-t*5.2) for t in np.linspace(0,7.4,90)]
    for (x,y),(x2,y2),k in zip(sp,sp[1:],np.linspace(1,0,89)):c.line(1,[(x,y),(x2,y2)],.5+1.7*k)
    cut=ImageDraw.Draw(c.i[1])
    for j in range(2,80,4):
        (x,y),(x2,y2)=sp[j],sp[j+1];cut.line([P(x-1.6,y-.25),P(x+1.6,y+.25)],fill=0,width=int(.22*S))
    for f in(0,1):
        for i,t in enumerate((4,6.6,9.2,11.8)):
            band(c,f,t,.3,'line');band(c,f,t+.7,1.1,'dot' if i%2 else 'zig',step=1.7)
        band(c,f,14.4,.3,'line');band(c,f,30,.3,'line');band(c,f,30.7,1.6,'diamond',step=1.9);band(c,f,32.7,.3,'line')
        for y,w,k,s in((74,.35,'line',1),(72.9,-1.3,'zig',1.7),(70.8,.35,'line',1)):band(c,f,y,w,k,(3,20),s,hor)
    return c
out=[]
for c in(crocodile(),tide(),eclipse()):
    im=Image.new('L',(W*2,H));im.paste(c.i[0],(0,0));im.paste(c.i[1],(W,0));out.append(im.filter(ImageFilter.GaussianBlur(1.1)).resize((1024,1515),Image.LANCZOS))
Image.merge('RGB',out).save('data/ink.webp',quality=82,method=6)
v=Image.new('L',(2048*3//2,760))
for k,im in enumerate(out):
    for f in(0,1):
        h=im.crop((f*512,0,f*512+512,1515)).resize((256,758));v.paste(h.transpose(Image.FLIP_LEFT_RIGHT),(k*1024+f*512,0));v.paste(h,(k*1024+f*512+256,0))
v.save('out/ink.png')
