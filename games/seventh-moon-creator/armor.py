# Meshy GLBs -> moon/armor/lapu.bin + webp textures. python3 armor.py
import json,struct,io,numpy as np
from PIL import Image
S='/home/claude/armor_src/';import os;O='moon/armor/';os.makedirs(O,exist_ok=True)
CT={5126:np.float32,5125:np.uint32,5123:np.uint16,5121:np.uint8};N={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
out=b'';head=[]
def put(a):
    global out
    while len(out)%4: out+=b'\0'
    o=len(out);out+=a.tobytes();return [o,a.size]
for k in('cuirass','helm','pauldron','bracer','belt','greave','kampilan'):
    b=open(S+k+'.glb','rb').read();n=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+n]);B=b[28+n:]
    def acc(i):
        a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];o=v.get('byteOffset',0)+a.get('byteOffset',0);c=N[a['type']];return np.frombuffer(B,CT[a['componentType']],a['count']*c,o).reshape(-1,c)
    p=j['meshes'][0]['primitives'][0];P=acc(p['attributes']['POSITION']).astype(float);Q=acc(p['attributes']['NORMAL']).astype(float);U=acc(p['attributes']['TEXCOORD_0']);I=acc(p['indices']).reshape(-1,3)
    if k=='bracer': # the lids inside the tube would cut through the wrist
        c=P[I].mean(1);fn=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]);fn/=np.linalg.norm(fn,axis=1)[:,None]+1e-9;r=np.hypot(c[:,0],c[:,2]);cut=(r<.22)|((abs(fn[:,1])>.8)&(r<.27)&(c[:,1]<-.6));print('bracer lids',cut.sum());I=I[~cut]
    u=np.clip(U-np.floor(U) if (U.min()<-.001 or U.max()>1.001) else U,0,1)
    head.append(dict(id=k,n=len(P),pos=put(np.round(P*32000).astype(np.int16)),nrm=put(np.round(Q*127).astype(np.int8)),uv=put(np.round(u*65535).astype(np.uint16)),idx=put(I.astype(np.uint16))))
    im=lambda t:Image.open(io.BytesIO(B[(v:=j['bufferViews'][j['images'][j['textures'][t['index']]['source']]['bufferView']]).get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']])).convert('RGB')
    m=j['materials'][0];z=1024
    c=im(m['pbrMetallicRoughness']['baseColorTexture']).resize((z,z),3);c.save(f'{O}{k}-c.webp',quality=82,method=6)
    im(m['normalTexture']).resize((z,z),3).save(f'{O}{k}-n.webp',quality=86,method=6)
    im(m['pbrMetallicRoughness']['metallicRoughnessTexture']).resize((512,512),3).save(f'{O}{k}-m.webp',quality=80,method=6)
    
    # brass came out as pale bone: whatever is light and not red is metal, and gets its colour back; horn and cord are no metal at all
    A=np.asarray(c).astype(float)/255;mx=A.max(2);red=(A[...,0]-A[...,1:].max(2));lum=A@[.3,.59,.11];g=np.clip((lum-.26)/.14,0,1)*np.clip((.16-red)/.06,0,1)
    if k=='kampilan': hue=(A[...,0]-A[...,2])/(mx+1e-3);yel=np.clip((hue-.18)/.1,0,1);steel=g*(1-yel);g=g*yel
    else: steel=0*g
    br=(lum[...,None]*np.array([1.16,.88,.54])*1.12+.03);A=A*(1-g[...,None])+np.clip(br,0,1)*g[...,None]
    if k!='kampilan': A=A*(1+.25*(1-g[...,None])*np.array([.35,.1,-.1]))
    c=Image.fromarray((np.clip(A,0,1)*255).astype(np.uint8));c.save(f'{O}{k}-c.webp',quality=82,method=6)
    M=np.asarray(im(m['pbrMetallicRoughness']['metallicRoughnessTexture']).resize((z,z),3)).astype(float)/255;ro=M[...,1]*(1-g)+np.clip(M[...,1],.26,.5)*g;ro=np.maximum(ro,.3*(1-g));me=np.clip(g*.96+steel*.9,0,1)
    Image.fromarray((np.stack([ro*0,ro,me],2)*255).astype(np.uint8)).resize((512,512),3).save(f'{O}{k}-m.webp',quality=82,method=6)
    a=np.array(c);print(k,len(P),len(I),'colour',a.reshape(-1,3).mean(0).round())
h=json.dumps(head).encode();h+=b' '*(-len(h)%4);open(O+'lapu.bin','wb').write(struct.pack('<I',len(h))+h+out);print(len(out)//1024,'KB');os.system(f'du -sh {O}')
