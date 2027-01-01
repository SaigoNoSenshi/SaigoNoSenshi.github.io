// Photo mode: freeze the fight, move the camera, take the picture.
import * as THREE from './three.min.js?v=2';
const $ = q => document.querySelector(q);
export class Photo {
  constructor(app) { this.app = app; this.on = false; const v = $('#phV'), P = new Map(); let d0 = 0;
    v.addEventListener('pointerdown', e => { v.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); d0 = 0; });
    v.addEventListener('pointermove', e => { const a = P.get(e.pointerId); if (!a) return; const dx = e.clientX - a[0], dy = e.clientY - a[1]; P.set(e.pointerId, [e.clientX, e.clientY]); if (P.size === 1) { this.az -= dx * .006; this.el = Math.max(-.5, Math.min(1.35, this.el + dy * .005)); } else { const [p, q] = [...P.values()], d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (d0) this.zoom(d0 / d); d0 = d; } });
    for (const ev of ['pointerup', 'pointercancel']) v.addEventListener(ev, e => { P.delete(e.pointerId); d0 = 0; }); v.addEventListener('wheel', e => { e.preventDefault(); this.zoom(Math.exp(e.deltaY * .001)); }, { passive: false });
    $('#photo').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.p; if (k === 'in') this.zoom(.85); if (k === 'out') this.zoom(1.18); if (k === 'tilt') this.tilt += .2; if (k === 'x') this.close(); if (k === 'go') this.shoot(); }); }
  zoom(k) { this.d = Math.max(16, Math.min(260, this.d * k)); }
  open() { const g = this.app.game, c = this.app.gfx.cam, J = g.J.p; this.keep = [c.position.clone(), c.quaternion.clone(), c.fov]; const v = c.position.clone().sub(J); this.d = v.length(); this.az = Math.atan2(v.x, v.z); this.el = Math.asin(v.y / this.d); this.tilt = 0; this.on = true; g.jet.visible = true; this.app.ui.unsheet(); document.body.classList.add('photo'); this.app.gfx.fx.hurt = 0; }
  frame() { const g = this.app.game, c = this.app.gfx.cam, J = g.J.p, h = Math.cos(this.el); c.position.set(J.x + Math.sin(this.az) * h * this.d, J.y + Math.sin(this.el) * this.d, J.z + Math.cos(this.az) * h * this.d); const y = g.gnd(c.position.x, c.position.z) + 2; if (!g.pipe && c.position.y < y) c.position.y = y; c.up.set(0, 1, 0); c.lookAt(J); c.rotateZ(Math.sin(this.tilt) * .5); this.app.gfx.fresh = true; }
  close() { const c = this.app.gfx.cam; c.position.copy(this.keep[0]); c.quaternion.copy(this.keep[1]); this.app.gfx.fresh = true; this.on = false; document.body.classList.remove('photo'); this.app.ui.pause(); }
  async shoot() { const G = this.app.gfx, old = [G.scale, G.fxl]; G.effects(0); G.scale = 1; G.resize(); this.frame(); G.render(.0001); G.render(.0001); const b = await new Promise(r => $('#gl').toBlob(r, 'image/jpeg', .93)); G.scale = old[0]; G.effects(old[1]); G.resize(); this.app.audio.fx('ready'); if (!b) return; if (this.url) URL.revokeObjectURL(this.url); this.url = URL.createObjectURL(b); this.file = new File([b], 'downdraft-' + this.app.game.T.id + '.jpg', { type: 'image/jpeg' }); document.body.classList.remove('photo'); this.on = false; this.app.ui.shot(this.url, !!(navigator.canShare && navigator.canShare({ files: [this.file] }))); }
  more() { this.app.ui.unsheet(); this.on = true; document.body.classList.add('photo'); }
  share() { navigator.share({ files: [this.file], title: 'Downdraft' }).catch(() => { }); }
}
