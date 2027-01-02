# The body files for the web: shapes rounded to what can be seen (20 to 30 thousandths of a millimetre), bytes sorted so that they pack well. python3 slim.py <out folder>
import gzip,json,struct,sys,os,numpy as np
O=sys.argv[1];D={'f32':'<f4','i16':'<i2','u16':'<u2','i32':'<i4','u32':'<u4','u8':'u1','i8':'i1'};os.makedirs(O,exist_ok=True)
STEP={'co':.005,'ex':.003,'id':.0025}
try: import zopfli.gzip as Z; pack=lambda b:Z.compress(b)
except ImportError: pack=lambda b:gzip.compress(b,9,mtime=0)
for f in ['head','body','arms','feet','shoes','rig']:
    b=open(f'data/{f}.bin','rb').read();r=gzip.decompress(b) if b[:2]==b'\x1f\x8b' else b;n=struct.unpack('<I',r[:4])[0];h=json.loads(r[4:4+n]);A={k:np.frombuffer(r,D[t],s,4+n+o).copy() for k,(t,o,s,sh) in h['arrays'].items()};worst=0
    for k in ['co','ex']:
        if k+'_d' not in A: continue
        d,s,st=A[k+'_d'].reshape(-1,3),A[k+'_s'],A[k+'_st'];nd=np.zeros_like(d)
        for u in range(len(s)):
            a,e=int(st[u]),int(st[u+1])
            if e<=a: continue
            v=d[a:e]*float(s[u]);m=abs(v).max();q=max(STEP[k],m/32000)
            if q>STEP[k]*1.01 or float(s[u])>=q: nd[a:e]=d[a:e];continue
            w=np.rint(v/q);worst=max(worst,abs(w*q-v).max());nd[a:e]=w;s[u]=q
        A[k+'_d']=nd.reshape(-1)
    if 'id' in A and f!='rig' and 'ids' in A:
        d=A['id'].reshape(len(A['ids']),-1);s=A['ids'];nd=d.copy()
        for u in range(len(s)):
            v=d[u]*float(s[u]);q=STEP['id']
            if float(s[u])>=q or abs(v).max()/q>32000: continue
            nd[u]=np.rint(v/q);s[u]=q
        A['id']=nd.reshape(-1)
    body=b'';H={'meta':h['meta'],'arrays':{},'sorted':[]}
    for k,(t,o,s,sh) in h['arrays'].items():
        a=A[k].astype(D[t]);body+=b'\0'*(-len(body)%4);raw=a.tobytes();w=a.itemsize
        if w>1 and len(a)>200: raw=np.frombuffer(raw,np.uint8).reshape(-1,w).T.tobytes();H['sorted'].append(k)
        H['arrays'][k]=[t,len(body),s,sh];body+=raw
    j=json.dumps(H,separators=(',',':')).encode();j+=b' '*(-(len(j))%4);out=pack(struct.pack('<I',len(j))+j+body);open(f'{O}/{f}.bin','wb').write(out);print(f,len(b)//1024,'->',len(out)//1024,'KB, largest error',round(float(worst),4),'cm')
