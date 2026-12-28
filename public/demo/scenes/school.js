const CLS = [['Hip-hop, beginners', 'Saturday, 10 AM', 200, 'Teacher Kim', [1, 2, 5, 8, 9]], ['Math review', 'Weekdays, 4 PM', 250, 'Teacher Joel', [0, 1, 3, 4, 6, 7, 10]], ['Driving basics', 'Sunday, 8 AM', 700, 'Sir Dan', [2, 3, 7, 11]]]
const wob = (d) => `<path class="chalk" d="${d}"/>`
export default {
  owner: 'driving, dance and tutorial schools', name: 'Kanto Learning Studio', face: 'cabin-sketch', fw: 700, fs: 1.1, layout: 'left wide', ticket: 'card',
  vars: { bg: '#24493d', ink: '#fdfbe9', pop: '#ffd447', popink: '#1a2b1f', paper: '#fdfbe9', pink: '#24493d', desk: '#ff9b71', dink: '#3a1404', bub: '#d9ead9', bubink: '#24493d', r: '14px' },
  head: 'Find your seat before class starts', lead: 'The empty ones are really empty. Tap one and write your name on it.', cta: 'Save my seat',
  formh: 'Whose seat is it?', who: 'Student’s name', slotLabel: 'What are you joining?', slots: () => ['One trial class', 'Ten sessions'], team: 'front desk', crewh: 'What your front desk sees', job: 'Class card', whatLabel: 'Class',
  plain: true,
  steps: [['Save the seat', 'Your seat is saved, {n}. See you in class!', 'Seat saved'], ['Remind', 'A reminder: class is tomorrow. Please come 10 minutes early.', 'Reminded'], ['Send the note', 'Nice work today! Your teacher left a short note on your progress.', 'Note sent']],
  late: 'Class is starting 15 minutes late today. You’ll still get the full hour.', after: ['Offer the next class', 'Hi {n}, you have 3 sessions left. Same day next week?'],
  rest: [['Nico, trial class', 'Seat saved'], ['Ella, 10 sessions', '7 of 10 done']],
  mark: '<path d="M60 18L6 44l54 26 54-26z"/><path class="b" d="M28 62v24c10 12 54 12 64 0V62L60 78z"/><path d="M102 50h7v36h-7z"/>',
  css: `.hero{background:repeating-radial-gradient(circle at 20% 120%,#ffffff05 0 2px,transparent 2px 9px)}.hero.wide{grid-template-columns:minmax(0,4fr) minmax(0,7fr)}@media(max-width:860px){.hero.wide{grid-template-columns:minmax(0,1fr)}}.chalk{fill:none;stroke:#fdfbe9;stroke-width:5;stroke-linecap:round;stroke-linejoin:round}.bt{font:700 38px cabin-sketch,serif;fill:#ffd447}.bs{font:600 25px Gabarito,sans-serif;fill:#fdfbe9}.sn{}@media(max-width:860px){.bs{font-size:32px}}.seat .top{fill:#24493d;stroke:#fdfbe9;stroke-width:5;stroke-dasharray:9 8;transition:fill .2s}.seat[data-k]:hover .top{fill:#356354}.seat.full .top{fill:#fdfbe9;stroke-dasharray:none}.seat.full{opacity:.62}.seat.on .top{fill:#ffd447;stroke:#ffd447}.sn{font:700 25px cabin-sketch,serif;fill:#1a2b1f}.wr{stroke-dasharray:1;stroke-dashoffset:1;animation:wr 1.1s .1s var(--e) forwards}@keyframes wr{to{stroke-dashoffset:0}}`,
  mount(c) {
    let k = 0, seat = 6; const input = document.querySelector('#n')
    const pic = ['M640 96l22-30 26 20 24-34M676 66l-6 42 24 26M670 108l-26 30M712 52l10 4M676 58a11 11 0 1 0 .1 0', 'M618 70h34M635 53v34M668 70h34M620 118l28-0M672 108h30M672 124h30M720 60v70', 'M620 118l10-24 14-24h54l18 24 20 6v22h-14M652 118h44M640 118a12 12 0 1 1-24 0 12 12 0 0 1 24 0zM720 118a12 12 0 1 1-24 0 12 12 0 0 1 24 0zM638 94h76']
    const build = () => {
      const [t, w, , who, full] = CLS[k]; if (full.includes(seat)) seat = [6, 5, 5][k]
      c.svg(`${wob('M38 26q360-10 724 0 6 70 0 136-360 10-724 0-6-70 0-136z')}<text class="bt" x="72" y="82">${t}</text><text class="bs" x="72" y="124">${w} with ${who}</text><g transform="translate(0 6)"><path class="chalk wr" pathLength="1" d="${pic[k]}"/></g>
${Array.from({ length: 12 }, (_, i) => { const x = 116 + (i % 4) * 188, y = 262 + Math.floor(i / 4) * 142, f = full.includes(i); return `<g class="seat ${f ? 'full' : ''}" ${f ? '' : `data-k="${i}" aria-label="Seat ${i + 1}, empty"`}><path class="chalk" d="M${x - 30} ${y + 44}q30 26 60 0" opacity=".7"/><path class="top" d="M${x - 66} ${y - 36}q66-7 132 0 5 36 0 70-66 6-132 0-5-36 0-70z"/>${f ? `<path d="M${x - 18} ${y + 14}q0-20 18-20t18 20" fill="#24493d"/><circle cx="${x}" cy="${y - 16}" r="11" fill="#24493d"/>` : ''}<text class="sn" x="${x}" y="${y + 8}" text-anchor="middle"></text></g>` }).join('')}`, '0 0 800 610', 'Seats in the classroom')
      c.tap((s) => { seat = +s; draw() }); draw()
    }
    const draw = () => { c.press(String(seat)); name(); const [t, w, p, who, full] = CLS[k]; c.set({ title: `Seat ${seat + 1}`, price: p, pre: '', cost: c.peso(p) + ' a class', info: `${t}, ${w}. ${12 - full.length} of 12 seats are open.`, ask: `seat ${seat + 1} in ${t}`, short: 'class', rows: [['Subject', t], ['Schedule', w], ['Teacher', who]] }) }
    const name = () => c.all('.sn').forEach((n) => { const g = n.parentNode; n.textContent = g.dataset.k === String(seat) ? (input.value.trim().slice(0, 9) || 'You!') : '' })
    input.addEventListener('input', name); build(); c.chips('Class', ['Dance', 'Tutorial', 'Driving'], (i) => { k = i; build() })
  },
}
