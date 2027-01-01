// The opening. No narrator: the village sees the moon being eaten, makes all the noise it can, and loses.
// Cuts get shorter as the noise builds, then everything stops when the jaws close.
import*as T from'three/webgpu';import*as TR from'./terrain.js';import*as W from'./world.js';import{buildSerpent}from'./serpent.js';import*as AU from'./audio.js';import{clamp,lerp,ss}from'./util.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),H=(x,z)=>TR.height(x,z),K=2.6;
export const SIX=(()=>{const az=-.30,el=.42+.17*Math.sin(4.4);return V(Math.sin(az)*Math.cos(el),Math.sin(el),-Math.cos(az)*Math.cos(el))})();
const at=(c,d,o=[0,0,0])=>[c[0]+SIX.x*d+o[0],c[1]+SIX.y*d+o[1],c[2]+SIX.z*d+o[2]];
export function makeIntro(G,{fx,FX,P,hero,ui,mesh,metal}){
 const R=G.R,p=G.sim.p,sc=R.scene;const sea=[4,5.5,-348],M=V(...at(sea,64));const sp=buildSerpent();sp.group.scale.setScalar(K);sp.group.visible=false;sc.add(sp.group);sp.rage.value=0;sp.charge.value=0;
 const N=P.npc,old={};const put=(k,x,z,ry=Math.PI)=>{const g=N[k].group;old[k]??=[g.position.clone(),g.rotation.y];g.position.set(x,H(x,z),z);g.rotation.y=ry};
 // the village gathers on the path; everyone faces the sea
 put('elder',1.2,250);put('smith',-1.9,252.2,Math.PI-.15);put('merchant',3.9,252.6,Math.PI+.2);put('herb',-.2,253.8);put('mentor',-4.3,251,Math.PI-.3);
 // things to bang on
 const props=[];const hold=(k,b,m,pos,rot)=>{const h=N[k];m.position.set(...pos);m.rotation.set(...rot);h.b[b].add(m);props.push([h.b[b],m])};const br=metal('#c8954a',.36),ir=metal('#6a5f58',.5),wd=new T.MeshStandardNodeMaterial({color:'#6b4a33',roughness:.9});
br.side=ir.side=T.DoubleSide; const gongG=new T.LatheGeometry([[0,.035],[.055,.05],[.07,.02],[.27,.012],[.3,-.02],[.31,-.075],[.295,-.075]].map(a=>new T.Vector2(...a)),28),potG=new T.LatheGeometry([[0,0],[.13,.01],[.19,.07],[.2,.16],[.17,.23],[.19,.25]].map(a=>new T.Vector2(...a)),20),stick=new T.CylinderGeometry(.014,.018,.42,7).translate(0,.16,0);
 for(const[k,g,m]of[['smith',gongG,br],['mentor',gongG,br],['merchant',potG,ir],['herb',potG,ir]]){hold(k,'hand_l',mesh(g,m),[0,.12,.05],[Math.PI/2,0,0]);hold(k,'hand_r',mesh(stick,wd),[0,.07,0],[0,0,0])}
 const anim={};const all=(n,o={})=>{for(const k in N)if(k!='widow'&&k!='fisher')anim[k]=n;};G.npcAnim=anim;for(const k in old)anim[k]='Idle_Loop';
 const bang=(k,r=1)=>{const a=N[k].anim;if(!a.ov)a.play(k=='smith'||k=='mentor'?'Sword_Regular_A':'Sword_Light_A',{rate:r,fade:.08})};
 const swim=t=>{const o=[];for(let i=0;i<10;i++)o.push(V(-62-t*9+i*21,Math.sin(i*1.75-t*1.5)*8.5-4.5-(i==0?14:0),-460+Math.sin(i*.9)*9).multiplyScalar(1/K));sp.pose(o,.05,null)};
 const rise=(r,l,j)=>{const h=V(lerp(4,-12,r),lerp(-16,48,ss(0,1,r)),-472).lerp(V(M.x+6.8,M.y+.8,M.z),l);const c=[h,V(h.x+13,h.y+4*(1-l*.4),h.z-3),V(lerp(16,14,l),h.y*.70,-478),V(4,h.y*.36,-480),V(10,-7,-480),V(34,-12,-480),V(56,6*r-3,-480),V(78,-10,-482),V(104,3*r-3,-484),V(130,-14,-486),V(170,-14,-488)];sp.pose(c.map(v=>v.multiplyScalar(1/K)),j,V((h.x-40)/K,(h.y-6-l*3)/K,(h.z+10)/K))};
 const U=W.U;let shard=null,gl=null;const S=[];const add=(d,o)=>S.push({d,...o});const lin=k=>k;
 // 1. Two moons over a quiet valley.
 add(7.5,{fov:38,a:[5.5,H(5,262)+8.6,266],b:[4.2,H(5,258)+5.4,262],la:at([5.5,H(5,262)+8.6,266],60,[8,3,0]),lb:at([4.2,H(5,258)+5.4,262],60,[7,-1,0]),on(){U.six.value=1;U.bite.value=0;U.red.value=0;sc.remove(hero.group);U.dim.value=.42;AU.hall(0);R.st.shards.forEach(m=>m.visible=false)}});
 // 2. The crickets stop. Apo Sinag notices first.
 add(3.4,{fov:26,a:[2.35,H(1,250)+1.62,247.9],b:[2.2,H(1,250)+1.6,248.1],la:[1.2,H(1,250)+1.5,250],lb:[1.2,H(1,250)+1.53,250],on(){AU.quiet(1);anim.elder='Idle_LookAround_Loop'}});
 // 3. Something moves under the moonlight.
 add(5.6,{fov:30,a:[2,2.0,-348],b:[0,1.8,-352],la:at(sea,120,[12,-20,0]),lb:at(sea,120,[6,-17,0]),on(){sp.group.position.set(0,0,0);sc.add(sp.group);sp.group.visible=true;U.dim.value=.2;AU.rumble(6)},up(k,t){swim(t);if(Math.random()<.5)fx.splash(-40+Math.random()*70,-458,3,3,5)}});
 // 4. It rises.
 add(5.2,{fov:34,a:[4,2.2,-348],b:[3,2.8,-351],la:at(sea,120,[16,-18,0]),lb:at(sea,120,[8,-2,0]),on(){AU.play('splash')},up(k,t){rise(ss(.02,.92,k),0,.12+.35*ss(.55,.75,k));if(k<.7)for(let i=0;i<3;i++)fx.splash(8+Math.random()*10,-460,5,6,16);fx.shake=.35+.5*ss(.5,.62,k);if(k>.55&&!this.r){this.r=1;AU.play('roar')}}});
 // 5 to 9. Noise. Every cut is shorter than the last.
 const noisy=(d,k,cam,look,fov=34)=>add(d,{fov,a:cam,b:cam.map((v,i)=>lerp(v,look[i],.06)),la:look,lb:look,on(){U.dim.value=.42;AU.band(1);bang(k,1.25)},up(){for(const n of['smith','mentor','merchant','herb'])bang(n,1.2+Math.random()*.4)},shake:.05});
 const y=H(0,251);noisy(1.7,'smith',[-1.1,y+1.5,249.6],[-1.9,y+1.32,252.2]);noisy(1.35,'merchant',[4.9,y+1.35,250.2],[3.9,y+1.3,252.6]);noisy(1.1,'mentor',[-5.2,y+1.05,248.9],[-4.3,y+1.4,251]);noisy(.9,'herb',[.5,y+1.6,251.9],[-.2,y+1.3,253.8],30);
 add(2.3,{fov:46,a:[1.0,y+3.4,259.4],b:[.9,y+3.2,258.8],la:at([1.0,y+3.4,259.4],60,[5,-18,0]),lb:at([.9,y+3.2,258.8],60,[5,-17,0]),up(){rise(1,.12,.5);for(const n of['smith','mentor','merchant','herb'])bang(n,1.4)},shake:.04});
 // 10. The jaws close. All sound goes with the light.
 add(5.4,{fov:17,a:sea,b:sea,la:at(sea,120,[11,1,0]),lb:at(sea,120,[6,1,0]),on(){U.dim.value=.2;AU.band(1.6)},up(k){const l=ss(.06,.52,k),shut=ss(.5,.56,k);rise(1,l,lerp(.82*ss(0,.3,k)+.1,.04,shut));U.red.value=ss(.2,.5,k);U.bite.value=ss(.42,.60,k);U.danger.value=ss(.35,.6,k)*.95;if(k>.55&&!this.s){this.s=1;AU.band(0);AU.play('quake',{v:.8});fx.shake=.9}}});
 // 11. Nobody moves.
 add(3.6,{fov:36,a:[1.7,y+1.5,247.6],b:[1.5,y+1.52,247.0],la:[.3,y+1.3,251.5],lb:[.3,y+1.35,251.5],on(){U.dim.value=.42;sp.group.visible=false;for(const k in old)anim[k]='Idle_Loop';for(const k in old)N[k].anim.stop(.5)},up(k){U.danger.value=.95-.25*k;if(k>.55&&!this.g){this.g=1;AU.lastGong()}}});
 // 12. One piece falls out of the dark.
 add(2.7,{fov:46,a:[2.4,y+5.2,263],b:[2.4,y+4.8,262.4],la:at([2.4,y+5.2,263],60,[5,-1,0]),lb:[p.x,y+2,236],on(){U.six.value=0;gl=fx;AU.fall()},up(k,t){const a=V(...at([2.4,y+5.2,263],150)),b=V(p.x-1,y,238),q=k*k,c=a.lerp(b,q);const s=1+q*2.2;for(let i=0;i<9;i++)fx.add.put({x:c.x+(Math.random()-.5)*s*.3,y:c.y+(Math.random()-.5)*s*.3,z:c.z+(Math.random()-.5)*s*.3,vy:.6,s:(4.2-2.4*q)*(.6+Math.random()*.7),l:.75,r:1.7,gC:1.8,b:3.2,al:1});fx.light(c.x,c.y,c.z,'#cfe0ff',90*q,.1,60);U.danger.value=.7*(1-k);if(k>.9)FX.flash.value=1}});
 // 13. You.
 add(5.2,{fov:32,a:[p.x+1.5,y+.55,p.z-2.5],b:[p.x+.75,y+1.5,p.z-2.1],la:k=>{const q=Math.min(1,Math.max(0,(k-.1)/.28)),e=q*q*(3-2*q);return[p.x,y+.72+.78*e,p.z]},on(){AU.play('meteor');FX.flash.value=1;fx.shake=1;for(const k in old){N[k].group.position.copy(old[k][0]);N[k].group.rotation.y=old[k][1];delete anim[k]}props.forEach(([b,m])=>b.remove(m));sc.add(hero.group);hero.anim.play('PickUp_Kneeling',{rate:.36,fade:.01,at:.95});U.danger.value=0;U.dim.value=.75;setTimeout(()=>AU.quiet(0),1800)},cap:'Apo Sinag:  Hoy! Over here! This one is still breathing!',capAt:.42,vo:['elder','Hoy! Over here! This one is still breathing!']});
 const end=()=>{U.six.value=p.bossDown?1:0;U.bite.value=U.red.value=U.danger.value=0;AU.band(0);AU.quiet(0);AU.hall(1);sp.group.scale.setScalar(1);sc.remove(sp.group);sp.group.visible=true;sc.add(hero.group);U.dim.value=1;R.st.shards.forEach(m=>m.visible=true);for(const k in old){N[k].group.position.copy(old[k][0]);N[k].group.rotation.y=old[k][1]}props.forEach(([b,m])=>b.remove(m));G.npcAnim=null};
 return{shots:S,end}}
