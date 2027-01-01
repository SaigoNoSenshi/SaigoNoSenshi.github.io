# Trims and levels the public domain effects, and makes the seamless ambience loops.
import numpy as np, soundfile as sf, subprocess, os, sys
from scipy.signal import butter, sosfilt
NM,OUT=sys.argv[1],sys.argv[2];os.makedirs(OUT,exist_ok=True);SR=44100;rng=np.random.default_rng(5);g=f'{NM}/game-sound-effects/public/sounds/';w=f'{NM}/@fastmotion/sfx/sounds/'
def rd(f):
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'/tmp/_.wav'],check=True);x,_=sf.read('/tmp/_.wav');return x
def fl(x,lo=None,hi=None):
    if lo:x=sosfilt(butter(2,lo,'high',fs=SR,output='sos'),x)
    if hi:x=sosfilt(butter(2,hi,'low',fs=SR,output='sos'),x)
    return x
def trim(x,L=None):
    a=np.abs(x);i=np.argmax(a>.03*a.max());x=x[max(0,i-80):];x=x[:int(L*SR)] if L else x;n=min(len(x)//3,int(.08*SR));x=x.copy();x[-n:]*=np.linspace(1,0,n);return x
def out(n,x,pk=.7,br=80):x=x/np.abs(x).max()*pk;sf.write('/tmp/_o.wav',x,SR);subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/_o.wav','-b:a',f'{br}k',f'{OUT}/{n}.mp3'],check=True);print(n,round(len(x)/SR,2))
def loop(x,f=1.5):n=int(f*SR);a,b=x[:n],x[-n:];t=np.linspace(0,np.pi/2,n);y=x[n:-n].copy();return np.concatenate([b*np.cos(t)+a*np.sin(t),y])
def pit(x,r):return np.interp(np.arange(0,len(x)-1,r),np.arange(len(x)),x)
def pad(*L):
    n=max(int(t*SR)+len(x) for t,x in L);o=np.zeros(n)
    for t,x in L:i=int(t*SR);o[i:i+len(x)]+=x
    return o
im=g+'impact-sounds/';og=g+'opengameart/'
out('place',trim(fl(rd(im+'impactWood_medium_000.mp3'),90,5200)),.6);out('lift',trim(fl(pit(rd(im+'impactWood_light_001.mp3'),1.15),150,6000)),.35);out('tap',trim(fl(rd(im+'impactWood_light_000.mp3'),200,5000),.16),.3)
out('tick',trim(rd(og+'clock_tick-3.mp3')),.45);out('paper',trim(rd(og+'page_turn-1.mp3')),.4);out('pen',trim(rd(w+'writing-and-drawing/writing-pen-write.flac'),1.1),.4)
out('wrong',pad((0,trim(fl(pit(rd(im+'impactWood_heavy_000.mp3'),.8),60,1800))),(.17,.7*trim(fl(pit(rd(im+'impactWood_heavy_001.mp3'),.72),60,1500)))),.55)
out('blow',pad((0,trim(fl(pit(rd(im+'impactWood_heavy_002.mp3'),.55),35,2600))),(0,.8*trim(fl(pit(rd(im+'impactWood_medium_002.mp3'),.7),60,3200))),(.34,.35*trim(fl(pit(rd(im+'impactWood_heavy_003.mp3'),.6),35,900)))),.85)
out('open',pad((0,.5*trim(fl(rd(w+'foley/foley-wood-slide.flac'),80,4000))),(.5,.4*trim(fl(pit(rd(w+'foley/foley-wood-slide.flac'),.85),80,3600))),(1.5,trim(fl(rd(im+'impactWood_medium_003.mp3'),60,3000)))),.55)
out('wind',trim(fl(rd(w+'mechanical/mechanical-ratchet-light.flac'),200,6000),1.6) if os.path.exists(w+'mechanical/mechanical-ratchet-light.flac') else trim(rd(og+'clock_tick-1.mp3'),1.5),.35)
out('splash',trim(rd([os.path.join(d,f) for d,_,F in os.walk(w) for f in F if f=='props-splash.flac'][0])),.7);out('thunder',trim(fl(rd(og+'thunder-1.mp3'),None,1400)),.6)
e=trim(fl(rd(im+'footstep_wood_000.mp3'),60,2600));e2=trim(fl(rd(im+'footstep_wood_003.mp3'),60,2600));out('enter',pad((0,e),(.34,.8*e2)),.5)
sh=rd(w+'mechanical/mechanical-shutter-heavy.flac');out('shutter',trim(fl(sh,120,9000),.6),.55)
# tearing: paper noise broken into many small snaps, rising as it goes
n=int(.5*SR);t=np.arange(n)/SR;c=np.zeros(n)
for q in np.sort(rng.uniform(0,.46,420)):i=int(q*SR);L=min(n-i,int(rng.uniform(.001,.006)*SR));c[i:i+L]+=rng.uniform(.2,1)*np.linspace(1,0,L)
x=fl(rng.standard_normal(n)*c,900,7500)*np.interp(t,[0,.05,.35,.5],[0,.7,1,0]);out('tear',pad((0,x/np.abs(x).max()),(0,.35*trim(rd(w+'foley/foley-paper-slide.flac'),.5))),.5)
out('stamp',pad((0,trim(fl(pit(rd(im+'impactWood_heavy_001.mp3'),.85),50,2600))),(.01,.25*trim(rd(w+'foley/foley-paper-touch.flac'),.2))),.75)
n=int(.2*SR);x=fl(rng.standard_normal(n),1800,6500)*np.hanning(n);out('brush',x,.22)
# rain heard through a window: recorded rain, softened, over a low wash
r=rd(og+'rain-1.mp3');lo=fl(rng.standard_normal(len(r)),60,420);r2=fl(r,120,3200);r2=fl(r2,None,4200);x=r2/np.sqrt((r2**2).mean())+.45*lo/np.sqrt((lo**2).mean());out('rain',loop(x,2.),.5,72)
n=int(22*SR);t=np.arange(n)/SR;sw=.35+.65*(.5+.5*np.sin(2*np.pi*t/5.5-1.2))**2;s2=.35+.65*(.5+.5*np.sin(2*np.pi*t/7.3333+.8))**2;a=fl(rng.standard_normal(n),80,700);b=fl(rng.standard_normal(n),400,2400);x=a/a.std()*sw+.22*b/b.std()*s2*sw;k=rd(im+'impactWood_heavy_004.mp3');k=trim(fl(pit(k,.5),50,700));
for q in(3.1,11.4,17.9):i=int(q*SR);x[i:i+len(k)]+=k/np.abs(k).max()*.9
out('sea',loop(x,2.),.45,72)
n=int(16*SR);x=np.zeros(n)
for v in range(4):
    f=[3650,4120,4480,3900][v];per=[.52,.61,.47,.7][v];T=rng.uniform(0,.5);am=[.5,.3,.22,.35][v]
    while T<16:
        for j in range(3):
            i=int((T+j*.042)*SR);L=int(.032*SR)
            if i+L<n:u=np.arange(L)/SR;x[i:i+L]+=am*np.sin(2*np.pi*f*u*(1+.004*np.sin(60*u)))*np.hanning(L)
        T+=per*rng.uniform(.93,1.1)+(rng.uniform(.6,2) if rng.random()<.07 else 0)
b=fl(rng.standard_normal(n),200,900);out('crickets',loop(fl(x,2000,5200)+.1*b/b.std(),1.),.28,72)
c=trim(rd(og+'clock_tick-4.mp3'));c=fl(c,300,5000)[:int(.03*SR)];n=int(8*SR);x=np.zeros(n+SR);d=SR//16
for i in range(0,n,d):x[i:i+len(c)]+=c*(1 if (i//d)%4==0 else .55)*rng.uniform(.85,1.1)
h=fl(rng.standard_normal(len(x)),90,500);x=x/np.abs(x).max()+.05*h/h.std();out('film',x[:n],.3,72)
