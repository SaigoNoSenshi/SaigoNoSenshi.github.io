'use strict';
/* Boot, garage studio, quality control and the main loop */
const QUAL = {
  low: { pr: 1, shadow: 0, samples: 0, parts: 600, weather: 320, dens: .55, far: 1300, rivals: 5 },
  med: { pr: 1.5, shadow: 1024, samples: 2, parts: 1000, weather: 650, dens: .85, far: 2000, rivals: 5 },
  high: { pr: 2, shadow: 2048, samples: 4, parts: 1600, weather: 1300, dens: 1.2, far: 3400, rivals: 5 },
};
const TIPS = ['Drifting refills nitro. Long slides before a straight pay twice.', 'Corkscrews need about 170 km/h. Below that, downforce and magnets cannot hold you upside down.', 'Cold tyres slide. They work best near 90 °C, and drifting heats them fast.', 'Following a rival cuts your air drag by nearly a third.', 'Sit within 30 metres of a rival for slipstream.', 'Red rings mark where a lava bomb will land.', 'Hit a rival sideways while they are near a wall for a takedown.', 'Hammers swing on a fixed rhythm. Aim for where it has just been.', 'Hit every boost pad before a big gap. Too slow and you drop.', 'Tyres change more than the engine does on Whiteout.'];

class Garage {
  constructor(r) {
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(32, 1, .1, 200); const red = new C3('#d8371c');
    /* studio: red cyclorama with overhead softboxes, captured once as the reflection map */
    const es = new THREE.Scene(), B = (c, k = 1) => new THREE.MeshBasicMaterial({ color: new C3(c).multiplyScalar(k), side: THREE.DoubleSide }); es.add(new THREE.Mesh(new THREE.SphereGeometry(30, 24, 16), B('#d8371c', .5))); const pl = (w, h, x, y, z, k, c = '#ffffff') => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), B(c, k)); m.position.set(x, y, z); m.lookAt(0, 0, 0); es.add(m); }; pl(5, 14, 0, 13, 0, 9); pl(3, 16, -13, 7, 0, 5); pl(3, 16, 13, 7, 2, 5); pl(14, 1.2, 0, 4, 18, 6, '#fff2e0'); pl(14, 2, 0, 5, -18, 3); const fl = new THREE.Mesh(new THREE.CircleGeometry(28, 24), B('#5a140a', .7)); fl.rotation.x = -Math.PI / 2; fl.position.y = -1; es.add(fl);
    const pm = new THREE.PMREMGenerator(r); this.scene.environment = pm.fromScene(es, .01, .1, 100).texture; pm.dispose();
    const pr = [[0, 0], [9, 0], [12, .35], [14.5, 1.8], [16, 5], [16.5, 14]].map(p => new THREE.Vector2(...p)), sp = new THREE.SplineCurve(pr).getPoints(40); const cyc = new THREE.Mesh(new THREE.LatheGeometry(sp, 48), new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, uniforms: { c: { value: red } }, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;uniform vec3 c;void main(){float r=length(p.xz);float l=mix(1.2,.72,smoothstep(1.,13.,r))+smoothstep(2.,14.,p.y)*.35;gl_FragColor=vec4(c*l,mix(.8,1.,smoothstep(2.,8.,r)));}' })); this.scene.add(cyc); cyc.renderOrder = 1;
    const back = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, .1, 40), new THREE.MeshBasicMaterial({ color: red.clone().multiplyScalar(.55) })); back.position.y = -3; this.scene.add(back);
    const k = new THREE.DirectionalLight('#fff', 1.5); k.position.set(4, 9, 5); this.scene.add(k, new THREE.HemisphereLight('#fff', '#d8371c', .5)); this.rot = -.7; this.v = .16; this.tr = 0; this.fl = 0; this.pan = { x: 0, y: 0 }; this.zoom = 1; this.az = 0;
    let dr = null; const el = $('gl'); el.addEventListener('pointerdown', e => { if (!App.game) dr = { x: e.clientX, y: e.clientY }; }); addEventListener('pointermove', e => { if (dr && !App.game) { this.v = (e.clientX - dr.x) * .5; this.rot += (e.clientX - dr.x) * .008; this.pan.y = clamp(this.pan.y + (e.clientY - dr.y) * .004, -.35, .8); dr = { x: e.clientX, y: e.clientY }; } }); addEventListener('pointerup', () => { dr = null; });
  }
  setCar(id, keep) { const look = (Save.d.cars[id] || { look: CARS.find(c => c.id === id).look }).look, sig = id + JSON.stringify(look); if (sig === this.sig) return; this.sig = sig; for (const o of [this.car, this.mir]) if (o) { this.scene.remove(o.root); o.dispose(); } this.car = buildCar(id, look, 1); this.mir = buildCar(id, look, 0); this.mir.root.scale.y = -1; this.mir.sh.visible = false; this.car.root.renderOrder = 2; this.car.root.traverse(o => { o.renderOrder = 3; o.castShadow = false; }); this.scene.add(this.car.root, this.mir.root); if (!keep) { this.tr = 1; this.v = 3; } }
  focus(t) { this.want = { race: [0, 1], cars: [.2, 1.04], up: [2.3, .92], paint: [-.5, .9] }[t] || [0, 1]; this.az = this.want[0]; } flash() { this.fl = .5; this.v = 7; }
  update(dt, w, h) {
    this.v = damp(this.v, .14, 2.2, dt); this.rot += this.v * dt; this.tr = damp(this.tr, 0, 5, dt); this.fl = Math.max(0, this.fl - dt); const z = this.zoom = damp(this.zoom, this.want ? this.want[1] : 1, 4, dt); for (const o of [this.car, this.mir]) if (o) { o.root.rotation.y = this.rot + this.az; o.root.position.x = this.tr * 7; for (const q of o.wheels) q.sp.rotation.x = -this.tr * 12; for (const q of o.wheels) if (q.fr) q.st.rotation.y = .3; }
    const C = this.cam, a = w / h; C.aspect = a; let d = 8.8 * z; C.fov = 30; if (a < 1) { d = 9.6 * z; C.fov = 2 * Math.atan(.36 / a * .62) * 180 / Math.PI; } C.position.set(0, 1.5 + this.pan.y * 1.6, d); C.lookAt(0, .55, 0); C.updateProjectionMatrix(); /* keep the car in the part of the screen the panels leave free */ let ox = 0, oy = 0; const P = $('panel').getBoundingClientRect(); if (h <= 640 && w > h) ox = P.width / 2; else if (w >= 900) { ox = -P.width * .42; oy = 10; } else oy = P.height / 2 - 48; C.setViewOffset(w, h, ox, oy, w, h);
  }
  post(u, dt) { u.sp.value = 0; u.ab.value = .003; u.fl.value = this.fl * .8; u.hurt.value = 0; u.fd.value = 1; u.sat.value = 1.05; u.gain.value.set(1, 1, 1); }
}

const App = {
  game: null, paused: false, scale: 1, ft: 16, last: 0,
  async boot() {
    Save.load(); const step = async (n, m) => { $('bootbar').style.width = n + '%'; $('bootmsg').textContent = m; await new Promise(r => setTimeout(r, 30)); }; $('tip').textContent = TIPS[Math.random() * TIPS.length | 0]; await step(20, 'Starting the graphics engine');
    try { this.renderer = new THREE.WebGLRenderer({ canvas: $('gl'), antialias: false, powerPreference: 'high-performance', stencil: false }); } catch (e) { $('bootmsg').textContent = 'This game needs WebGL, and this browser has it turned off. Try Chrome, Safari or Edge with hardware acceleration on.'; return; }
    const r = this.renderer; r.autoClear = true; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.setPixelRatio(1); this.post = new Post(r); this.quality(); this.resize(); addEventListener('resize', () => this.resize()); $('gl').addEventListener('webglcontextlost', e => { e.preventDefault(); if (this.game) { this.game = null; } location.reload(); });
    await step(50, 'Lighting the garage'); try { await Promise.race([document.fonts.load('800 40px "Saira Extra Condensed"'), new Promise(r => setTimeout(r, 1500))]); } catch (e) { } this.garage = new Garage(r); this.garage.setCar(Save.d.car); await step(75, 'Tuning the sound'); Bank.init(); Snd.wantCar = Save.d.car; Snd.play('menu', 43); await step(95, 'Rolling the car out'); UI.bind(); this.garage.focus('race'); UI.hub(); this.last = performance.now(); requestAnimationFrame(t => this.loop(t));
  },
  quality() { const q = Save.d.opt.quality; this.q = QUAL[q === 'auto' ? (matchMedia('(pointer:coarse)').matches || (navigator.hardwareConcurrency || 8) < 5 ? 'med' : 'high') : q]; this.scale = 1; if (this.post) this.resize(); },
  resize() { const w = innerWidth, h = innerHeight, k = Math.min(devicePixelRatio || 1, this.q.pr) * this.scale, W = Math.max(2, Math.round(w * k)), H = Math.max(2, Math.round(h * k)); this.w = w; this.h = h; this.renderer.setSize(W, H, false); this.post.size(W, H, this.q.samples); if (this.game) this.game.cam.aspect = w / h; },
  async start(def, mode, ctx) {
    if (this.busy) return; this.busy = true; this.next = def; Snd.tick(2.5); Snd.quiet(); if (this.game) { this.game.dispose(); this.game = null; } this.paused = false; this.hold = true; UI.close(); UI.show('boot'); $('boot').querySelector('h1').textContent = def.name; $('tip').textContent = TIPS[Math.random() * TIPS.length | 0]; const st = async (n, m) => { $('bootbar').style.width = n + '%'; $('bootmsg').textContent = m; await new Promise(r => setTimeout(r, 40)); }; await st(10, 'Laying ' + (def.type === 'sky' ? 'mag-road' : 'asphalt'));
    try { Snd.setEngine(Save.d.car); await st(35, 'Building ' + def.name); const g = new Game(this, def, mode, this.q, ctx); g.cam.aspect = this.w / this.h; await st(75, 'Warming the tyres'); this.renderer.compile(g.scene, g.cam); g.update(.001); this.post.render(g.scene, g.cam); await st(100, 'Ready'); this.game = g; } catch (e) { console.error(e); $('bootmsg').textContent = 'The track failed to load (' + e.message + '). Try Low graphics in Settings.'; this.busy = false; setTimeout(() => this.quit(), 3500); return; }
    this.busy = false; this.hold = false; Snd.play('race', def.key); UI.raceOn(this.game); this.last = performance.now(); if (!Save.d.seenHelp) { Save.d.seenHelp = 1; Save.put(); const G = this.game; setTimeout(() => this.game === G && UI.toast(UI.touch ? 'Throttle is automatic' : 'Up to go, Shift for nitro', UI.touch ? 'Steer, drift, burn nitro' : 'Space to drift'), 9400); }
  },
  pause() { if (!this.game || this.paused || this.game.phase === 'finish') return; this.paused = true; Snd.quiet(); UI.pauseMenu(); },
  resume() { this.paused = false; UI.close(); this.last = performance.now(); },
  quit() { this.paused = false; this.hold = false; this.busy = false; if (this.game) { this.game.dispose(); this.game = null; } $('toast').textContent = ''; Snd.quiet(); Snd.play('menu', 43); UI.bars(0); $('boot').querySelector('h1').textContent = 'Faultline'; UI.hub(); this.garage.setCar(Save.d.car); this.garage.focus(UI.tab); },
  loop(t) {
    requestAnimationFrame(t => this.loop(t)); const dt = clamp((t - this.last) / 1000, .001, .1); this.last = t; Snd.tick(); if (this.hold) return;
    if (this.game) { const g = this.game; if (!this.paused) { UI.read(dt); g.update(dt); UI.hud(g, dt); } this.post.render(g.scene, g.cam); if (!this.paused) this.adapt(dt); }
    else { this.garage.update(dt, this.w, this.h); this.garage.post(this.post.u, dt); this.post.render(this.garage.scene, this.garage.cam); }
  },
  /* drop resolution before dropping frames, and climb back when there is headroom */
  adapt(dt) { this.ft = lerp(this.ft, dt * 1000, .04); this.at = (this.at || 0) + dt; if (this.at < 1.6) return; const s = this.scale; if (this.ft > 21 && s > .5) this.scale = Math.max(.5, s - (this.ft > 30 ? .17 : .1)); else if (this.ft < 17.2 && s < 1 && this.at > 7) this.scale = Math.min(1, s + .06); else return; this.at = 0; if (Math.abs(this.scale - s) > .01) this.resize(); },
};
App.boot();
