'use strict';
/* All sound is synthesised here: music, effects, creature voices and the reading voice. */
const Snd=(()=>{
 let ac,mus,fx,wet,next=0,beat=0,scene=0,duck=1,playing=false,noise;
 const hz=n=>440*2**((n-69)/12),MAJ=[0,2,4,5,7,9,11],deg=(root,d)=>root+MAJ[((d%7)+7)%7]+12*Math.floor(d/7);
 /* one 32-step tune per place, in scale degrees; '.' rests. A second phrase answers the first. */
 const T=s=>s.split(' ').map(x=>x==='.'?null:+x);
 const TUNES=[
  {bpm:112,ch:[0,3,4,0],a:T('4 . 2 4 . 5 4 . 2 . 0 2 . 1 . . 1 . 3 1 . 4 3 . 2 1 . -1 0 . . .'),b:T('7 . 6 5 . 4 . 2 3 . 5 3 4 . . . 5 4 . 3 2 . 1 . 0 2 . 4 7 . . .')},
  {bpm:100,ch:[0,5,3,4],a:T('0 . 4 . 3 2 . 4 5 . 4 . 2 . . . 3 . 5 . 4 3 . 1 2 . -1 . 0 . . .'),b:T('5 5 . 7 . 5 4 . 5 . . 3 . 2 . . 3 3 . 5 . 3 2 . 1 . 2 . 0 . . .')},
  {bpm:84,ch:[5,3,0,4],a:T('7 . . 9 . . 5 . 7 . . . 4 . . . 5 . . 7 . . 3 . 4 . . . 2 . . .'),b:T('9 . 8 . 7 . . . 5 . 7 . 4 . . . 3 . 4 . 5 . 7 . 6 . . . 7 . . .')},
  {bpm:116,ch:[0,4,5,3],a:T('7 . 7 . 4 5 7 . 8 . 6 . 4 . . . 9 . 7 . 5 . 7 . 5 4 3 . 5 . . .'),b:T('2 4 7 . 9 7 . 4 6 . 4 6 8 . . . 7 5 . 9 . 7 5 . 3 . 4 5 7 . . .')},
  {bpm:122,ch:[3,4,0,5],a:T('5 . 3 5 7 . 9 . 8 . 6 4 6 . . . 7 . 9 7 4 . 2 . 5 . 4 2 0 . . .'),b:T('3 . 7 . 5 . 9 7 6 . 8 . 11 . . . 9 . 7 4 7 . . 4 5 7 . 9 7 . . .')},
  {bpm:92,ch:[0,3,5,4],a:T('4 . . 2 0 . . . 5 . . 3 . . 1 . 7 . . 5 4 . . . 4 . 3 . 1 . . .'),b:T('2 . 4 . 7 . . . 5 . 3 . 5 . . . 4 . 2 . 0 . 2 . 1 . 3 . 0 . . .')}];
 function on(){if(ac){ac.resume();return}try{
  ac=new(window.AudioContext||window.webkitAudioContext)();mus=ac.createGain();fx=ac.createGain();wet=ac.createDelay(1);const fb=ac.createGain(),wg=ac.createGain(),cmp=ac.createDynamicsCompressor();
  wet.delayTime.value=.26;fb.gain.value=.28;wg.gain.value=.22;mus.connect(cmp);fx.connect(cmp);mus.connect(wet);wet.connect(fb).connect(wet);wet.connect(wg).connect(cmp);cmp.connect(ac.destination);
  noise=ac.createBuffer(1,ac.sampleRate*.5,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;next=ac.currentTime+.1;vol()}catch(e){ac=null}}
 function vol(){if(!ac)return;const t=ac.currentTime;mus.gain.setTargetAtTime(S.mute||!S.music?0:.42*duck,t,.12);fx.gain.setTargetAtTime(S.mute?0:.75,t,.02)}
 function tone(f,t,d,type,v,to,bus){const o=ac.createOscillator(),a=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);a.gain.setValueAtTime(.0001,t);a.gain.linearRampToValueAtTime(v,t+.008);a.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(a).connect(bus||fx);o.start(t);o.stop(t+d+.03)}
 function hiss(t,d,v,freq,q=1,bus){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),a=ac.createGain();s.buffer=noise;f.type='bandpass';f.frequency.value=freq;f.Q.value=q;a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(f).connect(a).connect(bus||fx);s.start(t,Math.random()*.2,d+.02)}
 const marimba=(n,t,v,d=.42)=>{tone(hz(n),t,d,'sine',v,0,mus);tone(hz(n)*4,t,.09,'sine',v*.35,0,mus);tone(hz(n)*2,t,d*.5,'triangle',v*.18,0,mus)};
 function pump(){if(!ac||!playing||ac.state!=='running')return;if(next<ac.currentTime-.4)next=ac.currentTime+.05;const M=TUNES[scene],root=scene<5?DIST[scene].root:60,s=60/M.bpm/2;
  while(next<ac.currentTime+.2){const i=beat%32,bar=beat>>5,part=bar%4,c=M.ch[i>>3],t=next+(i%2?s*.12:0);
   const m=(part===2?M.b:M.a)[i];if(m!=null&&!(part===3&&i>15&&i%2))marimba(deg(root+12,m),t,.2);
   if(part&&i%4===2&&m==null)marimba(deg(root+12,c+2),t,.07,.3);
   if(i%8===0||i%8===5)tone(hz(deg(root-12,c)),t,.42,'triangle',.24,0,mus);
   if(i%4===2)for(const k of[0,2,4])tone(hz(deg(root,c+k)),t,.2,'triangle',.045,0,mus);
   if(scene!==2){if(i%8===0)tone(120,t,.13,'sine',.26,48,mus);if(i%8===4)hiss(t,.09,.14,1900,.8,mus);if(i%2)hiss(t,.03,.05,7500,1,mus)}else if(i%8===4)hiss(t,.3,.03,5200,3,mus);
   beat++;next+=s}}
 const seq=(ns,gap,type,v,d=.25)=>{const t=ac.currentTime;ns.forEach((n,i)=>tone(hz(n),t+i*gap,d,type,v))};
 const FX={
  tap(t){tone(620,t,.07,'sine',.2,880)},back(t){tone(700,t,.09,'sine',.16,420)},page(t){hiss(t,.16,.18,2600,.7)},
  jump(t){tone(300,t,.2,'sine',.24,640);tone(600,t,.12,'triangle',.06,1200)},jump2(t){tone(430,t,.24,'sine',.24,980);hiss(t,.14,.1,3200)},
  slide(t){hiss(t,.4,.26,1100,.6)},stomp(t){tone(520,t,.15,'sine',.2,140)},land(t){hiss(t,.1,.2,700,.8);tone(150,t,.08,'sine',.2,80)},slam(t){hiss(t,.3,.4,500,.6);tone(120,t,.22,'sine',.4,45)},
  berry(t,k){const n=76+[0,2,4,7,9,12][Math.min(5,k)];tone(hz(n),t,.13,'sine',.2);tone(hz(n)*2,t+.03,.1,'sine',.08)},
  key(){seq([72,76,79,84,88],.06,'triangle',.18)},gear(){seq([79,83,86,91,86,91],.08,'sine',.2,.4)},letter(){seq([74,81],.09,'triangle',.22,.3)},word(){seq([72,74,76,79,84,79,84,88],.09,'triangle',.2,.35)},
  crate(t){hiss(t,.2,.4,900,.7);tone(210,t,.12,'triangle',.25,90)},hurt(t){tone(330,t,.16,'sine',.24,200);tone(240,t+.13,.2,'sine',.2,150)},fall(t){tone(820,t,.55,'sine',.2,220)},pad(t){tone(180,t,.4,'sine',.34,960);tone(360,t+.04,.36,'triangle',.1,1500)},
  brolly(t){hiss(t,.18,.2,1400,.7)},right(){seq([76,79,84],.1,'triangle',.24,.4)},wrong(){seq([67,64],.14,'sine',.2,.3)},buy(){seq([79,84,83,88],.07,'triangle',.2)},nope(t){tone(220,t,.14,'triangle',.16,190)},
  star(t,k){tone(hz(79+k*4),t,.5,'triangle',.24);tone(hz(91+k*4),t,.4,'sine',.1)},bloom(t){for(let i=0;i<9;i++)tone(hz(60+[0,4,7,12,16,19,24,28,31][i]),t+i*.07,1.1,'triangle',.13);hiss(t,.7,.12,4200)},win(){seq([72,72,72,76,79,76,79,84],.12,'triangle',.22,.4)},whoosh(t){hiss(t,.35,.2,900,.5)}};
 const PIT=[70,78,74,55,60,50,72,64,58,76,80];
 return{on,vol,pump,scene(i){if(scene!==i){scene=i;beat=0}playing=true},duck(v){duck=v;vol()},fx(n,k=0){if(!ac||S.mute||!FX[n])return;FX[n](ac.currentTime,k)},
  /* little creature noises so talking always has a sound, even with reading switched off */
  babble(who,n=4){if(!ac||S.mute)return;const t=ac.currentTime,b=who<0?48:PIT[who]||66;for(let i=0;i<n;i++){const f=hz(b+Math.random()*7);tone(f,t+i*.085,.08,'triangle',.13,f*(1+Math.random()*.35))}},
  say(s){try{const y=window.speechSynthesis;if(!y)return;y.cancel();if(S.mute||!S.voice)return;const u=new SpeechSynthesisUtterance(s.replace(/×/g,' times ').replace(/÷/g,' divided by ').replace(/ - (?=\d)/g,' minus ').replace(/=/g,' equals ').replace(/_+/g,' blank '));u.lang='en';u.rate=.9;u.pitch=1.15;y.speak(u)}catch(e){}},
  hush(){try{window.speechSynthesis?.cancel()}catch(e){}},sleep(v){if(ac)v?ac.suspend():ac.resume()}};
})();
