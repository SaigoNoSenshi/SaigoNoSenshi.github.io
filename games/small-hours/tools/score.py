# Renders the score from recorded instrument samples. Usage: score.py <node_modules dir> <out dir>
import numpy as np, soundfile as sf, glob, os, re, sys, subprocess
from scipy.signal import fftconvolve, butter, sosfilt
SR=44100; NM,OUT=sys.argv[1],sys.argv[2]; os.makedirs(OUT,exist_ok=True); rng=np.random.default_rng(3)
N={'C':0,'Cs':1,'D':2,'Ds':3,'E':4,'F':5,'Fs':6,'G':7,'Gs':8,'A':9,'As':10,'B':11,'Db':1,'Eb':3,'Gb':6,'Ab':8,'Bb':10}
def m(n):
    if isinstance(n,(int,float)):return n
    a=re.match(r'([A-G][sb]?)(\d)',n);return 12*(int(a[2])+1)+N[a[1]]
class Ins:
    def __init__(s,k,gain=1.,atk=.004,rel=.25):
        s.g=gain;s.a=atk;s.r=rel;s.S={}
        for f in glob.glob(f'{NM}/tonejs-instrument-{k}-mp3/*.mp3'):
            b=os.path.basename(f)[:-4]
            if not re.fullmatch(r'[A-G]s?\d',b):continue
            x,r=sf.read(f);x=x.mean(1) if x.ndim>1 else x
            if r!=SR:x=np.interp(np.arange(0,len(x),r/SR),np.arange(len(x)),x)
            i=np.argmax(np.abs(x)>.02*np.abs(x).max());x=x[max(0,i-60):];
            # true pitch of the recording, so a mistuned sample is corrected
            w=x[int(.15*SR):int(.15*SR)+32768];f0=440*2**((m(b)-69)/12);tune=0
            if len(w)>8000:
                sp=np.abs(np.fft.rfft(w*np.hanning(len(w)),1<<18));fr=np.arange(len(sp))*SR/(1<<18);best=[];
                for h in(1,2,3):
                    q=(fr>f0*h*.965)&(fr<f0*h*1.035);p=fr[q][np.argmax(sp[q])];best.append((sp[q].max(),12*np.log2(p/(f0*h))))
                tune=max(best)[1]
            s.S[m(b)]=(x/np.sqrt((x[:SR]**2).mean()+1e-9)*.1,tune)
        s.S={q:w for q,w in s.S.items() if abs(w[1])<.35};s.k=sorted(s.S)
    def note(s,p,d,v=1.):
        k=min(s.k,key=lambda q:abs(q-p)+(.3 if q>p else 0));x,tn=s.S[k];r=2**((p-k-tn)/12);n=int(min((d+s.r)*SR,(len(x)-2)/r));t=np.arange(n)*r;i=t.astype(int);f=t-i;y=x[i]*(1-f)+x[i+1]*f
        e=np.ones(n);a=int(s.a*SR);e[:a]=np.linspace(0,1,a) if a<n else 1;R=min(int(s.r*SR),n);e[-R:]*=np.cos(np.linspace(0,np.pi/2,R))**2;return y*e*s.g*v
G=Ins('guitar-nylon',1.0,rel=.5);V=Ins('cello',.85,.07,.35);B=Ins('contrabass',1.15,.01,.25);C=Ins('clarinet',.62,.04,.22);P=Ins('piano',.95,rel=.45)
def ir(t=2.2,br=3800):
    n=int(t*SR);x=rng.standard_normal((n,2))*np.exp(-np.arange(n)/SR*6.9/t)[:,None];x=sosfilt(butter(2,br,'low',fs=SR,output='sos'),x,axis=0);x=sosfilt(butter(2,180,'high',fs=SR,output='sos'),x,axis=0);x[:int(.012*SR)]=0;return x/np.sqrt((x**2).sum(0))
IR=ir()
class Mix:
    def __init__(s,sec):s.n=int((sec+5)*SR);s.L=sec;s.d=np.zeros((s.n,2));s.w=np.zeros((s.n,2))
    def add(s,I,t,p,d,v=1.,pan=0.,wet=.3,hum=.012):
        t=max(0,t+rng.normal(0,hum));v*=1+rng.normal(0,.05);y=I.note(m(p),d,v);i=int(t*SR);y=y[:s.n-i];a=(pan+1)*np.pi/4;st=np.stack([y*np.cos(a),y*np.sin(a)],1);s.d[i:i+len(y)]+=st;s.w[i:i+len(y)]+=st*wet
    def brush(s,t,d,v,lo=2500,hi=7000):
        n=int(d*SR);x=sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),rng.standard_normal(n))*np.sin(np.linspace(0,np.pi,n))**1.5*v;i=int(max(0,t)*SR);s.d[i:i+n]+=np.stack([x*.8,x],1)[:s.n-i]
    def out(s,name,lufs=-20.,br=96):
        wet=np.stack([fftconvolve(s.w[:,c],IR[:,c])[:s.n] for c in(0,1)],1);x=s.d+wet*1.5;x=sosfilt(butter(2,38,'high',fs=SR,output='sos'),x,axis=0);r=np.sqrt((x[:int(s.L*SR)]**2).mean());x*=10**(lufs/20)/r;x=np.tanh(x*1.05)/1.05;pk=np.abs(x).max();e=int((s.L+4)*SR);x=x[:e];x[-SR:]*=np.linspace(1,0,SR)[:,None]
        f=f'/tmp/{name}.wav';sf.write(f,x,SR);subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-b:a',f'{br}k','-ar','44100',f'{OUT}/{name}.mp3'],check=True);print(name,round(s.L,2),'peak',round(pk,2),os.path.getsize(f'{OUT}/{name}.mp3')//1024,'KB');LOOP[name]=round(s.L,3)
LOOP={}
# --- "Bago Mag-umaga" (Before Morning): minor verse, major refrain, as a kundiman should
MA=[('D5',1.5),('Cs5',.5),('D5',1),('A4',3),('G4',1),('A4',1),('Bb4',1),('D5',2),('Bb4',1),('A4',1.5),('G4',.5),('E4',1),('Cs5',3),('D5',1),('F5',1),('E5',1),('D5',3),('C5',1.5),('Bb4',.5),('C5',1),('A4',2),('Fs4',1),('G4',1),('Bb4',1),('D5',1),('G5',3),('F5',1.5),('E5',.5),('D5',1),('Cs5',1),('E5',1),('A4',1),('D5',3),(0,1),('A4',1),('B4',1)]
MB=[('Fs5',2),('E5',1),('D5',2),('A4',1),('G5',1.5),('Fs5',.5),('E5',1),('Cs5',3),('E5',1),('Fs5',1),('G5',1),('B5',2),('A5',1),('Fs5',3),(0,1),('A5',1),('Fs5',1),('C5',1),('Fs5',1),('A5',1),('B5',2),('G5',1),('Bb5',2),('G5',1),('A5',2),('Fs5',1),('Ds5',1),('Fs5',1),('A5',1),('G5',2),('E5',1),('Cs5',1),('E5',1),('G5',1),('D5',3)]
CH={'Dm':('D2',['A3','D4','F4']),'Gm':('G2',['Bb3','D4','G4']),'A7':('A2',['G3','Cs4','E4']),'D7':('D2',['A3','C4','Fs4']),'D':('D2',['A3','D4','Fs4']),'G':('G2',['B3','D4','G4']),'B7':('B2',['A3','Ds4','Fs4']),'Em':('E2',['B3','E4','G4']),'Da':('A2',['A3','D4','Fs4']),'Bb':('Bb2',['F3','Bb3','D4'])}
HA='Dm Dm Gm Gm A7 A7 Dm Dm D7 D7 Gm Gm Dm A7 Dm A7'.split();HB='D D A7 A7 A7 A7 D D D7 G Gm Da B7 Em A7 D'.split()
def wal(M,t,ch,q,I=G,v=.8,pan=-.25,arp=False,wet=.3):
    for i,c in enumerate(ch):
        b,u=CH[c];T=t+i*3*q;M.add(I,T,b,2.6*q,v*1.05,pan,wet)
        if arp:
            for j,n in enumerate([u[0],u[1],u[2],u[1],u[0]]):M.add(I,T+(j+1)*q/2,n,1.2*q,v*(.62+.08*(j==2)),pan,wet)
        else:
            for k in(1,2):
                for j,n in enumerate(u):M.add(I,T+k*q+j*.014,n,.85*q,v*(.55 if k==1 else .48),pan,wet,.004)
def mel(M,t,ml,q,I,v,tr=0,pan=.15,leg=1.03,wet=.38):
    for n,d in ml:
        if n:
            dv=v*(1+.1*((m(n)-69)/12));M.add(I,t,m(n)+tr,d*q*leg,dv,pan,wet,.014)
        t+=d*q
def title():
    q=.72;M=Mix(4*3*q+96*q);wal(M,0,['Dm','Dm','Gm','A7'],q,arp=True,v=.75);t=12*q;wal(M,t,HA,q);mel(M,t,MA,q,V,.9,-12);t+=48*q;wal(M,t,HB,q);mel(M,t,MB,q,V,.95,-12)
    for i in(8,9,10,11,12):b=CH[HB[i]][1];M.add(C,t+i*3*q,m(b[2])+12,2.9*q,.3,.4,.5)
    M.out('title',-19)
def song():
    q=.86;M=Mix(51*q);t=3*q
    for i,c in enumerate(HA):
        b,u=CH[c];M.add(P,t+i*3*q,b,2.8*q,.5,-.2,.45)
        for j in(1,2):
            for n in u[:2]:M.add(P,t+(i*3+j)*q,n,.9*q,.3,-.1,.45)
    mel(M,t,MA,q,P,.75,0,.1,1.05,.5);M.out('song',-20)
def home():
    q=.88;M=Mix(99*q);t=0;wal(M,t,['Dm'],q,arp=True,v=.55);t=3*q;wal(M,t,HA,q,arp=True,v=.55);mel(M,t,MA,q,G,1.0,0,.1,1.3);t+=48*q;wal(M,t,HB,q,arp=True,v=.55);mel(M,t,MB,q,G,1.0,0,.1,1.3);M.out('home',-21)
def ending():
    q=.78;M=Mix(6*q+96*q+12*q);t=0;wal(M,t,['D','A7'],q,arp=True,v=.7);t=6*q;wal(M,t,HB,q,arp=True,v=.7);mel(M,t,MB,q,C,.8,-12 if 0 else 0,.25);t+=48*q;wal(M,t,HB,q,arp=True,v=.75);mel(M,t,MB,q,V,1.0,-12,.1);mel(M,t,[(n,d) for n,d in MB],q,P,.35,12 if 0 else 0,.3)
    for i,c in enumerate(HB):M.add(B,t+i*3*q,m(CH[c][0]),2.8*q,.5,0,.2)
    t+=48*q;wal(M,t,['G','Gm','D','D'],q,arp=True,v=.55);M.add(V,t,'B3',5.6*q,.6,.1,.5);M.add(V,t+6*q,'A3',6*q,.5,.1,.5);M.out('ending',-19)
def desk():
    q=.8;ch='Dm Bb Gm A7 Dm Gm Em A7'.split();M=Mix(len(ch)*2*3*q);wal(M,0,ch*2,q,arp=True,v=.7)
    for b,ml in((6,MA[:4]),(21,MA[9:12]),(33,MA[5:9]),(42,[('F4',1.5),('E4',.5),('D4',2)])):mel(M,b*q,ml,q,C,.42,-12 if 0 else 0,.35,1.03,.55)
    M.out('desk',-22)
J={'Dm6':['D2','F3','B3','D4','A4'],'Bb7':['Bb1','Ab3','D4','F4','C5'],'E0':['E2','G3','Bb3','D4','A4'],'A7b':['A1','G3','Cs4','F4','Bb4'],'Gm9':['G2','F3','Bb3','D4','A4'],'Fmaj':['F2','E3','A3','C4','G4'],'Am9':['A1','G3','C4','E4','B4'],'E7':['E2','Gs3','D4','F4','B4'],'Dm9':['D2','F3','C4','E4','A4']}
def noir(name,ch,q,bass=True,br=True,cl=(),gv=.55,lv=-22,sw=.62):
    M=Mix(len(ch)*4*q);W=[0,7,9,6]
    for i,c in enumerate(ch):
        T=i*4*q;r=m(J[c][0]);nx=m(J[ch[(i+1)%len(ch)]][0])
        if bass:
            M.add(B,T,r+(12 if r<33 else 0),1.7*q,.9,0,.15);M.add(B,T+2*q,r+(12 if r<33 else 0)+7,1.2*q,.65,0,.15);M.add(B,T+(3+sw)*q,nx+(12 if nx<33 else 0)+(1 if i%2 else -1),.32*q,.5,0,.15)
        for j,n in enumerate(J[c][1:]):M.add(G,T+q+j*.03,n,2.2*q,gv*(.9-.1*j),-.3,.4,.005)
        if i%2:
            for j,n in enumerate(J[c][2:4]):M.add(G,T+(3+sw)*q+j*.02,n,.5*q,gv*.6,-.3,.4,.005)
        if br:
            for k in range(4):M.brush(T+k*q,.5*q,.0075 if k%2==0 else .012);
            for k in(1,3):M.brush(T+(k+sw)*q,.16*q,.008,3500,8500)
    for b,ml,I,tr,v in cl:mel(M,b*q,ml,q,I,v,tr,.3,1.02,.5)
    M.out(name,lv)
f1=[('A4',.62),('D5',1.4),('Cs5',.5),('C5',.5),('B4',2.6)];f2=[('F5',1),('E5',.62),('D5',.38),('Bb4',1),('A4',2.8)];f3=[('A4',.62),('Bb4',.38),('D5',1),('G4',.62),('E4',2.6)];f4=[('Cs5',1),('D5',.62),('E5',.38),('F5',1.5),('E5',.5),('A4',3)]
title();song();home();ending();desk()
noir('case','Dm6 Dm6 Bb7 Bb7 E0 A7b Dm6 A7b Gm9 Gm9 Dm6 Dm6 E0 A7b Dm6 A7b'.split(),.79,cl=[(9,f1,C,0,.42),(25,f3,C,0,.38),(33.4,f2,C,0,.45),(48,f4,C,0,.42)])
noir('talk','Dm6 Dm6 Gm9 Gm9 E0 A7b Dm6 A7b'.split(),.88,br=False,gv=.42,lv=-24,cl=[(17,f3,C,-12,.28)])
def storm():
    q=.66;ch='Dm9 Dm9 Bb7 Bb7 Gm9 Gm9 E0 A7b Dm9 Dm9 Fmaj Fmaj Gm9 E0 A7b A7b'.split();M=Mix(len(ch)*4*q)
    for i,c in enumerate(ch):
        T=i*4*q;u=J[c];o=[1,2,3,4,3,2,3,2]
        for j,k in enumerate(o):M.add(G,T+j*q/2,u[k],.9*q,.5*(1.1 if j%4==0 else .8),-.25,.45)
        r=m(u[0]);M.add(V,T,r+(12 if r<36 else 0),4.1*q,.55,.2,.5)
        if i%2==0:M.add(P,T,max(26,r),4*q,.5,0,.6);M.add(P,T,max(26,r)+12,4*q,.35,0,.6)
    for b,ml in((8,MA[:4]),(24,MA[7:12]),(44,MA[26:30])):mel(M,b*q,[(n,d*1.33) for n,d in ml],q,V,.6,-12,.15,1.05,.6)
    M.out('storm',-21)
def sea():
    q=.62;ch='Am9 Am9 Fmaj Fmaj Dm9 Dm9 E7 E7 Am9 Am9 Fmaj Fmaj Dm9 E7 Am9 Am9'.split();M=Mix(len(ch)*6*q/1.5)
    e=q/1.5
    for i,c in enumerate(ch):
        T=i*6*e;u=J[c];r=m(u[0]);M.add(B,T,r+(12 if r<33 else 0),5*e,.55,0,.2)
        for j,k in enumerate([1,2,3,4,3,2]):M.add(G,T+j*e,u[k],1.9*e,.5*(1.1 if j%3==0 else .75),-.3,.5)
    for b,ml in((12,[('E5',3),('D5',1),('C5',2),('B4',6)]),(36,[('C5',3),('B4',1),('A4',2),('Gs4',6)]),(60,[('E5',2),('G5',2),('E5',2),('A4',6)]),(84,[('C5',2),('B4',1),('A4',5)])):mel(M,b*e,ml,e,C,.42,0,.35,1.04,.65)
    M.out('sea',-22)
def reveal():
    q=.74;ch='Dm9 Dm9 Bb7 Bb7 Gm9 Gm9 E0 A7b'.split()*2;M=Mix(len(ch)*4*q)
    for i,c in enumerate(ch):
        T=i*4*q;u=J[c];r=m(u[0])
        for j in range(8):M.add(P,T+j*q/2,u[1+(j%2)],.5*q,.26+.01*i,-.15,.45)
        M.add(P,T,max(26,r),3.8*q,.55,0,.5);M.add(V,T,r+(12 if r<36 else 0),4.1*q,.5+.015*i,.15,.5)
        if i>=8:M.add(G,T,u[3],3*q,.5,-.3,.4)
    for b,ml in((8,MA[:4]),(24,MA[7:12]),(36,MA[12:16]),(48,MA[26:33])):mel(M,b*q,[(n,d*1.33) for n,d in ml],q,V,.75,-12,.2,1.05,.55)
    M.out('reveal',-20)
storm();sea();reveal()
# short stings
def sting(n,ev,L,lv=-20):
    M=Mix(L);[M.add(*e) for e in ev];M.out(n,lv,112)
sting('find',[(G,0,'D5',1.6,.8,0,.5),(G,.09,'A5',1.8,.7,0,.5)],1.4);sting('solved',[(G,0,'D3',3,.8,0,.5),(G,.07,'A3',3,.7,0,.5),(G,.14,'D4',3,.7,0,.5),(G,.21,'Fs4',3,.8,0,.5),(G,.3,'D5',3,.8,0,.5),(V,.1,'D3',3,.6,0,.6),(V,.1,'A3',3,.5,0,.6)],3.2);sting('break',[(V,0,'D2',1.3,1.,0,.6),(V,0,'Ab2',1.3,.8,0,.6),(P,0,'D2',2,.9,0,.6),(P,.0,'Cs3',2,.5,0,.6)],1.8,-17);sting('hello',[(B,0,'D2',.9,.9,0,.3),(G,.28,'F4',1,.5,0,.4),(G,.3,'B4',1,.5,0,.4)],1.4,-24)
import json;print(json.dumps(LOOP));json.dump(LOOP,open(OUT+'/loops.json','w'))
