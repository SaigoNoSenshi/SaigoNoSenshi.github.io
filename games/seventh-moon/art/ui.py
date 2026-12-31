# carved frame, borders and moon for the interface: every edge is a run of slightly uneven knife cuts
import random,math
O='/home/claude/work/game/assets/ui/';R=random.Random(7);INK='#12151f';BONE='#e4d9bf';RED='#cf4a30'
def P(pts,c):return f'<path fill="{c}" d="M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in pts)+'Z"/>'
def save(n,w,h,b):open(O+n,'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{b}</svg>')
# frame 180x180, slice 40. solid ink sheet with a carved line inside its edge
def edge(a,b,n,amp):
    out=[]
    for i in range(n+1):
        t=i/n;x=a[0]+(b[0]-a[0])*t;y=a[1]+(b[1]-a[1])*t;d=R.uniform(-amp,amp) if 0<i<n else 0
        nx,ny=(b[1]-a[1]),-(b[0]-a[0]);L=math.hypot(nx,ny);out.append((x+nx/L*d,y+ny/L*d))
    return out[:-1]
def ringp(m,amp,n=14):
    a,b=m,180-m;return edge((a,a),(b,a),n,amp)+edge((b,a),(b,b),n,amp)+edge((b,b),(a,b),n,amp)+edge((a,b),(a,a),n,amp)
b=P(ringp(2,1.6),INK)+P(ringp(8,1.1),BONE)+P(ringp(11.2,1.1),INK)
for cx,cy,sx,sy in((8,8,1,1),(172,8,-1,1),(172,172,-1,-1),(8,172,1,-1)):  # corner gouges
    for k,l in((7,17),(12,11),(17,6)):b+=P([(cx+sx*(k+1),cy+sy*(k-1)),(cx+sx*(k+l),cy+sy*(k+.4)),(cx+sx*(k+1),cy+sy*(k+1.8))],BONE)+P([(cx+sx*(k-1),cy+sy*(k+1)),(cx+sx*(k+.4),cy+sy*(k+l)),(cx+sx*(k+1.8),cy+sy*(k+1))],BONE)
save('frame.svg',180,180,b)
# scale border: the serpent's back, one repeat of 72x18
def scales(w=72,h=18):
    o=f'<path fill="{INK}" d="M0 0H{w}V{h}H0Z"/>'
    for i in range(4):
        x=i*18;j=R.uniform(-1,1);o+=P([(x+1,h-1),(x+4,h-10+j),(x+13,1.5+j),(x+15,h-8),(x+17,h-1)],RED if i%2==0 else BONE)
        for k in(5,8.5,12):o+=P([(x+k,h-2.5),(x+k+.9,h-7-k*.35),(x+k+1.7,h-2.5)],INK)
    return o
save('scales.svg',72,18,scales());save('scalesv.svg',18,72,f'<g transform="matrix(0 1 1 0 0 0)">{scales()}</g>')
# the moon in the corner: flat face, carved seas
o='<clipPath id="c"><circle cx="60" cy="60" r="60"/></clipPath><g clip-path="url(#c)"><path fill="#efe6cf" d="M0 0H120V120H0Z"/>'
def blob(cx,cy,rx,ry,c):return P([(cx+math.cos(a/11*6.283)*rx*R.uniform(.8,1.12),cy+math.sin(a/11*6.283)*ry*R.uniform(.8,1.12)) for a in range(11)],c)
for a in((38,42,17,11),(76,34,11,8),(70,72,20,13),(34,84,9,7),(94,60,7,10)):o+=blob(*a,'#b9ad93')
for i in range(26):
    y=8+i*4.3;x0=60+math.sqrt(max(0,3600-(y-60)**2));l=R.uniform(8,26);o+=P([(x0+1,y),(x0-l,y+R.uniform(.2,1)),(x0+1,y+2.1)],'#12151f')
save('moon.svg',120,120,o+'</g>')
