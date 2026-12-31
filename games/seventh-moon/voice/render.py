import sys,json,os,subprocess;sys.path.insert(0,'/tmp/tts')
from tts import *
import numpy as np
# speaker, speed, pitch factor, extra filter
C={'elder':(21,.86,.92,''),'smith':(11,.95,.95,''),'merchant':(28,1.02,1,''),'herb':(3,1.0,1.04,''),'mentor':(26,.96,.95,''),'fisher':(27,.92,.9,''),'widow':(6,.86,1,'aecho=0.8:0.6:90|160:0.22|0.14,'),'narrator':(24,.84,.95,'aecho=0.8:0.7:120:0.15,'),'heroM':(16,1.0,1,''),'heroF':(9,1.0,1,''),'laho':(17,.8,.8,'aecho=0.8:0.75:80:0.25,')}
t=mk();L=json.load(open('/tmp/tts/lines.json'));out='/tmp/tts/voice';os.makedirs(out,exist_ok=True);tot=0
for l in L:
    if len(sys.argv)>1 and l['w'] not in sys.argv[1:]:continue
    f=f"{out}/{l['f']}.mp3"
    sid,sp,pf,ex=C[l['w']]
    g=t.generate(l['t'],sid=sid,speed=sp/pf);x=np.array(g.samples);sf.write('/tmp/tts/x.wav',x,24000)
    fl=f"{ex}asetrate={int(24000*pf)},aresample=24000," if pf!=1 else ex
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/tts/x.wav','-af',f"silenceremove=start_periods=1:start_threshold=-45dB,{fl}highpass=f=70,loudnorm=I=-18:TP=-2",'-ar','24000','-ac','1','-b:a','48k',f],check=True);tot+=len(x)/24000
print(len(L),'clips',round(tot),'s')
