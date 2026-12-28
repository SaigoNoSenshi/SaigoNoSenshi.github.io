const CARE = {
  Facial: { p: 1200, min: 60, by: 'an aesthetician', i: 'Cleanse, extraction and mask.', s: [[8, 'Skin check', 'We look at your skin and ask about allergies and medicines.'], [10, 'Cleanse', 'Makeup, sunscreen and oil come off.'], [10, 'Warm steam', 'Softens the skin. It should feel warm, never hot.'], [15, 'Extraction', 'Clogged pores are cleared by hand. Say stop any time.'], [12, 'Calming mask', 'You rest. Nobody sells you anything.'], [5, 'Sunscreen', 'You leave protected, with a written aftercare guide.']] },
  Consultation: { p: 700, min: 30, by: 'the doctor', i: 'You talk to the doctor first.', s: [[5, 'Your history', 'Past treatments, allergies and medicines.'], [10, 'Skin check', 'The doctor looks closely and explains what they see.'], [10, 'Your options', 'What each one does, costs and can’t do.'], [5, 'A written plan', 'Take it home. You decide later.']] },
  Laser: { p: 3500, min: 45, by: 'the doctor', i: 'Only after a consultation.', s: [[10, 'Clear with the doctor', 'The doctor confirms that it suits your skin.'], [10, 'Prep', 'Clean skin, and eye shields for everyone in the room.'], [15, 'Laser', 'Done by the doctor, who tells you what you’ll feel.'], [10, 'Cooling', 'Cold packs, sunscreen and your aftercare guide.']] },
}
const C = ['#ffd5c2', '#f7a58a', '#e9c46a', '#e76f61', '#9fc9b0', '#3f7f68'], KEYS = Object.keys(CARE)
export default {
  owner: 'skin clinics', name: 'Kanto Skin Clinic', face: 'marcellus', fw: 400, fs: 1.02, layout: 'left', ticket: 'card',
  vars: { bg: '#dfeae0', ink: '#1c3a30', pop: '#1c3a30', popink: '#ffffff', paper: '#ffffff', pink: '#1c3a30', desk: '#f7b8a1', dink: '#3d1409', bub: '#dfeae0', bubink: '#1c3a30', r: '2px' },
  head: 'See every minute before you lie down', lead: 'Turn the dial. It tells you what happens, how it feels and who does it.', cta: 'Book a visit',
  formh: 'Choose your quiet hour', team: 'front desk', crewh: 'What your front desk sees', job: 'Visit card',
  steps: [['Confirm', 'Confirmed for {t}. Reply here if you need to move it.', 'Confirmed'], ['Remind', 'A reminder: we’ll see you {t}. Please come without makeup.', 'Reminded'], ['Send aftercare', 'Thank you for visiting. Your aftercare guide is ready to read.', 'Aftercare sent']],
  late: 'The doctor is running about 20 minutes late. Please come a little later.', after: ['Invite the next visit', 'Hi {n}, it’s time to book your next visit. Which day works for you?'],
  rest: [['Bea, facial', 'Confirmed'], ['Carla, consultation', 'Reminded']],
  mark: '<path d="M60 6c26 34 38 50 38 68a38 38 0 0 1-76 0C22 56 34 40 60 6z"/><path class="b" d="M40 72a20 20 0 0 0 20 22" fill="none" stroke-width="8" stroke-linecap="round"/>',
  css: `.seg{transition:opacity .25s}.seg path{stroke-width:86;fill:none}.stage svg{touch-action:none;cursor:grab;max-width:640px;margin:auto}.hand{transform-origin:320px 320px;transition:transform .3s var(--e)}.drag .hand{transition:none}.big{font:400 118px marcellus,serif;fill:#1c3a30}.sm{font:600 25px Gabarito,sans-serif;fill:#1c3a30}.now{border-top:2px solid;padding-top:14px;min-height:7.2em;max-width:30em}.now b{display:block;font:400 32px/1.1 marcellus,serif;margin-bottom:6px}`,
  mount(c) {
    let key = 'Facial', at = 26; const rad = (m, t) => (m / t * 360 - 90) * Math.PI / 180
    const now = c.el('div', { className: 'now' }), pt = (a, r) => `${(320 + r * Math.cos(a)).toFixed(1)} ${(320 + r * Math.sin(a)).toFixed(1)}`
    const place = () => { const T = CARE[key]; let sum = 0, i = 0; while (sum + T.s[i][0] <= at && i < T.s.length - 1) sum += T.s[i++][0]; const s = T.s[i]
      c.all('.seg').forEach((g, j) => { g.style.opacity = j === i ? 1 : .42 }); c.q('.hand').style.transform = `rotate(${at / T.min * 360}deg)`; c.q('.big').textContent = at
      if (now.dataset.i !== key + i) { now.dataset.i = key + i; const b = c.el('b', { className: 'roll', textContent: s[1] }); now.replaceChildren(b, c.el('span', { textContent: s[2] })) } }
    const draw = () => {
      const T = CARE[key]; let a = 0
      c.svg(`<circle cx="320" cy="320" r="300" fill="#fff"/>${T.s.map(([m], i) => { const s = rad(a + .35, T.min), e = rad((a += m) - .35, T.min); return `<g class="seg"><path stroke="${C[i]}" d="M${pt(s, 245)}A245 245 0 ${m / T.min > .5 ? 1 : 0} 1 ${pt(e, 245)}"/></g>` }).join('')}${Array.from({ length: T.min / 5 }, (_, i) => `<path d="M320 122v${i % 3 ? 10 : 20}" transform="rotate(${i * 1800 / T.min} 320 320)" stroke="#1c3a30" stroke-width="3"/>`).join('')}<g class="hand"><path d="M320 186V34" stroke="#1c3a30" stroke-width="8"/><circle cx="320" cy="75" r="31" fill="#1c3a30"/><path d="M308 66l-9 9 9 9M332 66l9 9-9 9" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g><text class="big" x="320" y="352" text-anchor="middle"></text><text class="sm" x="320" y="394" text-anchor="middle">of ${T.min} minutes</text>`, '0 0 640 640', 'A dial with one color for each step')
      const svg = c.stage.firstChild, move = (e) => { const b = svg.getBoundingClientRect(), g = (Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2) / Math.PI * 180 + 450) % 360; at = Math.min(T.min - 1, Math.round(g / 360 * T.min)); slide.value = at; place() }
      svg.onpointerdown = (e) => { svg.setPointerCapture(e.pointerId); svg.classList.add('drag'); move(e) }; svg.onpointermove = (e) => svg.classList.contains('drag') && move(e); svg.onpointerup = svg.onpointercancel = () => svg.classList.remove('drag')
      slide.max = T.min - 1; at = Math.min(at, T.min - 1); slide.value = at; now.dataset.i = ''; place()
      c.set({ title: key === 'Laser' ? 'Laser session' : key, price: T.p, info: `${T.i} ${T.min} minutes with ${T.by}.`, ask: { Facial: 'a facial', Consultation: 'a consultation', Laser: 'a laser session' }[key], rows: [['Length', `${T.min} minutes`], ['With', T.by === 'the doctor' ? 'The doctor' : 'Aesthetician']] })
    }
    const slide = c.el('input', { type: 'range', min: 0, max: 59, value: 26, className: 'vh' }); slide.setAttribute('aria-label', 'Minute of the visit'); slide.style.cssText = 'position:absolute;opacity:0;width:1px;height:1px;pointer-events:none'
    slide.oninput = () => { at = +slide.value; place() }
    c.chips('Treatment', KEYS, (i) => { key = KEYS[i]; draw() }); c.ctl.append(now, slide); draw()
  },
}
