// Papers you can hold: both sides are written on a canvas.
const draw = (T, w, h, rows, o) => {
  const c = document.createElement('canvas'), q = 640 / w; c.width = 640; c.height = Math.round(h * q); const x = c.getContext('2d'); x.fillStyle = o.c || '#e9e0ca'; x.fillRect(0, 0, c.width, c.height)
  for (let i = 0; i < 120; i++) { x.fillStyle = i % 2 ? o.c2 || '#d5c8a6' : '#f4eedd'; x.globalAlpha = .13; x.beginPath(); x.arc((i * 397) % 640, (i * 811) % c.height, 6 + (i * 53) % 54, 0, 7); x.fill() } x.globalAlpha = 1
  x.strokeStyle = '#00000018'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, c.height * .5); x.lineTo(640, c.height * .497); x.stroke()
  for (const [t, y, s = 30, f = 'Typed, monospace', col = '#2b2542', al = 'left', px = al === 'center' ? 320 : 52, rot = 0] of rows) { x.save(); x.translate(px, y); x.rotate(rot); x.font = f.startsWith('italic ') ? `italic ${s}px ${f.slice(7)}` : s + 'px ' + f; x.fillStyle = col; x.textAlign = al; x.fillText(t, 0, 0); x.restore() }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({ map: t, roughness: .95 }))
}
export const paper = (front, back, o = {}) => k => { const w = o.w || 1.1, h = o.h || 1.4; k.box(0, 0, 0, w, h, .01, { c: o.c || '#e6dcc4', r: .95, b: 0, no: 1 }); return { act: { kind: 'turn', start: [.1, .22], up: 1, el: .1, ...(back ? { n: [0, 0, -1], tip: o.tip || 'Look at the back.' } : { n: [0, 0, 1] }) }, extra: (g, T) => { const a = draw(T, w, h, front, o); a.position.set(0, h / 2, .0062); g.add(a); if (back) { const b = draw(T, w, h, back, o); b.position.set(0, h / 2, -.0062); b.rotation.y = Math.PI; g.add(b) } } } }
// the grey letters: one machine, one crooked e
export const grey = (...L) => paper(L.map((t, i) => [t, 190 + i * 58, 33, 'Typed, monospace', '#3a2f63']), null, { w: 1.3, h: .8, c: '#b9bcc0', c2: '#9da1a8' })
export const G = 'Goudy, serif'
