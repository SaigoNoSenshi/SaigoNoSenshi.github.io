// Things that move by their own weight: fallen bodies, planted feet, cloth, and broken pieces.
import*as T from'three/webgpu';import{height}from'./terrain.js';
const V=()=>new T.Vector3(),Q=()=>new T.Quaternion();const Y=new T.Vector3(0,1,0);
const a=V(),b=V(),c=V(),d=V(),q=Q(),q2=Q(),pq=Q();const clamp=(x,l,h)=>x<l?l:x>h?h:x;
export const ENV={col:[],light:false};
const normalAt=(x,z,o)=>o.set(height(x-.25,z)-height(x+.25,z),.5,height(x,z-.25)-height(x,z+.25)).normalize();
// ---------------------------------------------------------------- bodies
const J=['pelvis','spine_03','Head','upperarm_l','lowerarm_l','hand_l','upperarm_r','lowerarm_r','hand_r','thigh_l','calf_l','foot_l','thigh_r','calf_r','foot_r'],TIP=15;
const ST=[[0,1],[1,2],[2,TIP],[1,TIP],[1,3],[1,6],[0,9],[0,12],[3,6],[9,12],[3,9],[6,12],[3,12],[6,9],[2,3],[2,6],[3,4],[4,5],[6,7],[7,8],[9,10],[10,11],[12,13],[13,14],[0,10,.5],[0,13,.5]];
const FOLD=[[3,5,.42],[6,8,.42],[9,11,.5],[12,14,.5],[TIP,0,.86],[10,13,.1],[11,14,.1]];
export class Ragdoll{
 constructor(h,v){const B=h.b,k=h.group.scale.x;this.h=h;this.k=k;this.t=0;this.still=0;h.group.updateMatrixWorld(true);this.P=J.map(n=>B[n].getWorldPosition(V()));this.P.push(B.Head.localToWorld(V().set(0,0,0)));const up=V().copy(this.P[2]).sub(this.P[1]).normalize();this.P[TIP].addScaledVector(up,.2*k);
  this.R=J.map((_,i)=>(i==0||i==1?.13:i==2?.09:.06)*k);this.R.push(.1*k);this.S=ST.map(s=>[s[0],s[1],this.P[s[0]].distanceTo(this.P[s[1]]),s[2]||1]);this.F=FOLD.map(([i,j,f])=>[i,j,f>.15?f*(i==TIP?this.P[i].distanceTo(this.P[j]):this.P[i].distanceTo(this.P[i+1])+this.P[i+1].distanceTo(this.P[j])):f*k*1.4]);
  // the blow lands high, so the chest leads and the legs trail
  const y0=this.P[0].y,w=(Math.random()-.5)*3;this.O=this.P.map((p,i)=>{const s=clamp(.75+(p.y-y0)*.55/k,.45,1.3);return V().copy(p).addScaledVector(a.set(v[0]*s+w*(p.z-this.P[0].z),v[1]*(i>8&&i<15?.8:1),v[2]*s-w*(p.x-this.P[0].x)),-1/60)});
  this.W0=J.map(n=>B[n].getWorldQuaternion(Q()));this.s1=B.spine_01&&B.spine_01.getWorldQuaternion(Q());this.s2=B.spine_02&&B.spine_02.getWorldQuaternion(Q());this.I=this.P.map(p=>p.clone());this.fp=this.frame(this.I,9,12,0,1,Q());this.fc=this.frame(this.I,3,6,1,2,Q());
  const m=this.P[0];this.col=ENV.col.filter(o=>Math.hypot(o.x-m.x,o.z-m.z)<o.r+7);this.acc=0;this.hits=0}
 frame(P,l,r,lo,hi,o){const x=V().copy(P[l]).sub(P[r]).normalize(),y=V().copy(P[hi]).sub(P[lo]).normalize(),z=V().crossVectors(x,y).normalize();y.crossVectors(z,x);return o.setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))}
 tick(dt){const P=this.P,O=this.O,k=this.k;let mv=0;for(let i=0;i<P.length;i++){a.copy(P[i]).sub(O[i]).multiplyScalar(.992);mv+=a.lengthSq();O[i].copy(P[i]);P[i].add(a);P[i].y-=17*dt*dt}
  for(let it=0;it<7;it++){for(const[i,j,l,w]of this.S){a.copy(P[j]).sub(P[i]);const L=a.length()||1e-5;if(w<1&&L>l*.82&&L<l*1.12)continue;a.multiplyScalar((L-l)/L*.5*w);P[i].add(a);P[j].sub(a)}for(const[i,j,l]of this.F){a.copy(P[j]).sub(P[i]);const L=a.length()||1e-5;if(L<l){a.multiplyScalar((L-l)/L*.5);P[i].add(a);P[j].sub(a)}}
   for(let i=0;i<P.length;i++){const p=P[i],g=Math.max(height(p.x,p.z),-.5)+this.R[i];if(p.y<g){const vy=p.y-O[i].y;if(it==0&&vy<-.05)this.hits=Math.max(this.hits,-vy*60);p.y=g;if(it==0){O[i].y=p.y+vy*.16;O[i].x+=(p.x-O[i].x)*.42;O[i].z+=(p.z-O[i].z)*.42}}for(const o of this.col){const X=p.x-o.x,Z=p.z-o.z,D=Math.hypot(X,Z),r=o.r*.86+this.R[i];if(D<r&&D>1e-4){p.x=o.x+X/D*r;p.z=o.z+Z/D*r}}}}
  this.still=mv<.00006*k?this.still+dt:0}
 update(dt){this.t+=dt;if(this.done)return 0;this.hits=0;this.acc=Math.min(this.acc+dt,.07);while(this.acc>=1/60){this.acc-=1/60;this.tick(1/60)}if(this.still>.4||this.t>4)this.done=1;this.pose();return this.hits}
 set(n,w){const o=this.h.b[n];if(!o)return;o.parent.getWorldQuaternion(pq);o.quaternion.copy(pq.invert()).multiply(w)}
 pose(){const P=this.P,I=this.I,B=this.h.b,W=this.W0;const dp=this.frame(P,9,12,0,1,Q()).multiply(q.copy(this.fp).invert()),dc=this.frame(P,3,6,1,2,Q()).multiply(q.copy(this.fc).invert());
  const pe=B.pelvis;pe.parent.updateWorldMatrix(true,false);pe.position.copy(pe.parent.worldToLocal(a.copy(P[0])));this.set('pelvis',q2.copy(dp).multiply(W[0]));
  if(this.s1)this.set('spine_01',q2.copy(dp).slerp(dc,.33).multiply(this.s1));if(this.s2)this.set('spine_02',q2.copy(dp).slerp(dc,.66).multiply(this.s2));this.set('spine_03',q2.copy(dc).multiply(W[1]));
  const aim=(i,j,D)=>{b.copy(I[j]).sub(I[i]).normalize().applyQuaternion(D);c.copy(P[j]).sub(P[i]).normalize();return Q().setFromUnitVectors(b,c).multiply(D)};
  this.set('Head',q2.copy(aim(2,TIP,dc)).multiply(W[2]));for(const[i,D]of[[3,dc],[6,dc],[9,dp],[12,dp]]){const u=aim(i,i+1,D);this.set(J[i],q2.copy(u).multiply(W[i]));const l=aim(i+1,i+2,u);this.set(J[i+1],q2.copy(l).multiply(W[i+1]))}}}
// ---------------------------------------------------------------- feet
export function feet(R,G){const o={l:0,r:0},N={l:V().copy(Y),r:V().copy(Y)};let dr=0,save=null;const A=V(),K=V(),C=V(),E=V(),ax=V(),fq={l:Q(),r:Q()};
 const spin=(n,w)=>{const x=R.b[n];save.push([x,x.quaternion.clone()]);x.parent.getWorldQuaternion(pq);x.quaternion.premultiply(q2.copy(pq).invert().multiply(w).multiply(pq));x.updateWorldMatrix(false,true)};
 return{undo(){if(!save)return;for(const[x,v]of save.reverse())v.isVector3?x.position.copy(v):x.quaternion.copy(v);save=null},
 run(dt,w,lift=0){if(w<.02&&Math.abs(dr)<.004)return;save=[];const b=R.b,y=G.position.y-lift,k=G.scale.x;G.updateWorldMatrix(true,false);b.pelvis.updateWorldMatrix(true,true);const e=1-Math.exp(-13*dt);const T0={};
  for(const s of['l','r']){const f=b['foot_'+s].getWorldPosition(V());T0[s]=f;const h=clamp(height(f.x,f.z)-y,-.42,.42)*w;o[s]+=(h-o[s])*e;normalAt(f.x,f.z,c);N[s].lerp(c,e).normalize();b['foot_'+s].getWorldQuaternion(fq[s])}
  dr+=(Math.min(o.l,o.r,0)-dr)*e;const pe=b.pelvis;save.push([pe,pe.position.clone()]);pe.getWorldPosition(a);a.y+=dr;pe.position.copy(pe.parent.worldToLocal(a));pe.updateWorldMatrix(false,true);
  for(const s of['l','r']){const th='thigh_'+s,ca='calf_'+s,fo='foot_'+s;b[th].getWorldPosition(A);b[ca].getWorldPosition(K);b[fo].getWorldPosition(C);E.copy(T0[s]);E.y+=o[s];if(E.distanceToSquared(C)<2e-5)continue;
   const l1=A.distanceTo(K),l2=K.distanceTo(C),D=clamp(A.distanceTo(E),Math.abs(l1-l2)+.02,(l1+l2)*.998),D0=A.distanceTo(C);const ang=x=>Math.acos(clamp((l1*l1+l2*l2-x*x)/(2*l1*l2),-1,1));const dl=ang(D)-ang(D0);
   ax.copy(A).sub(K).cross(a.copy(C).sub(K));if(ax.lengthSq()<1e-6)ax.set(1,0,0).applyQuaternion(G.quaternion);ax.normalize();spin(ca,q.setFromAxisAngle(ax,dl));b[fo].getWorldPosition(C);spin(th,q.setFromUnitVectors(a.copy(C).sub(A).normalize(),d.copy(E).sub(A).normalize()));
   // keep the sole as animated, then lay it along the ground
   const f=b[fo];save.push([f,f.quaternion.clone()]);q.setFromUnitVectors(Y,N[s]);q2.identity().slerp(q,w*.85).multiply(fq[s]);f.parent.getWorldQuaternion(pq);f.quaternion.copy(pq.invert()).multiply(q2)}}}}
// ---------------------------------------------------------------- cloth
export function cloth(R,G,mesh,nx,ny){ // mesh: a plane of (nx+1)*(ny+1) points already hung in the T pose, pinned along its first row
 const g=mesh.geometry,p=g.attributes.position,n=p.count,W=nx+1;mesh.updateWorldMatrix(true,false);const P=[],O=[],pin=[],s3=R.b.spine_03;for(let i=0;i<n;i++){const w=V().fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld);P.push(w);O.push(w.clone());if(i<W)pin.push(s3.worldToLocal(w.clone()))}
 const L=[];const add=(i,j,w)=>L.push([i,j,P[i].distanceTo(P[j]),w]);for(let y=0;y<=ny;y++)for(let x=0;x<=nx;x++){const i=y*W+x;if(y<ny)add(i,i+W,1);if(x<nx)add(i,i+1,.9);if(x<nx&&y<ny){add(i,i+W+1,.5);add(i+1,i+W,.5)}if(y<ny-1)add(i,i+2*W,.12)}
 mesh.removeFromParent();mesh.position.set(0,0,0);mesh.rotation.set(0,0,0);mesh.scale.set(1,1,1);G.add(mesh);mesh.frustumCulled=false;p.setUsage(T.DynamicDrawUsage);
 const inv=new T.Matrix4(),pe=V(),ch=V(),fw=V(),rt=V(),kn=V();let t=Math.random()*9,init=0,ks=G.scale.x;
 return dt=>{dt=Math.min(dt,.04);t+=dt;const k=G.scale.x;s3.updateWorldMatrix(true,false);R.b.pelvis.updateWorldMatrix(true,false);R.b.pelvis.getWorldPosition(pe);s3.getWorldPosition(ch);G.getWorldQuaternion(q);fw.set(0,0,1).applyQuaternion(q);rt.set(1,0,0).applyQuaternion(q);
  if(!init||pin.length&&P[0].distanceToSquared(a.copy(pin[0]).applyMatrix4(s3.matrixWorld))>1.2){init=1;for(let y=0;y<=ny;y++)for(let x=0;x<=nx;x++){const i=y*W+x;P[i].copy(pin[x]).applyMatrix4(s3.matrixWorld);P[i].y-=y/ny*1.05*k;P[i].addScaledVector(fw,-.05-.12*y/ny);O[i].copy(P[i])}}
  const ns=dt>1e-5?(ENV.light&&dt<.022?1:2):0,h=dt/(ns||1),wind=Math.sin(t*.7)*.6+.9;for(let st=0;st<ns;st++){for(let i=W;i<n;i++){a.copy(P[i]).sub(O[i]).multiplyScalar(.972);if(a.lengthSq()>.09)a.setLength(.3);O[i].copy(P[i]);P[i].add(a);const u=Math.sin(t*2.6+P[i].x*2.1+P[i].y*3.3)*wind;P[i].y-=8.5*h*h;P[i].addScaledVector(rt,u*1.5*h*h).addScaledVector(fw,(u-.55)*1.7*h*h)}
   for(let i=0;i<W;i++)P[i].copy(pin[i]).applyMatrix4(s3.matrixWorld);
   const IT=ENV.light?3:4;for(let it=0;it<IT;it++){for(const[i,j,l,w]of L){a.copy(P[j]).sub(P[i]);const D=a.length()||1e-5,r=l*k/ks;if(w<.2&&D>r*.8)continue;const f=(D-r)/D*w;if(i<W){P[j].addScaledVector(a,-f)}else{a.multiplyScalar(f*.5);P[i].add(a);P[j].sub(a)}}
    for(let i=W;i<n;i++){const y=P[i].y,top=ch.y+.12*k;c.copy(pe);if(y>pe.y)c.lerp(ch,clamp((y-pe.y)/(ch.y-pe.y),0,1));a.copy(P[i]).sub(c);const z=a.dot(fw),x=a.dot(rt),lim=(y>pe.y?-.15:-.17)*k;if(Math.abs(x)<.36*k&&z>lim)P[i].addScaledVector(fw,(lim-z)*.8);if(it==IT-1){const gr=height(P[i].x,P[i].z)+.03;if(y<gr){P[i].y=gr;O[i].lerp(P[i],.5)}}}}}
  inv.copy(G.matrixWorld).invert();for(let i=0;i<n;i++){a.copy(P[i]).applyMatrix4(inv);p.setXYZ(i,a.x,a.y,a.z)}p.needsUpdate=true;g.computeVertexNormals()}}
// ---------------------------------------------------------------- broken pieces
export class Debris{constructor(scene,max=150){this.s=scene;this.L=[];this.max=max}
 add(mesh,v,o={}){while(this.L.length>=this.max){this.s.remove(this.L[0].m);this.L.shift()}this.s.add(mesh);this.L.push({m:mesh,v:new T.Vector3(...v),w:new T.Vector3((Math.random()-.5)*(o.spin||16),(Math.random()-.5)*(o.spin||16),(Math.random()-.5)*(o.spin||16)),r:o.r||.08,t:0,life:o.life||4+Math.random()*1.5,e:o.e??.34,snd:o.snd,n:0})}
 update(dt){for(const o of this.L){o.t+=dt;if(o.rest){if(o.t>o.life){o.m.position.y-=dt*.25;if(o.t>o.life+1.4)o.x=1}continue}o.v.y-=16*dt;o.m.position.addScaledVector(o.v,dt);const w=o.w.length();if(w>.01)o.m.quaternion.premultiply(q.setFromAxisAngle(a.copy(o.w).divideScalar(w),w*dt));
   for(const c of ENV.col){const X=o.m.position.x-c.x,Z=o.m.position.z-c.z,R=c.r*.85+o.r;if(Math.abs(X)>R||Math.abs(Z)>R)continue;const D=Math.hypot(X,Z);if(D<R&&D>.01){const nx=X/D,nz=Z/D,vn=o.v.x*nx+o.v.z*nz;o.m.position.x=c.x+nx*R;o.m.position.z=c.z+nz*R;if(vn<0){o.v.x-=1.4*vn*nx;o.v.z-=1.4*vn*nz}}}
   const P=o.m.position,g=Math.max(height(P.x,P.z),-.6)+o.r;if(P.y<g){P.y=g;normalAt(P.x,P.z,b);const vn=o.v.dot(b);if(vn<0){if(vn<-2&&o.n++<2)o.snd?.(Math.min(1,-vn/8),P);o.v.addScaledVector(b,-vn*(1+(vn<-1?o.e:0)));o.v.multiplyScalar(.72);o.w.multiplyScalar(.62);o.w.x+=o.v.z*2.2;o.w.z-=o.v.x*2.2}if(o.v.lengthSq()<.12||o.t>o.life){o.rest=1}}}
  this.L=this.L.filter(o=>{if(o.x)this.s.remove(o.m);return!o.x})}
 clear(){for(const o of this.L)this.s.remove(o.m);this.L=[]}}
