# Masters the spoken lines: silence off both ends, equal loudness, a little room; the great cries get a wide echo. python3 voicemaster.py <folder with raw mp3>
import sys,subprocess,json,os,numpy as np
from scipy.signal import fftconvolve,butter,sosfilt
src=sys.argv[1];out='moon/voice/';SR=44100
lines=json.loads(subprocess.run(['node','--input-type=module','-e',"import('/home/claude/creator/moon/cast.js').then(m=>{const o={};for(const k in m.CAST){const h=m.CAST[k],a=(f,t)=>o[k+'-'+f]=m.clean(t);for(const f of['pick','low','win','idle','cry'])h[f].forEach((t,i)=>a(f+i,t));a('boss0',h.boss);for(const j in h.jobs)a('job-'+j,h.jobs[j]);for(const j in h.ult)a('ult-'+j,h.ult[j])}console.log(JSON.stringify(o))})"],capture_output=True,text=True).stdout)
for f in os.listdir(out): os.remove(out+f)
rng=np.random.default_rng(7)
def ir(sec,low):
    n=int(SR*sec);t=np.arange(n)/SR;x=rng.standard_normal(n)*np.exp(-6.9*t/sec);x=sosfilt(butter(2,[180,low],'band',fs=SR,output='sos'),x);x[:int(.012*SR)]*=.2;return x/np.sqrt((x**2).sum())
ROOM,HALL=ir(.55,5200),ir(2.3,4200);rep=[]
for f,t in lines.items():
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{src}/{f}.mp3','-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout,np.float32).astype(float)
    w=441;e=np.array([np.sqrt((x[i:i+w]**2).mean()) for i in range(0,len(x)-w,w)]);on=np.where(e>max(.006,e.max()*.035))[0];a=max(0,on[0]*w-int(.03*SR));b=min(len(x),on[-1]*w+int(.16*SR));x=x[a:b].copy();raw=len(x)/SR
    x=sosfilt(butter(2,70,'high',fs=SR,output='sos'),x)
    who=f.split('-')[0]
    if who in('agila','datu','lapu'): x=x+.35*sosfilt(butter(2,[75,170],'band',fs=SR,output='sos'),x)
    x=x+.22*sosfilt(butter(1,3200,'high',fs=SR,output='sos'),x)
    ult='-ult-' in f;wet,h=(.34,HALL) if ult else (.10,ROOM);tail=int((1.5 if ult else .3)*SR);y=np.concatenate([x,np.zeros(tail)]);r=fftconvolve(y,h)[:len(y)];g=np.sqrt((x**2).mean());r*=g/np.sqrt((r[:len(x)]**2).mean()+1e-9);y=y+wet*r
    if who=='alunsina': d=int(.021*SR);z=np.zeros_like(y);z[d:]=y[:-d];y=y+.30*z
    act=np.sqrt(np.mean(np.sort(np.abs(y))[-len(y)//3:]**2));y*=(.26 if ult or '-cry' in f else .22)/act;y=np.tanh(y*1.15)/1.05;y[-int(.05*SR):]*=np.linspace(1,0,int(.05*SR))
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','72k',f'{out}{f}.mp3'],input=y.astype(np.float32).tobytes());rep.append((raw/max(1,len(t)),raw,f,t))
json.dump(lines,open(out+'lines.json','w'),ensure_ascii=False)
rep.sort();print('fastest',[(round(a,3),round(b,1),f) for a,b,f,_ in rep[:5]]);print('slowest',[(round(a,2),round(b,1),f,t[:20]) for a,b,f,t in rep[-14:]])
