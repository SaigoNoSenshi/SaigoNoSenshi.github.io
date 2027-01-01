import{MeshoptSimplifier}from'meshoptimizer/simplifier';
export const lodReady=()=>MeshoptSimplifier.ready;
import*as T from'three/webgpu';import*as N from'three/tsl';import*as BGU from'three/addons/utils/BufferGeometryUtils.js';
import{ZONE,SIZE,N as GN,CELL,H,MASK,LAND,height,slope,maskAt,pathDist,PADS,ARENA,PATH}from'./terrain.js';import{A}from'./assets.js';import{rng,clamp,lerp,noise,ss}from'./util.js';
const{vec2,vec3,vec4,float,texture,positionWorld,positionLocal,normalWorld,normalLocal,cameraPosition,attribute,uniform,mix,smoothstep,sin,cos,fract,floor,time,uv,Fn,normalize,dot,pow,max,min,abs,transformNormalToView,color,mx_noise_float,mx_fractal_noise_float,positionGeometry,normalGeometry,instanceIndex,hash,step,length,exp,clamp:nclamp}=N;
export const MOON=new T.Vector3(.10,.235,-1).normalize();
export const OPT={light:false};export const U={player:uniform(new T.Vector3()),wind:uniform(1),grade:uniform(0),danger:uniform(0),six:uniform(0),bite:uniform(0),red:uniform(0),dim:uniform(1),stir:uniform(0),lake:uniform(.1)};// six: how lit the sixth moon is, bite: how much of it is gone, red: eclipse colour
const moonDir=vec3(MOON.x,MOON.y,MOON.z);
const lum=c=>dot(c,vec3(.3,.59,.11));
export const skyColor=Fn(([d])=>{
 const y=max(d.y,0.);const toMoon=max(dot(d,moonDir),0.);
 const B=ZONE==2;let c=B?mix(vec3(.075,.185,.215),vec3(.016,.045,.095),smoothstep(0.,.5,y)):mix(vec3(.17,.225,.36),vec3(.028,.045,.115),smoothstep(0.,.55,y));
 const hz=exp(y.mul(-7.));c=c.add((B?vec3(.13,.27,.215):vec3(.32,.2,.20)).mul(hz).mul(pow(toMoon,2.).mul(.8).add(.22)));
 c=c.add(vec3(.30,.38,.52).mul(pow(toMoon,9.)).mul(.55)).add(vec3(.75,.85,1.).mul(pow(toMoon,70.)).mul(.42));
 return c.mul(U.dim)});
export function sky(){
 const m=new T.MeshBasicNodeMaterial({side:T.BackSide,depthWrite:false,fog:false});
 m.colorNode=Fn(()=>{const d=normalize(positionLocal).toVar();let c=skyColor(d).toVar();
  const cell=d.mul(170.),id=floor(cell);const h=hash(id.x.add(id.y.mul(57.)).add(id.z.mul(113.)).add(5000.));const st=smoothstep(.36,.0,length(fract(cell).sub(.5))).mul(step(.984,h));
  c.addAssign(vec3(.8,.9,1.).mul(st).mul(smoothstep(.02,.3,d.y)).mul(h.sub(.98).mul(60.)).mul(sin(time.mul(1.5).add(h.mul(900.))).mul(.3).add(.8)));
  // the last moon
  const right=normalize(vec3(1.,0.,.1)),up=normalize(N.cross(right,moonDir)).negate();const mp=vec2(dot(d,right),dot(d,up)).sub(vec2(dot(moonDir,right),dot(moonDir,up))).div(.172).toVar();const r=length(mp);const front=step(0.,dot(d,moonDir));
  const disc=smoothstep(1.,.985,r).mul(front);const nz=mx_fractal_noise_float(vec3(mp.mul(2.1),3.),4).mul(.5).add(.5);const sea=smoothstep(.42,.62,nz);const cr=mx_noise_float(vec3(mp.mul(9.),1.)).mul(.12);
  const limb=pow(max(float(1.).sub(r.mul(r)),0.),.28);const mc=mix(vec3(.96,.93,.84),vec3(.60,.66,.78),sea.mul(.75)).add(cr).mul(limb).mul(1.05);
  c.assign(mix(c,mc,disc));
  // scars of the six moons already swallowed
  for(let i=0;i<6;i++){const az=-1.02+i*.36+(i>2?.32:0),el=.42+.17*Math.sin(i*1.9+.6),q=vec3(Math.sin(az)*Math.cos(el),Math.sin(el),-Math.cos(az)*Math.cos(el));const R=.05+.016*((i*7)%3);const a=length(d.sub(q)).div(R);
   const ring=smoothstep(.16,.0,abs(a.sub(1.))).mul(mx_noise_float(d.mul(38.)).mul(.5).add(.6));c.assign(mix(c,c.mul(.32),smoothstep(1.,.9,a)));c.addAssign(vec3(.62,.24,.20).mul(ring).mul(.42).mul(i==2?float(1.).sub(U.six):1.));
   if(i==2){const rt=vec3(Math.cos(az),0,Math.sin(az)),ux=vec3(q.y.mul(rt.z).sub(q.z.mul(rt.y)),q.z.mul(rt.x).sub(q.x.mul(rt.z)),q.x.mul(rt.y).sub(q.y.mul(rt.x))),e=d.sub(q).div(R),mx=vec2(dot(e,rt),dot(e,ux).negate());const nn=mx_fractal_noise_float(vec3(mx.mul(1.9),11.),4).mul(.5).add(.5);
    const lm=pow(max(float(1.).sub(a.mul(a)),0.),.26);const col=mix(vec3(1.02,.95,.80),vec3(.62,.64,.70),smoothstep(.44,.62,nn).mul(.8)).add(mx_noise_float(vec3(mx.mul(8.),5.)).mul(.1)).mul(lm);
    const eat=smoothstep(1.32,1.24,length(mx.sub(vec2(float(2.7).sub(U.bite.mul(2.7)),float(.7).sub(U.bite.mul(.7))))));const lit6=mix(col,vec3(.62,.10,.035).mul(lm).mul(nn.add(.45)),U.red);
    c.assign(mix(c,lit6.mul(eat.oneMinus()),smoothstep(1.,.98,a).mul(U.six)));c.addAssign(mix(vec3(.42,.46,.56),vec3(.5,.10,.05),U.red).mul(exp(max(a.sub(1.),0.).mul(-1.7))).mul(smoothstep(.98,1.02,a)).mul(U.six).mul(U.bite.oneMinus()).mul(.42))}}
  const p=d.xz.div(d.y.add(.16));const cl=mx_fractal_noise_float(vec3(p.mul(1.1).add(vec2(time.mul(.006),0.)),time.mul(.004)),5).mul(.5).add(.5);const cm=smoothstep(.5,.82,cl).mul(smoothstep(.0,.16,d.y)).mul(.72);
  const lit=vec3(.17,.21,.33).add(vec3(.5,.54,.62).mul(pow(max(dot(d,moonDir),0.),9.))).add(vec3(.24,.13,.13).mul(exp(d.y.mul(-6.))));c.assign(mix(c,lit,cm.mul(float(1.).sub(disc.mul(.72)))));
  return c})();
 const s=new T.Mesh(new T.SphereGeometry(1400,48,32),m);s.frustumCulled=false;s.renderOrder=-10;return s}
export function fogNode(){return Fn(([col])=>{const v=positionWorld.sub(cameraPosition);const d=length(v);const dir=v.div(max(d,.001));const f=float(1.).sub(exp(d.mul(-.0021)));const low=float(1.).sub(exp(d.mul(-.0075))).mul(exp(max(positionWorld.y.sub(1.),0.).mul(-.055))).mul(.72);const k=nclamp(max(f,low),0.,.97);
  return mix(col,skyColor(normalize(vec3(dir.x,max(dir.y,.015),dir.z))),k)})}
let hTex,mTex;
export function dataTex(){const n=GN+1;const f=new Float32Array(n*n*4);for(let i=0;i<n*n;i++){f[i*4]=H[i];f[i*4+1]=LAND.flow?LAND.flow[i]/255:0;f[i*4+2]=LAND.ao?LAND.ao[i]/255:1;f[i*4+3]=LAND.sh?LAND.sh[i]/255:1}const half=new Uint16Array(n*n*4);for(let i=0;i<half.length;i++)half[i]=T.DataUtils.toHalfFloat(f[i]);
 hTex=new T.DataTexture(half,n,n,T.RGBAFormat,T.HalfFloatType);mTex=new T.DataTexture(MASK,n,n,T.RGBAFormat,T.UnsignedByteType);for(const t of[hTex,mTex]){t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true}}
const toUV=p=>p.div(SIZE).add(.5).mul(GN/(GN+1)).add(.5/(GN+1));
// The seventh moon mirrored in still or moving water: disc, halo and a broken path of light.
const moonMirror=(nw,soft)=>{const v=normalize(positionWorld.sub(cameraPosition));const r=N.reflect(v,nw);const m=dot(r,moonDir);const f=pow(max(float(1.).sub(max(dot(v.negate(),nw),0.)),0.),5.).mul(.94).add(.06);return vec3(.96,.93,.84).mul(smoothstep(.9855-soft,.9855+soft*.4,m).mul(1.25)).add(vec3(.55,.66,.85).mul(pow(max(m,0.),48.)).mul(.5)).mul(f).mul(U.dim)};
export function terrainMesh(){
 const g=new T.PlaneGeometry(SIZE,SIZE,GN,GN);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,H[i]);
 const ix=g.index.array;for(let j=0;j<GN;j++)for(let i=0;i<GN;i++){const k=(j*GN+i)*6,a=j*(GN+1)+i;ix[k]=a;ix[k+1]=a+GN+1;ix[k+2]=a+1;ix[k+3]=a+GN+1;ix[k+4]=a+GN+2;ix[k+5]=a+1}
 g.computeVertexNormals();
 const m=new T.MeshStandardNodeMaterial();const x=A.tex;const wp=positionWorld,xz=wp.xz;const mk=texture(mTex,toUV(xz));const gn=normalGeometry;
 const wob=mx_noise_float(vec3(xz.mul(.35),0.)).mul(.12);const rockK=smoothstep(.86,.70,gn.y.add(wob));
 const g1=texture(x.Grass001_C,xz.mul(.19)).rgb.mul(texture(x.Grass001_C,xz.mul(.031)).rgb.mul(1.6).add(.55));
 const grass=mix(vec3(lum(g1)),g1,.62).mul(vec3(.86,1.02,.94));const dirt=texture(x.Ground023_C,xz.mul(.2)).rgb.mul(vec3(1.0,.92,.86));
 const pv=texture(x.PavingStones046_C,xz.mul(.24)).rgb.mul(vec3(.84,.8,.78));
 const B2=ZONE==2;const tri=(t,s)=>{const w=pow(abs(gn),vec3(4.));const n=w.div(w.x.add(w.y).add(w.z));return texture(t,wp.zy.mul(s)).mul(n.x).add(texture(t,wp.xz.mul(s)).mul(n.y)).add(texture(t,wp.xy.mul(s)).mul(n.z))};
 const rk=tri(x.Rock051_C,.13).rgb;const moss=smoothstep(-.1,.5,mx_noise_float(wp.mul(.22)));const by=OPT.light?wp.y.add(sin(xz.x.mul(.031)).add(sin(xz.y.mul(.027))).mul(5.)):wp.y.add(mx_noise_float(vec3(xz.mul(.016),2.)).mul(9.)).add(mx_noise_float(vec3(xz.mul(.09),5.)).mul(1.6));const band=sin(by.mul(.62)).mul(.5).add(sin(by.mul(1.9).add(1.3)).mul(.28)).add(.5);const rf=OPT.light?texture(x.Rock051_C,wp.xy.add(wp.zy).mul(.021)).rgb:tri(x.Rock051_C,.021).rgb;
 const rb=mix(vec3(lum(rk)),vec3(lum(rk).mul(lum(rf)).mul(3.1)),.6).mul(mix(vec3(.66,.69,.80),vec3(1.08,.96,.84),nclamp(band,0.,1.)));const rock=B2?mix(vec3(lum(rk).mul(lum(rf)).mul(3.4)).mul(mix(vec3(.50,.58,.60),vec3(1.16,1.10,.98),smoothstep(-.35,.5,mx_noise_float(vec3(wp.x.mul(.55),wp.y.mul(.035),wp.z.mul(.55)))).mul(.7).add(nclamp(band,0.,1.).mul(.3)))),grass.mul(vec3(.55,.9,.7)),smoothstep(.05,.45,mx_noise_float(wp.mul(vec3(.12,.07,.12)))).mul(.75).mul(smoothstep(1.,6.,wp.y))):mix(rb,grass.mul(.9),moss.mul(.42).mul(smoothstep(.45,.75,gn.y)));
 const ld=texture(hTex,toUV(xz)),far=smoothstep(34.,58.,length(xz.sub(U.player.xz)));
 const sand=(B2?mix(vec3(.060,.062,.046),vec3(.075,.105,.055),smoothstep(-.1,.4,mx_noise_float(vec3(xz.mul(.16),9.)))):vec3(.33,.30,.28)).mul(lum(texture(x.Ground023_C,xz.mul(.12)).rgb).mul(.7).add(.72));
 const pad=smoothstep(.44,.5,mk.g.add(mx_noise_float(vec3(xz.mul(1.3),7.)).mul(.06))).mul(rockK.oneMinus());const pathK=smoothstep(.25,.75,mk.r.add(wob));const broken=smoothstep(-.35,.15,mx_noise_float(vec3(xz.mul(.14),4.)));
 let c=mix(grass,dirt,smoothstep(.62,.2,mk.b).mul(.75));c=mix(c,B2?mix(dirt.mul(.55),sand,broken.mul(.6)):mix(dirt,pv,broken),pathK);c=mix(c,sand,mk.a.mul(pathK.mul(.6).oneMinus()));c=mix(c,rock,rockK);
 const edge=smoothstep(.12,.34,mk.g).mul(smoothstep(.62,.46,mk.g));c=mix(c,vec3(.05,.075,.085),pad);c=mix(c,dirt.mul(.34),edge.mul(.9));
 const wet=B2?smoothstep(.9,.05,wp.y):smoothstep(1.5,.2,wp.y);c=c.mul(mix(float(1.),.5,wet));
 const gul=ld.g;c=mix(c,mix(dirt,vec3(lum(dirt)),.5).mul(.62),smoothstep(.35,.95,gul).mul(.6).mul(pad.oneMinus()));
 c=c.mul(mix(float(1.),pow(ld.b,1.5),.62)).mul(mix(float(1.),mix(float(.36),1.,ld.a),far));m.aoNode=ld.b;
 m.colorNode=c;m.roughnessNode=mix(mix(float(.93),B2?.85:.7,pathK.mul(broken)),.045,pad).mul(mix(float(1.),B2?.7:.45,wet));m.metalnessNode=float(0.);
 const dn=(t,s)=>texture(t,xz.mul(s)).xyz.mul(2.).sub(1.);const n1=mix(dn(x.Grass001_N,.19),dn(x.PavingStones046_N,.24),B2?float(0):pathK.mul(broken));const rn=tri(x.Rock051_N,.13).xyz.mul(2.).sub(1.);
 const rip=vec3(sin(xz.x.mul(2.1).add(time.mul(.9)).add(xz.y)),0.,cos(xz.y.mul(2.4).sub(time.mul(.7)).add(xz.x.mul(.7)))).mul(.012);
 const det=mix(vec3(n1.x,0.,n1.y.negate()).mul(.75),vec3(rn.x,rn.y.mul(.5),rn.x.add(rn.y).mul(.6)).mul(1.0),rockK);
 const rn2=OPT.light?vec3(0.):tri(x.Rock051_N,.021).xyz.mul(2.).sub(1.);const nW=normalize(mix(gn.add(det).add(vec3(rn2.x,0.,rn2.y).mul(rockK).mul(.8)),vec3(0.,1.,0.).add(rip),pad));m.normalNode=transformNormalToView(nW);m.emissiveNode=B2?vec3(.03,.42,.36).mul(smoothstep(.16,.0,abs(wp.y.sub(.06).add(mx_noise_float(vec3(xz.mul(.5),time.mul(.2))).mul(.12))))).mul(smoothstep(-.2,.5,mx_noise_float(vec3(xz.mul(.06),3.)))).mul(1.1):moonMirror(nW,.006).mul(pad);
 const C=8,q=GN/C,L=OPT.light?2:1,full=g.index.array,G=new T.Group();for(let cj=0;cj<C;cj++)for(let ci=0;ci<C;ci++){const ix=new Uint32Array(q*q*6/(L*L));let o=0,lo=1e9,hi=-1e9;for(let j=cj*q;j<(cj+1)*q;j++){const k=(j*GN+ci*q)*6;if(L==1){ix.set(full.subarray(k,k+q*6),o);o+=q*6}else if((j-cj*q)%2==0)for(let i=ci*q;i<(ci+1)*q;i+=2){const w=GN+1,a=j*w+i,c=a+2*w;ix[o++]=a;ix[o++]=c;ix[o++]=a+2;ix[o++]=c;ix[o++]=c+2;ix[o++]=a+2}for(let i=ci*q;i<=(ci+1)*q;i+=4){const h=H[j*(GN+1)+i];lo=Math.min(lo,h);hi=Math.max(hi,h)}}
  const cg=new T.BufferGeometry();for(const k in g.attributes)cg.setAttribute(k,g.attributes[k]);cg.setIndex(new T.BufferAttribute(ix,1));const w=SIZE/C;const c=new T.Vector3(-SIZE/2+(ci+.5)*w,(lo+hi)/2,-SIZE/2+(cj+.5)*w);cg.boundingSphere=new T.Sphere(c,Math.hypot(w/2,w/2,(hi-lo)/2+4));cg.boundingBox=new T.Box3().setFromCenterAndSize(c,new T.Vector3(w,hi-lo+8,w));const s=new T.Mesh(cg,m);s.receiveShadow=true;G.add(s)}return G}
export function water(){
 const g=new T.PlaneGeometry(3000,3000,1,1);g.rotateX(-Math.PI/2);const m=new T.MeshStandardNodeMaterial({transparent:true});const xz=positionWorld.xz;
 const inb=step(max(abs(xz.x),abs(xz.y)),SIZE/2-2);const h=mix(float(-7.),texture(hTex,toUV(xz)).r,inb);const depth=h.negate();
 /*waves*/const n=(s,v,k)=>{const q=vec3(xz.mul(s).add(vec2(time.mul(v),time.mul(v*.6))),time.mul(.12));return vec2(mx_noise_float(q),mx_noise_float(q.add(19.7))).mul(k)};const dist=length(positionWorld.sub(cameraPosition));const fl=smoothstep(520.,40.,dist).mul(.8).add(.2);
 // a real sea: many crossing waves, long ones faster than short ones, each fading out before it can shimmer
 const K=OPT.light?9:18,wr=rng(41);let hx=float(0.),hz=float(0.),hh=float(0.);const wq=xz.add(n(.045,.02,3.2));for(let i=0;i<K;i++){const t=i/(K-1),L=34*Math.pow(.55/34,t),k=6.283/L,a=-1.25+(wr()-.5)*2.3+t*.5,cx=Math.cos(a),cz=Math.sin(a),sl=(ZONE==2?.02:.050)*(1-.35*t),w=Math.sqrt(9.8*k)*.62,ph=wr()*6.28;const p=wq.x.mul(cx*k).add(wq.y.mul(cz*k)).sub(time.mul(w)).add(ph);const fa=smoothstep(L*60,L*12,dist);const c=cos(p).mul(fa).mul(sl);hx=hx.add(c.mul(cx));hz=hz.add(c.mul(cz));if(i<7)hh=hh.add(sin(p).mul(sl/k))}
 const calm=smoothstep(-.1,2.6,depth).mul(.85).add(.15),nn=vec2(hx,hz).mul(calm);const wn=normalize(vec3(nn.x.negate(),1.,nn.y.negate()));
 m.normalNode=transformNormalToView(wn);m.emissiveNode=moonMirror(wn,.012);
 // plankton: lights up where the water is stirred, and drifts in slow clouds elsewhere
 if(ZONE==2){const pd=length(xz.sub(U.player.xz)),cl=smoothstep(.05,.62,mx_noise_float(vec3(xz.mul(.045),time.mul(.03)))),gr=smoothstep(.25,.75,mx_noise_float(vec3(xz.mul(3.1),time.mul(.5)))).mul(smoothstep(90.,20.,dist));const ring=sin(pd.mul(3.2).sub(time.mul(7.))).mul(.5).add(.5).mul(smoothstep(5.5,.3,pd)).mul(U.stir);m.emissiveNode=m.emissiveNode.add(vec3(.04,.62,.52).mul(cl.mul(gr.mul(.8).add(.06)).add(ring.mul(gr.mul(1.4).add(.35)))))}
 const foamN=mx_noise_float(vec3(xz.mul(.9),time.mul(.25)));const crest=smoothstep(.34,.62,hh).mul(smoothstep(-.1,.5,foamN)).mul(smoothstep(1.,3.,depth)).mul(.5);const foam=ZONE==2?float(0):max(crest,smoothstep(.55,.0,depth.add(sin(time.mul(.8).add(xz.x.mul(.12))).mul(.12)).add(foamN.mul(.35))));
 m.colorNode=mix(mix(ZONE==2?vec3(.05,.10,.085):vec3(.10,.20,.24),mix(ZONE==2?vec3(.008,.040,.045):vec3(.014,.035,.075),ZONE==2?vec3(.02,.10,.10):vec3(.03,.10,.13),smoothstep(-.1,.7,hh)),smoothstep(.0,4.,depth)),vec3(.75,.82,.88),foam.mul(.65));m.roughnessNode=mix(float(.075),.8,foam);m.metalnessNode=float(.05);m.opacityNode=max(smoothstep(-.02,1.6,depth).mul(.55).add(.42),foam);
 const s=new T.Mesh(g,m);s.receiveShadow=true;s.position.y=.0;return s}
export function grass(count,R=84){
 const b=new T.BufferGeometry();const seg=3,pos=[],idx=[];for(let i=0;i<=seg;i++){const y=i/seg,w=(1-y*y*.92)*.5;pos.push(-w,y,0,w,y,0);if(i<seg){const k=i*2;idx.push(k,k+1,k+2,k+1,k+3,k+2)}}
 const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(pos.map((_,i)=>i%3==1?1:0),3));g.setIndex(idx);const r=rng(5),o=new Float32Array(count*4);for(let i=0;i<count;i++){const cl=r()<.6;o[i*4]=r()*R;o[i*4+1]=r()*R;o[i*4+2]=r();o[i*4+3]=r()}g.setAttribute('iO',new T.InstancedBufferAttribute(o,4));g.instanceCount=count;
 const m=new T.MeshStandardNodeMaterial({side:T.DoubleSide,roughness:.85});const io=attribute('iO','vec4');const cam=U.player.xz;
 const base=io.xy.add(floor(cam.sub(io.xy).div(R).add(.5)).mul(R));const mk=texture(mTex,toUV(base)).level(0);const h=texture(hTex,toUV(base)).level(0).r;
 const rice=smoothstep(.45,.7,mk.g);const dens=mix(mk.b,.42,rice).mul(mk.a.oneMinus());const dist=length(base.sub(cam));const on=step(io.z,dens).mul(smoothstep(R*.5,R*.36,dist));
 const clump=mx_noise_float(vec3(base.mul(.11),2.)).mul(.5).add(.75);const ht=mix(mix(float(.28),.62,io.w).mul(clump),mix(float(.5),.8,io.w),rice).mul(on);const wd=mix(float(.075),.042,rice).mul(on).mul(dist.mul(.022).add(1.));
 const a=io.w.mul(6.283).add(io.z.mul(40.));const y=positionGeometry.y;const wv=mx_noise_float(vec3(base.mul(.055).add(time.mul(vec2(.55,.3))),0.)).mul(.75).add(sin(time.mul(2.2).add(a)).mul(.1)).add(.18);
 const away=base.sub(cam);const push=smoothstep(1.3,.15,dist).mul(.7);const bend=vec2(wv.mul(.75),wv.mul(.32)).add(away.div(max(dist,.05)).mul(push)).add(vec2(cos(a),sin(a)).mul(.25)).mul(y.mul(y)).mul(ht);
 m.positionNode=vec3(base.x.add(cos(a).mul(positionGeometry.x).mul(wd)).add(bend.x),h.sub(.04).add(y.mul(ht).mul(float(1.).sub(push.mul(.55)))),base.y.add(sin(a).mul(positionGeometry.x).mul(wd)).add(bend.y));
 const vc=N.varying(vec3(y,rice,clump));const tint=N.varying(io.w);
 const gc=mix(vec3(.028,.058,.036),mix(vec3(.13,.21,.115),vec3(.22,.24,.12),tint.mul(tint)),vc.x.mul(vc.x.mul(.4).add(.6)));const rc=mix(vec3(.03,.07,.05),vec3(.20,.31,.15),vc.x);
 m.colorNode=mix(gc,rc,vc.y).mul(vc.z.mul(.5).add(.55));m.normalNode=transformNormalToView(normalize(vec3(cos(a).mul(.25),1.,sin(a).mul(.25))));
 m.emissiveNode=vec3(.10,.15,.13).mul(vc.x.mul(vc.x)).mul(.22);
 const s=new T.Mesh(g,m);s.frustumCulled=false;s.receiveShadow=true;return s}
const natMeshes=n=>{const o=[];const r=A.nature.scene.children.find(c=>c.name===n);r.updateMatrixWorld(true);r.traverse(m=>{if(m.isMesh){const g=m.geometry.clone();for(const k of Object.keys(g.attributes)){const at=g.attributes[k];if(k=='position'||k=='normal'){const f=new Float32Array(at.count*3);for(let i=0;i<at.count;i++){f[i*3]=at.getX(i);f[i*3+1]=at.getY(i);f[i*3+2]=at.getZ(i)}g.setAttribute(k,new T.BufferAttribute(f,3))}}g.applyMatrix4(m.matrixWorld);o.push([g,m.material])}});return o};
// Distance detail (light version): far cells swap to a reduced mesh that shares the same vertices.
const lods=[];export function lod(c){for(const l of lods){const s=l.s,d=Math.hypot(s.center.x-c.x,s.center.z-c.z)-s.radius,far=d>(l.far?30:36);if(far!=l.far){l.far=far;l.a.visible=!far;l.b.visible=far}}}
function reduce(g,leaf){const ix=g.index.array instanceof Uint32Array?g.index.array:new Uint32Array(g.index.array);if(ix.length<900)return null;const p=g.attributes.position.array;
 const T0=Math.floor(ix.length*(leaf?.45:.22)/3)*3;if(!leaf){let r=MeshoptSimplifier.simplify(ix,p,3,T0,.08,['Permissive','Prune'])[0];if(r.length>T0*1.6)r=MeshoptSimplifier.simplifySloppy(ix,p,3,null,T0,.05)[0];return r}
 // leaves are separate cards: keep about half of them
 const n=p.length/3,f=new Uint32Array(n);for(let i=0;i<n;i++)f[i]=i;const q=i=>{while(f[i]!=i)i=f[i]=f[f[i]];return i};for(let i=0;i<ix.length;i+=3){const a=q(ix[i]);f[q(ix[i+1])]=a;f[q(ix[i+2])]=a}const o=[];for(let i=0;i<ix.length;i+=3){const r=q(ix[i]);if((Math.imul(r+1,2654435761)>>>0)/4294967296<.5)o.push(ix[i],ix[i+1],ix[i+2])}return new Uint32Array(o)}
export const brush=new Set();const bk=(x,z)=>Math.round(x/1.4)+','+Math.round(z/1.4);export const inBrush=(x,z)=>brush.has(bk(x,z));export const colliders=[];// {x,z,r}
export const putter=scene=>(name,list,tint,o={})=>{if(/Fern|Bush|Plant|Flower/.test(name))for(const p of list)for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])brush.add(bk(p[0]+a*.8,p[1]+b*.8));for(const[g,mt]of natMeshes(name)){const leaf=!/bark|rock|trunk/i.test(mt.name)&&(mt.alphaTest>0||mt.transparent||/leaves|leaf|flower|cherry/i.test(mt.name));const m=new T.MeshStandardNodeMaterial({side:leaf?T.DoubleSide:T.FrontSide,roughness:leaf?.75:.95,metalness:0});
   if(mt.map){const t=texture(mt.map);if(leaf){m.alphaTest=.45;m.opacityNode=t.a}let c=t.rgb;if(tint&&leaf)c=lum(c).mul(uniform(new T.Vector3(...tint).multiplyScalar(o.gain||2.2)));else if(!leaf)c=mix(vec3(lum(c)),c,.55).mul(uniform(new T.Vector3(...(o.solid||[.85,.85,.9]))));m.colorNode=c}
   if(mt.normalMap&&!leaf)m.normalMap=mt.normalMap;
   if(leaf){const sway=sin(time.mul(1.1).add(positionGeometry.x.mul(.6)).add(positionGeometry.y.mul(.3))).mul(.05).mul(positionGeometry.y.mul(.12));m.positionNode=positionGeometry.add(vec3(sway,0.,sway.mul(.6)));m.normalNode=N.normalView.mul(1.);if(tint)m.emissiveNode=m.colorNode.mul(uniform(o.glow||.1))}
   const cells={};const heavy=(g.index?g.index.count:g.attributes.position.count)/3*list.length>30000;const low=OPT.light&&heavy?reduce(g,leaf):null,CS=OPT.light?105:120;for(const p of list){const k=heavy?Math.floor(p[0]/CS)+','+Math.floor(p[1]/CS):0;(cells[k]??=[]).push(p)}const iP=attribute('iP','vec4'),iQ=attribute('iQ','vec3');const rot=v=>{const c=cos(iQ.x),n=sin(iQ.x);const t=vec3(v.x,v.y.sub(v.z.mul(iQ.y)),v.z.add(v.y.mul(iQ.y)));return vec3(t.x.mul(c).add(t.z.mul(n)),t.y.add(t.x.mul(iQ.y).mul(.5)),t.z.mul(c).sub(t.x.mul(n)))};const local=m.positionNode||positionGeometry;
   m.positionNode=Fn(()=>{normalLocal.assign(normalize(rot(normalLocal)));return rot(local.mul(vec3(iP.w,iP.w.mul(iQ.z),iP.w))).add(iP.xyz)})();
   for(const L of Object.values(cells)){const ig=new T.InstancedBufferGeometry();for(const k in g.attributes)ig.setAttribute(k,g.attributes[k]);ig.setIndex(g.index);const P4=new Float32Array(L.length*4),Q3=new Float32Array(L.length*3);const box=new T.Box3(),c3=new T.Vector3();g.computeBoundingSphere();const gr=g.boundingSphere.radius+g.boundingSphere.center.length();L.forEach(([x,z,sc,ry,tl=0,dy=0],i)=>{const y=height(x,z)-.12*sc+dy;P4.set([x,y,z,sc],i*4);Q3.set([ry,tl,o.sy||1],i*3);box.expandByPoint(c3.set(x-gr*sc,y-gr*sc,z-gr*sc));box.expandByPoint(c3.set(x+gr*sc,y+gr*sc,z+gr*sc))});ig.setAttribute('iP',new T.InstancedBufferAttribute(P4,4));ig.setAttribute('iQ',new T.InstancedBufferAttribute(Q3,3));ig.instanceCount=L.length;ig.boundingBox=box;ig.boundingSphere=box.getBoundingSphere(new T.Sphere());const im=new T.Mesh(ig,m);im.castShadow=!o.noShadow;im.receiveShadow=true;scene.add(im);if(low){const fg=new T.InstancedBufferGeometry();for(const k in ig.attributes)fg.setAttribute(k,ig.attributes[k]);fg.setIndex(new T.BufferAttribute(low,1));fg.instanceCount=ig.instanceCount;fg.boundingBox=ig.boundingBox;fg.boundingSphere=ig.boundingSphere;const fm=new T.Mesh(fg,m);fm.receiveShadow=true;fm.castShadow=false;fm.visible=false;scene.add(fm);lods.push({a:im,b:fm,s:ig.boundingSphere,far:false})}}}};
export function scatter(scene){
 const r=rng(11),put=putter(scene);
 const free=(x,z,pr=5)=>pathDist(x,z)>pr&&slope(x,z)<.45&&height(x,z)>2.6&&PADS.every(p=>Math.hypot(x-p[0],z-p[1])>p[2]*.85);
 const area=(n,f,pr,sc,col)=>{const o=[];let k=0;while(o.length<n&&k++<n*60){const p=f();if(!p||!free(p[0],p[1],pr))continue;if(o.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<sc[2]))continue;const s=lerp(sc[0],sc[1],r());o.push([p[0],p[1],s,r()*6.28,(r()-.5)*.08]);if(col)colliders.push({x:p[0],z:p[1],r:col*s})}return o};
 const any=()=>[(r()-.5)*420,lerp(-165,310,r())],near=(x,z,R)=>()=>{const a=r()*6.28,d=Math.sqrt(r())*R;return[x+Math.cos(a)*d,z+Math.sin(a)*d]};
 const grove=near(100,60,62),bal=near(-106,42,58);
 put('CherryBlossom_1',[...area(15,grove,7,[.7,1.05,9],.5),...area(16,any,8,[.7,1,14],.5)],[.80,.62,.98],{glow:.16,gain:1.9});put('CherryBlossom_3',area(13,grove,7,[.65,.95,9],.5),[.92,.66,.92],{glow:.16,gain:1.9});
 put('TwistedTree_1',[...area(9,bal,7,[.7,1,11],.55),...area(12,any,8,[.6,.9,16],.55)],[.42,.72,.62],{gain:2.3});put('TwistedTree_3',area(16,any,8,[.6,.95,15],.55),[.38,.62,.60],{gain:2.3});
 put('CommonTree_1',area(56,any,6,[1,1.9,7],.35),[.42,.62,.40]);put('CommonTree_3',area(46,any,6,[1,1.7,7],.35),[.36,.58,.42]);
 // the giant balete: home of the Kapre
 const bz=[[-116,36,2.5,.6]];put('TwistedTree_5',bz,[.36,.66,.66],{gain:2.1,glow:.14});colliders.push({x:-116,z:36,r:3.2});
 put('Rock_Big_1',area(26,any,7,[.7,1.7,14],2.1));put('Rock_Big_2',area(22,any,7,[.7,1.5,14],2.3));put('Rock_Medium_1',area(50,any,5,[.5,1.2,8],1.1));put('Rock_Medium_3',area(40,any,5,[.5,1.1,8],1.2));
 const nb=f=>{if(OPT.light)f*=.75;const o=[];let k=0;while(o.length<f&&k++<f*40){const[x,z]=any();if(pathDist(x,z)<3.6||slope(x,z)>.6||height(x,z)<2.6||maskAt(x,z,1)>.35)continue;o.push([x,z,lerp(.6,1.2,r()),r()*6.28])}return o};
 put('Fern_1',nb(260),[.28,.5,.34],{noShadow:1,gain:1.1});put('Bush_Common_Flowers',nb(110),[.36,.56,.42],{gain:1.5});put('Plant_1_Big',nb(80),[.35,.55,.36],{noShadow:1,gain:1.1});put('Flower_3_Group',nb(130),null,{noShadow:1});put('Mushroom_Common',nb(60),null,{noShadow:1,solid:[.6,1.1,1.15]});
 // shore rocks
 const sr=[];for(let i=0;i<34;i++){const a=r()*6.28,d=lerp(45,120,r());const x=Math.cos(a)*d,z=-262+Math.sin(a)*d*.75;if(Math.abs(x)<14||z>-196)continue;sr.push([x,z,lerp(.9,2.4,r()),r()*6.28,(r()-.5)*.5,1.8])}put('Rock_Big_1',sr,null,{solid:[.5,.53,.62]})}
export const wood=(tint=[.62,.5,.42],s=.5)=>{const m=new T.MeshStandardNodeMaterial({roughness:.85});const t=texture(A.tex.MedievalWood_C,uv().mul(s)).rgb;m.colorNode=mix(vec3(lum(t)),t,.6).mul(uniform(new T.Vector3(...tint))).mul(1.3);m.normalMap=A.tex.MedievalWood_N;return m};
export const lanterns=[],glows=[];
export function hut(scene,x,z,ry,s=1){
 const G=new T.Group(),w=[],rf=[],tr=[],b=(a,W,Hh,D,X,Y,Z,rx=0,rz=0,ry=0)=>{const g=new T.BoxGeometry(W,Hh,D);g.rotateX(rx);g.rotateZ(rz);g.rotateY(ry);g.translate(X,Y,Z);a.push(g)};
 for(const X of[-2.4,0,2.4])for(const Z of[-1.9,1.9])b(w,.2,5.2,.2,X,1.2,Z);b(w,5.4,.18,4.4,0,1.5,0);b(tr,4.8,2.1,.1,0,2.6,-1.85);for(const X of[-2.35,2.35])b(tr,.1,2.1,3.7,X,2.6,0);b(tr,1.5,2.1,.1,-1.65,2.6,1.85);b(tr,1.5,2.1,.1,1.65,2.6,1.85);b(tr,1.9,.5,.1,0,3.4,1.85);
 for(let i=0;i<5;i++)b(w,1.5,.1,.32,0,.25+i*.28,3.6-i*.33);b(w,.1,.1,2.2,-.8,1,2.9,.72);b(w,.1,.1,2.2,.8,1,2.9,.72);for(const X of[-2.6,2.6])b(w,.1,.8,.1,X,1.95,2.15);b(w,1.6,.08,.08,-1.8,2.3,2.15);b(w,1.6,.08,.08,1.8,2.3,2.15);
 // layered thatch
 for(let k=0;k<6;k++){const f=k/6;const g=new T.CylinderGeometry(lerp(4.35,.5,(k+1)/6)*.98,lerp(4.7,.9,f),.78,4,1,true);g.rotateY(Math.PI/4);g.scale(1,1,.84);g.translate(0,3.72+k*.6,0);rf.push(g)}b(w,.16,1.4,.16,-.45,7.3,0,0,.5);b(w,.16,1.4,.16,.45,7.3,0,0,-.5);
 const th=new T.MeshStandardNodeMaterial({roughness:1,side:T.DoubleSide});const st=mx_noise_float(vec3(uv().x.mul(130.),uv().y.mul(2.),0.));th.colorNode=mix(vec3(.10,.085,.07),vec3(.40,.33,.24),st.mul(.5).add(.5).mul(uv().y.mul(.55).add(.5)));
 for(const[a,m]of[[w,wood()],[tr,wood([.8,.62,.45],.9)],[rf,th]]){const q=new T.Mesh(BGU.mergeGeometries(a),m);q.castShadow=q.receiveShadow=true;G.add(q)}
 const gl=new T.Mesh(new T.PlaneGeometry(1.1,1.7),new T.MeshBasicNodeMaterial({color:new T.Color(2.6,1.35,.5)}));gl.position.set(0,2.5,1.72);G.add(gl);
 G.position.set(x,height(x,z)-.1,z);G.rotation.y=ry;G.scale.setScalar(s);scene.add(G);colliders.push({x,z,r:3.1*s})}
const lampG=new T.IcosahedronGeometry(.24,1);
export function lantern(scene,x,z,h=2.6,post=true){const y=height(x,z);if(post){const p=new T.Mesh(new T.CylinderGeometry(.05,.08,h+.5,6),wood());p.position.set(x,y+h/2,z);p.castShadow=true;scene.add(p);const a=new T.Mesh(new T.BoxGeometry(.7,.06,.06),p.material);a.position.set(x+.3,y+h+.2,z);scene.add(a)}
 const m=new T.Mesh(lampG,new T.MeshBasicNodeMaterial({color:new T.Color(3.4,1.75,.62)}));m.position.set(x+(post?.55:0),y+h-.12,z);m.scale.set(1,1.3,1);scene.add(m);lanterns.push(m.position.clone())}
export function structures(scene){
 for(const[x,z,r,s]of[[-19,276,.9,1.05],[17,284,-.7,1.1],[-15,248,1.9,1],[21,256,-1.7,1],[0,300,0,1.35]])hut(scene,x,z,r,s);
 for(const[x,z]of[[-6,262],[7,250],[-5,232],[14,216],[-10,181],[-13,148],[-29,116],[-13,84],[10,38],[25,-2],[9,-46],[-18,-92],[-10,-128],[5,-172],[-5,-206],[5,-226]])lantern(scene,x,z);
 // bones of the elder serpent
 const bone=new T.MeshStandardNodeMaterial({roughness:.7});const bn=mx_fractal_noise_float(positionWorld.mul(vec3(.5,.12,.5)),4).mul(.5).add(.5);bone.colorNode=mix(vec3(.20,.21,.23),vec3(.68,.66,.60),smoothstep(.25,.7,bn)).mul(mix(vec3(.3,.42,.38),vec3(1.),smoothstep(0.,7.,positionWorld.y)));bone.normalMap=A.tex.Rock026_N;
 const gs=[];const rib=(z,s,side,k)=>{const pts=[];for(let i=0;i<=9;i++){const t=i/9,a=lerp(-.35,1.42,t);pts.push(new T.Vector3(side*(Math.cos(a)*31*s+4),Math.sin(a)*33*s-1,z+Math.sin(t*2.6)*4*(k%2?1:-1)*.4-t*3))}const c=new T.CatmullRomCurve3(pts),g=new T.TubeGeometry(c,34,1,8,false);const p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){const t=(Math.floor(i/9))/34,rad=lerp(1.9,.28,Math.pow(t,1.25))*s*(1+.12*noise(i*.3,k));p.setXYZ(i,p.getX(i)+n.getX(i)*(rad-1),p.getY(i)+n.getY(i)*(rad-1),p.getZ(i)+n.getZ(i)*(rad-1))}gs.push(g)};
 for(let k=0;k<8;k++){const s=1+.35*Math.sin((k+1)/9*Math.PI)-.12*(k==5);const z=-212-k*17;if(k!=4)rib(z,s*(k==2?.8:1),1,k);if(k!=1)rib(z-3,s*(k==6?.72:1),-1,k+3)}
 for(let k=0;k<11;k++){const g=new T.CylinderGeometry(3.1,3.6,5.2,9);g.rotateX(Math.PI/2);g.scale(1,.8,1);g.rotateY(.15*Math.sin(k));g.translate(64+Math.sin(k*.5)*13,1.4+Math.sin(k)*.8,-200-k*12);gs.push(g.toNonIndexed?g:g)}
 const mm=new T.Mesh(BGU.mergeGeometries(gs.map(g=>{const q=g.index?g.toNonIndexed():g;q.computeVertexNormals();return q})),bone);mm.castShadow=mm.receiveShadow=true;scene.add(mm);
 // moon shards and water falling upward
 const sm=new T.MeshStandardNodeMaterial({roughness:.5});const sn=mx_fractal_noise_float(positionLocal.mul(.35),4);sm.colorNode=mix(vec3(.55,.60,.70),vec3(.92,.90,.82),sn.mul(.5).add(.5));sm.emissiveNode=vec3(.55,.68,.92).mul(smoothstep(.12,.0,abs(sn)).mul(1.5).add(.13));
 const shards=[];const r=rng(9);for(const[x,y,z,s]of[[-46,46,-330,11],[58,62,-352,14],[12,84,-400,18],[-88,72,-372,9],[96,40,-300,7],[-24,30,-300,4],[34,34,-296,3.4]]){const g=new T.IcosahedronGeometry(1,3);const p=g.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i),b=p.getY(i),c=p.getZ(i);const k=1+.26*noise(a*1.3+s,b*1.3+c)+.1*noise(a*4,c*4+b*3);p.setXYZ(i,a*k,(b>0?b*.62:b*1.25)*k,c*k)}g.computeVertexNormals();const m=new T.Mesh(g,sm);m.position.set(x,y,z);m.scale.setScalar(s);m.userData={y,ph:r()*6};shards.push(m);scene.add(m);
  if(s>6){const w=s*.42,fg=new T.CylinderGeometry(w*.32,w*.62,y,18,24,true);const fm=new T.MeshBasicNodeMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending});const q=uv();const st=mx_noise_float(vec3(q.x.mul(26.),q.y.mul(3.).sub(time.mul(1.1)),uniform(x)));const st2=mx_noise_float(vec3(q.x.mul(9.),q.y.mul(1.4).sub(time.mul(.7)),uniform(x+4)));fm.colorNode=vec3(.42,.58,.82).mul(smoothstep(-.15,.7,st.add(st2)).mul(smoothstep(1.,.75,q.y)).mul(smoothstep(0.,.05,q.y))).mul(.62);const f=new T.Mesh(fg,fm);f.position.set(x,y/2-1,z);scene.add(f)}}
 // shrine rings
 const stone=new T.MeshStandardNodeMaterial({roughness:.9});stone.colorNode=vec3(lum(texture(A.tex.Rock051_C,positionWorld.xy.add(positionWorld.z).mul(.3)).rgb)).mul(vec3(.72,.75,.84));stone.normalMap=A.tex.Rock051_N;const sg=[];
 const ring=(x,z,R,n,hh)=>{for(let i=0;i<n;i++){const a=i/n*6.283,X=x+Math.cos(a)*R,Z=z+Math.sin(a)*R;const g=new T.CylinderGeometry(.32,.62,hh*(1+.3*Math.sin(i*5)),5);g.rotateY(i);g.rotateZ(.08*Math.sin(i*3));g.translate(X,height(X,Z)+hh*.4,Z);sg.push(g.toNonIndexed());colliders.push({x:X,z:Z,r:.7})}};ring(98,-114,15,10,3.8);ring(-98,-48,9,7,2.6);ring(168,-20,6.5,4,2.2);
 const sm2=new T.Mesh(BGU.mergeGeometries(sg),stone);sm2.castShadow=sm2.receiveShadow=true;scene.add(sm2);
 return{shards,stone,bone}}
export function motes(n=900){const g=new T.InstancedBufferGeometry();const q=new T.PlaneGeometry(1,1);g.index=q.index;g.setAttribute('position',q.attributes.position);g.setAttribute('uv',q.attributes.uv);const r=rng(3),o=new Float32Array(n*4);for(let i=0;i<n*4;i++)o[i]=r();g.setAttribute('iM',new T.InstancedBufferAttribute(o,4));g.instanceCount=n;
 const m=new T.MeshBasicNodeMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false});const i=attribute('iM','vec4');const R=70;const b=i.xy.mul(R);const drift=vec2(sin(time.mul(.3).add(i.z.mul(40.))),cos(time.mul(.23).add(i.w.mul(50.)))).mul(1.6);const p=b.add(floor(U.player.xz.sub(b).div(R).add(.5)).mul(R)).add(drift);const h=max(texture(hTex,toUV(p)).level(0).r,0.);
 const c=vec3(p.x,h.add(i.z.mul(i.z).mul(7.)).add(.4).add(sin(time.mul(.5).add(i.w.mul(30.))).mul(.4)),p.y);const v=N.cameraViewMatrix.mul(vec4(c,1.));const s=i.w.mul(.06).add(.05);m.vertexNode=N.cameraProjectionMatrix.mul(v.add(vec4(positionGeometry.xy.mul(s),0.,0.)));
 const bl=N.varying(sin(time.mul(i.w.mul(1.4).add(.5)).add(i.z.mul(90.))).mul(.5).add(.5));const k=N.varying(i.z);const d=smoothstep(.5,.0,length(uv().sub(.5)));m.colorNode=(ZONE==2?mix(vec3(.45,1.,.55),vec3(1.,.95,.35),step(.4,k)):mix(vec3(.5,.85,1.),vec3(1.,.82,.42),step(.45,k))).mul(d.mul(d)).mul(bl).mul(2.2);const s2=new T.Mesh(g,m);s2.frustumCulled=false;return s2}
