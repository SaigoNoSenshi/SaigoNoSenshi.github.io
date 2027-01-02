// Seventh Moon armor through Meshy. request.json: { stage: 'check' | 'concept' | 'mesh', limit, only: [ids], redo: [ids] }, pieces in set.json.
// check is free. concept makes one picture a piece. mesh turns approved pictures into textured models. limit is the most credits one run may spend.
import fs from 'node:fs';
const H = 'games/seventh-moon/armor/', rq = JSON.parse(fs.readFileSync(H + 'request.json')), set = JSON.parse(fs.readFileSync(H + 'set.json')), KEY = process.env.MESHY_API_KEY, API = 'https://api.meshy.ai/openapi/v1/';
fs.mkdirSync('out', { recursive: true }); const F = 'out/result.json', R = fs.existsSync(F) ? JSON.parse(fs.readFileSync(F)) : { pieces: {} }, save = () => fs.writeFileSync(F, JSON.stringify(R, null, 1));
R.stage = rq.stage; R.at = new Date().toISOString(); R.key = !!KEY; R.error = null; save();
const wait = ms => new Promise(r => setTimeout(r, ms));
async function call(path, body) {
  for (let i = 0; ; i++) {
    const r = await fetch(API + path, { method: body ? 'POST' : 'GET', headers: { Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) });
    if (r.status === 429 && i < 6) { await wait(1000 * (+r.headers.get('retry-after') || 10)); continue; }
    const t = await r.text(); if (!r.ok) throw Error(path.split('/')[0] + ' ' + r.status + ' ' + t.slice(0, 200)); return JSON.parse(t);
  }
}
async function done(kind, id) { for (let i = 0; i < 240; i++) { const t = await call(kind + '/' + id); if (t.status === 'SUCCEEDED') return t; if (/FAILED|CANCELED/.test(t.status)) throw Error(kind + ' failed: ' + (t.task_error?.message || t.status)); await wait(6000); } throw Error(kind + ' took too long'); }
async function keep(url, file) { const r = await fetch(url); if (!r.ok) throw Error('download ' + r.status); fs.writeFileSync('out/' + file, Buffer.from(await r.arrayBuffer())); }
try {
  if (!KEY) throw Error('no MESHY_API_KEY secret');
  const b = await call('balance'); R.works = true; R.enough = b.balance >= 300; save(); // the amount itself is not written down: this repository is public
  if (rq.stage === 'rig') { // bones (5 credits) and ready-made movements (3 each) for one human-shaped model
    const q = R.pieces[rq.id], need = (q.rig ? 0 : 5) + 3 * rq.actions.length; if (!q?.mesh) throw Error('no model yet'); if (need > (rq.limit ?? 0)) throw Error(`this needs ${need} credits, over the limit of ${rq.limit ?? 0}`);
    if (!q.rig) { const { result } = await call('rigging', { input_task_id: q.mesh, height_meters: rq.height || 2.6 }), t = await done('rigging', result); await keep(t.result.rigged_character_glb_url, rq.id + '-rig.glb'); q.rig = result; save(); }
    const { result } = await call('animations', { rig_task_id: q.rig, action_ids: rq.actions }), t = await done('animations', result); await keep(t.result.animation_glb_url, rq.id + '-moves.glb'); q.moves = { task: result, actions: rq.actions }; save();
  } else if (rq.stage !== 'check') {
    const mesh = rq.stage === 'mesh', cost = mesh ? 30 : 9, todo = set.pieces.filter(p => (!rq.only || rq.only.includes(p.id)) && (rq.redo?.includes(p.id) || !R.pieces[p.id]?.[rq.stage]) && (!mesh || R.pieces[p.id]?.concept));
    if (todo.length * cost > (rq.limit ?? 0)) throw Error(`this needs ${todo.length * cost} credits, over the limit of ${rq.limit ?? 0}`);
    if (b.balance < todo.length * cost) throw Error('not enough credits');
    await Promise.all(todo.map(async p => { const q = R.pieces[p.id] ||= {}; try {
      if (!mesh) { const { result } = await call('text-to-image', { ai_model: 'nano-banana-pro', prompt: p.prompt + ' ' + (p.style || set.style), aspect_ratio: p.wide ? '16:9' : '1:1' }); const t = await done('text-to-image', result); await keep(t.image_urls[0], p.id + '.png'); q.concept = result; delete q.mesh; }
      else { const { result } = await call('image-to-3d', { input_task_id: q.concept, ai_model: 'meshy-7.1', should_remesh: true, target_polycount: p.faces || 8000, should_texture: true, enable_pbr: true, texture_resolution: '2k', target_formats: ['glb'], origin_at: 'center' }); const t = await done('image-to-3d', result); await keep(t.model_urls.glb, p.id + '.glb'); q.mesh = result; }
      delete q.error; } catch (e) { q.error = e.message; } save(); }));
  }
} catch (e) { R.error = e.message; save(); console.log(e.message); }
console.log(JSON.stringify({ key: R.key, works: !!R.works, enough: !!R.enough, error: R.error }));
