'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const clamp=(v,a,b)=>v<a?a:v>b?b:v,pick=a=>a[Math.random()*a.length|0];
/* ---------- save: same key as the first Puddle Parade, so earlier heroes and berries carry over ---------- */
const KEY='puddle-parade-v1';
const FRESH=()=>({cogs:0,open:1,gears:{},best:{},easy:true,night:0,mute:false,hero:{name:'',a:0,f:0,c:0,b:0,h:1,p:0,t:0,e:0},own:{a:[],h:[],p:[],t:[],e:[]},tools:{},band:-1,subj:{sci:1,math:1,words:1,world:1},stats:{},book:[],miss:[],seen:[],words:[],told:{},friends:[],me:{name:'',like:-1,learn:'',met:0,day:''},voice:true,music:true,rest:true,quiz:true});
let S=FRESH();
/* saves can be pasted in by hand, so every field is checked before it is trusted */
function clean(o){const n=FRESH(),I=(v,a,b,d)=>Number.isFinite(+v)&&v!==null&&typeof v!=='object'?clamp(Math.round(+v),a,b):d,L=(v,ok)=>Array.isArray(v)?[...new Set(v.filter(ok))].slice(0,400):[],obj=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},T=(v,m)=>typeof v==='string'?v.replace(/[<>&"]/g,'').slice(0,m).trim():'';
 if(!o||typeof o!=='object')return n;n.cogs=I(o.cogs,0,999999,0);n.open=I(o.open,1,20,1);n.night=I(o.night,0,999999,0);n.band=I(o.band,-1,2,-1);
 for(const k of['easy','mute','voice','music','rest','quiz'])if(typeof o[k]==='boolean')n[k]=o[k];
 for(let i=0;i<20;i++){const q=L(obj(o.gears)[i],v=>[0,1,2].includes(v));if(q.length)n.gears[i]=q;const b=I(obj(o.best)[i],0,99999,0);if(b)n.best[i]=b;if(obj(o.told)[i])n.told[i]=1}
 for(const k in WARD)n.own[k]=L(obj(o.own)[k],v=>Number.isInteger(v)&&v>=0&&v<WARD[k].length);
 const h=obj(o.hero);n.hero.name=T(h.name,18);for(const[k,l]of[['f',FUR],['c',COAT],['b',BOOT]])n.hero[k]=I(h[k],0,l.length-1,0);for(const k in WARD){const v=I(h[k],0,WARD[k].length-1,n.hero[k]);n.hero[k]=!WARD[k][v][1]||n.own[k].includes(v)?v:0}
 for(const t of TOOLS){const v=I(obj(o.tools)[t.id],0,t.cost.length,0);if(v)n.tools[t.id]=v}
 for(const k in SUBJ){if(k in obj(o.subj))n.subj[k]=o.subj[k]?1:0;const s=obj(o.stats)[k];if(Array.isArray(s)){const a=I(s[0],0,99999,0);n.stats[k]=[a,I(s[1],0,a,0)]}}
 const q=v=>Q.some(x=>x.id===v);n.book=L(o.book,q);n.miss=L(o.miss,q);n.seen=L(o.seen,q);n.words=L(o.words,v=>WORDS.flat().some(w=>w[0]===v));n.friends=L(o.friends,v=>[0,1,2,3,4].includes(v));
 const m=obj(o.me);n.me={name:T(m.name,18),like:I(m.like,-1,LIKES.length-1,-1),learn:SUBJ[m.learn]?m.learn:'',met:m.met?1:0,day:T(m.day,12)};return n}
try{S=clean(JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const nm=()=>S.hero.name||ANIMALS[S.hero.a][0],kid=()=>S.me.name||nm(),like=()=>LIKES[S.me.like]||null,fill=s=>s.replace(/\{n\}/g,kid()),tool=k=>S.tools[k]||0,who=()=>S.easy||tool('brolly')?'float':'plain',owns=(k,i)=>!WARD[k][i][1]||S.own[k].includes(i);

/* ---------- level builder. y grows downward. Speed is constant, so arrival time at x is x/v ---------- */
function build(L,seed,word=''){
 const R=rng(seed),v=L.v,k=v/330,P=[],H=[],C=[],K=[],G=[],B=[],J=[],T=[],N=[],E=[],A=[];
 let x=0,y=0,cur=null;
 const ground=w=>{if(cur&&cur.y===y&&Math.abs(cur.x+cur.w-x)<1)cur.w+=w;else P.push(cur={x,y,w,g:1});x+=w},gap=w=>{x+=w;cur=null},step=d=>{y=clamp(y+d,-130,130);cur=null};
 const cog=(cx,cy)=>C.push({x:cx,y:cy}),line=(cx,cy,n,s=42)=>{for(let i=0;i<n;i++)cog(cx+i*s,cy)},arc=(cx,cy,w,h,n)=>{for(let i=0;i<n;i++){const u=i/(n-1);cog(cx+u*w,cy-Math.sin(u*Math.PI)*h)}};
 const float=(fx,fy,w)=>P.push({x:fx,y:fy,w,g:0});
 const foe={tack:o=>H.push({t:'tack',x,y,w:46,...o}),pipe:o=>H.push({t:'pipe',x,y,w:64,...o}),drone:o=>H.push({t:'drone',x,y:y-74,a:26,p:R()*6,...o}),roll:o=>H.push({t:'roll',x,y,w:44,at:x/v,s:130*k,...o}),spout:o=>H.push({t:'spout',x,y,w:38,p:R()*6,...o})};
 const M={
  gap(){const w=(120+R()*70)*k;arc(x-30,y-50,w+60,95,6);gap(w);ground(250*k)},
  wide(){const w=(300+R()*40)*k;arc(x-20,y-60,w+40,150,8);gap(w);ground(300*k)},
  tack(){ground(130*k);foe.tack();arc(x-60*k,y-50,46+120*k,95,6);ground(260*k)},
  tacks(){ground(130*k);foe.tack({w:92});arc(x-60*k,y-55,92+120*k,120,7);ground(300*k)},
  pipe(){ground(170*k);foe.pipe();line(x-20,y-16,4);ground(300*k)},
  roll(){ground(260*k);foe.roll();arc(x-70*k,y-55,150*k,105,6);ground(320*k)},
  spout(){ground(180*k);foe.spout();arc(x-70*k,y-70,38+140*k,120,6);ground(320*k)},
  crate(){ground(170*k);const n=1+(R()*2|0);for(let i=0;i<n;i++)B.push({x:x+i*46,y,w:44});line(x+n*46+30,y-22,3);ground(320*k)},
  step(){const d=R()<.5?-55:55;ground(140*k);step(d);line(x+50*k,y-24,4);ground(260*k)},
  stairs(){for(let i=0;i<3;i++){step(y>-60?-46:46);line(x+60*k,y-24,2);ground(215*k)}},
  drone(){ground(200*k);foe.drone();line(x-60,y-18,4);ground(300*k)},
  floats(){const n=3,w=170*k,gp=110*k;let fx=x+90*k,fy=y-40;for(let i=0;i<n;i++){float(fx,fy,w);line(fx+30,fy-26,3);fx+=w+gp;fy+=(R()<.5?-1:1)*34}gap(fx-x-20*k);ground(300*k)},
  high(){const a=x+130*k;float(a,y-118,330*k);line(a+40*k,y-146,6);ground(130*k);H.push({t:'tack',x:x+120*k,y,w:46});ground(560*k)},
  pad(){ground(150*k);J.push({x,y});for(let i=0;i<7;i++){const s=.08+i*.12;cog(x+s*v,y-30-(1130*s-1100*s*s))}ground(130*k);gap(200*k);ground(320*k)},
  pend(){ground(240*k);H.push({t:'pend',x,y:y-258,l:196,p:-x/v*2.6+(R()<.5?0:Math.PI)});line(x-60,y-14,4);ground(320*k)}};
 const pool=[['gap',0],['tack',0],['crate',0],['step',0],['pipe',0],['high',1],['floats',1],['drone',2],['tacks',2],['pad',2],['spout',3],['wide',3],['stairs',3],['pend',4],['roll',4]];
 ground(620*k);line(330,-24,5);
 const tut=L.d===0&&!L.endless,first=tut?['tack','gap','pipe','crate']:[];let last='',since=0;const spots=[];
 if(tut)T.push({x:560*k,y:-225,s:'Space or tap to jump'},{x:1000*k,y:-270,s:'Jump again in the air'},{x:1400*k,y:-270,s:'Down to slide'},{x:1900*k,y:-270,s:'Slide into flowerpots'});
 for(let i=0;i<L.n;i++){
  const d=L.endless?Math.min(7,2+i/14):L.d;let n=first.shift();
  if(!n){const o=pool.filter(p=>p[1]<=d&&p[0]!==last),fav=o.filter(p=>FAV[L.dist].includes(p[0])),q=R(),list=q<.38&&fav.length?fav:q<.68?o.slice(-5):o;n=list[R()*list.length|0][0]}
  last=n;M[n]();since++;
  if(since>=4){since=0;K.push({x:x-150*k,y:y-(R()<.5?40:92)});ground(90*k)}
  spots.push([x-60*k,y]);
 }
 const at=f=>spots[Math.min(spots.length-1,spots.length*f|0)];
 if(!L.endless)for(const f of[.25,.55,.85]){const s=at(f);G.push({x:s[0],y:s[1]-168})}
 /* letters sit at running height; a few are a small hop up */
 [...word].forEach((ch,i)=>{const s=at((i+.6)/(word.length+.4));N.push({x:s[0]-26,y:s[1]-(i%3===2?96:46),ch,i})});
 if(!L.endless)for(const f of[.4,.75])A.push({x:at(f)[0]+40});else for(let f=.12;f<.95;f+=.16)A.push({x:at(f)[0]+40});
 let boss=null;
 if(L.boss){step(0);y=0;ground(520*k);boss={x0:x,hp:5,hit:0,hurt:0,on:false};ground(420*k);
  for(let i=0;i<9;i++){const t=BOSS[L.dist].throws[i%BOSS[L.dist].throws.length];ground(200*k);foe[t]({thrown:1});ground(250*k);E.push({x,y:y-(i%2?120:52)});ground(150*k)}ground(200*k)}
 ground(420*k);const end=x;ground(1900);
 return{L,P,H,C,K,G,B,J,T,N,E,A,boss,end,v,word};
}
/* ---------- physics (pure, so the test bot can look ahead) ---------- */
const GR=2200,HW=16;
const spawn=()=>({x:120,y:0,vy:0,on:true,j:0,co:0,buf:0,sl:0,st:false,hov:.9,hm:.9,mj:2,carry:0,ev:[]});
function step(p,inp,dt,W,who){
 p.ev.length=0;p.x+=W.v*dt;
 if(p.carry>0){p.carry-=dt;const n=W.P.find(q=>q.g&&q.x+q.w>p.x+60),ty=(n?n.y:0)-130;p.y+=(ty-p.y)*Math.min(1,dt*7);p.vy=0;p.on=false;p.j=1;
  if(p.carry<=0&&!(n&&n.x<p.x-10))p.carry=.05;return}
 const wasOn=p.on;p.buf-=dt;p.co-=dt;p.sl-=dt;
 if(inp.jump)p.buf=.11;
 if(p.buf>0){
  if(p.on||p.co>0){p.vy=-800;p.on=false;p.co=0;p.j=1;p.buf=0;p.sl=0;p.st=false;p.ev.push('jump')}
  else if(p.j<p.mj){p.vy=-740;p.pad=0;p.j=Math.max(2,p.j+1);p.buf=0;p.st=false;p.ev.push('jump2')}
 }
 if(inp.down){if(p.on){p.sl=.6;p.ev.push('slide')}else{p.vy=1150;p.st=true;p.ev.push('stomp')}}
 if(p.on&&inp.downHeld&&p.sl>0&&p.sl<.1)p.sl=.1;
 const oy=p.y;
 if(!p.on){
  let a=GR;if(p.vy<-250&&!inp.held&&!p.pad)a+=2600;
  p.vy=Math.min(p.vy+a*dt,1200);
  if(who==='float'&&inp.held&&p.vy>120&&p.hov>0&&!p.st){p.vy=120;p.hov-=dt;p.ev.push('hover')}
  p.y+=p.vy*dt;
 }
 let land=null;
 for(const q of W.P){if(q.x>p.x+400)break;
  if(p.x+HW<q.x||p.x-HW>q.x+q.w)continue;
  if(p.vy>=0&&oy<=q.y+10&&p.y>=q.y-(p.on?1:0)){if(!land||q.y<land.y)land=q}
  else if(q.g&&p.y>q.y+10&&p.x<q.x+30){if(p.y<q.y+170){p.y=q.y;p.vy=0;land=q;p.ev.push('bump')}else{p.carry=.9;p.ev.push('fall');return}}
 }
 if(land){
  if(!p.on)p.ev.push(p.st?'slam':'land');
  p.y=land.y;p.vy=0;p.on=true;p.pad=0;p.j=0;p.hov=p.hm;p.st=false;
  for(const j of W.J)if(Math.abs(j.x+22-p.x)<26&&Math.abs(j.y-p.y)<8){p.vy=-1130;p.on=false;p.j=1;p.pad=1;p.ev.push('pad')}
 }else{if(wasOn&&p.on)p.co=.09;p.on=false}
 if(p.y>430){p.carry=.9;p.ev.push('fall')}
}
const angle=(h,t)=>Math.sin(t*2.6+h.p)*.95,rollX=(h,t)=>h.x+(h.at-t)*h.s,gush=(h,t)=>38+34*Math.sin(t*4+h.p);
function hrect(h,t){
 if(h.t==='tack')return[h.x+4,h.y-20,h.w-8,20];
 if(h.t==='pipe')return[h.x,h.y-170,h.w,132];
 if(h.t==='drone'){const y=h.y+Math.sin(t*2.4+h.p)*h.a;return[h.x-17,y-14,34,28]}
 if(h.t==='roll')return[rollX(h,t)+5,h.y-36,34,36];
 if(h.t==='spout')return[h.x+4,h.y-gush(h,t),h.w-8,gush(h,t)];
 const a=angle(h,t);return[h.x+Math.sin(a)*h.l-19,h.y+Math.cos(a)*h.l-19,38,38];
}
const hit=(p,r)=>{const h=p.sl>0&&p.on?28:54;return p.x+HW-3>r[0]&&p.x-HW+3<r[0]+r[2]&&p.y>r[1]&&p.y-h<r[1]+r[3]};
function danger(p,W,t){
 if(p.carry>0)return null;
 for(const h of W.H){if(h.x>p.x+320)break;if(h.x<p.x-320||h.off)continue;if(hit(p,hrect(h,t)))return h}
 for(const b of W.B)if(!b.off&&Math.abs(b.x-p.x)<90&&hit(p,[b.x,b.y-44,44,44]))return b;
 return null;
}
/* ---------- a run ---------- */
let mode='title',W,p,t=0,spring=100,cogs=0,gears=[],letters=[],inv=0,hits=0,combo=0,comboT=0,streak=0,right=0,cam=0,camY=0,shake=0,parts=[],lvl=0,endT=0,clock=0,trail=[],place=0,cut=null,bub=null,anim={spin:0,sq:0,sv:0,ouch:0},Z=1,bar=0,ringing=[],bossX=0,bossMood=0,tapped={},bonus=0;
const inp={jump:false,down:false,held:false,downHeld:false};
const inRun=()=>['run','cut','talk','quiz','pause','end'].includes(mode)&&!!W&&!W.show;
function scene(i){place=i;W=build({...LV[i*4],n:4,d:1},9);W.show=1;W.T=[];W.P=[{x:-400,y:0,w:4e5,g:1}];W.end=39e4;p=spawn();cam=0;camY=0;tapped={}}
function start(i){
 lvl=i;const L={...(i<0?NIGHT:LV[i])};if(i<0)L.dist=Math.random()*5|0;L.boss=i>=0&&i%4===3;if(S.easy)L.v*=.8;
 const b=Math.max(0,S.band),un=WORDS[b].filter(w=>!S.words.includes(w[0])),w=i<0?null:un[0]&&i%7<5?un[0]:WORDS[b][i%WORDS[b].length];
 W=build(L,i<0?(Math.random()*1e9|0):L.seed,w?w[0]:'');W.clue=w?w[1]:'';place=L.dist;
 p=spawn();p.mj=2+tool('hop');p.hm=.9+tool('brolly')*.5;t=p.x/W.v;spring=100;cogs=0;gears=[];letters=[];inv=0;hits=0;streak=0;right=0;parts=[];trail=[];ringing=[];endT=0;shake=0;camY=0;tapped={};bub=null;bonus=0;bossMood=0;Z=calm?1:1.75;anim={spin:0,sq:0,sv:0,ouch:0};
 inp.jump=inp.down=inp.held=inp.downHeld=false;Snd.scene(place);
}
const puff=(x,y,n,c,s,k)=>{if(parts.length<240)for(let i=0;i<n;i++){const a=Math.random()*TAU,q=Math.random()*s;parts.push({x,y,vx:Math.cos(a)*q,vy:Math.sin(a)*q-60,l:.35+Math.random()*.5,c,r:2+Math.random()*4,k,a})}};
function cheer(k,force){if(bub&&bub.l>.5&&!force)return;const r=Math.random();bub={s:S.me.name&&r<.25?pick(['Go, {n}!','Yes, {n}!','Wow, {n}!']).replace('{n}',S.me.name):like()&&r<.45&&k!=='bump'?pick(like().cheer):pick(CHEERS[k]),l:1.5};Snd.kid(bub.s,force)}
function hurt(e){if(inv>0)return;if(!S.easy)spring-=34;inv=1.6;hits++;streak=0;shake=calm?0:.3;anim.ouch=.5;Snd.fx(e);puff(p.x,p.y-28,12,'#bfeaff',240);cheer('bump',1)}
function gain(n){cogs+=n;streak+=n;combo=comboT>0?combo+1:0;comboT=.6;Snd.fx('berry',combo);if(streak>=25){streak=0;cheer('berries')}}
function tick(dt){
 t+=dt;inv-=dt;comboT-=dt;shake-=dt;const D=DIST[place];
 if(endT)W.v*=Math.exp(-dt*2.3);
 if(endT){inp.jump=inp.down=false}
 step(p,inp,dt,W,who());inp.jump=inp.down=false;
 for(const e of p.ev){
  if(e==='bump')hurt('hurt');else if(e==='fall'){inv=0;hurt('fall');inv=2;Snd.fx('brolly')}
  else if(e==='hover'){if(Math.random()<.1)puff(p.x,p.y,1,'#ffffff',60)}
  else{Snd.fx(e);
   if(e==='jump'){anim.sv=-6;if(Math.random()<.12)cheer('jump')}
   if(e==='jump2'){anim.spin=1;puff(p.x,p.y,7,'#ffffff',130)}if(e==='pad'){anim.spin=1;cheer('jump')}
   if(e==='land'||e==='slam'){anim.sv=e==='slam'?11:6;puff(p.x,p.y,e==='slam'?14:6,'#bfeaff',e==='slam'?240:130);if(e==='slam'&&!calm)shake=.15}}
 }
 const slam=p.ev.includes('slam');
 for(const b of W.B)if(!b.off&&Math.abs(b.x+22-p.x)<(slam?95:60)&&(slam&&Math.abs(b.y-p.y)<60||((p.sl>0||p.st)&&hit(p,[b.x-6,b.y-46,52,46])))){b.off=1;gain(3);Snd.fx('crate');puff(b.x+22,b.y-22,14,'#d9703f',280);if(Math.random()<.4)cheer('smash')}
 if(!endT&&danger(p,W,t))hurt('hurt');
 const mag=(S.easy?110:0)+tool('magnet')*65,near=(c,r)=>Math.hypot(p.x-c.x,p.y-26-c.y)<r;
 for(const c of W.C){if(c.off||c.x<p.x-260||c.x>p.x+400)continue;const dx=p.x-c.x,dy=p.y-26-c.y,d=Math.hypot(dx,dy);
  if(d<mag){c.x+=dx*dt*12+W.v*dt;c.y+=dy*dt*12}if(d<36){c.off=1;gain(1);puff(c.x,c.y,3,'#ff6b6b',110)}}
 for(const c of W.K)if(!c.off&&near(c,52)){c.off=1;spring=Math.min(100,spring+34);gain(5);Snd.fx('key');puff(c.x,c.y,16,'#e5484d',240);cheer('key',1)}
 W.G.forEach((c,i)=>{if(!c.off&&near(c,54)){c.off=1;gears.push(i);Snd.fx('gear');puff(c.x,c.y,20,'#ffcf3f',300,'star');cheer('gear',1)}});
 for(const c of W.N)if(!c.off&&near(c,62)){c.off=1;letters.push(c.i);Snd.fx('letter');puff(c.x,c.y,14,'#ffffff',240,'star');if(letters.length===W.word.length){Snd.fx('word');bub={s:W.word+'!',l:2.4};bonus+=10}else cheer('letter',1)}
 for(const c of W.E)if(!c.off&&near(c,64)&&W.boss.hp>0){c.off=1;Snd.fx('letter');ringing.push({x:c.x,y:c.y,u:0})}
 for(const r of ringing){r.u+=dt*1.7;if(r.u>=1&&!r.done){r.done=1;const b=W.boss;b.hp--;b.hurt=.6;Snd.fx('bell');puff(bossX,-120,20,'#ffcf3f',340,'star');if(!calm)shake=.2;if(b.hp===2)b.ask=1;if(b.hp<=0){b.hp=0;bossMood=1;Snd.fx('win');for(const h of W.H)if(h.thrown)h.off=1}}}
 ringing=ringing.filter(r=>!r.done);
 if(W.boss){W.boss.hurt-=dt;if(!W.boss.on&&p.x>W.boss.x0-60*W.v/330&&p.on&&p.carry<=0){W.boss.on=true;UI.bossIn();return}
  if(W.boss.ask&&S.quiz&&p.on&&p.carry<=0){W.boss.ask=0;UI.quiz(true);return}}
 if(!endT&&S.quiz)for(const a of W.A)if(!a.off&&p.x>a.x&&p.on&&p.carry<=0){a.off=1;UI.quiz(false);return}
 if(p.x>W.end&&!endT){endT=t;inv=0;if(W.boss){W.boss.hp=0;bossMood=1}Snd.fx('bloom');bub=null}
 if(!endT&&spring<=0){spring=0;UI.finish(false);return}
 if(endT&&t-endT>3.6){UI.finish(true);return}
 const stride=p.x*.052/Math.PI|0;if(stride!==W.stride){W.stride=stride;if(p.on&&p.sl<=0&&W.v>60)Snd.fx('step')}
 trail.push([p.x,p.y-20]);if(trail.length>90)trail.shift();
}
/* ---------- test bot: plans by simulating the same physics ---------- */
const PLANS=[[]];for(const d of[0,.08,.16,.26,.38,.5,.62]){PLANS.push([[d,'slide']]);for(const h of[.05,.15,.4]){PLANS.push([[d,'jump',h]]);for(const e of[.15,.25,.35,.45,.55,.65]){for(const k of[.05,.35])PLANS.push([[d,'jump',h],[d+e,'jump',k]]);PLANS.push([[d,'jump',h],[d+e,'down']])}}}
function apply(plan,a,dt,o){o.jump=o.down=false;o.held=false;o.downHeld=false;for(const s of plan){if(a>=s[0]&&a-dt<s[0]){if(s[1]==='jump')o.jump=true;else o.down=true}if(s[1]==='jump'&&a>=s[0]&&a<s[0]+s[2])o.held=true;if(s[1]==='slide'&&a>=s[0]&&a<s[0]+.6)o.downHeld=true}}
function score(q,W,t,plan,who,hor=1.35){const s={...q,ev:[]},o={},dt=1/60;for(let a=0;a<hor;a+=dt){apply(plan,a,dt,o);step(s,o,dt,W,who);if(s.ev.includes('bump')||s.ev.includes('fall'))return a;const h=danger(s,W,t+a+dt);if(h&&!(h.w===44&&!h.t&&(s.sl>0||s.st)))return a}return hor+(s.on?.1:0)-plan.length*.01}
function trial(L,seed,see){
 const W=build(L,seed,L.word||''),q=spawn(),dt=1/60,o={};let t=q.x/W.v,plan=[],a=0,safe=0;const where=[];
 const best=()=>{if(score(q,W,t,[],'plain')>.8)return[];let b=-1,r=[];for(const c of PLANS){const s=score(q,W,t,c,'plain');if(s>b){b=s;r=c}}return r};
 while(q.x<W.end){
  if(!plan.length||a>plan[plan.length-1][0]+.12){const r=best();if(r.length||!plan.length||a>.7){plan=r;a=0}}
  apply(plan,a,dt,o);a+=dt;t+=dt;safe-=dt;step(q,o,dt,W,'plain');see?.(q,t);
  for(const b of W.B)if(!b.off&&(q.sl>0||q.st)&&hit(q,[b.x-6,b.y-46,52,46]))b.off=1;
  for(const k of['N','E'])for(const c of W[k])if(Math.hypot(q.x-c.x,q.y-26-c.y)<62)c.off=1;
  const f=q.ev.includes('fall')||q.ev.includes('bump'),h=danger(q,W,t);if((f||h)&&safe<=0){safe=1.3;where.push([Math.round(q.x),f?q.ev[0]:h.t||'crate'])}
 }
 return{sec:Math.round(t),hits:where.length,where,letters:W.N.filter(c=>c.off).length+'/'+W.N.length,bells:W.E.filter(c=>c.off).length+'/'+W.E.length};
}
function reach(L,kind,skip=3){
 let sn=0;const snaps=[];trial(L,L.seed,(q,t)=>{if(++sn%skip===0)snaps.push([{...q,ev:[]},t])});const W=build(L,L.seed,L.word||''),o={},dt=1/60;
 return W[kind].map(c=>{for(const[q,t]of snaps){const ahead=c.x-q.x;if(!q.on||ahead<20||ahead>W.v*1.3)continue;
  for(const plan of PLANS){const s={...q,ev:[]};let got=false,bad=false;for(let a=0;a<2.2&&!bad;a+=dt){apply(plan,a,dt,o);step(s,o,dt,W,'plain');if(s.ev.includes('fall')||s.ev.includes('bump')||danger(s,W,t+a+dt))bad=true;if(Math.hypot(s.x-c.x,s.y-26-c.y)<50)got=true;if(got&&s.on)break}if(got&&!bad)return true}}return false}).every(Boolean)||(skip>1&&reach(L,kind,1));
}
