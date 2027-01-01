import*as T from'three/webgpu';import*as N from'three/tsl';import{bloom}from'three/addons/tsl/display/BloomNode.js';import*as W from'./world.js';import*as B from'./bakawan.js';import*as V from'./abuhan.js';import{ZONE}from'./terrain.js';
export const FX={vig:N.uniform(0),flash:N.uniform(0),sat:N.uniform(1),hurt:N.uniform(0),zoom:N.uniform(0),bars:N.uniform(0),moon:N.uniform(new T.Vector3()),dof:N.uniform(0),foc:N.uniform(3.5),asp:N.uniform(1.78),imp:N.uniform(0),impc:N.uniform(new T.Color('#dfe8ff')),sw:[0,1,2].map(()=>N.uniform(new T.Vector4(0,0,0,0)))};
export async function makeRenderer({canvas,forceGL,low}){
 const renderer=new T.WebGPURenderer({canvas,antialias:!low,forceWebGL:!!forceGL,powerPreference:'high-performance'});await renderer.init();renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.toneMapping=T.NoToneMapping;
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(58,1,.1,1800);scene.add(camera);
 const moon=new T.DirectionalLight(0xc2d4ff,3.1);moon.castShadow=true;const sw=low?34:46;moon.shadow.mapSize.set(low?1536:2048,low?1536:2048);Object.assign(moon.shadow.camera,{left:-sw,right:sw,top:sw,bottom:-sw,near:1,far:260});moon.shadow.bias=-.0014;moon.shadow.normalBias=.11;scene.add(moon,moon.target);
 const hemi=new T.HemisphereLight(0x8fa6dc,0x4a4038,1.15);scene.add(hemi);
 const pls=[...Array(low?3:5)].map(()=>{const p=new T.PointLight(0xff9a45,0,17,1.7);scene.add(p);return p});
 const fxl=[...Array(3)].map(()=>{const p=new T.PointLight(0x9fc4ff,0,16,1.6);scene.add(p);return p});
 const LD=new T.Vector3(.34,.62,-.71).normalize();const o={renderer,scene,camera,moon,hemi,pls,fxl};
 o.world=(g=60000)=>{const sk=W.sky();scene.add(sk);o.sky=sk;const es=new T.Scene();const s2=new T.Mesh(sk.geometry,sk.material);es.add(s2);const gr=new T.Mesh(new T.CircleGeometry(600,24).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0x10151c}));gr.position.y=-30;es.add(gr);const pm=new T.PMREMGenerator(renderer);scene.environment=pm.fromScene(es,0,.1,2000).texture;scene.environmentIntensity=.95;
  scene.add(o.terrain=W.terrainMesh(),o.water=W.water());if(g)scene.add(o.grass=W.grass(g,low?56:84));if(ZONE==3){hemi.color.set(0xa08a92);hemi.groundColor.set(0x5a3222);V.scatter(scene);o.st=V.structures(scene)}else if(ZONE==2){hemi.color.set(0x86b9bd);hemi.groundColor.set(0x1f4038);B.scatter(scene);o.st=B.structures(scene)}else{W.scatter(scene);o.st=W.structures(scene);o.boat=B.bangka(scene,12,-204,.35)}scene.add(o.motes=W.motes(low?500:900));
  // atmosphere: one fog for everything
  const v=N.positionWorld.sub(N.cameraPosition),d=N.length(v),dir=v.div(N.max(d,.001));const f=N.float(1).sub(N.exp(d.mul(ZONE==2?-.0024:ZONE==3?-.0021:-.0015)));const mist=N.float(1).sub(N.exp(d.mul(ZONE==2?-.0105:ZONE==3?-.0036:-.0045))).mul(N.exp(N.max(N.positionWorld.y.sub(1),0).mul(ZONE==2?-.085:-.05))).mul(.66);
  scene.fogNode=N.fog(W.skyColor(N.normalize(N.vec3(dir.x,N.max(dir.y,.02),dir.z))),N.clamp(N.max(f,mist),0,.96))};
 o.follow=p=>{W.lod(camera.position);if(low){moon.shadow.autoUpdate=false;if((o.sf=(o.sf||0)+1)%(o.eco?3:2)==0)moon.shadow.needsUpdate=true}const s=low?68/1536:92/2048;const x=Math.round(p.x/s)*s,z=Math.round(p.z/s)*s;moon.target.position.set(x,p.y,z);moon.position.copy(moon.target.position).addScaledVector(LD,130);
  const l=W.lanterns.map(q=>[q.distanceToSquared(p),q]).sort((a,b)=>a[0]-b[0]);pls.forEach((L,i)=>{if(l[i]&&l[i][0]<3600){L.position.copy(l[i][1]);L.intensity=26*(1-l[i][0]/3600)*(1+.06*Math.sin(performance.now()*.009+i*2))}else L.intensity=0})};
 const P=T.RenderPipeline||T.PostProcessing;const post=new P(renderer);const sp=N.pass(scene,camera);const col=sp.getTextureNode('output');const b=bloom(col,.34,.6,.98);if(low)b.setResolutionScale(.35);
 post.outputColorTransform=false;const bt=b.getTextureNode(),dz=low?null:sp.getLinearDepthNode();
 post.outputNode=N.Fn(()=>{const q0=N.uv();const q=q0.toVar();const c2=q0.sub(.5);
  // ripples from heavy blows bend whatever is behind them
  for(const w of FX.sw){const d=q0.sub(w.xy).mul(N.vec2(FX.asp,1)),r=N.length(d).max(.0001);q.subAssign(d.div(r).mul(N.smoothstep(.075,0,N.abs(r.sub(w.z)))).mul(w.w))}
  let c=col.sample(q).rgb.toVar();
  // speed: the edges of the picture streak outward and the colours come apart
  N.If(FX.zoom.greaterThan(.02),()=>{const n=low?3:7,v=c2.mul(FX.zoom).mul(.075);const a=N.vec3(0).toVar();for(let i=0;i<n;i++){const k=(i+.5)/n;const s=q.sub(v.mul(k));a.addAssign(N.vec3(col.sample(s.sub(v.mul(.10))).r,col.sample(s).gb))}c.assign(N.mix(c,a.div(n),N.smoothstep(.0,.16,N.dot(c2,c2)).mul(.85).add(.15)))});
  // shallow focus for conversation and portraits, full version only
  if(!low)N.If(FX.dof.greaterThan(.01),()=>{const near=camera.near,far=camera.far;const d=dz.mul(far-near).add(near);const co=N.smoothstep(FX.foc.mul(1.35),FX.foc.mul(5),d).mul(FX.dof).mul(.0085);const a=N.vec3(c).toVar();for(let i=0;i<14;i++){const r=Math.sqrt((i+.5)/14),t=i*2.39996;a.addAssign(col.sample(q.add(N.vec2(Math.cos(t)*r*.5625,Math.sin(t)*r).mul(co))).rgb)}c.assign(a.div(15))});
  c.addAssign(b.rgb);
  // light shafts: the bright sky smeared away from the moon, broken by whatever stands in front
  const sv=FX.moon.xy.sub(q).toVar(),nz=N.hash(q.x.mul(713.1).add(q.y.mul(3911.7)));const S=low?5:11;const g=N.vec3(0).toVar();for(let i=0;i<S;i++){const t=N.float(i).add(nz).div(S);g.addAssign(bt.sample(q.add(sv.mul(t).mul(.82)).clamp(.002,.998)).rgb.mul(N.float(1).sub(t.mul(.55))))}
  c.addAssign(g.div(S).mul(N.vec3(.80,.90,1.08)).mul(FX.moon.z).mul(N.smoothstep(1.5,.15,N.length(sv))).mul(.85));
  {const m=c.r.max(c.g).max(c.b).max(.0001);const k=N.select(m.greaterThan(1.1),N.log(m.div(1.1)).mul(.55).add(1.1).div(m),N.float(1));c.mulAssign(N.mix(N.float(1),k,.82))}
  c.assign(N.pow(c.max(0),N.vec3(1.1)).mul(1.16));const l=N.dot(c,N.vec3(.2126,.7152,.0722));c.assign(N.mix(N.vec3(l),c,FX.sat));
  // filmic curve (Hable-style fit) keeps moonlit midtones open
  const x=c.mul(1.02).toVar();c.assign(x.mul(x.mul(2.51).add(.03)).div(x.mul(x.mul(2.43).add(.59)).add(.14)).clamp(0,1));
  // film print: cool shadows, warm highlights
  const l2=N.dot(c,N.vec3(.2126,.7152,.0722));c.assign(c.mul(N.mix(N.vec3(.90,.985,1.12),N.vec3(1.045,1.0,.935),N.smoothstep(.06,.72,l2))));
  const vg=N.dot(c2,c2).mul(1.9);c.mulAssign(N.float(1).sub(vg.mul(N.float(.42).add(FX.vig))));
  c.addAssign(N.vec3(.34,.02,.02).mul(vg).mul(FX.hurt));c.assign(N.mix(c,N.vec3(.92,.95,1),FX.flash));
  {const L=N.dot(c,N.vec3(.3,.55,.15));const k=N.smoothstep(.50,.66,L);c.assign(N.mix(c,N.mix(N.vec3(.012,.014,.035),FX.impc,k),FX.imp))}
  c.addAssign(N.hash(q.x.mul(1931.7).add(q.y.mul(7919.3)).add(N.time.fract().mul(97))).sub(.5).mul(.014));
  return N.vec4(N.sRGBTransferOETF(c.clamp(0,1)),1)})();
 o.post=post;o.pass=sp;o.compile=()=>{sp.renderTarget.samples=renderer.samples;sp.renderTarget.texture.type=renderer.getOutputBufferType();const z=renderer.getDrawingBufferSize(new T.Vector2());sp.setSize(z.x,z.y);renderer.setRenderTarget(sp.renderTarget);let pr;try{pr=renderer.compileAsync(scene,camera)}finally{renderer.setRenderTarget(null)}return pr};o.size=(w,h,pr)=>{renderer.setPixelRatio(pr);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()};o.size(innerWidth,innerHeight,1);
 const mv=new T.Vector3();o.render=()=>{mv.copy(W.MOON).multiplyScalar(900).add(o.camera.position);o.camera.updateMatrixWorld();const fz=mv.clone().applyMatrix4(o.camera.matrixWorldInverse).z;mv.project(o.camera);FX.moon.value.set(mv.x*.5+.5,.5-mv.y*.5,fz<0?Math.max(0,1-Math.max(0,Math.max(Math.abs(mv.x),Math.abs(mv.y))-1)*1.4)*W.U.dim.value:0);if(o.sky)o.sky.position.copy(o.camera.position);post.render()};return o}
