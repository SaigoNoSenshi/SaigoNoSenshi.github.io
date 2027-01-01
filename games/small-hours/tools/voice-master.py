# Trims, levels and encodes recorded lines, writes lip tracks, then checks each clip with speech recognition.
# voice-master.py <request.json> <clips dir> <assets/voice dir>
import json,subprocess,glob,re,difflib,os,sys,numpy as np,soundfile as sf
from concurrent.futures import ThreadPoolExecutor as P
RQ,IN,OUT=sys.argv[1:4];L=json.load(open(RQ))['lines'];os.makedirs(OUT,exist_ok=True);tr=OUT+'/lips.json';T=json.load(open(tr)) if os.path.exists(tr) else {}
def m(l):
    f="silenceremove=start_periods=1:start_threshold=-46dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-46dB:start_silence=0.15,areverse,highpass=f=70,loudnorm=I=-17:TP=-1.5:LRA=11";o=f"{OUT}/{l['f']}.mp3"
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f"{IN}/{l['f']}.mp3",'-af',f,'-ar','44100','-ac','1','-b:a','64k',o],check=True);subprocess.run(['ffmpeg','-y','-loglevel','error','-i',o,'-ar','16000','-ac','1',f"/tmp/vo/{l['f']}.wav"],check=True)
list(P(4).map(m,L))
import sherpa_onnx
d='/tmp/tts/sherpa-onnx-whisper-base.en/';g=lambda p:glob.glob(d+p)[0]
r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=g('*encoder.int8.onnx'),decoder=g('*decoder.int8.onnx'),tokens=g('*tokens.txt'),num_threads=2);n=lambda s:re.sub(r"[^a-z ]","",re.sub(r'\[[^\]]*\]','',s).lower()).split();bad=[]
for l in L:
    x,s=sf.read(f"/tmp/vo/{l['f']}.wav",dtype='float32');h=s//20;e=np.array([np.sqrt((x[i:i+h]**2).mean()) for i in range(0,len(x),h)]);hi=np.percentile(e,92)+1e-6;e=np.clip((e/hi-.12)/.88,0,1);T[l['f']]=''.join('0123456789abcdef'[int(v*15)] for v in e)
    st=r.create_stream();st.accept_waveform(s,x);r.decode_stream(st);t=st.result.text;a=difflib.SequenceMatcher(None,n(l['t']),n(t)).ratio();w=len(n(l['t']))/max(.1,len(x)/s)
    if a<.75 or w>4.8 or w<1.1:bad.append((round(a,2),round(w,1),round(len(x)/s,1),l['w'],re.sub(r'^\[[^\]]*\] ','',l['t'])[:110],t.strip()[:110]))
json.dump(T,open(tr,'w'),separators=(',',':'));print(len(L),'checked,',len(bad),'flagged,',round(sum(len(v) for v in T.values())/20),'seconds');[print(*b,sep=' | ') for b in sorted(bad)]
