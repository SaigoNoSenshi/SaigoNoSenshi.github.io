import subprocess,glob,json,os
S={'grass':('footstep_grass',5,-22),'stone':('footstep_concrete',5,-26),'dirt':('footstep_snow',5,-25),'wood':('footstep_wood',5,-26),'soft':('footstep_carpet',5,-24),'punch':('impactPunch_heavy',5,-15),'thud':('impactSoft_heavy',5,-17),'clang':('impactMetal_light',5,-20),'plate':('impactPlate_medium',4,-20),'mine':('impactMining',5,-18),'chop':('impactWood_medium',4,-18),'bell':('impactBell_heavy',3,-16),'glass':('impactGlass_light',4,-22),'click':('select',3,-26)}
b=b'';ix={}
for k,(n,c,l) in S.items():
    F=sorted(f for f in glob.glob('/tmp/snd/x/**/*.ogg',recursive=True) if os.path.basename(f).startswith(n+'_'))[:c];ix[k]=[]
    assert F,n
    for f in F:
        r=subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-af',f"silenceremove=start_periods=1:start_threshold=-50dB",'-t','1.2','-ar','32000','-ac','1','-b:a','56k','-f','mp3','-'],capture_output=True,check=True).stdout
        m=subprocess.run(['ffmpeg','-i',f,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr;pk=float(m.split('max_volume: ')[1].split(' dB')[0]);ix[k].append([len(b),len(r),round(10**((-3-pk)/20),2)]);b+=r
json.dump(ix,open('/home/claude/work/game/assets/sfx.json','w'));open('/home/claude/work/game/assets/sfx.bin','wb').write(b);print(len(b),{k:len(v) for k,v in ix.items()})
