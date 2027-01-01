# trims silence, evens loudness, encodes for the web, then checks each clip by speech recognition
import json,subprocess,glob,re,difflib,os,soundfile as sf,sherpa_onnx
from concurrent.futures import ThreadPoolExecutor as P
L=json.load(open('/tmp/req.json'))['lines'];os.makedirs('/tmp/vo/web',exist_ok=True)
def m(l):
    i=f"/tmp/vo/out/{l['f']}.mp3";f="silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.12,areverse,loudnorm=I=-18:TP=-1.5:LRA=11"
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',i,'-af',f,'-ar','44100','-ac','1','-b:a','64k',f"/tmp/vo/web/{l['f']}.mp3"],check=True);subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f"/tmp/vo/web/{l['f']}.mp3",'-ar','16000','-ac','1',f"/tmp/vo/{l['f']}.wav"],check=True)
list(P(4).map(m,L))
d='/tmp/tts/sherpa-onnx-whisper-base.en/';g=lambda p:glob.glob(d+p)[0]
r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=g('*encoder.int8.onnx'),decoder=g('*decoder.int8.onnx'),tokens=g('*tokens.txt'),num_threads=4)
n=lambda s:re.sub(r"[^a-z ]","",re.sub(r'\[[^\]]*\]','',s).lower()).split();bad=[];D={}
for l in L:
    x,s=sf.read(f"/tmp/vo/{l['f']}.wav",dtype='float32');st=r.create_stream();st.accept_waveform(s,x);r.decode_stream(st);h=st.result.text;a=difflib.SequenceMatcher(None,n(l['t']),n(h)).ratio();D[l['f']]=round(len(x)/s,2)
    w=len(n(l['t']))/max(.1,len(x)/s)
    if a<.72 or w>5.2 or w<1.1:bad.append((round(a,2),round(w,1),round(len(x)/s,1),l['w'],l['t'][:90],h.strip()[:90]))
json.dump(D,open('/tmp/vo/dur.json','w'));print(len(L),'checked',len(bad),'flagged');[print(*b,sep=' | ') for b in sorted(bad)]
