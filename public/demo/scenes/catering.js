const FOOD = {
  lechon: ['Lechon', 190], pancit: ['Pancit', 60], chicken: ['Fried chicken', 85], lumpia: ['Lumpia', 45], kare: ['Kare-kare', 110], rice: ['Rice', 25], salad: ['Ensalada', 40], dessert: ['Leche flan', 45],
}
let sd = 3; const rn = () => (sd = (sd * 16807) % 2147483647) / 2147483647
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('')
const ART = {
  lechon: `<path d="M-150 10c10-60 90-70 160-64 60 4 96 6 120-14 8 20 2 34 18 40 16 8 34 12 34 26s-18 20-34 20c-40 42-120 50-190 44S-158 60-150 10z" fill="#a83c12"/><path d="M-130 6c30-36 90-42 150-38" fill="none" stroke="#e58a3c" stroke-width="12" stroke-linecap="round"/><path d="M-150 16c-30-4-30-34-12-32s10 22-4 18" fill="none" stroke="#a83c12" stroke-width="9"/><circle cx="136" cy="4" r="6" fill="#2a0903"/><circle cx="170" cy="28" r="14" fill="#e4002b"/><path d="M-90 52v26M60 56v22" stroke="#a83c12" stroke-width="20" stroke-linecap="round"/>`,
  pancit: `<ellipse rx="86" ry="54" fill="#e9a63a"/>${many(16, () => { const x = rn() * 110 - 60, y = rn() * 56 - 30; return `<path d="M${x.toFixed()} ${y.toFixed()}q20-22 36 0t-26 14" fill="none" stroke="#ffd98a" stroke-width="6" stroke-linecap="round"/>` })}${many(7, (i) => `<path d="M${(rn() * 110 - 55).toFixed()} ${(rn() * 60 - 30).toFixed()}l14 6" stroke="${i % 2 ? '#ff6b2c' : '#3c9a3a'}" stroke-width="8" stroke-linecap="round"/>`)}`,
  chicken: many(6, (i) => `<g transform="translate(${[-52, 0, 52, -30, 26, 74][i]} ${[-16, -22, -12, 22, 24, 26][i]}) rotate(${[20, -30, 50, -10, 30, 70][i]})"><path d="M0 14v26" stroke="#fff3d8" stroke-width="9" stroke-linecap="round"/><path d="M-22-6c0-20 44-20 44 0 0 18-12 26-22 26S-22 12-22-6z" fill="#c8641a"/><path d="M-12-10q8-8 18-4" stroke="#f0a350" stroke-width="5" stroke-linecap="round" fill="none"/></g>`),
  lumpia: many(7, (i) => `<rect x="${-68 + (i % 4) * 34 + (i > 3 ? 16 : 0)}" y="${i > 3 ? 2 : -34}" width="25" height="62" rx="10" fill="#d98a2b" transform="rotate(${i * 5 - 14})"/>`) + `<circle cx="66" cy="34" r="20" fill="#fff"/><circle cx="66" cy="34" r="14" fill="#e4002b"/>`,
  kare: `<ellipse rx="80" ry="58" fill="#5b2a12"/><ellipse rx="66" ry="46" fill="#d9741f"/><path d="M-40-14q16-18 32 0M6 10q18-16 34 0" stroke="#fff3d8" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M-30 20h36M18-22h28" stroke="#4d9a35" stroke-width="10" stroke-linecap="round"/><path d="M-6-8a14 14 0 1 0 28 0z" fill="#5b2a6b"/>`,
  rice: `<path d="M-72 34C-72-20-34-52 0-52s72 32 72 86z" fill="#fff"/>${many(22, () => `<path d="M${(rn() * 90 - 45).toFixed()} ${(rn() * 54 - 26).toFixed()}l6 4" stroke="#dcd3c0" stroke-width="4" stroke-linecap="round"/>`)}`,
  salad: many(4, (i) => `<circle cx="${[-34, 12, 44, -4][i]}" cy="${[-14, -26, 10, 18][i]}" r="25" fill="#e4002b"/><circle cx="${[-34, 12, 44, -4][i]}" cy="${[-14, -26, 10, 18][i]}" r="15" fill="#ff8a7a"/>`) + many(4, (i) => `<path d="M${[-58, 24, -30, 40][i]} ${[14, 30, 34, -20][i]}a20 20 0 0 1 36 0" fill="none" stroke="#fff" stroke-width="7"/>`),
  dessert: `<ellipse cy="12" rx="74" ry="40" fill="#8a4a0c"/><ellipse rx="66" ry="36" fill="#f2b134"/><ellipse cy="-6" rx="52" ry="24" fill="#c97a12"/><path d="M-34-12q20-10 44-6" stroke="#ffe09a" stroke-width="6" stroke-linecap="round" fill="none"/>`,
}
export default {
  owner: 'caterers', name: 'Kanto Kitchen Catering', face: 'shrikhand', fw: 400, fs: .96, layout: 'left wide', ticket: 'zig',
  vars: { bg: '#d30028', ink: '#fff6d6', pop: '#ffce1f', popink: '#3d0300', paper: '#ffce1f', pink: '#3d0300', desk: '#0f7a3b', dink: '#ffffff', bub: '#fff6d6', bubink: '#3d0300', r: '30px' },
  head: 'Fill the banana leaf', lead: 'Add what your family fights over. The price follows the plate.', cta: 'Ask for this menu',
  formh: 'When is the party?', slots: (d) => [`${d(12)}, lunch`, `${d(12)}, dinner`, `${d(19)}, lunch`, `${d(20)}, merienda`], slotLabel: 'Pick a date', team: 'kitchen', crewh: 'What your kitchen sees', job: 'Kitchen order', whatLabel: 'Order',
  steps: [['Confirm', 'Confirmed for {t}. We’ll send the final menu to approve.', 'Confirmed'], ['Start setting up', 'The team has arrived and is setting up.', 'Setting up'], ['Mark as served', 'Everything’s served. Enjoy the party!', 'Served']],
  late: 'Traffic is heavy, so the team left early and still expects to be on time.', after: ['Remember next year', 'Hi {n}, the big day is coming around again. Same menu, or something new?'],
  rest: [['Baby Migo’s 1st, 50 guests', 'Confirmed'], ['Reyes family, lechon', 'Setting up']],
  mark: '<path d="M12 84a48 48 0 0 1 96 0z"/><circle class="b" cx="60" cy="28" r="9"/><rect class="b" x="4" y="88" width="112" height="13" rx="6"/>',
  css: `.hero.wide{grid-template-columns:minmax(0,4fr) minmax(0,7fr)}@media(max-width:860px){.hero.wide{grid-template-columns:minmax(0,1fr)}}.dish{transform:scale(0);transform-box:fill-box;transform-origin:center;transition:transform .2s}.dish.in{transform:none;animation:drop .5s cubic-bezier(.5,0,.7,1)}@keyframes drop{0%{transform:translateY(-240px) scale(1.25)}60%{transform:translateY(0) scale(1.1,.86)}80%{transform:scale(.96,1.06)}}.flag{transform-box:fill-box;transform-origin:50% 0;animation:fl 2.2s ease-in-out infinite alternate}@keyframes fl{from{transform:rotate(-9deg)}to{transform:rotate(9deg)}}.ctl .chips{--sel:#ffce1f;--selink:#3d0300}.hero input[type=range]::-webkit-slider-runnable-track{background:#fff6d6}.hero input[type=range]::-moz-range-track{background:#fff6d6}`,
  mount(c) {
    const at = { lechon: [420, 262], pancit: [186, 344], chicken: [650, 384], lumpia: [330, 452], kare: [492, 440], rice: [168, 206], salad: [664, 226], dessert: [420, 372] }, on = new Set(['lechon', 'pancit', 'rice']); let guests = 50
    at.dessert = [810, 316]; at.kare = [500, 432]
    const F = ['#ffce1f', '#ffffff', '#19a35b', '#ff8fb8', '#2a7de1']
    c.svg(`<path d="M-20 26q230 66 470 22t470 0" fill="none" stroke="#fff6d6" stroke-width="4"/>${many(17, (i) => { const t = (i + .5) / 17, x = -10 + t * 930, y = 30 + 40 * Math.sin(t * Math.PI) - 4; return `<path class="flag" d="M${(x - 22).toFixed()} ${y.toFixed()}h44l-6 50-16-12-16 12z" fill="${F[i % 5]}" style="animation-delay:-${(i * .4) % 2.2}s"/>` })}
<path d="M20 322C90 150 300 118 500 124s360 60 400 196c-50 150-230 206-420 202S70 474 20 322z" fill="#0f7a3b"/><path d="M24 322q440-20 872-2" stroke="#6cc04a" stroke-width="13" fill="none"/>${many(17, (i) => { const x = 90 + i * 46; return `<path d="M${x} 320q28-70 60-${120 + 50 * Math.sin(i / 16 * 3.1)}M${x} 322q28 70 60 ${110 + 50 * Math.sin(i / 16 * 3.1)}" fill="none" stroke="#19934c" stroke-width="6"/>` })}
${Object.entries(at).map(([k, [x, y]]) => `<g transform="translate(${x} ${y})"><g class="dish" data-dish="${k}">${ART[k]}</g></g>`).join('')}`, '0 0 920 560', 'A banana leaf with the dishes you picked')
    const draw = () => {
      const L = [...on].map((k) => FOOD[k]), p = L.reduce((a, x) => a + x[1], 0) + 60; c.all('.dish').forEach((d) => d.classList.toggle('in', on.has(d.dataset.dish)))
      btn.forEach((b, i) => b.setAttribute('aria-pressed', on.has(Object.keys(FOOD)[i])))
      c.set({ title: L.length ? `${guests} guests, ${L.length} dish${L.length > 1 ? 'es' : ''}` : 'Empty leaf', cost: L.length ? 'about ' + c.peso(p * guests) : '', info: L.length ? `${c.peso(p)} a head, with plates, setup and two servers.` : 'Add at least one dish.', ask: `a menu for ${guests} guests`, short: 'catering', rows: [['Menu', L.map((x) => x[0]).join(', ')]] })
    }
    const keys = Object.keys(FOOD); let btn = []
    btn = c.chips('Dishes', keys.map((k) => FOOD[k][0]), (i) => { on.has(keys[i]) ? on.delete(keys[i]) : on.add(keys[i]); draw() })
    c.range('Guests', 20, 200, 50, (v) => v + ' guests', (v) => { guests = v; draw() })
  },
}
