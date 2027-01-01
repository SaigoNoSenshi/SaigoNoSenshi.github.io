// The creation screen: each hero walks you through what they do, in their own voice, and demonstrates it.
import*as AU from'./audio.js';import*as TR from'./terrain.js';import{HERO}from'./heroes.js';
// per spoken line: [seconds in, clip, options, effect]
const S={
warriorM:[[[0,'Idle_Shield_Loop',{loop:1}],[2.6,'Idle_Loop',{loop:1}]],[[0,'Sword_Block',{hold:1},'block'],[1.7,'Sword_Regular_B',{},'slash'],[3.3,'Sword_Heavy_A',{},'slash'],[4.9,'Shield_Dash',{},'dash'],[6.3,'Sword_GroundPound',{},'quake']],[[0,'Sword_Idle',{loop:1}]]],
warriorF:[[[0,'Yes',{}],[1.9,'Melee_Combo',{}]],[[0,'Sword_Idle',{loop:1}],[1.6,'Sword_Block',{hold:1}],[2.9,'Sword_UpperCut',{},'parry'],[7.7,'Sword_Heavy_C',{},'moon'],[9.5,'Shield_Dash',{},'dash']],[[0,'Idle_FoldArms_Loop',{loop:1}]]],
wizardM:[[[0,'Idle_Talking_Loop',{loop:1}]],[[0,'Spell_Simple_Idle_Loop',{loop:1}],[2.7,'Spell_Simple_Shoot',{},'lance'],[5.4,'Spell_Double_Enter',{},'frost'],[7.4,'Idle_Talking_Loop',{loop:1}],[10.3,'Spell_Double_Shoot_Loop',{loop:1},'star']],[[0,'Idle_LookAround_Loop',{loop:1}]]],
wizardF:[[[0,'Spell_Simple_Idle_Loop',{loop:1},'flame']],[[0,'Spell_Double_Shoot_Loop',{loop:1},'chain'],[3.2,'Spell_Simple_Shoot',{},'frost'],[6.8,'LiftAir_Idle_Loop',{loop:1},'step']],[[0,'Idle_FoldArms_Loop',{loop:1}]]],
shamanM:[[[0,'Idle_Talking_Loop',{loop:1},'wisps']],[[0,'Idle_Talking_Loop',{loop:1}],[4,'PickUp_Kneeling',{},'well'],[6.5,'Spell_Simple_Enter',{},'ward'],[10.2,'Spell_Simple_Shoot',{},'reeds']],[[0,'Yes',{}],[2.2,'Idle_Loop',{loop:1}]]],
shamanF:[[[0,'Yes',{}],[2,'Spell_Simple_Idle_Loop',{loop:1},'river']],[[0,'Spell_Simple_Enter',{}],[3.2,'Spell_Double_Shoot_Loop',{loop:1},'thread'],[6.7,'Spell_Double_Enter',{},'tide']],[[0,'Idle_FoldArms_Loop',{loop:1}]]],
berserkerM:[[[0,'Idle_Talking_Loop',{loop:1}]],[[0,'Idle_Loop',{loop:1}],[2.2,'Sword_Idle',{loop:1},'seethe'],[5.9,'Sword_Heavy_D',{rate:1.1},'harvest'],[8.1,'Jump_Start',{},'mountain'],[8.55,'Sword_GroundPound',{}],[11.3,'MonsterTransformation',{rate:.95},'rage']],[[0,'Idle_Loop',{loop:1}],[1.9,'Yes',{rate:.8}]]],
berserkerF:[[[0,'Yes',{}],[2.1,'Idle_Talking_Loop',{loop:1}]],[[0,'Idle_Talking_Loop',{loop:1}],[1.1,'Interact',{}],[2.9,'OverhandThrow',{},'hurl'],[4.7,'MonsterTransformation',{rate:.8},'rage'],[7.6,'Sword_Heavy_D',{},'harvest'],[11,'Idle_FoldArms_Loop',{loop:1}]],[[0,'Idle_FoldArms_Loop',{loop:1}]]],
marksmanM:[[[0,'Idle_FoldArms_Loop',{loop:1}]],[[0,'Bow_Aim_Neutral',{hold:1},'draw'],[2.15,'Bow_Shoot',{},'pin'],[3.4,'Idle_Loop',{loop:1}],[7.3,'Bow_Shoot',{rate:.9},'rain'],[9.9,'PickUp_Kneeling',{rate:1.1},'snare']],[[0,'Idle_FoldArms_Loop',{loop:1}]]],
marksmanF:[[[0,'PickUp_Kneeling',{rate:.5},'track']],[[0,'Idle_Loop',{loop:1}],[1.8,'Bow_Aim_Neutral',{hold:1},'mark'],[4.5,'Dodge_Left',{rate:1.3},'vault'],[5.2,'Bow_Shoot',{},'pin'],[7,'Idle_Loop',{loop:1}],[9.3,'Bow_Aim_Neutral',{hold:1},'draw'],[10.9,'Bow_Shoot',{},'moonfall']],[[0,'Idle_Loop',{loop:1}]]]};
const SK={harvest:'harvest',mountain:'fall',rage:'blood',hurl:'heave',rain:'rain',snare:'snare',mark:'mark',vault:'vault',moonfall:'moonfall',dash:'rush',quake:'split',moon:'cleave',lance:'lance',frost:'bloom',star:'star',chain:'chain',step:'blink',well:'well',ward:'ward',reeds:'reeds',thread:'thread',tide:'tide'};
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
  seethe(){AU.play('growl',{v:.35});st.loop=()=>{const r=Math.random;put(2,()=>({x:X+(r()-.5)*.8,y:gy(X,Z)+.2+r()*1.4,z:Z+(r()-.5)*.6,vy:1,s:.13,l:.7,dr:.5,r:2.2,gC:.35,b:.2,al:.8}))};G.pv.rim('#ff3a2a',1.1);later(()=>G.pv?.rim(null,0),3400)},
  harvest(){later(()=>{for(let i=0;i<4;i++)later(()=>{AU.play('heavy',{v:.7,gap:0});fx.slash(X,gy(X,Z)+1.1,Z,i*1.6,2.9,'#ff6a52',{tilt:i%2?.1:-.1,life:.36})},i*130);fx.shake=.25},420)},
  mountain(){st.lift=1;later(()=>{if(st)st.lift=0},430);later(()=>{AU.play('quake');fx.quake(X+.1,Z+.9,3.8,true);fx.shake=.7},900)},
  rage(){later(()=>{AU.play('roar',{v:.55});fx.nova(X,Z,4.4,'#ff4a3a',.8);fx.burst(X,gy(X,Z)+1.2,Z,'#ff4a3a',40,4,{g:-1,s:.16,l:1});G.pv?.rim('#ff3a2a',2);fx.light(X,gy(X,Z)+1.6,Z+1,'#ff5a45',24,.8)},420);later(()=>G.pv?.rim(null,0),2900)},
  hurl(){later(()=>{AU.play('heavy');const h=wh('hand_r');for(let i=0;i<22;i++)fx.add.put({x:h.x,y:h.y,z:h.z,vx:9+Math.random()*4,vy:2.5-Math.random(),vz:-3,g:5,s:.22,l:.55,dr:.4,r:1.6,gC:1.2,b:.8});later(()=>{AU.play('slam');fx.burst(X+3.4,gy(X+3.4,Z-1)+1,Z-1,'#ffe0b0',34,7,{s:.16,l:.6});fx.puff(X+3.4,Z-1,12,2.4,1);fx.shake=.4},330)},300)},
  draw(){AU.play('bowpull');later(()=>{const h=wh('hand_l');fx.burst(h.x,h.y,h.z,'#fff0c8',10,1,{g:0,s:.08,l:.5})},850)},
  pin(){later(()=>{AU.play('bowshot');const h=wh('hand_l');for(let i=0;i<30;i++)fx.add.put({x:h.x+i*.28,y:h.y,z:h.z+.2+i*.06,s:.1,l:.16+i*.012,r:2,gC:1.6,b:.9,al:.9});later(()=>{AU.play('crate',{v:.7});fx.burst(X+3.6,h.y,Z+.4,'#ffe0a0',20,5,{s:.13,l:.5})},150)},90)},
  rain(){later(()=>{AU.play('bowshot');for(let k=0;k<26;k++)later(()=>{const x=X+(Math.random()-.5)*5,z=Z-.7-Math.random()*2.4,y=gy(x,z);put(5,i=>({x,y:y+5+i*.3,z,vy:-26,dr:0,s:.09,l:.2,r:1.7,gC:1.4,b:.8}));later(()=>fx.burst(x,y+.1,z,'#ffe2a8',4,2,{s:.08,l:.35}),190)},350+k*48)},120)},
  snare(){later(()=>{AU.play('leaf');fx.nova(X+.3,Z+1,1.6,'#b9e07a',.9)},500);later(()=>{AU.play('crate');const x=X+.9,z=Z+.9;for(let i=0;i<26;i++)fx.add.put({x:x+(Math.random()-.5)*.3,y:gy(x,z)+.1,z,vy:3+Math.random()*4,vx:(Math.random()-.5),s:.13,l:.7,r:1.1,gC:1.5,b:.4,g:4})},1500)},
  mark(){later(()=>{AU.play('moth',{v:.8});const x=X+1.5,y=gy(X,Z)+1.6,z=Z-.2;for(let i=0;i<40;i++){const a=i/40*6.28;fx.add.put({x:x+Math.cos(a)*.42,y:y+Math.sin(a)*.42,z,s:.1,l:1.7,dr:0,r:2.4,gC:.9,b:.4})}for(let i=0;i<4;i++){const a=i*1.57;for(let k=0;k<4;k++)fx.add.put({x:x+Math.cos(a)*(.5+k*.06),y:y+Math.sin(a)*(.5+k*.06),z,s:.09,l:1.7,dr:0,r:2.4,gC:.9,b:.4})}},450)},
  vault(){AU.play('dodge');fx.puff(X,Z,9,2,.9);st.lift=1;later(()=>{if(st)st.lift=0},520)},
  track(){later(()=>{AU.play('leaf',{v:.5});for(let i=0;i<4;i++)fx.burst(X+.35+i*.45,gy(X,Z)+.1,Z+.9-i*.12,'#a6ffcb',6,.35,{g:-.2,s:.09,l:2.2})},1300)},
  moonfall(){later(()=>{AU.play('meteor');AU.play('bowshot');const h=wh('hand_l');for(let i=0;i<90;i++)fx.add.put({x:h.x+i*.16+(Math.random()-.5)*.25,y:h.y+i*.045+(Math.random()-.5)*.25,z:h.z-i*.1,s:.34,l:.5+Math.random()*.6,dr:.3,r:1.3,gC:1.8,b:2.8,al:.9});FX.flash.value=.12;fx.shake=.5;fx.light(h.x,h.y,h.z+.6,'#cfe0ff',34,.7)},110)},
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
 const stop=()=>{if(st){st=null;AU.hushV();if(G.pv){G.pv.lift=0;G.pv.group.rotation.y=.12}}};
 return{stop,get line(){return st?HERO[st.key].intro[st.i]:null},get on(){return!!st},F,
  play(key){stop();st={key,c:0,q:[],i:-1,t:0,n:0,heard:0,d:0,wait:.35};G.onLine?.('')},
  cam(){return!st||st.i<0?0:st.i==1?1:-.35},
  update(dt){if(!st||!G.pv)return;st.t+=dt;st.c+=dt;for(const x of st.q.filter(x=>x[0]<=st.c)){st.q.splice(st.q.indexOf(x),1);x[1]()}const L=HERO[st.key].intro;
   if(st.i<0){if(st.t>=st.wait)next();return}
   const A=S[st.key][st.i];while(st.n<A.length&&st.t>=A[st.n][0]){const[,clip,o,e]=A[st.n++];G.pv.anim.play(clip,{fade:.28,loop:!!o.loop,rate:o.rate||1});if(G.pv.anim.ov){G.pv.anim.ov.out=.3;G.pv.anim.ov.hold=o.hold?1:0}st.loop=null;st.lift=0;if(e){F[e]();if(SK[e]){AU.skill(SK[e],.4,{v:.5});G.onSkill?.(SK[e])}}}
   {const bw=/Bow_/.test(G.pv.anim.ov?.n||'');G.pv.group.rotation.y+=((bw?1.2:.12)-G.pv.group.rotation.y)*(1-Math.exp(-6*dt))}G.pv.lift=(G.pv.lift||0)+((st.lift?.55:0)-(G.pv.lift||0))*(1-Math.exp(-3*dt));st.loop?.();
   if(AU.speaker()==st.key)st.heard=1;const done=st.heard?!AU.talking()&&st.t>1:st.t>st.d;if(done&&st.t>.8){st.rest=(st.rest||0)+dt;if(st.rest>.35)next()}
   function next(){st.i++;st.t=0;st.n=0;st.heard=0;st.rest=0;st.loop=null;st.lift=0;if(st.i>=L.length){st=null;G.pv.lift=0;G.pv.anim.stop(.4);G.onLine?.(null);return}st.d=L[st.i].length/13+1.2;AU.say(st.key,L[st.i],L[st.i+1]);G.onLine?.(L[st.i])}}}}
