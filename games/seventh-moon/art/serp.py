from cut import *
def head(hx,hy,K):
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
    mouth=Hh([(-80,-12),(-60,-14),(-20,-12),(20,8),(16,24),(-10,34),(-60,36),(-76,24)])
    return dict(head=head,tongue=tongue,mouth=mouth,sil=unary_union([Polygon(a.exterior) for a in polys(head)]))
