# A small woodcut toolkit: everything is a knife cut, a tapered wedge along a curve with a slightly unsteady edge.
import numpy as np,math,random
from shapely.geometry import Polygon,MultiPolygon,LineString,Point
from shapely.ops import unary_union
from shapely import affinity
R=random.Random(7)
def spline(P,n=24):
    P=[np.array(p,float) for p in P];Q=[2*P[0]-P[1]]+P+[2*P[-1]-P[-2]];o=[]
    for i in range(1,len(Q)-2):
        a,b,c,d=Q[i-1:i+3]
        for k in range(n):
            t=k/n;o.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    o.append(P[-1]);return np.array(o)
def norms(p):
    d=np.gradient(p,axis=0);d/=np.maximum(1e-6,np.hypot(d[:,0],d[:,1]))[:,None];return np.stack([-d[:,1],d[:,0]],1)
def ribbon(p,w,jit=0,rnd=R):
    """variable width band along p. w: array or f(t)"""
    p=np.asarray(p,float);n=len(p);t=np.linspace(0,1,n);W=np.array([w(x) for x in t]) if callable(w) else np.asarray(w,float);N=norms(p)
    j=lambda:np.array([rnd.uniform(-jit,jit) for _ in range(n)])
    a=p+N*(W/2+j()*(W>0))[:,None];b=p-N*(W/2+j()*(W>0))[:,None];g=Polygon(np.vstack([a,b[::-1]]));return g if g.is_valid else g.buffer(0)
def gouge(p,w,jit=.25,rnd=R):
    k=rnd.uniform(.3,.6);return ribbon(p,lambda t:w*(max(0,math.sin(math.pi*t**(.7+k*.6))))**.75,jit,rnd)
def rough(g,tol=1.6,amp=.7,rnd=R):
    """knife facets: keep real corners, flatten curves into long straight cuts, nudge each a little"""
    o=[]
    for a in polys(g):
        f=lambda c:[(x+rnd.uniform(-amp,amp),y+rnd.uniform(-amp,amp)) for x,y in list(c.simplify(tol).coords)[:-1]]
        e=Polygon(f(a.exterior),[f(LineString(i.coords)) for i in a.interiors if Polygon(i).area>30]);o.append(e if e.is_valid else e.buffer(0))
    return unary_union(o)
def polys(g):
    if g.is_empty:return []
    if isinstance(g,Polygon):return[g]
    return[x for x in getattr(g,'geoms',[]) if isinstance(x,Polygon) and x.area>.4]
def d(g,k=1):
    s=[]
    for a in polys(g):
        for r in[a.exterior,*a.interiors]:
            c=list(r.coords)[:-1];s.append('M'+'L'.join(f'{x:.{k}f} {y:.{k}f}' for x,y in c)+'Z')
    return''.join(s)
