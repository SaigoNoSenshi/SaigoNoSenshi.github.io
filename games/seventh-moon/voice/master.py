# trims silence, evens loudness, encodes for the web, then checks each clip by speech recognition
import json,subprocess,glob,re,difflib,os,soundfile as sf,sherpa_onnx
from concurrent.futures import ThreadPoolExecutor as P
L=json.load(open('/tmp/req.json'))['lines'];os.makedirs('/tmp/vo/web',exist_ok=True)
import numpy as np
def m(l):
    o=f"/tmp/vo/web/{l['f']}.mp3";w=f"/tmp/vo/{l['f']}.wav"
    if not(os.path.exists(o) and os.path.getsize(o)>2000 and l['f']!='1gcr7s6' and l['w']!='drag'):
        x=np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',f"/tmp/vo/out/{l['f']}.mp3",'-ac','1','-ar','44100','-f','f32le','-'],capture_output=True,timeout=30).stdout,np.float32);h=np.abs(x)>.004;a=max(0,int(np.argmax(h))-1300);b=min(len(x),len(x)-int(np.argmax(h[::-1]))+5300);x=x[a:b].copy()
        if l['w']=='drag':# seven mouths, one sentence: lower, higher and late copies of the same voice
            n=len(x)+44100;y=np.zeros(n)
            for r,d,g in((.93,0,1),(.72,.018,.42),(1.12,.03,.14),(.86,.045,.2)):
                L=int(len(x)/r);q=np.interp(np.arange(L)*r,np.arange(len(x)),x);k=int(d*44100);q=q[:n-k];y[k:k+len(q)]+=q*g
            x=np.tanh(y*1.1).astype(np.float32)
        subprocess.run(['ffmpeg','-nostdin','-y','-v','error','-f','f32le','-ar','44100','-ac','1','-i','-','-af','loudnorm=I=-18:TP=-1.5:LRA=11','-ar','44100','-ac','1','-b:a','64k',o],input=x.tobytes(),check=True,timeout=60)
    subprocess.run(['ffmpeg','-nostdin','-y','-v','error','-i',o,'-ar','16000','-ac','1',w],check=True,timeout=30)
list(P(4).map(m,L))
d='/tmp/tts/sherpa-onnx-whisper-base.en/';g=lambda p:glob.glob(d+p)[0]
r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=g('*encoder.int8.onnx'),decoder=g('*decoder.int8.onnx'),tokens=g('*tokens.txt'),num_threads=4)
n=lambda s:re.sub(r"[^a-z ]","",re.sub(r'\[[^\]]*\]','',s).lower()).split();bad=[];D={}
for l in L:
    x,s=sf.read(f"/tmp/vo/{l['f']}.wav",dtype='float32');st=r.create_stream();st.accept_waveform(s,x);r.decode_stream(st);h=st.result.text;a=difflib.SequenceMatcher(None,n(l['t']),n(h)).ratio();D[l['f']]=round(len(x)/s,2)
    w=len(n(l['t']))/max(.1,len(x)/s)
    if a<.72 or w>5.2 or w<1.1:bad.append((round(a,2),round(w,1),round(len(x)/s,1),l['w'],l['t'][:90],h.strip()[:90]))
json.dump(D,open('/tmp/vo/dur.json','w'));print(len(L),'checked',len(bad),'flagged');[print(*b,sep=' | ') for b in sorted(bad)]
