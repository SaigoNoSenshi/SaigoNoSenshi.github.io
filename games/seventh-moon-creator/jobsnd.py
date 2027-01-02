# cuts the skill sounds and the spoken lines of the eight jobs out of the main game. python3 jobsnd.py
import re,json,os,shutil
G='/home/claude/work/game/';A=G+'assets/';O='moon/'
I=json.load(open(A+'snd/index.json'))
def cut(pack,names,pre=''):
    b=open(A+'snd/'+pack+'.bin','rb').read()
    for n in names:
        for i,(o,l,_) in enumerate(I[pack][n][:2]): open(f'{O}snd/{n}{"" if n.startswith("s_") else "."+str(i)}.mp3','wb').write(b[o:o+l])
for j in ['wizard','shaman','berserker','marksman','assassin','spiritbinder','hexer']: cut(j,I[j].keys())
print([k for k in I['core']]);cut('core',[k for k in ['bowshot','arrowhit','bowpull'] if k in I['core']])
def h36(s):
    a=5381
    for c in s: a=((a*33)^ord(c))&0xffffffff
    D='0123456789abcdefghijklmnopqrstuvwxyz';o=''
    while a: o=D[a%36]+o;a//=36
    return o
s=open(G+'src/heroes.js').read();out={};n=0;size=0
for m in re.finditer(r'^(\w+)([MF]):\{(.*?)(?=^\w+[MF]:\{|^\};)',s,re.S|re.M):
    k=m[1]+m[2];b=m[3];q=out[k]={'tag':re.search(r"tag:'((?:[^'\\]|\\.)*)'",b)[1].replace("\\'","'")}
    for f in ['intro','boss','low','ult','done','idle']:
        L=re.search(r'\b'+f+r':\[((?:"(?:[^"\\]|\\.)*",?\s*)+)\]',b)
        if not L: print('none',k,f);continue
        q[f]=[]
        for i,t in enumerate(re.findall(r'"((?:[^"\\]|\\.)*)"',L[1])):
            c=re.sub(r'\[[^\]]*\]\s*','',t.replace('\\"','"'));p=A+'voice/'+h36(k+c)+'.mp3'
            if not os.path.exists(p): print('miss',k,f,c[:30]);continue
            shutil.copy(p,f'{O}voice/{k}-{f}{i}.mp3');q[f].append([f'{k}-{f}{i}',c]);n+=1;size+=os.path.getsize(p)
json.dump(out,open(O+'voice/lines.json','w'),ensure_ascii=False);print(n,'lines',round(size/1e6,1),'MB')
