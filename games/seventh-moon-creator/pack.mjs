import fs from'fs';import sharp from'sharp';import{execSync}from'child_process';import esbuild from'esbuild';import{gzipSync}from'zlib';import{createHash}from'crypto';const O=process.argv[2],V=14;fs.rmSync(O,{recursive:true,force:true});fs.mkdirSync(O+'/data',{recursive:true});
for(const f of fs.readdirSync('data')){const s='data/'+f;if(fs.statSync(s).isDirectory()){fs.cpSync(s,O+'/'+s,{recursive:true});continue}if(f.endsWith('.jpg')){const n=/_n\.|noise/.test(f),m=await sharp(s).metadata(),k=/^head_[aw]/.test(f)?.5:/^(body|arm)_a/.test(f)?1/3:/^(body|arm)_/.test(f)?2/3:f[0]==='s'?.5:1;await sharp(s).resize(Math.round(m.width*k),Math.round(m.height*k),{kernel:'lanczos3'}).webp({quality:n?78:80,smartSubsample:true,effort:6}).toFile(O+'/data/'+f.replace('.jpg','.webp'))}else if(f==='iris.png')await sharp(s).webp({quality:90,smartSubsample:true,effort:6}).toFile(O+'/data/iris.webp');else fs.copyFileSync(s,O+'/'+s)}
execSync(`python3 slim.py ${O}/data`,{stdio:'inherit'});
fs.rmSync(O+'/data/track/model.bin');fs.cpSync('moon/heroes',O+'/moon/heroes',{recursive:true});fs.cpSync('moon/armor',O+'/moon/armor',{recursive:true});for(const d of['moves','busaw','arena','snd','voice'])fs.cpSync('moon/'+d,O+'/moon/'+d,{recursive:true});fs.cpSync('moon/fonts',O+'/moon/fonts',{recursive:true});fs.rmSync(O+'/moon/fonts/baybayin.woff2');fs.mkdirSync(O+'/js');fs.copyFileSync('js/heroes.json',O+'/js/heroes.json');fs.copyFileSync('style.css',O+'/style.css');
const names=new RegExp('((?:head|body|arm)_[ancw]|sclera|jersey|noise|denim)\\.jpg','g');
await esbuild.build({entryPoints:{app:'moon/app.js','cloth-worker':'js/cloth/worker.js','track-worker':'js/track/worker.js'},bundle:true,format:'esm',splitting:true,minify:true,target:'es2022',outdir:O+'/app',alias:{'three':process.cwd()+'/vendor/three.webgpu.js','three/webgpu':process.cwd()+'/vendor/three.webgpu.js','three/tsl':process.cwd()+'/vendor/three.tsl.js'},legalComments:'none',logLevel:'warning',plugins:[{name:'webp',setup(b){b.onLoad({filter:/js\/.*\.js$/},a=>({contents:fs.readFileSync(a.path,'utf8').replace(names,'$1.webp').replace('iris.png','iris.webp').replace('./worker.js',/track/.test(a.path)?`./track-worker.js?v=${V}`:`./cloth-worker.js?v=${V}`),loader:'js'}))}}]});
fs.writeFileSync(O+'/build.json',JSON.stringify({v:V}));
for(const f of['moon/armor/lapu.bin','moon/busaw/busaw.bin'])fs.writeFileSync(O+'/'+f,gzipSync(fs.readFileSync(f),{level:9}));for(const f of fs.readdirSync('moon/armor'))if(f.endsWith('-n.webp'))fs.writeFileSync(O+'/moon/armor/'+f,await sharp('moon/armor/'+f).webp({quality:76,effort:6}).toBuffer());
// every file with its fingerprint. START: what the page needs before the curtain rises. LATER: the fight, fetched quietly afterwards
const F={},walk=d=>{for(const f of fs.readdirSync(O+'/'+d)){const k=d+'/'+f;if(fs.statSync(O+'/'+k).isDirectory()){if(!/track$|fonts$|heroes$/.test(k))walk(k)}else if(!/LICENSE|CREDITS|card-/.test(f)){const b=fs.readFileSync(O+'/'+k);F[k]=[createHash('sha256').update(b).digest('hex').slice(0,10),b.length]}}};for(const d of['data','js','moon'])walk(d);
const START=fs.readFileSync('start.txt','utf8').trim().split('\n'),LATER=Object.keys(F).filter(k=>/^moon\/(arena|busaw|armor)\//.test(k)&&!START.includes(k)||/^moon\/snd\/(?!s_)/.test(k));for(const k of START)if(!F[k])throw Error('start.txt: '+k);
console.log('start',START.length,'files',Math.round(START.reduce((s,k)=>s+F[k][1],0)/1024),'KB; later',LATER.length,Math.round(LATER.reduce((s,k)=>s+F[k][1],0)/1024),'KB');
const boot=(await esbuild.transform(fs.readFileSync('moon/boot.js','utf8').replace('__V__',V).replace('__FILES__',()=>JSON.stringify(F)).replace('__START__',()=>JSON.stringify(START)).replace('__LATER__',()=>JSON.stringify(LATER)),{minify:true,target:'es2022'})).code;
let h=fs.readFileSync('index.html','utf8').replace(/<script type="importmap">.*?<\/script>/s,()=>'<script>'+boot+`</script><link rel="modulepreload" href="./app/app.js?v=${V}">`).replace('./moon/app.js',`./app/app.js?v=${V}`).replace('./style.css"',`./style.css?v=${V}"`);fs.writeFileSync(O+'/index.html',h);
fs.writeFileSync(O+'/CREDITS.txt',`Seventh Moon character creator (test)

Armor and kampilan: made for this project with Meshy, fitted and recoloured here.
The Busaw (model, bones and his movements): made for this project with Meshy.
Sounds, music and the twelve voices of the heroes: made for this project with ElevenLabs, cut and mixed here.
Sand, rock and bark: ambientCG, CC0.\nmeshoptimizer (simplifier): MIT, Arseny Kapoulkine.

Built on Human Lab by Andres Villa Torres, Apache License 2.0, MODIFIED: https://github.com/ndr3svt/humanLab
Our own additions: muscles, figure and face shapes, tattoos, the eclipse light and backdrop, the interface, the kampilan and its trail.

Combat movements: retargeted from the Universal Animation Library 1 and 2 by Quaternius, CC0.
Fonts: Grenze and Mukta, SIL Open Font License 1.1.

What follows are the credits that Human Lab asks to keep.
----------------------------------------------------------------
`+fs.readFileSync('data/CREDITS.txt','utf8'));fs.copyFileSync('HUMANLAB-LICENSE.txt',O+'/HUMANLAB-LICENSE.txt');
console.log(execSync(`du -sh ${O} ${O}/data ${O}/data/track ${O}/app; ls -la ${O}/app; du -ch --exclude=track ${O}/data ${O}/app ${O}/moon | tail -1`).toString())
