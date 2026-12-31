import sys,json,os,subprocess;sys.path.insert(0,'/tmp/tts')
from tts import *
import numpy as np
# speaker, speed, pitch factor, extra filter
C={'elder':(21,.97,.92,''),'smith':(11,1.08,.95,''),'merchant':(28,1.12,1,''),'herb':(3,1.08,1.05,''),'mentor':(26,1.06,.95,''),'fisher':(27,1.0,.9,''),'widow':(6,.86,1,'aecho=0.8:0.6:90|160:0.22|0.14,'),'narrator':(24,.84,.95,'aecho=0.8:0.7:120:0.15,'),'heroM':(16,1.0,1,''),'heroF':(9,1.0,1,''),'laho':(17,.8,.8,'aecho=0.8:0.75:80:0.25,')}
say=lambda x:' '.join(w if w in('OK',) else (w.lower() if w.isupper() and len(w)>2 else w) for w in x.replace("'again'",'again').replace("'Baltog","Baltog").replace("guy.'","guy.").split())
t=mk();L=json.load(open('/tmp/tts/lines.json'));out='/tmp/tts/voice';os.makedirs(out,exist_ok=True);tot=0
for l in L:
    if len(sys.argv)>1 and l['w'] not in sys.argv[1:]:continue
    f=f"{out}/{l['f']}.mp3"
    sid,sp,pf,ex=C[l['w']]
    g=t.generate(say(l['t']),sid=sid,speed=sp/pf);x=np.array(g.samples);sf.write('/tmp/tts/x.wav',x,24000)
    fl=f"{ex}asetrate={int(24000*pf)},aresample=24000," if pf!=1 else ex
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/tts/x.wav','-af',f"silenceremove=start_periods=1:start_threshold=-45dB,{fl}highpass=f=70,loudnorm=I=-18:TP=-2",'-ar','24000','-ac','1','-b:a','48k',f],check=True);tot+=len(x)/24000
print(len(L),'clips',round(tot),'s')
