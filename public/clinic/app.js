// Sample clinic page. Nothing is sent or stored: requests live in memory and vanish on reload.
const $ = (id) => document.getElementById(id)
const NS = 'http://www.w3.org/2000/svg'
const svg = (tag, attrs = {}, kids = []) => {
  const e = document.createElementNS(NS, tag)
  for (const k in attrs) e.setAttribute(k, attrs[k])
  e.append(...kids)
  return e
}
const el = (tag, text = '', cls = '') => Object.assign(document.createElement(tag), { textContent: text, className: cls })
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches

/* Teeth, numbered the way dentists do (FDI): first digit is the quarter of the mouth, second counts back from the middle. */
const KIND = ['front tooth', 'second front tooth', 'canine', 'first premolar', 'second premolar', 'first molar', 'second molar', 'wisdom tooth']
const SIDE = { 1: 'Upper right', 2: 'Upper left', 3: 'Lower left', 4: 'Lower right' }
const WIDTH = [0.95, 0.8, 0.85, 0.85, 0.88, 1.22, 1.18, 1.05]
const DEPTH = [0.66, 0.62, 0.78, 0.84, 0.86, 1, 1, 0.92]
const nameOf = (n) => `${SIDE[(n / 10) | 0]} ${KIND[(n % 10) - 1]}`
const back = [8, 7, 6, 5, 4, 3, 2, 1]
const UPPER = [...back.map((i) => 20 + i), ...back.slice().reverse().map((i) => 10 + i)]
const LOWER = [...back.map((i) => 30 + i), ...back.slice().reverse().map((i) => 40 + i)]

// Spread the teeth along an oval by true distance, so none bunch up at the ends.
function place(w, h, depth) {
  const a = w / 2 - depth * 0.62
  const b = h / 2 - depth * 0.62
  const out = []
  for (const [row, from, to] of [[UPPER, Math.PI, 2 * Math.PI], [LOWER, Math.PI, 0]]) {
    const pts = []
    let len = 0
    for (let i = 0; i <= 600; i++) {
      const t = from + ((to - from) * i) / 600
      const p = [a * Math.cos(t), b * Math.sin(t), t]
      if (i) len += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1])
      p.push(len)
      pts.push(p)
    }
    const gap = depth * 0.34
    const total = row.reduce((s, n) => s + WIDTH[(n % 10) - 1], 0)
    const unit = (len - gap * 2) / total
    let at = gap
    for (const n of row) {
      const tw = WIDTH[(n % 10) - 1] * unit
      const mid = at + tw / 2
      const p = pts.find((q) => q[3] >= mid)
      out.push({ n, x: w / 2 + p[0], y: h / 2 + p[1], w: tw, d: DEPTH[(n % 10) - 1] * depth, turn: (Math.atan2(p[1] / (b * b), p[0] / (a * a)) * 180) / Math.PI + 90 })
      at += tw
    }
  }
  return { teeth: out, a, b }
}

// Seen from above, outer side up. Front teeth are thin blades, molars are blocks with grooves.
function shape(n, w, d) {
  const k = n % 10
  const x = w * 0.475
  const y = d / 2
  if (k <= 2) return [`M${-x} ${-y * 0.45}Q${-x * 0.9} ${-y} 0 ${-y}T${x} ${-y * 0.45}Q${x} ${y * 0.7} ${x * 0.5} ${y}Q0 ${y * 1.12} ${-x * 0.5} ${y}Q${-x} ${y * 0.7} ${-x} ${-y * 0.45}z`, `M${-x * 0.55} ${y * 0.2}Q0 ${y * 0.5} ${x * 0.55} ${y * 0.2}`]
  if (k === 3) return [`M${-x} 0Q${-x * 0.8} ${-y * 0.8} 0 ${-y}Q${x * 0.8} ${-y * 0.8} ${x} 0Q${x * 0.8} ${y} 0 ${y}T${-x} 0z`, `M0 ${-y * 0.45}V${y * 0.4}`]
  if (k <= 5) return [`M${-x} ${-y * 0.2}C${-x} ${-y * 0.9} ${-x * 0.55} ${-y} 0 ${-y}S${x} ${-y * 0.9} ${x} ${-y * 0.2}C${x} ${y * 0.7} ${x * 0.7} ${y} 0 ${y}S${-x} ${y * 0.7} ${-x} ${-y * 0.2}z`, `M${-x * 0.5} 0Q0 ${y * 0.22} ${x * 0.5} 0`]
  return [
    `M${-x} ${-y * 0.35}C${-x} ${-y * 0.95} ${-x * 0.55} ${-y * 1.05} 0 ${-y * 0.9}C${x * 0.55} ${-y * 1.05} ${x} ${-y * 0.95} ${x} ${-y * 0.35}Q${x * 0.9} 0 ${x} ${y * 0.35}C${x} ${y * 0.95} ${x * 0.55} ${y * 1.05} 0 ${y * 0.9}C${-x * 0.55} ${y * 1.05} ${-x} ${y * 0.95} ${-x} ${y * 0.35}Q${-x * 0.9} 0 ${-x} ${-y * 0.35}z`,
    `M${-x * 0.6} 0Q0 ${-y * 0.2} ${x * 0.6} 0M${-x * 0.08} ${-y * 0.55}Q${x * 0.1} 0 ${-x * 0.05} ${y * 0.55}`,
  ]
}

const marked = new Set()
let focusOn = 11
let first = true
function drawChart() {
  const box = $('chart').parentElement
  const w = box.clientWidth
  const h = box.clientHeight
  const depth = Math.max(46, Math.min(92, w * 0.082))
  const { teeth, a, b } = place(w, h, depth)
  const c = $('chart')
  c.setAttribute('viewBox', `0 0 ${w} ${h}`)
  c.replaceChildren(
    svg('ellipse', { cx: w / 2, cy: h / 2, rx: a, ry: b, fill: '#7d1231', stroke: '#f0788a', 'stroke-width': depth * 1.02 }),
    ...[UPPER, LOWER].map((row, r) => {
      const g = svg('g', {}, teeth.filter((t) => row.includes(t.n)).map((t) => {
        const [outer, groove] = shape(t.n, t.w, t.d)
        const g = svg('g', { class: 'tooth', role: 'button', 'data-n': t.n, 'aria-label': nameOf(t.n), 'aria-pressed': marked.has(t.n), tabindex: t.n === focusOn ? 0 : -1, transform: `translate(${t.x.toFixed(1)} ${t.y.toFixed(1)}) rotate(${t.turn.toFixed(1)})` }, [
          svg('rect', { class: 'hit', x: -t.w / 2, y: -depth * 0.6, width: t.w, height: depth * 1.2 }),
          svg('path', { class: 't', d: outer }),
          svg('path', { class: 'g', d: groove }),
        ])
        return g
      }))
      // The one unprompted movement: the mouth opens once.
      if (first && !calm) g.animate([{ transform: `translateY(${r ? -h * 0.2 : h * 0.2}px)` }, { transform: 'none' }], { duration: 850, easing: 'cubic-bezier(.2,.9,.25,1)' })
      return g
    }),
  )
  first = false
}
function toggle(n) {
  marked.has(n) ? marked.delete(n) : marked.add(n)
  moveTo(n, false)
  drawMarks()
}
function moveTo(n, focus = true) {
  $('chart').querySelector(`[data-n="${focusOn}"]`)?.setAttribute('tabindex', -1)
  focusOn = n
  const t = $('chart').querySelector(`[data-n="${n}"]`)
  t.setAttribute('tabindex', 0)
  if (focus) t.focus()
}
function drawMarks() {
  $('chart').querySelectorAll('.tooth').forEach((t) => t.setAttribute('aria-pressed', marked.has(+t.dataset.n)))
  const list = [...marked]
  $('picked').textContent = !list.length ? 'The dentist will know which one before you arrive.' : list.length === 1 ? `${nameOf(list[0])}. Tap it again to undo.` : `${list.length} teeth marked. Tap one again to undo.`
  $('go').textContent = list.length ? 'Pick a time' : 'Just need a cleaning?'
  $('marked').replaceChildren(...(list.length ? list.map((n) => {
    const b = el('button', `${nameOf(n)}, remove`)
    b.type = 'button'
    b.onclick = () => { toggle(n); ($('marked').querySelector('button') || $('form').querySelector('input')).focus({ preventScroll: true }) }
    return b
  }) : ['None yet. You can mark them on the chart above, or leave this empty.']))
}
$('chart').addEventListener('click', (e) => { const t = e.target.closest('.tooth'); if (t) toggle(+t.dataset.n) })
$('chart').addEventListener('keydown', (e) => {
  const t = e.target.closest('.tooth')
  if (!t) return
  const n = +t.dataset.n
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); return toggle(n) }
  const row = UPPER.includes(n) ? UPPER : LOWER
  const i = row.indexOf(n)
  const to = { ArrowRight: row[i + 1], ArrowLeft: row[i - 1], ArrowUp: UPPER[i], ArrowDown: LOWER[i] }[e.key]
  if (e.key.startsWith('Arrow')) { e.preventDefault(); if (to) moveTo(to) }
})
let size = ''
new ResizeObserver(() => {
  const b = $('chart').parentElement
  const s = `${b.clientWidth}x${b.clientHeight}`
  if (s !== size) { size = s; drawChart() }
}).observe($('chart').parentElement)

/* Request form */
const WHY = ['Checkup and cleaning', 'Tooth pain', 'Filling', 'Extraction', 'Braces', 'Something else']
const TIMES = ['9:00 AM', '10:30 AM', '1:00 PM', '2:30 PM', '4:00 PM']
const DAYS = (() => {
  // Count from today's date in Manila, wherever the visitor is.
  const [y, m, d] = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Manila' }).format(new Date()).split('-').map(Number)
  const out = []
  for (let i = 1; out.length < 6; i++) {
    const t = new Date(Date.UTC(y, m - 1, d + i))
    if (t.getUTCDay()) out.push(t)
  }
  return out
})()
const fmt = (d, o) => d.toLocaleDateString('en-US', { timeZone: 'UTC', ...o })
const option = (name, value, off, ...kids) => {
  const l = el('label')
  const i = Object.assign(document.createElement('input'), { type: 'radio', name, value, disabled: off })
  const s = el('span')
  s.append(...kids)
  l.append(i, s)
  return l
}
const val = (name) => $('form').querySelector(`[name=${name}]:checked`)?.value
$('why').append(...WHY.map((w) => option('why', w, false, w)))
$('day').append(...DAYS.map((d, i) => option('day', i, false, fmt(d, { weekday: 'short' }), el('b', fmt(d, { day: 'numeric' })), fmt(d, { month: 'short' }))))
function drawTimes() {
  const d = val('day')
  const keep = val('time')
  $('time').replaceChildren(...TIMES.map((t, i) => option('time', t, d !== undefined && (i * 2 + +d) % 5 === 1, t)))
  const same = [...$('time').querySelectorAll('input')].find((i) => i.value === keep && !i.disabled)
  if (same) same.checked = true
}
drawTimes()
$('form').addEventListener('change', (e) => {
  if (e.target.name === 'day') drawTimes()
  if (e.target.name === 'why') $('care').hidden = e.target.value !== 'Tooth pain'
  const err = $('e-' + e.target.name)
  if (err) err.textContent = ''
})

const inbox = []
let count = 0
function miniChart(teeth) {
  const { teeth: all } = place(96, 130, 13)
  return svg('svg', { viewBox: '0 0 96 130', role: 'img', 'aria-label': 'Chart with the marked teeth filled in' }, all.map((t) => svg('ellipse', { cx: t.x, cy: t.y, rx: t.w * 0.43, ry: t.d * 0.5, transform: `rotate(${t.turn} ${t.x} ${t.y})`, fill: teeth.includes(t.n) ? '#0c7a63' : '#fff', stroke: teeth.includes(t.n) ? '#0c7a63' : '#b98a96', 'stroke-width': 1.3 })))
}
const SAMPLE = { id: 0, sample: true, title: 'Visit request from Ana', rows: [['For', 'Filling'], ['When', `${fmt(DAYS[0], { weekday: 'long', month: 'long', day: 'numeric' })}, 1:00 PM`], ['Teeth', '26, upper left first molar']], teeth: [26] }
function drawInbox(fresh) {
  $('inbox').replaceChildren(...(inbox.length ? inbox : [SAMPLE]).map((c) => {
    const s = el('article', '', `slip${c.done ? ' ok' : ''}${c.ask ? ' ask-slip' : ''}${c.id === fresh ? ' new' : ''}`)
    s.append(el('h3', c.title))
    const dl = el('dl')
    for (const [k, v] of c.rows) dl.append(el('dt', k), el('dd', v))
    s.append(dl)
    if (c.teeth?.length) s.append(miniChart(c.teeth))
    if (c.sample) s.append(el('p', 'An example. Yours will replace it.', ''))
    else if (c.done) s.append(el('p', c.ask ? 'Handled by staff' : 'Confirmed by staff', 'state'))
    else {
      const d = el('div')
      const b = el('button', c.ask ? 'Mark as handled' : 'Confirm this visit', 'btn')
      b.type = 'button'
      b.onclick = () => {
        c.done = true
        if (!c.ask) $('sent').textContent = `Confirmed. See you ${c.when}.`
        drawInbox()
      }
      d.append(b)
      s.append(d)
    }
    s.lastChild.style.gridColumn = '1/-1'
    return s
  }))
}
drawInbox()
const file = (slip) => { inbox.unshift({ id: ++count, ...slip }); drawInbox(count) }

$('who').addEventListener('input', () => ($('e-who').textContent = ''))
$('form').addEventListener('submit', (e) => {
  e.preventDefault()
  const v = { why: val('why'), day: val('day'), time: val('time'), who: $('who').value.replace(/[^\p{L}\s.'-]/gu, '').trim() }
  const need = { why: 'Choose what the visit is for.', day: 'Choose a day.', time: 'Choose a time that’s still open.', who: 'Type a first name, using letters.' }
  let bad = null
  for (const k in need) {
    $('e-' + k).textContent = v[k] ? '' : need[k]
    if (!v[k] && !bad) bad = k === 'who' ? $('who') : $(k).querySelector('input:not(:disabled)')
  }
  if (bad) return bad.focus()
  const when = `${fmt(DAYS[v.day], { weekday: 'long', month: 'long', day: 'numeric' })}, ${v.time}`
  const teeth = [...marked]
  file({ title: `Visit request from ${v.who}`, when, rows: [['For', v.why], ['When', when], ...(teeth.length ? [['Teeth', teeth.map((n) => `${n}, ${nameOf(n).toLowerCase()}`).join('; ')]] : [])], teeth })
  $('sent').textContent = `Requested, ${v.who}. Now confirm it as the front desk would.`
  $('inbox').firstChild.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' })
})

/* Prices */
const PRICES = [
  ['Cleaning', '₱1,000 to ₱1,800', 'Heavy tartar takes longer and may need a second visit. We check first and tell you which one you need.'],
  ['Filling', '₱1,000 to ₱2,500', 'Priced per tooth. A cavity that covers more than one side of the tooth costs more.'],
  ['Extraction', '₱1,200 to ₱3,000', 'A loose tooth is quick. Wisdom teeth that haven’t come through are quoted separately after an X-ray.'],
  ['Braces consultation', '₱500', 'Covers the check and a written plan with the full cost. You decide after you’ve read it.'],
]
$('list').append(...PRICES.map(([n, p, why]) => {
  const d = el('details')
  const s = el('summary')
  s.append(el('i'), n, el('span', p))
  d.append(s, el('p', why))
  return d
}))

/* Hours, in the clinic's own time zone */
const manila = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Manila' }))
const today = manila.getDay()
const isOpen = today > 0 && manila.getHours() >= 9 && manila.getHours() < 18
$('open').textContent = isOpen ? 'Open now until 6 PM' : today > 0 && manila.getHours() < 9 ? 'Opens today at 9 AM' : `Closed now, opens ${today === 6 ? 'Monday' : 'tomorrow'} at 9 AM`
$('hours').append(...['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((n, i) => {
  const r = el('tr', '', (i + 1) % 7 === today ? 'now' : '')
  const th = el('th', n)
  th.scope = 'row'
  r.append(th, el('td', i < 6 ? '9 AM to 6 PM' : 'Closed'))
  return r
}))

/* Assistant: fixed answers the clinic has approved. Health questions always go to a person. */
const MENU = ['Magkano ang cleaning?', 'Are you open on Sunday?', 'Do you take HMO?', 'Request a visit']
const URGENT = /can'?t breathe|cannot breathe|trouble breathing|hard to breathe|can'?t swallow|hirap huminga|di makahinga|won'?t stop bleeding|heavy bleeding|unconscious|ayaw tumigil.*dugo/i
const HEALTH = /\b(pain|painful|hurts?|ache|toothache|masakit|sakit|sumasakit|bleed\w*|dugo|dumudugo|swell\w*|swollen|maga|namamaga|infect\w*|nana|fever|lagnat|medicine|medication|gamot|antibiotics?|amoxicillin|mefenamic|ibuprofen|paracetamol|pregnan\w*|buntis|allerg\w*|diabet\w*|blood pressure|heart|emergency|broken tooth|numb\w*)\b/i
const talk = []
const bot = (t) => talk.push(['', t])
const pass = (title, note) => file({ ask: true, title, rows: [['Note', note]] })
bot('Hi! I can answer questions about prices, hours, HMO and directions, in English or Filipino. Staff handle anything about your health.')
function reply(t) {
  t = t.replace(/’/g, "'")
  if (URGENT.test(t)) { pass('Urgent, call this patient now', 'Told to call 911 or go to an emergency room.'); return bot('This could be an emergency. Please call 911 or go to the nearest emergency room now. I’ve also alerted the front desk.') }
  if (HEALTH.test(t)) { pass('Health question', 'A person needs to answer this one.'); return bot('I can’t give health advice, so I’ve passed this to our staff. If you have trouble breathing or swallowing, or bleeding that won’t stop, call 911 or go to the nearest emergency room.') }
  if (/\bhmo\b|insurance|maxicare|medicard|intellicare|philcare|health card/i.test(t)) { pass('HMO question', 'Check coverage directly with the patient.'); return bot('Our staff check HMO coverage themselves, so please don’t send your card details here. I’ve asked them to get back to you.') }
  if (/price|cost|how much|magkano|presyo|\bfees?\b|\brates?\b/i.test(t)) {
    const one = PRICES.find((p) => t.toLowerCase().includes(p[0].split(' ')[0].toLowerCase()) || (p[0] === 'Extraction' && /bunot/i.test(t)) || (p[0] === 'Filling' && /pasta/i.test(t)) || (p[0] === 'Cleaning' && /linis/i.test(t)))
    return bot(one ? `${one[0]} is ${one[1]}. ${one[2]}` : `${PRICES.map((p) => `${p[0]}: ${p[1]}`).join('\n')}\n\nThe dentist tells you the final amount before starting.`)
  }
  if (/hour|open|close|bukas|sarado|oras|sunday|linggo/i.test(t)) return bot('We’re open Monday to Saturday, 9 AM to 6 PM, and closed on Sunday. You can request a visit on this page any day.')
  if (/where|location|address|saan|parking|direction/i.test(t)) return bot('We’re on the corner across from the jeepney stop, beside the bakery. There’s a ramp on the bakery side.')
  if (/book|appointment|visit|schedule|slot|sched|magpa/i.test(t)) { $('chat').close(); $('visit').scrollIntoView(); return bot('I’ve opened the request form for you.') }
  if (/^(thanks?|thank you|salamat)/i.test(t)) return bot('You’re welcome!')
  if (/^(hi|hello|hey|good (morning|afternoon|evening)|kumusta|magandang)/i.test(t)) return bot('Hello! What would you like to know?')
  pass('Question for staff', t)
  bot('I’m not sure about that one, so I’ve passed it to our staff instead of guessing.')
}
function drawTalk() {
  $('log').replaceChildren(...talk.map(([who, t]) => el('div', t, `m ${who}`)))
  $('log').scrollTop = 1e6
}
const send = (t) => { t = t.trim(); if (!t) return; talk.push(['me', t]); reply(t); drawTalk() }
$('quick').append(...MENU.map((q) => { const b = el('button', q); b.type = 'button'; b.onclick = () => send(q); return b }))
$('say').onsubmit = (e) => { e.preventDefault(); send($('msg').value); $('msg').value = '' }
$('ask').onclick = () => { $('chat').showModal(); drawTalk() }
$('shut').onclick = () => $('chat').close()
$('chat').addEventListener('click', (e) => { if (e.target === $('chat')) $('chat').close() })
drawMarks()
