# Masters the generated recordings and packs them: trims the lead-in, evens out loudness, fades tails, mono 88k, grouped by who needs them.
import subprocess as sp,numpy as np,json,os,glob,sys
from scipy.signal import butter,sosfilt
S=sys.argv[1] if len(sys.argv)>1 else'/tmp/snd/out';O='/home/claude/work/game/assets';SR=44100
def dec(f,ch=1):return np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f,'-ac',str(ch),'-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,ch).astype(float)
JOB=dict(warrior='cleave rush bulwark split eclipse',wizard='lance bloom chain blink star',shaman='well thread ward reeds tide',berserker='harvest heave fall blood amok',marksman='rain snare mark vault moonfall',assassin='fan veil cut venom hundred',spiritbinder='raise soulchain order lastorder legion',hexer='swarm rot doll omen plague')
ZN={'z1':['m_husk','m_croc','m_horse','m_small','m_roar','amb1'],'z2':['m_croc','m_bat','m_fish','m_small','m_roar','splash','amb2'],'z3':['m_bull','m_goat','m_dragon','m_husk','m_small','m_roar','fireball','lava','amb3']}
fl={os.path.basename(f)[:-4]:f for f in glob.glob(S+'/*.mp3')};mus=[k for k in fl if k in('m_title','m_z1','m_z2','m_z3','m_fight1','m_fight2','m_boss1','m_boss2')]
base=lambda k:k.split('.')[0]
pack={j:['s_'+s for s in v.split()] for j,v in JOB.items()};pack.update(ZN);used={b for v in pack.values() for b in v};pack['core']=sorted({base(k) for k in fl if k not in mus and base(k) not in used})
TGT={'hit':-15,'slash':-20,'dagger':-20,'axe':-18,'heavy':-17,'crit':-13,'kill':-14,'boom':-12,'quake':-12,'ultgo':-11,'ultup':-16,'level':-15,'amb1':-30,'amb2':-30,'amb3':-30,'lava':-26,'warn':-20,'rare':-18,'bowpull':-24,'arrowhit':-18,'bowshot':-17,'hurt':-16,'dodge':-22}
def proc(k):
    x=dec(fl[k])[:,0];b=base(k);amb=b.startswith('amb')
    x=sosfilt(butter(2,28,'hp',fs=SR,output='sos'),x);pk=np.abs(x).max()+1e-9
    if not amb:
        h=np.abs(x)>pk*.03;i=max(0,np.argmax(h)-int(.004*SR));j=len(x)-np.argmax((np.abs(x)>pk*.006)[::-1]);x=x[i:j].copy()
        n=min(len(x)//3,int(.16*SR));x[-n:]*=np.cos(np.linspace(0,np.pi/2,n))**2;m=int(.003*SR);x[:m]*=np.linspace(0,1,m)
    w=int(.12*SR);e=np.convolve(x**2,np.ones(w)/w,'same')if len(x)>w else x**2;L=10*np.log10(e.max()+1e-12);g=10**((TGT.get(b,-14 if b.startswith('s_')else -16)-L)/20);x=x*g
    th=.72;a=np.abs(x);x=np.where(a>th,np.sign(x)*(th+(1-th)*np.tanh((a-th)/(1-th))),x)*.97
    t=np.argmax(np.convolve(x**2,np.ones(900)/900,'same'))/SR
    r=sp.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','80k','-f','mp3','-'],input=x.astype(np.float32).tobytes(),capture_output=True).stdout
    return r,len(x)/SR,t
ix={};C={}
for p,bs in pack.items():
    buf=b'';ix[p]={}
    for b in bs:
        for k in sorted(k for k in fl if base(k)==b and k not in mus):
            if k not in C:C[k]=proc(k)
            r,d,t=C[k];ix[p].setdefault(b,[]).append([len(buf),len(r),round(t,2)]);buf+=r
    open(f'{O}/snd/{p}.bin','wb').write(buf);print(p,len(buf)//1024,'KB',{b:[(round(C[k][1],2),round(C[k][2],2)) for k in C if base(k)==b] for b in bs})
json.dump(ix,open(O+'/snd/index.json','w'),separators=(',',':'))
for k in mus:
    sp.run(['ffmpeg','-v','error','-y','-i',fl[k],'-af','loudnorm=I=-19:TP=-2:LRA=9','-ar','44100','-b:a','112k',f'{O}/mus/{k[2:]}.mp3']);print(k,os.path.getsize(f'{O}/mus/{k[2:]}.mp3')//1024,'KB')
