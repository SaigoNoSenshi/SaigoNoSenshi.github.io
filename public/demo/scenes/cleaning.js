const ROOMS = { bed: ['Bedroom', 350, 45], bath: ['Bathroom', 400, 40], kitchen: ['Kitchen', 500, 60], living: ['Living room', 450, 50], balcony: ['Balcony', 200, 20] }
const WHO = [['Ate Nena', 'She did your last three.'], ['Kuya Boy', 'Best with high windows.'], ['Anyone free', 'Fastest to book.']]
export default {
  owner: 'cleaning services', name: 'Kanto Cleaners', face: 'baloo-2', fw: 800, fs: 1.04, layout: 'right', ticket: 'card', flip: true,
  vars: { bg: '#86dcc0', ink: '#06382c', pop: '#ff5fa2', popink: '#2b0014', paper: '#ffffff', pink: '#06382c', desk: '#ff9ec5', dink: '#3a0520', bub: '#d9f6ec', bubink: '#06382c', r: '30px' },
  head: 'Wipe the rooms you want done', lead: 'Tap a room to clean it. The price only counts what you pick.', cta: 'Book a cleaner',
  formh: 'When should they arrive?', team: 'office', crewh: 'What your office sees', job: 'Cleaning card', whatLabel: 'Rooms',
  steps: [['Confirm', 'Confirmed for {t}. We’ll message you when your cleaner is on the way.', 'Confirmed'], ['On the way', 'Good news: your cleaner is on the way.', 'On the way'], ['Send the photos', 'All done! Photos of every room are ready for you to check.', 'Done, photos sent']],
  late: 'Your cleaner is running about 30 minutes late. Sorry for the wait.', after: ['Book the same cleaner', 'Hi {n}, want the same cleaner next month? Reply yes and we’ll save your slot.'],
  rest: [['Unit 12B, move-out', 'On the way'], ['Joy, all rooms', 'Saturday, 9 AM']],
  mark: '<path d="M54 6h12v50H54z"/><path class="b" d="M34 56h52l12 54H22z"/><path d="M42 74h6v36h-6zM57 74h6v36h-6zM72 74h6v36h-6z"/>',
  css: `.dirt{transition:clip-path .75s cubic-bezier(.5,0,.3,1);clip-path:inset(0 0 0 0)}.on .dirt{clip-path:inset(0 0 0 100%)}.mop{opacity:0}.on .mop{animation:mop .75s cubic-bezier(.5,0,.3,1)}@keyframes mop{0%{transform:translateX(var(--a));opacity:1}90%{opacity:1}to{transform:translateX(var(--b));opacity:0}}.shine{fill:#fff;opacity:0;transform-box:fill-box;transform-origin:center}.on .shine{animation:shine .7s .6s var(--e) both}@keyframes shine{0%{transform:scale(0) rotate(-90deg);opacity:1}to{transform:none;opacity:1}}.rl{font:800 27px baloo-2,sans-serif;fill:#06382c}`,
  mount(c) {
    let who = 0, seed = 11; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647, on = new Set(['kitchen', 'bath'])
    const box = { living: [40, 40, 400, 290], bed: [460, 40, 300, 240], bath: [460, 300, 300, 150], kitchen: [40, 350, 400, 230], balcony: [460, 470, 300, 110] }
    const f = { living: '#ffd98a', bed: '#ffc1da', bath: '#a9e3ff', kitchen: '#fff0c9', balcony: '#c7ef9a' }
    const art = {
      living: '<path d="M80 90h210v72H80z" fill="#ff5fa2"/><path d="M80 90h210v26H80z" fill="#c73575"/><circle cx="200" cy="230" r="44" fill="#fff"/><path d="M400 90h24v150h-24z" fill="#06382c"/>', bed: '<rect x="540" y="78" width="150" height="172" rx="12" fill="#fff"/><path d="M540 140h150v110H540z" fill="#7b6be8"/><path d="M556 90h52v34h-52zM622 90h52v34h-52z" fill="#ffe1ee"/>',
      bath: '<rect x="484" y="322" width="150" height="66" rx="30" fill="#fff"/><rect x="498" y="334" width="122" height="42" rx="20" fill="#5bc4f2"/><ellipse cx="716" cy="360" rx="24" ry="30" fill="#fff"/>', kitchen: '<path d="M40 350h400v56H40z" fill="#06382c"/><circle cx="110" cy="378" r="17" fill="#ff7a3d"/><circle cx="162" cy="378" r="17" fill="#ff7a3d"/><path d="M270 362h100v32H270z" fill="#a9e3ff"/><rect x="150" y="452" width="180" height="70" rx="35" fill="#c98a4b"/>',
      balcony: '<circle cx="506" cy="516" r="26" fill="#2f9a55"/><circle cx="560" cy="520" r="20" fill="#2f9a55"/><path d="M640 500h90v46h-90z" fill="#c98a4b"/>',
    }
    const dirt = (k) => { const [x, y, w, h] = box[k]; return Array.from({ length: Math.round(w * h / 1500) }, () => { const a = x + 14 + r() * (w - 28), b = y + 14 + r() * (h - 28); const z = r(); return z > .3 ? `<circle cx="${a.toFixed()}" cy="${b.toFixed()}" r="${(1.5 + r() * 3).toFixed(1)}"/>` : z > .12 ? `<ellipse cx="${a.toFixed()}" cy="${b.toFixed()}" rx="${(16 + r() * 22).toFixed()}" ry="${(9 + r() * 10).toFixed()}" opacity=".45"/>` : `<path d="M${a.toFixed()} ${b.toFixed()}m-20 0q4-16 18-12t20-4 10 16-8 12-22 4-18-16z" opacity=".38"/>` }).join('') }
    c.svg(`<rect x="20" y="20" width="760" height="580" rx="10" fill="#06382c"/>${Object.entries(box).map(([k, [x, y, w, h]]) => `<g data-k="${k}" aria-label="${ROOMS[k][0]}"><path d="M${x} ${y}h${w}v${h}H${x}z" fill="${f[k]}"/>${art[k]}<g class="dirt"><path d="M${x} ${y}h${w}v${h}H${x}z" fill="#7a6248" opacity=".5"/><g fill="#5b4630">${dirt(k)}</g></g><g class="mop" style="--a:${x}px;--b:${x + w - 40}px"><path d="M0 ${y}h40v${h}H0z" fill="#fff" opacity=".85"/></g><path class="shine" d="M${x + w - 44} ${y + 18}l7 19 19 7-19 7-7 19-7-19-19-7 19-7z"/><rect x="${x + 14}" y="${y + h - 52}" width="${ROOMS[k][0].length * 14.2 + 26}" height="38" rx="19" fill="#fff"/><text class="rl" x="${x + 27}" y="${y + h - 24}">${ROOMS[k][0]}</text></g>`).join('')}`, '0 0 800 620', 'Floor plan of a condo')
    const draw = () => {
      c.press([...on]); const L = [...on].map((k) => ROOMS[k]), p = L.reduce((a, x) => a + x[1], 0), m = L.reduce((a, x) => a + x[2], 0)
      c.set({ title: L.length === 5 ? 'Whole home' : L.length ? L.map((x) => x[0]).join(', ') : 'Nothing picked yet', cost: L.length ? c.peso(p) : '', info: L.length ? `About ${m >= 60 ? Math.floor(m / 60) + ' hr ' : ''}${m % 60 ? m % 60 + ' min' : ''} with ${WHO[who][0]}. ${WHO[who][1]}`.replace('  ', ' ') : 'Tap at least one room.', ask: 'a cleaning', short: 'cleaning', rows: [['Cleaner', WHO[who][0]]] })
    }
    c.tap((k) => { on.has(k) ? on.delete(k) : on.add(k); draw() }); c.chips('Who would you like?', WHO.map((w) => w[0]), (i) => { who = i; draw() }); draw()
  },
}
