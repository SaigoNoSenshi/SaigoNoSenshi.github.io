// snap.mjs jobs.json : [{n, r (recipe), v: face|body|bust, w,h, js}]
import{chromium}from'playwright-core';import fs from'fs';const J=JSON.parse(fs.readFileSync(process.argv[2]));
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']});
const p=await b.newPage({viewport:{width:360,height:460}});p.setDefaultTimeout(300000);p.on('console',m=>m.type()=='error'&&!/404/.test(m.text())&&console.log('E',m.text().slice(0,300)));p.on('pageerror',e=>console.log('PE',String(e).slice(0,400)));
await p.goto('http://localhost:8320/lab.html');while(!await p.evaluate('window.ok'))await new Promise(r=>setTimeout(r,500));
for(const j of J){const t=Date.now();await p.setViewportSize({width:j.w||360,height:j.h||460});
await p.evaluate(async j=>{stage.renderer.setAnimationLoop(null);stage.resize(innerWidth,innerHeight,1);if(j.r)lab.load(j.r);if(j.meas){const r=lab.recipe();for(const[n,k]of Object.entries(j.meas)){const m=lab.measures;r.coef=m.set(n,m.d[n].m+m.sd(n)*k,r.coef)}lab.load(r)}await lab.ready;if(j.js)await eval('(async()=>{'+j.js+'})()');for(let i=0;i<(j.steps||25);i++){lab.step(1/60);if(i%5==0)await new Promise(r=>setTimeout(r,15))}
const H=lab.r.scale.height,V={face:[[H*.10,H*.955,H*.62],[0,H*.925,2],20],bust:[[H*.16,H*.9,H*.95],[0,H*.84,0],24],body:[[H*.62,H*.6,H*2.25],[0,H*.5,0],26],front:[[0,H*.6,H*2.35],[0,H*.5,0],26]};if(j.v!='none')view(...(j.cam||V[j.v||'face']));for(let i=0;i<2;i++){await new Promise(requestAnimationFrame);stage.render()}},j);
await p.screenshot({path:`out/${j.n}.png`});console.log(j.n,Date.now()-t)}await b.close()
