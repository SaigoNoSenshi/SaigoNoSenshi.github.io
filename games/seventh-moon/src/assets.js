import*as T from'three/webgpu';import{GLTFLoader}from'three/addons/loaders/GLTFLoader.js';import{MeshoptDecoder}from'three/addons/libs/meshopt_decoder.module.js';
export const A={clips:{},tex:{}};
export async function loadAll(base,prog){const L=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder),TL=new T.TextureLoader();let n=0;const files=['anim1','anim2','male','female','fit_male','fit_female','nature'],tx=['Grass001_C','Grass001_N','Ground023_C','Ground023_N','Rock051_C','Rock051_N','Rock026_C','Rock026_N','PavingStones046_C','PavingStones046_N','MedievalWood_C','MedievalWood_N','Bark012_N'];const tot=files.length+tx.length,tick=()=>prog(++n/tot);
 await Promise.all([...files.map(async f=>{A[f]=await L.loadAsync(base+f+'.glb');tick()}),...tx.map(async f=>{const t=await TL.loadAsync(base+f+'.webp');t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;t.colorSpace=f.endsWith('_C')?T.SRGBColorSpace:T.NoColorSpace;A.tex[f]=t;tick()})]);
 for(const g of[A.anim1,A.anim2])for(const c of g.animations){A.clips[c.name]=c}
 return A}
