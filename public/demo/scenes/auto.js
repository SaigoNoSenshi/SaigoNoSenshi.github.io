const PARTS = {
  engine: ['Oil change', 1800, 'Oil, filter and a 10-point check.', '45 minutes'], glass: ['Tint or coating', 6000, 'Comes with a digital warranty card you can’t lose.', '1 day'], ac: ['Car aircon', 1500, 'Leak test and cleaning. Parts are quoted first.', '2 hours'],
  brakes: ['Brakes', 2200, 'Cleaning and inspection. Pads are quoted first.', '90 minutes'], tires: ['Tires', 400, 'Rotation, balancing and a pressure check.', '40 minutes'], battery: ['Battery', 300, 'Tested in front of you. Replaced only if it fails.', '20 minutes'],
}
export default {
  owner: 'auto shops', name: 'Kanto Auto', face: 'big-shoulders', fw: 900, fs: 1.24, layout: 'top', ticket: 'zig',
  vars: { bg: '#d5dadd', ink: '#17191c', pop: '#d3141f', popink: '#ffffff', paper: '#17191c', pink: '#ffffff', desk: '#ffc21a', dink: '#17191c', bub: '#33373d', bubink: '#ffffff', r: '3px' },
  head: 'Point to what’s bothering your car', lead: 'The lift goes up, and the shop knows where to look.', cta: 'Reserve a bay',
  formh: 'When will you drive in?', team: 'shop', crewh: 'What your shop sees', job: 'Job card', whatLabel: 'Work',
  steps: [['Confirm', 'Confirmed for {t}. Drive straight in, we’re expecting you.', 'Bay reserved'], ['Lift it', 'We’ve started on your car. The next message will be the one you want.', 'On the lift'], ['Mark as ready', 'Your car is ready for pickup.', 'Ready']],
  late: 'Your car needs more time today. We’re telling you now so you can plan. New estimate: tomorrow, 10 AM.', after: ['Send the next service date', 'Hi {n}, your car is due for its next service. Tap to reserve a time.'],
  rest: [['Paolo, brakes', 'On the lift'], ['Grace, coating', 'Drying, ready at 5 PM']],
  mark: '<path d="M8 70l10-6 16-28q4-6 12-6h34q8 0 13 6l12 26 8 8v20H8z"/><path class="b" d="M42 40h14v20H32zM64 40h16l11 20H64z"/><circle class="b" cx="32" cy="90" r="13"/><circle class="b" cx="88" cy="90" r="13"/>',
  css: `.lift{transform:translateY(0);transition:transform 1s cubic-bezier(.5,0,.2,1)}.up .lift{transform:translateY(-74px)}.post{transform:scaleY(.12);transform-origin:0 470px;transition:transform 1s cubic-bezier(.5,0,.2,1)}.up .post{transform:none}.tagc{fill:#fff;stroke:#17191c;stroke-width:6;transition:fill .2s}[data-k]:hover .tagc{fill:#ffc21a}.on .tagc{fill:#d3141f}.on .tagl{stroke:#d3141f}.tagl{stroke:#17191c;stroke-width:5;fill:none}.hero{--ar:1.83}.wheel{transform-box:fill-box;transform-origin:center}.on .wheel{animation:turn 1.1s linear infinite}@keyframes turn{to{transform:rotate(1turn)}}.tk{--ok:#d3141f}.pl{font:800 25px big-shoulders,sans-serif;letter-spacing:.01em}@media(max-width:860px){.pl{font-size:46px}}`,
  mount(c) {
    const wheel = (x) => `<g class="wheel"><circle cx="${x}" cy="366" r="60" fill="#17191c"/><circle cx="${x}" cy="366" r="35" fill="#d5dadd"/>${[0, 72, 144, 216, 288].map((a) => `<path d="M${x} 366v-31" transform="rotate(${a} ${x} 366)" stroke="#17191c" stroke-width="9"/>`).join('')}<circle cx="${x}" cy="366" r="10" fill="#17191c"/></g>`
    const tag = (k, x, y, tx, ty, w, an = 'middle') => `<path class="tagl" d="M${x} ${y}L${tx} ${ty}"/><circle class="tagc" cx="${x}" cy="${y}" r="13"/><text class="pl" x="${tx + ({ end: -10, start: 10 }[an] || 0)}" y="${ty + w}" text-anchor="${an}">${PARTS[k][0]}</text>`
    const g = (k, art, t, hit) => `<g data-k="${k}" aria-label="${PARTS[k][0]}">${art}${t}<path d="${hit}" fill="transparent"/></g>`
    c.svg(`<path d="M-800 472H1900V1500H-800z" fill="#9aa2a7"/><path d="M-800 472H1900" stroke="#17191c" stroke-width="8"/>${Array.from({ length: 34 }, (_, i) => `<path d="M${-800 + i * 80} 494h40l-16 18h-40z" fill="${i % 2 ? '#17191c' : '#ffc21a'}"/>`).join('')}
<g class="post"><path d="M300 396h22v80h-22zM778 396h22v80h-22z" fill="#d3141f"/></g><g class="lift"><path d="M210 426h680v20H210z" fill="#17191c"/>
<path d="M150 352c-6-60 14-86 60-96l110-18 76-82c14-14 30-20 52-20h200c26 0 44 8 60 26l74 80 118 18c36 8 50 34 50 92 0 12-8 16-18 16H166c-10 0-15-6-16-16z" fill="#d3141f"/><path d="M150 330h800v26H150z" fill="#8f0c14"/><circle cx="300" cy="366" r="72" fill="#8f0c14"/><circle cx="800" cy="366" r="72" fill="#8f0c14"/><path d="M930 280h22v30h-26zM156 282h26l-6 26h-24z" fill="#ffe79a"/><path d="M560 238v96M560 262h30" stroke="#8f0c14" stroke-width="6"/>
${g('glass', '<path d="M350 236l66-70c8-8 18-12 32-12h100v82zM566 154h80c18 0 30 6 40 16l60 66H566z" fill="#bfe6f5"/><path d="M400 236l64-82h30l-64 82z" fill="#fff" opacity=".7"/>', tag('glass', 640, 196, 700, 84, -12), 'M340 60h460v176H340z')}
${g('ac', '<path d="M352 246h110v34H352z" fill="#8f0c14"/><path d="M366 256h82M366 270h82" stroke="#ffb3b0" stroke-width="5"/>', tag('ac', 407, 262, 380, 84, -12), 'M250 60h180l40 224H340z')}
${g('engine', '<path d="M760 246l120 16v30H760z" fill="#8f0c14"/><path d="M784 262h70M784 278h70" stroke="#ffb3b0" stroke-width="5"/>', tag('engine', 826, 268, 900, 150, -12), 'M752 120h260v170H752z')}
${g('battery', '<path d="M196 262h84v30h-84z" fill="#8f0c14"/><path d="M212 277h18M250 268v18M241 277h18" stroke="#ffb3b0" stroke-width="5"/>', tag('battery', 238, 276, 170, 150, -12), 'M90 120h170l30 178H140z')}
${g('brakes', wheel(300), tag('brakes', 300, 366, 112, 366, 9, 'end'), 'M10 302h360v140H10z')}${g('tires', wheel(800), tag('tires', 800, 366, 990, 366, 9, 'start'), 'M730 300h360v142H730z')}</g>`, '-60 -40 1190 580', 'A car on a lift')
    const go = (k) => { const [t, p, i, d] = PARTS[k]; c.press(k); c.stage.firstChild.classList.add('up'); c.set({ title: t, price: p, info: `${i} Takes about ${d}.`, ask: { engine: 'an oil change', glass: 'tint or coating', ac: 'my car aircon', brakes: 'my brakes', tires: 'my tires', battery: 'my battery' }[k], short: t.toLowerCase(), rows: [['Bay time', d]] }) }
    c.tap(go); go('brakes'); c.stage.firstChild.classList.remove('up'); setTimeout(() => c.stage.firstChild.classList.add('up'), 350)
  },
}
