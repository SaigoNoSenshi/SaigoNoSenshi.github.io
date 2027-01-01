// What each skill looks and sounds like, beat by beat: light gathers, the blow lands, something is left behind.
// Times are the moments the blow lands in sim.js, so sound, light and damage arrive together.
import*as AU from'./audio.js';import{height}from'./terrain.js';import{FX}from'./render.js';import{CE}from'./vfx.js';
export function makeSkillFx(G,fx){const R=Math.random,rn=(a=1)=>(R()-.5)*2*a;const P=()=>G.sim.p,L=(t,f)=>fx.later(t,f);
 const V=new G.V3();const bone=(n,o=0)=>{const h=G.heroView();if(!h)return{x:P().x,y:P().y+1.3,z:P().z};h.b[n].getWorldPosition(V);return{x:V.x,y:V.y+o,z:V.z}};const hand=()=>bone('hand_r'),lhand=()=>bone('hand_l'),body=()=>({x:P().x,y:P().y+1.15,z:P().z});
 const fwd=(d,s=0)=>{const p=P();return{x:p.x+Math.sin(p.yaw)*d+Math.cos(p.yaw)*s,z:p.z+Math.cos(p.yaw)*d-Math.sin(p.yaw)*s}};const gy=(x,z)=>Math.max(0,height(x,z));
 // a mark drawn in the air or on the ground
 const sigil=(x,y,z,s,c,l=1,cell=CE.ring)=>{const q=fx.rgb(c,1.6);fx.add.put({x,y,z,dr:0,s:s*.6,s1:s,l,r:q[0],gC:q[1],b:q[2],c:cell,in:.15,rv:.8})};
 // light that climbs around the body in a screw
 const spiral=(c,t=.7,h=2.6,r=1,n=40)=>{const q=fx.rgb(c,2.4);for(let i=0;i<n;i++)L(i/n*t,()=>{const p=P(),k=i/n,a=k*17;for(const s of[0,Math.PI])fx.add.put({x:p.x+Math.cos(a+s)*r*(1.1-k*.4),y:p.y+k*h,z:p.z+Math.sin(a+s)*r*(1.1-k*.4),vx:-Math.sin(a+s)*3,vy:1.6,vz:Math.cos(a+s)*3,dr:2,s:.2,l:.5,r:q[0],gC:q[1],b:q[2],c:2,k:.14,w:.8})})};
 // the camera leans in while a signature skill builds, and is thrown back when it lands
 const ult=(s,t,c)=>{G.uc={t:0,d:t,a:0};AU.skill(s,t,{v:.95});AU.play('ult',{at:t*.9});const p=P();fx.gather(body,c,5,t,46);spiral(c,t,3.4,1.5,50);fx.light(p.x,p.y+2,p.z,c,34,t+.3,16);const q=fx.rgb(c,1.5);for(let i=0;i<2;i++)L(i*t/2.4,()=>{const o=P();fx.nova(o.x,o.z,5+i*2,c,.6);})};
 const release=(x,z,c,str=1.6)=>{if(G.uc)G.uc.a=1;fx.ink(c);fx.kick(1.1,1);FX.flash.value=Math.max(FX.flash.value,fx.calm?0:.14);AU.play('ultgo');fx.shock(x,gy(x,z)+1.4,z,str,7,.7);G.stop=Math.max(G.stop||0,.07)};
 const C={
 // ---- warrior: gold and steel
 cleave(){AU.skill('cleave',.38);fx.gather(hand,'#ffdca0',1.5,.36,20);L(.36,()=>{const p=P(),f=fwd(2);fx.slash(p.x,p.y+1.2,p.z,p.yaw,5.3,'#ffc27a',{tilt:-.2,pitch:.04,life:.5});fx.slash(p.x,p.y+1.35,p.z,p.yaw,4.2,'#fff1d8',{tilt:.22,flip:1,life:.42,mute:1});fx.scar(f.x,f.z,2.6,'#ffb066',2.6,CE.brushA);fx.shock(f.x,p.y+1,f.z,.9,3);fx.kick(.45,.35);fx.flock(f.x,gy(f.x,f.z)+.2,f.z,CE.chip,'#a8977c',9,{k:.6,sp:5,up:4,g:10,dr:.4,s:.15,wob:0});fx.puff(f.x,f.z,7,3.4,1.1);fx.light(f.x,p.y+1.5,f.z,'#ffc27a',70,.3)})},
 rush(){AU.skill('rush',.05);fx.kick(.95,.2);const go=i=>L(i*.035,()=>{const p=P(),f=fwd(1.3);fx.puff(p.x,p.z,3,1.6,.8);const q=fx.rgb('#ffd9a0',1.5);for(let k=0;k<4;k++)fx.add.put({x:p.x+rn(.9),y:p.y+.4+R()*1.6,z:p.z+rn(.9),vx:-Math.sin(p.yaw)*7,vz:-Math.cos(p.yaw)*7,dr:1,s:.26,l:.3,r:q[0],gC:q[1],b:q[2],c:2,k:.35,w:.5});fx.add.put({x:f.x,y:p.y+1.2,z:f.z,dr:0,s:1.5,s1:2.3,l:.12,r:q[0],gC:q[1],b:q[2],al:.8,c:CE.ring})});for(let i=0;i<14;i++)go(i)},
 bulwark(){AU.skill('bulwark',.25);fx.gather(body,'#ffcf7a',4,.25,24);L(.25,()=>{const p=P();fx.dome(p.x,p.y-.2,p.z,3.2,'#ffc25e',1.3,{follow:p});fx.pillar(p.x,p.y,p.z,'#ffcf7a',9,1.1,1.5);fx.flames(p.x,p.z,2.9,'#ffb04a',12,1,{l:.4});fx.shock(p.x,p.y+1.2,p.z,1.3,6,.6);fx.kick(.5,.4);fx.scar(p.x,p.z,3,'#ffcf7a',3.5,CE.ring)})},
 split(){AU.skill('split',.36);fx.gather(hand,'#ffb066',2.2,.34,22);L(.1,()=>{const p=P();fx.puff(p.x,p.z,5,1.2,.7)});L(.37,()=>{const p=P();fx.boom(p.x,p.y+.2,p.z,2.2,'#ff9a4a',{al:.9});for(let i=0;i<5;i++){const a=i*1.257+R(),x=p.x+Math.cos(a)*3.4,z=p.z+Math.sin(a)*3.4;L(.05+i*.03,()=>{fx.boom(x,gy(x,z),z,1.1,'#ffb066',{quiet:1});AU.play('slam',{v:.35,gap:.02,p:{x,z}})})}fx.kick(.8,.9)})},
 eclipse(){const t=.38;ult('eclipse',t,'#ffb27a');L(t*.5,()=>{const f=fwd(15),p=P(),y=p.y+6;const q=fx.rgb('#ff8a3a',1.5);fx.add.put({x:f.x,y,z:f.z,dr:0,s:11,s1:13,l:1.6,r:q[0],gC:q[1],b:q[2],c:CE.ring,in:.1,rv:.3});fx.darkMoon(f.x,y,f.z,3.9,1.7)});L(t,()=>release(P().x,P().z,'#ffd9b0'))},
 // ---- wizard: fire, frost, storm
 lance(){AU.skill('lance',.12);fx.gather(hand,'#ff9a45',1.3,.12,16);L(.12,()=>{const h=hand(),f=fwd(1.4);fx.boom(h.x,h.y,h.z,.5,'#ff8a35',{quiet:1,l:.5});sigil(f.x,h.y,f.z,1.9,'#ffa860',.3);fx.kick(.3)})},
 bloom(){AU.skill('bloom',.34);fx.gather(lhand,'#a9dcff',1.6,.34,22)},
 chain(){AU.skill('chain',.16);fx.gather(hand,'#bcd6ff',1.4,.16,14);L(.1,()=>{const h=hand();for(let i=0;i<3;i++)fx.arc(h,{x:h.x+rn(1),y:h.y+rn(.9),z:h.z+rn(1)},'#a9c8ff',.8,.18)});L(.16,()=>fx.kick(.4,.25))},
 blink(){AU.skill('blink',.02);fx.kick(.8)},
 star(){ult('star',.5,'#9fc0ff');L(.3,()=>{const p=P();sigil(p.x,p.y+5,p.z,9,'#a9c4ff',1.3)})},
 // ---- shaman: water, shell and reed
 well(){AU.skill('well',.3);fx.gather(()=>({x:P().x,y:P().y+.3,z:P().z}),'#7ff0dc',4,.3,24,{flat:1});L(.3,()=>{const p=P();fx.pillar(p.x,p.y,p.z,'#7ff0dc',8,1.4,2.2);fx.flock(p.x,p.y+.2,p.z,CE.petal,'#9ff5e0',18,{R:4,sp:.6,up:1.8,g:-.2,s:.14,l:2.2});fx.nova(p.x,p.z,6,'#7ff0dc',1);fx.shock(p.x,p.y+.4,p.z,.6,4,.6)})},
 thread(){AU.skill('thread',.1);fx.gather(hand,'#a895ff',1.1,.1,12)},
 ward(){AU.skill('ward',.2);fx.gather(body,'#8fe8ff',3,.2,20);L(.2,()=>{for(const a of G.sim.allies())if(Math.hypot(a.x-P().x,a.z-P().z)<12)fx.dome(a.x,a.y-.15,a.z,a.r*3.4+.7,'#7fdcff',1.2,{follow:a});const p=P();for(let i=0;i<10;i++){const t=i*.628,q=fx.rgb('#cff6ff',1.5);fx.add.put({x:p.x+Math.cos(t)*1.5,y:p.y+1.1,z:p.z+Math.sin(t)*1.5,vx:-Math.sin(t)*3,vz:Math.cos(t)*3,vy:.4,dr:.7,s:.3,l:1.1,r:q[0],gC:q[1],b:q[2],c:CE.petal,rv:4})}fx.shock(p.x,p.y+1.1,p.z,.7,4)})},
 reeds(){AU.skill('reeds',.28);fx.gather(lhand,'#a6e07a',1.4,.26,16)},
 tide(){ult('tide',.45,'#8ff5dc')},
 // ---- berserker: blood and iron
 harvest(){AU.skill('harvest',.1);for(let i=0;i<9;i++)L(i*.1,()=>{const p=P(),q=fx.rgb('#ff5a45',1.9);for(let k=0;k<5;k++){const a=R()*6.28,r=2.2+R()*1.5;fx.add.put({x:p.x+Math.cos(a)*r,y:p.y+.2+R()*2,z:p.z+Math.sin(a)*r,vx:-Math.sin(a)*11,vz:Math.cos(a)*11,vy:1.4,dr:1.6,s:.22,l:.4,r:q[0],gC:q[1],b:q[2],c:2,k:.2,w:.6})}if(i%2==0)fx.puff(p.x,p.z,4,3.6,.9)});L(.9,()=>{const p=P();fx.scar(p.x,p.z,3.6,'#ff5a3a',3,CE.ring);fx.kick(.4,.3)})},
 heave(){AU.skill('heave',.16);L(.12,()=>{const f=fwd(1.4);fx.puff(f.x,f.z,5,1.6,.8)})},
 fall(){AU.play('launch',{v:.9});const p=P();fx.puff(p.x,p.z,9,2.6,1.1);fx.scar(p.x,p.z,1.6,'#ff8a5a',2.4);fx.kick(.5);for(let i=0;i<16;i++)L(.05+i*.045,()=>{const o=P(),q=fx.rgb('#ff8a5a',2);for(let k=0;k<3;k++)fx.add.put({x:o.x+rn(.5),y:o.y+R()*1.6,z:o.z+rn(.5),vy:-5,dr:1,s:.2,l:.4,r:q[0],gC:q[1],b:q[2],c:2,k:.25,w:.6})});AU.skill('fall',.88);L(.9,()=>{const o=P();fx.boom(o.x,o.y+.1,o.z,2.7,'#ff7a45');fx.kick(.9,1.1)})},
 blood(){AU.skill('blood',.2);fx.gather(body,'#ff3a2a',3,.2,26);L(.2,()=>{const p=P();fx.scar(p.x,p.z,2.3,'#ff2a1a',5,CE.splat);fx.flames(p.x,p.z,1.3,'#ff3a22',14,2.4,{l:.8});fx.boom(p.x,p.y+.6,p.z,1.5,'#ff3a2a',{smoke:[.16,.05,.05]});fx.kick(.7,.5);AU.play('growl',{v:.7});for(let i=0;i<26;i++)L(.3+i*.28,()=>{const o=P();if(o.buffs.some(b=>b.id=='rage'))fx.flames(o.x,o.z,.5,'#ff3a22',2,1.1,{fill:1,l:.45})})})},
 amok(){ult('amok',.3,'#ff5a45');L(.3,()=>{fx.kick(1,.6);AU.play('ultgo',{v:.8})});L(1.85,()=>release(P().x,P().z,'#ffb0a0',1.4))},
 // ---- marksman: bamboo, wind and one arrow
 rain(){AU.skill('rain',.6);L(.18,()=>{const p=P();sigil(p.x,p.y+6.5,p.z,4,'#ffe2a8',.8);fx.kick(.25)})},
 snare(){AU.skill('snare',.24)},
 mark(){AU.skill('mark',.12);fx.gather(hand,'#ff9a6a',1.2,.12,10)},
 vault(){AU.skill('vault',.05);const p=P();fx.puff(p.x,p.z,8,3,1);fx.kick(.5);fx.flock(p.x,p.y+.3,p.z,CE.petal,'#a8d67a',12,{sp:3,s:.15,l:1});for(let i=0;i<9;i++)L(i*.05,()=>{const o=P(),q=fx.rgb('#e6ffd0',1.1);for(let k=0;k<3;k++)fx.add.put({x:o.x+rn(.5),y:o.y+.3+R()*1.4,z:o.z+rn(.5),vx:Math.sin(o.yaw)*4,vz:Math.cos(o.yaw)*4,dr:1,s:.24,l:.34,r:q[0],gC:q[1],b:q[2],c:2,k:.3,w:.5})})},
 moonfall(){const t=.95;ult('moonfall',t,'#cfe0ff');L(.15,()=>{const f=fwd(16),p=P(),q=fx.rgb('#cfe0ff',1);fx.add.put({x:f.x,y:p.y+7,z:f.z,dr:0,s:9,s1:15,l:1.5,r:q[0]*.8,gC:q[1]*.8,b:q[2]*.9,c:CE.glow,in:.3});fx.add.put({x:f.x,y:p.y+7,z:f.z,dr:0,s:9,s1:16,l:1.5,r:q[0],gC:q[1],b:q[2],c:CE.ring,in:.3,rv:.25});fx.flock(p.x,p.y+.5,p.z,CE.moth,'#dfe8ff',this_n(14),{R:4,sp:1,up:1,g:-.2,s:.2,l:1.6})})}
 };
 const this_n=n=>fx.lite?n>>1:n;
 return{cast(s){C[s]?.()},C,hand,lhand,body,fwd,ult,release,sigil,spiral,
  // while she runs on borrowed blood, or he on borrowed moonlight, it shows
  tick(dt){if(G.uc){G.uc.t+=dt;if(G.uc.a||G.uc.t>G.uc.d+.5){G.uc.a=1;G.uc.o=(G.uc.o||0)+dt;if(G.uc.o>.7)G.uc=null}}}}}
