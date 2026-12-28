const TYPES = [['Split type', 1100, 'Indoor and outdoor units, with a drain check.'], ['Window type', 600, 'Full wash of the filter, coils and housing.'], ['No cooling at all', 500, 'We find the problem and quote before any repair.'], ['New installation', 4500, 'Mounting and testing. Extra piping is quoted first.']]
const mix = (a, b, t) => '#' + [0, 2, 4].map((i) => Math.round(parseInt(a.slice(1 + i, 3 + i), 16) * (1 - t) + parseInt(b.slice(1 + i, 3 + i), 16) * t).toString(16).padStart(2, '0')).join('')
export default {
  owner: 'aircon services', name: 'Kanto Aircon', face: 'unbounded', fw: 700, fs: .74, layout: 'top', ticket: 'tag', flip: true,
  vars: { bg: '#a8e6ff', ink: '#07263a', pop: '#07263a', popink: '#ffffff', paper: '#eafaff', pink: '#07263a', desk: '#ff5b34', dink: '#220700', bub: '#ffffff', bubink: '#07263a', r: '40px' },
  head: 'When was it last cleaned?', lead: 'Drag it and watch what the dust does to your cooling.', cta: 'Book a cleaning',
  formh: 'Pick a cooler day', team: 'office', crewh: 'What your office sees', job: 'Service tag',
  steps: [['Confirm', 'Confirmed for {t}. Please clear the space under the unit.', 'Confirmed'], ['On the way', 'Good news: your technician is on the way.', 'On the way'], ['Mark as clean', 'All clean and blowing cold. Your next cleaning is in 4 months.', 'Clean']],
  late: 'Your technician is running about 30 minutes late. Sorry for the wait.', after: ['Send the 4-month reminder', 'Hi {n}, your aircon is due for its next cleaning. Reply with a day that suits you.'],
  rest: [['Tess, 2 split types', 'On the way'], ['Ramon, no cooling', 'Tomorrow, 9 AM']],
  mark: '<rect x="10" y="18" width="100" height="40" rx="8"/><path class="b" d="M20 44h80v6H20zM30 68q-8 12 0 24t0 20M60 68q-8 12 0 24t0 20M90 68q-8 12 0 24t0 20" fill="none" stroke-width="7" stroke-linecap="round"/>',
  css: `.hero{--ar:1.63}.wind path{fill:none;stroke:#fff;stroke-width:12;stroke-linecap:round;stroke-dasharray:70 60;animation:wind 1.1s linear infinite}@keyframes wind{to{stroke-dashoffset:-130}}.temp{font:700 92px unbounded,sans-serif;fill:#fff}.unit{transform-origin:400px 120px}.clean .dust{transition:opacity .8s}.hero .pick b,.hero .pick .p{font-size:22px}`,
  onstep(s, c) { if (s === 3) { c.dial.value = 0; c.dial.dispatchEvent(new Event('input')) } },
  mount(c) {
    let type = 0, m = 8, seed = 7; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    const fluff = Array.from({ length: 150 }, (_, i) => `<circle cx="${(96 + r() * 608).toFixed()}" cy="${(68 + r() * 118).toFixed()}" r="${(4 + r() * 11).toFixed()}" fill="${['#8d7f6a', '#74664f', '#a89a84'][i % 3]}" data-d="${(i / 150).toFixed(3)}"/>`).join('')
    c.svg(`<g class="unit"><rect x="50" y="26" width="700" height="244" rx="34" fill="#fff"/><path d="M50 200h700v36a34 34 0 0 1-34 34H84a34 34 0 0 1-34-34z" fill="#dbe7ec"/><rect x="82" y="54" width="636" height="146" rx="12" fill="#07263a"/>${Array.from({ length: 26 }, (_, i) => `<path d="M${106 + i * 23.6} 62v130" stroke="#5fc7ee" stroke-width="9"/>`).join('')}<path d="M82 102h636M82 150h636" stroke="#07263a" stroke-width="4"/><g class="dust">${fluff}</g><path d="M130 236h540" stroke="#07263a" stroke-width="16" stroke-linecap="round"/></g>
<g class="wind">${Array.from({ length: 9 }, (_, i) => `<path d="M${168 + i * 58} 292q-26 44 0 88t0 88" style="animation-delay:-${i * .13}s" pathLength="260"/>`).join('')}</g><g><rect x="266" y="344" width="268" height="130" rx="65" fill="#07263a"/><text class="temp" x="404" y="442" text-anchor="middle"></text></g>`, '0 0 800 490', 'An aircon with its cover off')
    const dust = c.all('.dust circle'), wind = c.all('.wind path'), temp = c.q('.temp')
    const draw = () => {
      const k = Math.min(1, m / 18), t = Math.round(18 + k * 13)
      dust.forEach((d) => { d.style.opacity = d.dataset.d < k ? 1 : 0; d.style.transition = 'opacity .25s' })
      wind.forEach((w) => { w.style.opacity = 1 - k * .9; w.style.animationDuration = .8 + k * 3 + 's' }); temp.textContent = t + '°'
      document.documentElement.style.setProperty('--bg', k < .5 ? mix('#a8e6ff', '#ffe27a', k * 2) : mix('#ffe27a', '#ff8a5c', k * 2 - 1))
      const [n, p, i] = TYPES[type]
      c.set({ title: n + (type < 2 ? ' cleaning' : ''), price: p, info: type > 1 ? i : m < 4 ? 'Still fine. ' + i : m < 10 ? 'Due now. ' + i : 'Long overdue, so we’ll bring the pressure washer. ' + i, ask: ['a split type cleaning', 'a window type cleaning', 'an aircon that isn’t cooling', 'a new aircon'][type], short: 'aircon service', rows: [type < 3 && ['Last cleaned', m ? `${m} month${m > 1 ? 's' : ''} ago` : 'Just now']].filter(Boolean) })
    }
    c.dial = c.range('Last cleaning', 0, 18, 8, (v) => v === 0 ? 'Just now' : v === 18 ? '18 months or more' : v === 1 ? '1 month ago' : v + ' months ago', (v) => { m = v; draw() })
    c.chips('What do you have?', TYPES.map((t) => t[0]), (i) => { type = i; draw() })
  },
}
