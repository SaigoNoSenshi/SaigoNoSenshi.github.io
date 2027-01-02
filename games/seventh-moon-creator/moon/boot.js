// Runs before everything else on the packaged page. Fetches the files of the start at once, while the program itself is still on its way, counts them,
// and keeps every file on the device under its fingerprint: a later visit, or a new version, only downloads what has changed.
(() => {
  const V = __V__, F = __FILES__, START = __START__, LATER = __LATER__, base = new URL('./', location.href).href, real = window.fetch.bind(window), NAME = 'seventh-moon-files', P = new Map(), q = new URLSearchParams(location.search);
  const shelf = Promise.resolve().then(() => caches.open(NAME)).catch(() => null), first = new Set(START), G = window.loading = { got: 0, kept: 0, all: START.reduce((s, k) => s + F[k][1], 0), on: null }; window.BUILD = V;
  const nap = ms => new Promise(r => setTimeout(r, ms)), count = (k, n) => { if (first.has(k)) { G.got += n; G.on?.(); } };
  async function bring(k) {
    const [hash, size] = F[k], key = base + k + '?' + hash, c = await shelf; if (c) try { const r = await c.match(key); if (r) { const b = await r.arrayBuffer(); if (b.byteLength === size) { if (first.has(k)) G.kept += size; count(k, size); return b; } } } catch {}
    for (let go = 0; ; go++) { let n = 0; try { const r = await real(key); if (!r.ok) throw Error('Could not load ' + k + ' ' + r.status); const d = new Uint8Array(size), rd = r.body.getReader(); for (;;) { const { done, value } = await rd.read(); if (done) break; if (n + value.length > size) throw Error('Could not load ' + k); d.set(value, n); n += value.length; count(k, value.length); } if (n !== size) throw Error('Could not load ' + k); if (c) c.put(key, new Response(d.slice())).catch(() => {}); return d.buffer; } catch (e) { count(k, -n); if (go > 2) throw e; await nap(500 * 2 ** go); } }
  }
  const grab = k => { let p = P.get(k); if (!p) { p = bring(k); P.set(k, p); p.catch(() => {}); } return p; };
  window.fetch = (u, o) => { const s = typeof u === 'string' && !o ? new URL(u, location.href).href.split('?')[0] : '', k = s.startsWith(base) ? s.slice(base.length) : ''; if (!Object.hasOwn(F, k)) return real(u, o); const p = grab(k); P.delete(k); return p.then(b => new Response(b, { headers: { 'content-type': k.endsWith('.json') ? 'application/json' : k.endsWith('.webp') ? 'image/webp' : k.endsWith('.png') ? 'image/png' : 'application/octet-stream' } })); };
  // after the start: the fight comes onto the shelf in peace, and what no version needs any more goes
  G.later = async () => { const c = await shelf; if (!c) return; try { const now = new Set(Object.entries(F).map(([k, [h]]) => base + k + '?' + h)); for (const r of await c.keys()) if (!now.has(r.url)) await c.delete(r); } catch {} for (const k of LATER) { if (G.stop) return; try { await bring(k); } catch { return; } } };
  // an old page out of the browser's memory makes way for the newest one, before it has done any work. What it has fetched already stays on the shelf
  real('./build.json?' + Date.now(), { cache: 'no-store' }).then(r => r.json()).then(b => { if (b.v > V && q.get('r') !== String(b.v) && !G.up) { const u = new URL(location.href); u.searchParams.set('r', b.v); location.replace(u.href); } }).catch(() => {});
  START.forEach(grab);
})();
