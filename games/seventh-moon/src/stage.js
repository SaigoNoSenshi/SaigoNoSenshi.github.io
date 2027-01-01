// The creation screen: each hero walks you through what they do, in their own voice, and demonstrates it.
import*as AU from'./audio.js';import*as TR from'./terrain.js';import{HERO}from'./heroes.js';
// per spoken line: [seconds in, clip, options, effect]
const S={
warriorM:[[[0,'Idle_Shield_Loop',{loop:1}],[2.6,'Idle_Loop',{loop:1}]],[[0,'Sword_Block',{hold:1},'block'],[1.7,'Sword_Regular_B',{},'slash'],[3.3,'Sword_Heavy_A',{},'slash'],[4.9,'Shield_Dash',{},'dash'],[6.3,'Sword_GroundPound',{},'quake']],[[0,'Sword_Idle',{loop:1}]]],
warriorF:[[[0,'Yes',{}],[1.9,'Melee_Combo',{}]],[[0,'Sword_Idle',{loop:1}],[1.6,'Sword_Block',{hold:1}],[2.9,'Sword_UpperCut',{},'parry'],[7.7,'Sword_Heavy_C',{},'moon'],[9.5,'Shield_Dash',{},'dash']],[[0,'Idle_FoldArms_Loop',{loop:1}]]],
wizardM:[[[0,'Idle_Talking_Loop',{loop:1}]],[[0,'Spell_Simple_Idle_Loop',{loop:1}],[2.7,'Spell_Simple_Shoot',{},'lance'],[5.4,'Spell_Double_Enter',{},'frost'],[7.4,'Idle_Talking_Loop',{loop:1}],[10.3,'Spell_Double_Shoot_Loop',{loop:1},'star']],[[0,'Idle_LookAround_Loop',{loop:1}]]],
wizardF:[[[0,'Spell_Simple_Idle_Loop',{loop:1},'flame']],[[0,'Spell_Double_Shoot_Loop',{loop:1},'chain'],[3.2,'Spell_Simple_Shoot',{},'frost'],[6.8,'LiftAir_Idle_Loop',{loop:1},'step']],[[0,'Idle_FoldArms_Loop',{loop:1}]]],
shamanM:[[[0,'Idle_Talking_Loop',{loop:1},'wisps']],[[0,'Idle_Talking_Loop',{loop:1}],[4,'PickUp_Kneeling',{},'well'],[6.5,'Spell_Simple_Enter',{},'ward'],[10.2,'Spell_Simple_Shoot',{},'reeds']],[[0,'Yes',{}],[2.2,'Idle_Loop',{loop:1}]]],
shamanF:[[[0,'Yes',{}],[2,'Spell_Simple_Idle_Loop',{loop:1},'river']],[[0,'Spell_Simple_Enter',{}],[3.2,'Spell_Double_Shoot_Loop',{loop:1},'thread'],[6.7,'Spell_Double_Enter',{},'tide']],[[0,'Idle_FoldArms_Loop',{loop:1}]]]};
const SK={dash:'rush',quake:'split',moon:'cleave',lance:'lance',frost:'bloom',star:'star',chain:'chain',step:'blink',well:'well',ward:'ward',reeds:'reeds',thread:'thread',tide:'tide'};
export function makeStage(G,{fx,FX,SP,R}){let st=null;const later=(f,ms)=>{st&&st.q.push([st.c+ms/1e3,f])};const gy=(x,z)=>TR.height(x,z);const X=SP[0],Z=SP[1];
 const wh=(b,o)=>G.pv.b[b].getWorldPosition(o||new R.camera.position.constructor());
 const put=(n,f)=>{for(let i=0;i<n;i++)fx.add.put(f(i,Math.random))};
 const F={
  block(){AU.play('block');const h=wh('lowerarm_l');fx.burst(h.x,h.y,h.z+.2,'#ffd9a0',26,7,{s:.12,l:.45});fx.light(h.x,h.y,h.z+.6,'#ffd9a0',14,.3)},
  parry(){AU.play('parry');const h=wh('hand_l');fx.burst(h.x,h.y+.2,h.z+.3,'#ffe6b0',46,10,{s:.14,l:.45});fx.light(h.x,h.y+.3,h.z+.6,'#ffe0a0',18,.3);FX.flash.value=.08},
  slash(){AU.play('swing');fx.slash(X,gy(X,Z)+1.15,Z,.12,2.3,'#cfe0ff',{tilt:.25,pitch:.1,life:.34})},
  moon(){AU.play('heavy');for(const t of[.25,-.3])fx.slash(X,gy(X,Z)+1.15,Z,.12,2.9,'#ffb27a',{tilt:t,pitch:.05,life:.5,flip:t<0});fx.nova(X,Z,4,'#ffb27a',.5)},
  dash(){AU.play('heavy');fx.puff(X,Z,10,2,.9);fx.burst(X+.4,gy(X,Z)+1.1,Z+.9,'#ffd9a0',30,8,{s:.14,l:.5})},
  quake(){later(()=>{AU.play('quake');fx.quake(X+.2,Z+.9,3.6,true);fx.shake=.5},520)},
  lance(){later(()=>{AU.play('fire');const h=wh('hand_r');put(46,(i,r)=>({x:h.x+(r()-.5)*.1,y:h.y+(r()-.5)*.1,z:h.z+.1,vx:5+r()*6,vy:(r()-.3)*.8,vz:2+r()*2,s:.2,l:.6,dr:.5,r:2.4,gC:.9,b:.2,al:.9}));fx.light(h.x,h.y,h.z+.5,'#ff9a45',22,.5)},260)},
  flame(){st.loop=()=>{const h=wh('hand_l'),c=performance.now()*.006;put(2,i=>({x:h.x+Math.cos(c+i*3.14)*.1,y:h.y+.16,z:h.z+Math.sin(c+i*3.14)*.1,vy:.9,s:.19,l:.5,dr:.6,r:.5,gC:1.1,b:2.6,al:.9}))};AU.play('fire',{v:.4})},
  frost(){later(()=>{AU.play('frost');for(let i=0;i<5;i++){const a=-1+i*.5,x=X+Math.sin(a)*1.9,z=Z+.6+Math.cos(a)*.5;fx.burst(x,gy(x,z)+.5,z,'#bfe4ff',18,4,{s:.18,l:.9})}fx.nova(X,Z+.8,3.4,'#9fd4ff',.9)},380)},
  chain(){const go=()=>{AU.play('zap');const h=wh('hand_r');let a={x:h.x,y:h.y,z:h.z};for(let i=0;i<4;i++){const q={x:X+[1.5,-1.5,1.9,-1.9][i],y:gy(X,Z)+[1.9,1.5,.9,2.2][i],z:Z+[.3,-.4,-.9,-.2][i]};const f=a;later(()=>{fx.bolt(f,q,'#a9c8ff',.016,.28);fx.burst(q.x,q.y,q.z,'#a9c4ff',12,5,{s:.13,l:.4})},i*70);a=q}fx.light(X,gy(X,Z)+2,Z+.6,'#a9c4ff',14,.3)};go();later(go,1300)},
  step(){AU.play('blink');const y=gy(X,Z);fx.burst(X,y+1,Z,'#b79cff',60,6,{g:0,s:.2,l:.9});fx.nova(X,Z,2.6,'#b79cff',.6);st.lift=1},
  star(){later(()=>{AU.play('meteor');fx.meteor(X+3,Z-13,5);FX.flash.value=.06;fx.shake=.5},250)},
  wisps(){st.loop=()=>{const c=performance.now()*.001;for(let i=0;i<3;i++){const a=c*(.7+i*.2)+i*2.1;put(1,(j,r)=>({x:X+Math.cos(a)*(.9+i*.12),y:gy(X,Z)+1.2+i*.3+Math.sin(c*1.7+i)*.15,z:Z+Math.sin(a)*.5+.1,vy:.5,s:.24,l:.55,dr:.5,r:.3,gC:1.4,b:1.1,al:.8}))}};AU.play('wisp',{v:.4})},
  well(){later(()=>{AU.play('heal');fx.nova(X,Z+.4,2.6,'#7ff0c4',1.3);fx.pillar(X,gy(X,Z),Z,'#7ff0c4',5,1.6,1.8);put(40,(i,r)=>({x:X+(r()-.5)*3,y:gy(X,Z)+.1,z:Z+(r()-.3)*2,vy:.8+r(),s:.12,l:1.8,r:.5,gC:2,b:1.3,al:.9}))},500)},
  ward(){AU.play('ward');fx.nova(X,Z,2.2,'#8fe8ff',.7);G.pv.rim('#8fe8ff',1.6);later(()=>G.pv?.rim(null,0),2200);fx.burst(X,gy(X,Z)+1.1,Z,'#8fe8ff',26,3,{s:.13,l:.8,g:-1})},
  reeds(){AU.play('ward',{v:.7});for(let k=0;k<9;k++){const a=k/9*6.28,x=X+1.25+Math.cos(a)*.5,z=Z+.5+Math.sin(a)*.35;put(9,(i,r)=>({x,y:gy(x,z)+i*.1,z,vy:1.1+r()*.6,s:.13,l:1,dr:.5,r:.5,gC:1.5,b:.3,al:.9}))}fx.nova(X+1.25,Z+.5,1.6,'#9fdc6a',.9)},
  river(){st.loop=()=>{const c=performance.now()*.0028;for(let i=0;i<2;i++){const a=c+i*3.14;put(2,(j,r)=>({x:X+Math.cos(a+j*.06)*.78,y:gy(X,Z)+1.05+Math.sin(a*1.5)*.35,z:Z+Math.sin(a+j*.06)*.62,vy:.05,s:.19,l:.8,dr:.3,r:.25,gC:1.2,b:1.7,al:.85}))}};AU.play('heal',{v:.4})},
  thread(){const go=()=>{AU.play('bolt',{v:.7});const h=wh('hand_r');const e={x:X+1.9,y:gy(X,Z)+1.3,z:Z-.3};fx.thread({x:h.x,y:h.y,z:h.z},e,'#9f8bff');later(()=>fx.thread(e,{x:X,y:gy(X,Z)+1.2,z:Z},'#6fffc0'),420);fx.burst(e.x,e.y,e.z,'#9f8bff',14,3,{s:.14,l:.6})};go();later(go,1600)},
  tide(){later(()=>{AU.play('splash');fx.nova(X,Z,8,'#7ff0dc',1);for(let i=0;i<70;i++){const a=i/70*6.28;fx.add.put({x:X+Math.cos(a),y:gy(X,Z)+.4,z:Z+Math.sin(a),vx:Math.cos(a)*7,vy:3+Math.random()*3,vz:Math.sin(a)*7,g:9,dr:1.1,s:.4,l:1,r:.5,gC:1.5,b:1.5})}fx.shake=.35},300)}};
 const stop=()=>{if(st){st=null;AU.hushV();G.pv&&(G.pv.lift=0)}};
 return{stop,get line(){return st?HERO[st.key].intro[st.i]:null},get on(){return!!st},F,
  play(key){stop();st={key,c:0,q:[],i:-1,t:0,n:0,heard:0,d:0,wait:.35};G.onLine?.('')},
  cam(){return!st||st.i<0?0:st.i==1?1:-.35},
  update(dt){if(!st||!G.pv)return;st.t+=dt;st.c+=dt;for(const x of st.q.filter(x=>x[0]<=st.c)){st.q.splice(st.q.indexOf(x),1);x[1]()}const L=HERO[st.key].intro;
   if(st.i<0){if(st.t>=st.wait)next();return}
   const A=S[st.key][st.i];while(st.n<A.length&&st.t>=A[st.n][0]){const[,clip,o,e]=A[st.n++];G.pv.anim.play(clip,{fade:.28,loop:!!o.loop,rate:o.rate||1});if(G.pv.anim.ov){G.pv.anim.ov.out=.3;G.pv.anim.ov.hold=o.hold?1:0}st.loop=null;st.lift=0;if(e){F[e]();SK[e]&&G.onSkill?.(SK[e])}}
   G.pv.lift=(G.pv.lift||0)+((st.lift?.55:0)-(G.pv.lift||0))*(1-Math.exp(-3*dt));st.loop?.();
   if(AU.speaker()==st.key)st.heard=1;const done=st.heard?!AU.talking()&&st.t>1:st.t>st.d;if(done&&st.t>.8){st.rest=(st.rest||0)+dt;if(st.rest>.35)next()}
   function next(){st.i++;st.t=0;st.n=0;st.heard=0;st.rest=0;st.loop=null;st.lift=0;if(st.i>=L.length){st=null;G.pv.lift=0;G.pv.anim.stop(.4);G.onLine?.(null);return}st.d=L[st.i].length/13+1.2;AU.say(st.key,L[st.i],L[st.i+1]);G.onLine?.(L[st.i])}}}}
