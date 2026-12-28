'use strict';
/* Real recordings: marimba, glockenspiel, chimes, harp, claps, water, birdsong, and a warm recorded reading voice.
   Sounds live in a few MP3 packs. js/packs.js says where each clip starts; packs load only when needed. */
const Snd=(()=>{
 let ac,mus,fx,vox,amb,bed=null,bedI=-1,next=0,beat=0,scene=5,duck=1,playing=false,talk=0,kidT=0,now=[],speaking=false;
 const raw={},buf={},wait={};
 const grab=n=>raw[n]||(raw[n]=fetch('audio/'+n+'.mp3?v=3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).catch(e=>{delete raw[n];throw e}));
 const decode=ab=>new Promise((ok,no)=>{const p=ac.decodeAudioData(ab,ok,no);p&&p.catch&&p.catch(no)});
 const clip=(pack,k)=>{const id=pack+'/'+k;if(buf[id])return Promise.resolve(buf[id]);if(wait[id])return wait[id];const at=PACKS[pack]&&PACKS[pack][k];if(!at||!ac)return Promise.reject();return wait[id]=grab(pack).then(ab=>decode(ab.slice(at[0],at[0]+at[1]))).then(b=>{delete wait[id];if(pack[0]!=='v'||Object.keys(buf).length<400)buf[id]=b;return b},e=>{delete wait[id];throw e})};
 const home=k=>{for(const p in PACKS)if(p[0]==='v'&&PACKS[p][k])return p;return null};
 /* phones only allow sound after a touch, and iPhones suspend it after calls or locking: every touch wakes it again */
 function on(){
  if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
   try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
   const c=ac.createDynamicsCompressor();c.threshold.value=-14;c.ratio.value=4;c.connect(ac.destination);[mus,fx,vox,amb]=[0,0,0,0].map(()=>{const g=ac.createGain();g.gain.value=0;g.connect(c);return g});
   const s=ac.createBufferSource();s.buffer=ac.createBuffer(1,1,22050);s.connect(ac.destination);s.start(0);
   for(const k in PACKS.fx)clip('fx',k).catch(()=>{});vol();if(playing)ambience()}
  if(ac.state!=='running'&&!document.hidden)ac.resume().catch(()=>{})}
 for(const e of['touchend','pointerup','click','keydown'])addEventListener(e,on,{capture:true,passive:true});
 function vol(){if(!ac)return;const t=ac.currentTime,q=(n,v,s)=>n.gain.setTargetAtTime(S.mute?0:v,t,s),d=duck*(speaking?.45:1);q(mus,S.music?.5*d:0,.15);q(fx,.8,.02);q(vox,1.25,.02);q(amb,.55*d,.3)}
 function play(b,bus,v=1,rate=1,t=0){const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.playbackRate.value=rate;g.gain.value=v;s.connect(g).connect(bus);s.start(t||ac.currentTime);return s}
 const shot=(k,bus,v,r,t)=>{const b=buf['fx/'+k];if(b)play(b,bus,v,r,t)};
 function ambience(){if(!ac||bedI===scene)return;bedI=scene;if(bed){const o=bed;bed=null;o.g.gain.setTargetAtTime(0,ac.currentTime,.4);setTimeout(()=>{try{o.s.stop()}catch(e){}},2000)}const i=scene<5?scene:0;
  grab('amb'+i).then(ab=>decode(ab.slice(0))).then(b=>{if(bedI!==scene||bed)return;const g=ac.createGain(),s=ac.createBufferSource();g.gain.value=0;g.gain.setTargetAtTime(1,ac.currentTime,.8);s.buffer=b;s.loop=true;s.loopStart=.2;s.loopEnd=Math.min(16.2,b.duration-.02);s.connect(g).connect(amb);s.start();bed={s,g}}).catch(()=>{})}
 /* ---- music: one tune per place in scale degrees, '.' rests, played on sampled instruments ---- */
 const MAJ=[0,2,4,5,7,9,11],deg=(root,d)=>root+MAJ[((d%7)+7)%7]+12*Math.floor(d/7),T=s=>s.split(' ').map(x=>x==='.'?null:+x);
 const TUNES=[
  {bpm:112,ch:[0,3,4,0],a:T('4 . 2 4 . 5 4 . 2 . 0 2 . 1 . . 1 . 3 1 . 4 3 . 2 1 . -1 0 . . .'),b:T('7 . 6 5 . 4 . 2 3 . 5 3 4 . . . 5 4 . 3 2 . 1 . 0 2 . 4 7 . . .')},
  {bpm:100,ch:[0,5,3,4],a:T('0 . 4 . 3 2 . 4 5 . 4 . 2 . . . 3 . 5 . 4 3 . 1 2 . -1 . 0 . . .'),b:T('5 5 . 7 . 5 4 . 5 . . 3 . 2 . . 3 3 . 5 . 3 2 . 1 . 2 . 0 . . .')},
  {bpm:84,ch:[5,3,0,4],a:T('7 . . 9 . . 5 . 7 . . . 4 . . . 5 . . 7 . . 3 . 4 . . . 2 . . .'),b:T('9 . 8 . 7 . . . 5 . 7 . 4 . . . 3 . 4 . 5 . 7 . 6 . . . 7 . . .')},
  {bpm:116,ch:[0,4,5,3],a:T('7 . 7 . 4 5 7 . 8 . 6 . 4 . . . 9 . 7 . 5 . 7 . 5 4 3 . 5 . . .'),b:T('2 4 7 . 9 7 . 4 6 . 4 6 8 . . . 7 5 . 9 . 7 5 . 3 . 4 5 7 . . .')},
  {bpm:122,ch:[3,4,0,5],a:T('5 . 3 5 7 . 9 . 8 . 6 4 6 . . . 7 . 9 7 4 . 2 . 5 . 4 2 0 . . .'),b:T('3 . 7 . 5 . 9 7 6 . 8 . 11 . . . 9 . 7 4 7 . . 4 5 7 . 9 7 . . .')},
  {bpm:92,ch:[0,3,5,4],a:T('4 . . 2 0 . . . 5 . . 3 . . 1 . 7 . . 5 4 . . . 4 . 3 . 1 . . .'),b:T('2 . 4 . 7 . . . 5 . 3 . 5 . . . 4 . 2 . 0 . 2 . 1 . 3 . 0 . . .')}];
 const KEYS={m:[48,55,60,67,72,79,84],g:[79,84,91],h:[60,67,74,82]},note=(i,n,t,v)=>{const k=KEYS[i].reduce((a,b)=>Math.abs(b-n)<Math.abs(a-n)?b:a);shot(i+k,mus,v*(.9+Math.random()*.2),2**((n-k)/12),t+Math.random()*.008)};
 function pump(){if(!ac||!playing||ac.state!=='running'||!S.music||S.mute)return;if(next<ac.currentTime-.4)next=ac.currentTime+.05;const M=TUNES[scene],root=scene<5?DIST[scene].root:60,s=60/M.bpm/2,calmly=scene===2||scene===5;
  while(next<ac.currentTime+.25){const i=beat%32,part=(beat>>5)%4,c=M.ch[i>>3],t=next+(i%2?s*.14:0),m=(part===2?M.b:M.a)[i];
   if(m!=null){note(calmly?'h':'m',deg(root+12,m),t,.55);if(part===2||(part===3&&i>15))note('g',deg(root+24,m),t,.2)}
   else if(part&&i%4===2)note('m',deg(root+12,c+2),t,.2);
   if(i%8===0||i%8===5)note('m',deg(root-12,c),t,.75);
   if(i%4===2)[0,2,4].forEach((k,j)=>note('h',deg(root,c+k),t+j*.018,.2));
   if(!calmly){if(i%8===0)shot('kick',mus,.5,1,t);if(i%8===4)shot('snare',mus,.34,1,t);shot(scene===3?'sleigh':'shake',mus,i%2?.24:.12,1,t);if(part===3&&i%8===6)shot('tamb',mus,.2,1,t)}else if(i%8===4)shot('shake',mus,.12,.9,t);
   beat++;next+=s}}
 /* ---- effects ---- */
 const V={step:.3,snow:.4,land:.5,slam:.8,berry:.55,tap:.6,back:.6,jump:.6,jump2:.6,slide:.55,whoosh:.5,stomp:.5,boss:1,win:.9,bloom:.8};
 function sfx(n,k=0){if(!ac||S.mute)return;if(n==='berry')n+=Math.min(5,k);else if(n==='star')n+=Math.min(2,k);else if(n==='step')n=scene===3?'snow'+(Math.random()*3|0):'step'+(Math.random()*4|0);
  shot(n,fx,V[n]||V[n.replace(/\d$/,'')]||.75,/^(berry|star|gear|key|letter|word|right|win|bloom)/.test(n)?1:.95+Math.random()*.1)}
 /* ---- voices ---- */
 function hush(){talk++;speaking=false;for(const s of now)try{s.stop()}catch(e){}now=[];try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}vol()}
 function device(s,done){try{const y=window.speechSynthesis;if(!y)return done();const u=new SpeechSynthesisUtterance(s),L=y.getVoices().filter(v=>/^en/i.test(v.lang)),best=L.find(v=>/natural|neural|premium|enhanced|siri/i.test(v.name))||L.find(v=>/google|samantha|karen|serena|moira/i.test(v.name));if(best)u.voice=best;u.lang=best?best.lang:'en';u.rate=.92;u.onend=u.onerror=done;y.speak(u)}catch(e){done()}}
 /* say(who, 'text') or say(who, ['one','two']): plays in order, with a natural breath between */
 function say(who,list){hush();if(!ac||S.mute||!S.voice)return;const id=talk,q=(Array.isArray(list)?list:[list]).filter(Boolean).map(spoken),get=s=>{const k=clipKey(who,s),h=home(k);return h?clip(h,k):Promise.reject()};q.slice(0,3).forEach(s=>get(s).catch(()=>{}));speaking=true;vol();
  const step=i=>{if(id!==talk)return;if(i>=q.length){speaking=false;vol();return}get(q[i]).then(b=>{if(id!==talk)return;const s=play(b,vox);now=[s];s.onended=()=>setTimeout(()=>step(i+1),q[i].length<14?110:190)},()=>id===talk&&device(q[i],()=>step(i+1)))};step(0)}
 /* the hero's own little shouts */
 function kid(s,force){if(!ac||S.mute||speaking||(!force&&ac.currentTime<kidT))return;const k=clipKey('kid',s),h=home(k);if(!h)return;clip(h,k).then(b=>{kidT=ac.currentTime+3.2;play(b,vox,.6,[1,1.07,1.04,.9,.94,.92,1.08,.97,.93,1.1,1.05][S.hero.a]||1)},()=>{})}
 if(typeof PACKS!=='undefined'&&window.fetch)setTimeout(()=>grab('fx').catch(()=>{}),300);
 return{on,vol,pump,scene(i){if(scene!==i){scene=i;beat=0}playing=true;ambience()},duck(v){duck=v;vol()},fx:sfx,say,hush,kid,
  mumble(who){if(!ac||S.mute)return;if(who==='boss'){sfx(scene===1?'croak':scene===4?'thunder':'boss');return}const t=ac.currentTime;[0,1,2].forEach(i=>shot('m72',fx,.3,2**([0,4,2][i]/12),t+i*.1))},
  sleep(v){if(ac)v?ac.suspend().catch(()=>{}):ac.resume().catch(()=>{})},state:()=>ac?{state:ac.state,fx:Object.keys(buf).filter(k=>k.startsWith('fx/')).length,bed:!!bed,speaking,now:now.length}:null};
})();
