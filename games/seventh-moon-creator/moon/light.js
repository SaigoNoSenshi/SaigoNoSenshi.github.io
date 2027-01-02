// A hero as tall as a thumb does not need the body of a portrait. For the fight every mesh gets a shorter list of triangles over the same points
// (so that skin, bones and textures stay as they are), and what nobody can see from there is not drawn at all. Leaving the fight brings everything back.
// The triangles are chosen by meshoptimizer (MIT, Arseny Kapoulkine).
import { THREE } from '../js/gfx.js';
import { MeshoptSimplifier as M } from './simplify.js';
export class Light {
  constructor(lab, armor, fight) { this.lab = lab; this.h = lab.human; this.armor = armor; this.fight = fight; this.made = new WeakMap(); this.was = []; }
  few(geo, share, error) {
    const full = geo.index, seen = this.made.get(full); if (seen) return seen; const P = geo.attributes.position, n = P.count, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { p[i * 3] = P.getX(i); p[i * 3 + 1] = P.getY(i); p[i * 3 + 2] = P.getZ(i); }
    const [out] = M.simplify(Uint32Array.from(full.array.subarray(0, full.count)), p, 3, Math.ceil(full.count / 3 * share) * 3, error); const ix = new THREE.BufferAttribute(n > 65535 ? out : Uint16Array.from(out), 1); this.made.set(full, ix); return ix;
  }
  async on(foe) {
    await M.ready; const h = this.h, set = (o, k, v) => { this.was.push([o, k, o[k]]); o[k] = v; }, thin = (mesh, share, error = .02) => { if (!mesh?.geometry?.index || Array.isArray(mesh.material) || mesh.geometry.index.count < 3000) return; const g = mesh.geometry, full = g.index; try { const ix = this.few(g, share, error); this.was.push([g, 'index', full]); g.setIndex(ix); } catch (e) { console.warn(e); } };
    thin(h.headPart.mesh, .14); thin(h.feetPart.mesh, .14); thin(h.armPart.mesh, .4); thin(h.bodyPart.mesh, .5); for (const k in h.garments) thin(h.garments[k]?.mesh, .3); for (const p of this.armor.parts) thin(p.mesh, .32, .03); if (this.fight.sword) this.fight.sword.traverse(o => o.isMesh && thin(o, .3, .03)); if (foe) { thin(foe.shell, .6, .02); thin(foe.mesh, .6, .02); }
    set(h.nails.mesh, 'castShadow', false); const gone = [h.faceHair.la?.mesh, ...h.wet.flatMap(w => [w.mesh, w.car]), ...[h.mouth.group].flat().flatMap(o => o?.isMesh ? [o] : o?.children || [])].filter(Boolean); for (const o of gone) set(o, 'visible', false);
  }
  off() { for (const [o, k, v] of this.was.reverse()) if (k === 'index') o.setIndex(v); else o[k] = v; this.was = []; }
}
