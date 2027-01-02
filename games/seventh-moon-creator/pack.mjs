import fs from'fs';import sharp from'sharp';import{execSync}from'child_process';import esbuild from'esbuild';const O=process.argv[2],V=13;fs.rmSync(O,{recursive:true,force:true});fs.mkdirSync(O+'/data',{recursive:true});
for(const f of fs.readdirSync('data')){const s='data/'+f;if(fs.statSync(s).isDirectory()){fs.cpSync(s,O+'/'+s,{recursive:true});continue}if(f.endsWith('.jpg')){const n=/_n\.|noise/.test(f);await sharp(s).webp({quality:n?88:84,smartSubsample:true}).toFile(O+'/data/'+f.replace('.jpg','.webp'))}else fs.copyFileSync(s,O+'/'+s)}
fs.rmSync(O+'/data/track/model.bin');fs.cpSync('moon/heroes',O+'/moon/heroes',{recursive:true});fs.cpSync('moon/armor',O+'/moon/armor',{recursive:true});for(const d of['moves','busaw','arena','snd','voice'])fs.cpSync('moon/'+d,O+'/moon/'+d,{recursive:true});fs.cpSync('moon/fonts',O+'/moon/fonts',{recursive:true});fs.rmSync(O+'/moon/fonts/baybayin.woff2');fs.mkdirSync(O+'/js');fs.copyFileSync('js/heroes.json',O+'/js/heroes.json');fs.copyFileSync('style.css',O+'/style.css');
const names=new RegExp('((?:head|body|arm)_[ancw]|sclera|jersey|noise|denim)\\.jpg','g');
await esbuild.build({entryPoints:{app:'moon/app.js','cloth-worker':'js/cloth/worker.js','track-worker':'js/track/worker.js'},bundle:true,format:'esm',splitting:true,minify:true,target:'es2022',outdir:O+'/app',alias:{'three':process.cwd()+'/vendor/three.webgpu.js','three/webgpu':process.cwd()+'/vendor/three.webgpu.js','three/tsl':process.cwd()+'/vendor/three.tsl.js'},legalComments:'none',logLevel:'warning',plugins:[{name:'webp',setup(b){b.onLoad({filter:/js\/.*\.js$/},a=>({contents:fs.readFileSync(a.path,'utf8').replace(names,'$1.webp').replace('./worker.js',/track/.test(a.path)?`./track-worker.js?v=${V}`:`./cloth-worker.js?v=${V}`),loader:'js'}))}}]});
fs.writeFileSync(O+'/build.json',JSON.stringify({v:V}));
let h=fs.readFileSync('index.html','utf8').replace(/<script type="importmap">.*?<\/script>/s,'').replace('./moon/app.js',`./app/app.js?v=${V}`).replace('./style.css"',`./style.css?v=${V}"`);h=h.replace('<body','<script>window.BUILD='+V+'</script><body');fs.writeFileSync(O+'/index.html',h);
fs.writeFileSync(O+'/CREDITS.txt',`Seventh Moon character creator (test)

Armor and kampilan: made for this project with Meshy, fitted and recoloured here.
The Busaw (model, bones and his movements): made for this project with Meshy.
Sounds, music and the sixteen voices of the jobs: made for this project with ElevenLabs, cut and mixed here.
Sand, rock and bark: ambientCG, CC0.\nmeshoptimizer (simplifier): MIT, Arseny Kapoulkine.

Built on Human Lab by Andres Villa Torres, Apache License 2.0, MODIFIED: https://github.com/ndr3svt/humanLab
Our own additions: muscles, figure and face shapes, tattoos, the eclipse light and backdrop, the interface, the kampilan and its trail.

Combat movements: retargeted from the Universal Animation Library 1 and 2 by Quaternius, CC0.
Fonts: Grenze and Mukta, SIL Open Font License 1.1.

What follows are the credits that Human Lab asks to keep.
----------------------------------------------------------------
`+fs.readFileSync('data/CREDITS.txt','utf8'));fs.copyFileSync('HUMANLAB-LICENSE.txt',O+'/HUMANLAB-LICENSE.txt');
console.log(execSync(`du -sh ${O} ${O}/data ${O}/data/track ${O}/app; ls -la ${O}/app; du -ch --exclude=track ${O}/data ${O}/app ${O}/moon | tail -1`).toString())
