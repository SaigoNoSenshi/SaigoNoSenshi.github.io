const HOURS = ['8 AM', '10 AM', '1 PM', '3 PM', '5 PM'], WHO = [['Coach Ana', '#0b47d1'], ['Coach Rey', '#0b47d1']]
const BUSY = [['0-0', '0-2', '1-1', '1-3', '2-0', '3-2', '3-4', '4-1', '4-3', '5-0', '5-2', '2-4'], ['0-1', '0-4', '1-0', '2-2', '2-3', '3-0', '3-3', '4-4', '5-1', '1-4']]
export default {
  owner: 'therapy clinics', name: 'Kanto Rehab', face: 'atkinson-hyperlegible-next', fw: 800, fs: .98, layout: 'left wide', ticket: 'clip',
  vars: { bg: '#ffffff', ink: '#0a1a3f', pop: '#0b47d1', popink: '#ffffff', paper: '#0b47d1', pink: '#ffffff', desk: '#c6f24e', dink: '#0a1a3f', bub: '#e5edff', bubink: '#0a1a3f', r: '12px' },
  head: 'Can’t make it? Slide your session', lead: 'Drag the blue block, or tap an open slot. No phone call, no explaining.', cta: 'Move my session',
  formh: 'Who is moving?', slotLabel: 'Is the new time fixed?', slots: () => ['Just this week', 'Every week from now on'], team: 'front desk', crewh: 'What your front desk sees', job: 'Change slip', whatLabel: 'New time', send: 'Send the change',
  plain: true,
  steps: [['Approve', 'Approved. Your session has moved. Your old slot is free for someone else.', 'Approved'], ['Remind', 'A reminder: we’ll see you at your new time.', 'Reminded'], ['Finish', 'Well done today. Your home exercises are ready to view.', 'Session done']],
  late: 'Sessions are running about 20 minutes late. Please come a little later.', after: ['Offer the next session', 'Hi {n}, you have 4 sessions left. Want the same time next week?'],
  rest: [['Coach Ed’s 10 AM', 'Confirmed'], ['Lola Cora, home exercises', '5 of 6 done']],
  mark: '<circle cx="74" cy="18" r="13"/><path d="M66 36L40 58l22 14-8 36" fill="none" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path class="b" d="M66 38l20 20 20-6M42 60L18 88" fill="none" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>',
  css: `.hero.wide{grid-template-columns:minmax(0,4fr) minmax(0,7fr)}@media(max-width:860px){.hero.wide{grid-template-columns:minmax(0,1fr)}}.wk{display:grid;grid-template-columns:58px repeat(6,minmax(0,1fr));gap:6px;position:relative;user-select:none;-webkit-user-select:none;padding:18px 0}.wk b{text-align:center;font-size:18px;padding-bottom:4px}.wk i{font-style:normal;align-self:center;font-size:16px}.wk button{height:clamp(54px,10.4vh,92px);border:2.5px dashed #0b47d1;border-radius:12px;background:#fff;color:#0b47d1;font-size:16px;font-weight:700;padding:0}.wk button:hover{background:#e5edff}.wk button[disabled]{border:0;background:#e3e6ee;cursor:default}.wk .old{border:2.5px solid #c6f24e;background:#f4fcd9;color:#0a1a3f}.wk .me{position:absolute;display:grid;place-content:center;text-align:center;border-radius:12px;background:#0b47d1;color:#fff;font-weight:700;line-height:1.15;font-size:17px;cursor:grab;touch-action:none;transition:left .45s var(--spring),top .45s var(--spring);z-index:2}.wk .me.lift{transition:none;cursor:grabbing;transform:rotate(-3deg) scale(1.06)}@media(max-width:600px){.wk{grid-template-columns:44px repeat(6,minmax(0,1fr));gap:4px}.wk i{font-size:14px}.wk b{font-size:16px}.wk button{font-size:0}.wk .me{font-size:0}.wk .me:after{content:"You";font-size:17px}}`,
  mount(c) {
    let who = 0, at = '1-2'; const from = '1-2', days = [1, 2, 3, 4, 5, 6].map((i) => c.day(((i - new Date().getDay() + 7) % 7) + 7)), grid = c.el('div', { className: 'wk' }), me = c.el('div', { className: 'me' }); c.stage.append(grid)
    const name = (k) => { const [d, h] = k.split('-'); return `${days[d]}, ${HOURS[h]}` }
    const place = () => { const b = grid.querySelector(`[data-s="${at}"]`); Object.assign(me.style, { left: b.offsetLeft + 'px', top: b.offsetTop + 'px', width: b.offsetWidth + 'px', height: b.offsetHeight + 'px' }) }
    const go = (k) => { at = k; place(); const moved = k !== from; grid.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.s === k)); c.set({ title: moved ? name(k) : 'Not moved yet', cost: moved ? 'Free to move' : '', info: moved ? `Open with ${WHO[who][0]}. Your ${name(from)} slot goes back to the clinic.` : `You’re booked ${name(from)} with ${WHO[who][0]}.`, short: 'session', ask: `moving my session from ${name(from)} to ${name(k)}`, rows: [['Was', name(from)], ['Therapist', WHO[who][0]]] }) }
    const build = () => {
      grid.replaceChildren(c.el('span'), ...days.map((d) => c.el('b', { textContent: d.slice(0, 3) })), ...HOURS.flatMap((h, y) => [c.el('i', { textContent: h }), ...days.map((_, x) => { const k = `${x}-${y}`, full = BUSY[who].includes(k) && k !== from, b = c.el('button', { type: 'button', disabled: full, textContent: full ? '' : k === from ? 'Yours' : 'Open', className: k === from ? 'old' : '', onclick: () => go(k) }); b.dataset.s = k; b.setAttribute('aria-label', `${name(k)}, ${full ? 'taken' : k === from ? 'your current slot' : 'open'}`); return b })]), me)
      me.innerHTML = 'Your<br>session'; me.setAttribute('aria-hidden', 'true'); if (BUSY[who].includes(at) && at !== from) at = from; go(at)
    }
    let g = null
    me.onpointerdown = (e) => { me.setPointerCapture(e.pointerId); me.classList.add('lift'); g = [e.clientX - me.offsetLeft, e.clientY - me.offsetTop] }
    me.onpointermove = (e) => { if (g) { me.style.left = e.clientX - g[0] + 'px'; me.style.top = e.clientY - g[1] + 'px' } }
    me.onpointerup = me.onpointercancel = () => { if (!g) return; g = null; me.classList.remove('lift'); const X = me.offsetLeft + me.offsetWidth / 2, Y = me.offsetTop + me.offsetHeight / 2; let best = at, d = 1e9; grid.querySelectorAll('button:not([disabled])').forEach((b) => { const q = Math.hypot(b.offsetLeft + b.offsetWidth / 2 - X, b.offsetTop + b.offsetHeight / 2 - Y); if (q < d) { d = q; best = b.dataset.s } }); go(best) }
    addEventListener('resize', place); document.fonts.ready.then(place)
    build(); go('3-1'); c.chips('Therapist', WHO.map((w) => w[0]), (i) => { who = i; build() })
  },
}
