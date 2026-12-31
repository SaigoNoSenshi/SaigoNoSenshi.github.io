import*as T from'three/webgpu';import*as N from'three/tsl';import{bloom}from'three/addons/tsl/display/BloomNode.js';import*as W from'./world.js';
export const FX={vig:N.uniform(0),flash:N.uniform(0),sat:N.uniform(1),hurt:N.uniform(0),zoom:N.uniform(0),bars:N.uniform(0)};
export async function makeRenderer({canvas,forceGL,low}){
 const renderer=new T.WebGPURenderer({canvas,antialias:!low,forceWebGL:!!forceGL,powerPreference:'high-performance'});await renderer.init();renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.toneMapping=T.NoToneMapping;
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(58,1,.1,1800);scene.add(camera);
 const moon=new T.DirectionalLight(0xc2d4ff,3.1);moon.castShadow=true;const sw=low?34:46;moon.shadow.mapSize.set(low?1536:2048,low?1536:2048);Object.assign(moon.shadow.camera,{left:-sw,right:sw,top:sw,bottom:-sw,near:1,far:260});moon.shadow.bias=-.0014;moon.shadow.normalBias=.11;scene.add(moon,moon.target);
 const hemi=new T.HemisphereLight(0x8fa6dc,0x4a4038,1.15);scene.add(hemi);
 const pls=[...Array(low?3:5)].map(()=>{const p=new T.PointLight(0xff9a45,0,17,1.7);scene.add(p);return p});
 const fxl=[...Array(3)].map(()=>{const p=new T.PointLight(0x9fc4ff,0,16,1.6);scene.add(p);return p});
 const LD=new T.Vector3(.34,.62,-.71).normalize();const o={renderer,scene,camera,moon,hemi,pls,fxl};
 o.world=(g=60000)=>{const sk=W.sky();scene.add(sk);o.sky=sk;const es=new T.Scene();const s2=new T.Mesh(sk.geometry,sk.material);es.add(s2);const gr=new T.Mesh(new T.CircleGeometry(600,24).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0x10151c}));gr.position.y=-30;es.add(gr);const pm=new T.PMREMGenerator(renderer);scene.environment=pm.fromScene(es,0,.1,2000).texture;scene.environmentIntensity=.95;
  scene.add(o.terrain=W.terrainMesh(),o.water=W.water());if(g)scene.add(o.grass=W.grass(g,low?56:84));W.scatter(scene);o.st=W.structures(scene);scene.add(o.motes=W.motes(low?500:900));
  // atmosphere: one fog for everything
  const v=N.positionWorld.sub(N.cameraPosition),d=N.length(v),dir=v.div(N.max(d,.001));const f=N.float(1).sub(N.exp(d.mul(-.0015)));const mist=N.float(1).sub(N.exp(d.mul(-.0045))).mul(N.exp(N.max(N.positionWorld.y.sub(1),0).mul(-.05))).mul(.66);
  scene.fogNode=N.fog(W.skyColor(N.normalize(N.vec3(dir.x,N.max(dir.y,.02),dir.z))),N.clamp(N.max(f,mist),0,.96))};
 o.follow=p=>{W.lod(camera.position);if(low){moon.shadow.autoUpdate=false;if((o.sf=(o.sf||0)+1)%(o.eco?3:2)==0)moon.shadow.needsUpdate=true}const s=low?68/1536:92/2048;const x=Math.round(p.x/s)*s,z=Math.round(p.z/s)*s;moon.target.position.set(x,p.y,z);moon.position.copy(moon.target.position).addScaledVector(LD,130);
  const l=W.lanterns.map(q=>[q.distanceToSquared(p),q]).sort((a,b)=>a[0]-b[0]);pls.forEach((L,i)=>{if(l[i]&&l[i][0]<3600){L.position.copy(l[i][1]);L.intensity=26*(1-l[i][0]/3600)*(1+.06*Math.sin(performance.now()*.009+i*2))}else L.intensity=0})};
 const P=T.RenderPipeline||T.PostProcessing;const post=new P(renderer);const sp=N.pass(scene,camera);const col=sp.getTextureNode('output');const b=bloom(col,.34,.6,.98);if(low)b.setResolutionScale(.35);
 post.outputColorTransform=false;
 post.outputNode=N.Fn(()=>{const q=N.uv();const c2=q.sub(.5);const ab=FX.zoom.mul(.012);let c=(low?col:col).rgb.add(b.rgb).toVar();
  c.assign(N.pow(c.max(0),N.vec3(1.1)).mul(1.16));const l=N.dot(c,N.vec3(.2126,.7152,.0722));c.assign(N.mix(N.vec3(l),c,FX.sat));
  // filmic curve (Hable-style fit) keeps moonlit midtones open
  const x=c.mul(1.02).toVar();c.assign(x.mul(x.mul(2.51).add(.03)).div(x.mul(x.mul(2.43).add(.59)).add(.14)).clamp(0,1));
  c.assign(N.mix(c,c.mul(N.vec3(.95,.99,1.06)),N.smoothstep(.6,0,l)));
  const vg=N.dot(c2,c2).mul(1.9);c.mulAssign(N.float(1).sub(vg.mul(N.float(.42).add(FX.vig))));
  c.addAssign(N.vec3(.34,.02,.02).mul(vg).mul(FX.hurt));c.assign(N.mix(c,N.vec3(.92,.95,1),FX.flash));
  c.addAssign(N.hash(q.x.mul(1931.7).add(q.y.mul(7919.3)).add(N.time.fract().mul(97))).sub(.5).mul(.014));
  return N.vec4(N.sRGBTransferOETF(c.clamp(0,1)),1)})();
 o.post=post;o.pass=sp;o.compile=()=>{sp.renderTarget.samples=renderer.samples;sp.renderTarget.texture.type=renderer.getOutputBufferType();const z=renderer.getDrawingBufferSize(new T.Vector2());sp.setSize(z.x,z.y);renderer.setRenderTarget(sp.renderTarget);let pr;try{pr=renderer.compileAsync(scene,camera)}finally{renderer.setRenderTarget(null)}return pr};o.size=(w,h,pr)=>{renderer.setPixelRatio(pr);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()};o.size(innerWidth,innerHeight,1);
 o.render=()=>{if(o.sky)o.sky.position.copy(o.camera.position);post.render()};return o}
