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
    for (let i = 0; i <= 200; i++) {
      const t = from + ((to - from) * i) / 200
      const p = [a * Math.cos(t), b * Math.sin(t), t]
      if (i) len += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1])
      p.push(len)
      pts.push(p)
    }
    const gap = depth * 0.34
    const total = row.reduce((s, n) => s + WIDTH[(n % 10) - 1], 0)
    const unit = (len - gap * 2) / total
    let at = gap
    let j = 0
    for (const n of row) {
      const tw = WIDTH[(n % 10) - 1] * unit
      const mid = at + tw / 2
      while (j < 199 && pts[j + 1][3] < mid) j++
      const f = (mid - pts[j][3]) / (pts[j + 1][3] - pts[j][3])
      const p = [0, 1].map((k) => pts[j][k] + (pts[j + 1][k] - pts[j][k]) * f)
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
const box = $('chart').parentElement
const ease = (p) => 1 - Math.pow(1 - p, 3)

/* The mouth is one small physics loop. Teeth rise near the pointer, a tap sends a ripple along the row,
   and the jaw closes as the page scrolls past. The loop stops itself when nothing is moving. */
const mouth = { w: 0, h: 0, depth: 0, parts: new Map(), jaw: calm ? 1 : 0.42, jawV: 0, mouse: null, on: false, last: 0 }
const jawGoal = () => {
  const r = box.getBoundingClientRect()
  return calm ? 1 : 1 - 0.5 * Math.min(1, Math.max(0, (-r.top - 30) / (r.height * 0.75)))
}
function build() {
  mouth.w = box.clientWidth
  mouth.h = box.clientHeight
  mouth.depth = Math.max(46, Math.min(92, mouth.w * 0.082))
  const { teeth } = place(mouth.w, mouth.h, mouth.depth)
  $('chart').setAttribute('viewBox', `0 0 ${mouth.w} ${mouth.h}`)
  mouth.gum = svg('ellipse', { class: 'gumline', 'stroke-width': mouth.depth * 1.02 })
  const old = mouth.parts
  mouth.parts = new Map()
  const nodes = [...UPPER, ...LOWER].map((n) => {
    const t = teeth.find((x) => x.n === n)
    const [outer, groove] = shape(n, t.w, t.d)
    const body = svg('g', { class: 'body' }, [svg('path', { class: 't', d: outer }), svg('path', { class: 'g', d: groove })])
    const g = svg('g', { class: 'tooth', role: 'button', 'data-n': n, 'aria-label': nameOf(n), 'aria-pressed': marked.has(n), tabindex: n === focusOn ? 0 : -1 }, [svg('rect', { class: 'hit', x: -t.w / 2, y: -mouth.depth * 0.6, width: t.w, height: mouth.depth * 1.2 }), body])
    const was = old.get(n)
    mouth.parts.set(n, { g, body, w0: t.w, x: t.x, y: t.y, up: was?.up || 0, v: was?.v || 0 })
    return g
  })
  $('chart').replaceChildren(mouth.gum, ...nodes)
  frame(0)
  wake()
}
function frame(dt) {
  if (!mouth.gum) return false
  let busy = false
  const goal = jawGoal()
  if (calm) mouth.jaw = goal
  for (let left = calm ? 0 : dt; left > 0; left -= 0.0125) {
    const dt = Math.min(left, 0.0125)
    mouth.jawV += ((goal - mouth.jaw) * 90 - mouth.jawV * 15) * dt
    mouth.jaw += mouth.jawV * dt
  }
  if (!calm && (Math.abs(goal - mouth.jaw) > 0.001 || Math.abs(mouth.jawV) > 0.004)) busy = true
  const h = mouth.h * mouth.jaw
  const { teeth, a, b } = place(mouth.w, h, mouth.depth)
  // Opens from the middle; closes onto the lower jaw as the page scrolls.
  const shift = (mouth.h - h) * (0.5 + 0.5 * Math.min(1, (1 - goal) * 6))
  for (const [k, v] of Object.entries({ cx: mouth.w / 2, cy: h / 2 + shift, rx: Math.max(1, a), ry: Math.max(1, b) })) mouth.gum.setAttribute(k, v)
  for (const t of teeth) {
    const p = mouth.parts.get(t.n)
    p.x = t.x
    p.y = t.y + shift
    let want = marked.has(t.n) ? 1 : 0
    if (mouth.mouse) want = Math.max(want, 0.75 * Math.max(0, 1 - Math.hypot(p.x - mouth.mouse[0], p.y - mouth.mouse[1]) / (mouth.depth * 2.4)))
    if (calm) p.up = marked.has(t.n) ? 1 : 0
    for (let left = calm ? 0 : dt; left > 0; left -= 0.0125) {
      const dt = Math.min(left, 0.0125)
      p.v += ((want - p.up) * 210 - p.v * 17) * dt
      p.up += p.v * dt
    }
    if (!calm && (Math.abs(want - p.up) > 0.004 || Math.abs(p.v) > 0.02)) busy = true
    const s = t.w / p.w0
    p.g.setAttribute('transform', `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) rotate(${t.turn.toFixed(2)}) scale(${s.toFixed(4)} ${Math.min(1, s * 1.25).toFixed(4)})`)
    p.body.setAttribute('transform', `translate(0 ${(-p.up * mouth.depth * 0.11).toFixed(2)}) scale(${(1 + p.up * 0.1).toFixed(4)})`)
  }
  $('inside').style.opacity = calm ? 1 : Math.max(0, Math.min(1, (mouth.jaw - 0.72) * 5))
  return busy
}
function loop(now) {
  const busy = frame(Math.min(0.12, (now - mouth.last) / 1000))
  mouth.last = now
  if (busy && !document.hidden) requestAnimationFrame(loop)
  else mouth.on = false
}
function wake() {
  if (calm) return frame(0)
  if (mouth.on) return
  mouth.on = true
  mouth.last = performance.now()
  requestAnimationFrame((t) => loop(Math.max(t, mouth.last + 16)))
}
function ripple(n) {
  if (calm) return
  const c = mouth.parts.get(n)
  for (const [m, p] of mouth.parts) {
    if (m === n) continue
    const far = Math.hypot(p.x - c.x, p.y - c.y) / mouth.depth
    if (far < 7) setTimeout(() => { p.v += 7.5 * (1 - far / 7); wake() }, far * 42)
  }
}
addEventListener('scroll', () => { if (box.getBoundingClientRect().bottom > -80) wake() }, { passive: true })
document.addEventListener('visibilitychange', wake)
$('chart').addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse') return
  const r = box.getBoundingClientRect()
  mouth.mouse = [e.clientX - r.left, e.clientY - r.top]
  wake()
})
$('chart').addEventListener('pointerleave', () => { mouth.mouse = null; wake() })

function toggle(n) {
  marked.has(n) ? marked.delete(n) : marked.add(n)
  moveTo(n, false)
  ripple(n)
  drawMarks()
}
function moveTo(n, focus = true) {
  mouth.parts.get(focusOn)?.g.setAttribute('tabindex', -1)
  focusOn = n
  const t = mouth.parts.get(n).g
  t.setAttribute('tabindex', 0)
  if (focus) t.focus()
}
function drawMarks() {
  for (const [n, p] of mouth.parts) p.g.setAttribute('aria-pressed', marked.has(n))
  const list = [...marked]
  $('picked').textContent = !list.length ? 'The dentist will know which one before you arrive.' : list.length === 1 ? `${nameOf(list[0])}. Tap it again to undo.` : `${list.length} teeth marked. Tap one again to undo.`
  $('go').textContent = list.length ? 'Pick a time' : 'Just need a cleaning?'
  drawSoFar()
  drawInbox()
  drawPrice()
  wake()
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
  const s = `${box.clientWidth}x${box.clientHeight}`
  if (s !== size) { size = s; build() }
}).observe(box)

/* Request form: one question at a time. A tap moves on by itself; keyboard users press Next. */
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
const KEYS = ['why', 'day', 'time', 'who']
const NEED = { why: 'Choose what the visit is for.', day: 'Choose a day.', time: 'Choose a time that’s still open.', who: 'Type a first name, using letters.' }
const answer = (k) => (k === 'who' ? $('who').value.replace(/[^\p{L}\s.'-]/gu, '').trim() : val(k))
const longDay = (i) => fmt(DAYS[i], { weekday: 'long', month: 'long', day: 'numeric' })
let step = 0
function show(n, focus = true) {
  const dir = n >= step ? 1 : -1
  step = n
  document.querySelectorAll('.step').forEach((s) => {
    s.hidden = +s.dataset.step !== n
    if (!s.hidden && !calm) s.animate([{ transform: `translateX(${dir * 56}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.2,.9,.25,1)' })
    if (!s.hidden && focus) s.querySelector('legend').focus({ preventScroll: true })
  })
  $('back').hidden = n === 0
  $('next').textContent = n === 3 ? 'Send request' : 'Next'
  $('where').textContent = `Question ${n + 1} of 4`
  drawSoFar()
}
function drawSoFar() {
  const teeth = [...marked]
  const chip = (text, go) => { const b = el('button', text); b.type = 'button'; b.onclick = go; return b }
  const out = []
  if (teeth.length) out.push(chip(teeth.length === 1 ? nameOf(teeth[0]) : `${teeth.length} teeth marked`, () => { $('top').scrollIntoView(); mouth.parts.get(teeth[0]).g.focus({ preventScroll: true }) }))
  if (step > 0 && val('why')) out.push(chip(val('why'), () => show(0)))
  if (step > 1 && val('day')) out.push(chip(fmt(DAYS[val('day')], { weekday: 'short', month: 'short', day: 'numeric' }), () => show(1)))
  if (step > 2 && val('time')) out.push(chip(val('time'), () => show(2)))
  $('so-far').replaceChildren(...out)
}
let touched = 0
$('form').addEventListener('pointerdown', () => (touched = performance.now()))
$('form').addEventListener('change', (e) => {
  const k = e.target.name
  if (k === 'day') drawTimes()
  if (k === 'why') $('care').hidden = e.target.value !== 'Tooth pain'
  if ($('e-' + k)) $('e-' + k).textContent = ''
  drawInbox()
  const from = step
  // Tooth pain shows a safety note, so that one waits to be read.
  if (e.target.type === 'radio' && performance.now() - touched < 700 && e.target.value !== 'Tooth pain') setTimeout(() => step === from && show(from + 1), 280)
})
$('who').addEventListener('input', () => { $('e-who').textContent = ''; drawInbox() })
$('back').onclick = () => show(step - 1)
$('form').addEventListener('submit', (e) => {
  e.preventDefault()
  const k = KEYS[step]
  if (!answer(k)) {
    $('e-' + k).textContent = NEED[k]
    const bad = k === 'who' ? $('who') : $(k).querySelector('input:not(:disabled)')
    if (!calm) $(k === 'who' ? 'who' : k).animate([0, -7, 7, -5, 5, 0].map((x) => ({ transform: `translateX(${x}px)` })), 340)
    return bad.focus({ preventScroll: true })
  }
  if (step < 3) return show(step + 1)
  sendRequest()
})

/* Front desk and the patient's phone */
const inbox = []
let count = 0
let visit = null
const swap = (fn) => (document.startViewTransition && !calm ? document.startViewTransition(fn) : fn())
function miniChart(teeth) {
  const { teeth: all } = place(96, 130, 13)
  return svg('svg', { viewBox: '0 0 96 130', role: 'img', 'aria-label': 'Chart with the marked teeth filled in' }, all.map((t) => svg('ellipse', { cx: t.x, cy: t.y, rx: t.w * 0.43, ry: t.d * 0.5, transform: `rotate(${t.turn} ${t.x} ${t.y})`, fill: teeth.includes(t.n) ? '#0c7a63' : '#fff', stroke: teeth.includes(t.n) ? '#0c7a63' : '#b98a96', 'stroke-width': 1.3 })))
}
const clinic = () => document.querySelector('[data-name]').textContent
const toothList = (teeth) => teeth.map((n) => `${n}, ${nameOf(n).toLowerCase()}`).join('; ')
function text(msg, wait = 0) {
  setTimeout(() => {
    const m = el('p', msg, 'text')
    $('texts').append(m)
    $('texts').scrollTop = 1e6
    if (!calm) {
      m.animate([{ transform: 'translateY(26px) scale(.9)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2,1.3,.4,1)' })
      document.querySelector('.phone').animate([0, -3, 3, -2, 2, 0].map((x) => ({ transform: `translateX(${x}px)` })), 260)
    }
  }, calm ? 0 : wait)
}
function sendRequest() {
  const when = `${longDay(val('day'))}, ${val('time')}`
  visit = { id: ++count, who: answer('who'), why: val('why'), when, time: val('time'), teeth: [...marked], stage: 0, sent: new Set() }
  swap(() => {
    $('form').hidden = true
    $('phone-side').hidden = false
    document.querySelector('.visit').classList.add('done')
    $('texts').replaceChildren()
    $('phone-date').textContent = 'Today'
    $('desk-note').textContent = `You’re the front desk now. Confirm ${visit.who}’s visit and watch the phone.`
    drawInbox()
  })
  const later = calm ? 0 : 420
  setTimeout(() => {
    $('visit').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' })
    $('phone-h').focus({ preventScroll: true })
  }, later)
  text(`Hi ${visit.who}, we got your request for ${when}. We’ll text you once it’s confirmed.`, 900)
}
const DESK = [
  ['remind', 'Send the day-before reminder', 'Reminder sent', () => `Reminder from ${clinic()}: your visit is tomorrow at ${visit.time}. Reply YES if you’re coming.`],
  ['late', 'Say we’re running 30 minutes late', 'Delay message sent', () => `Hi ${visit.who}, we’re running about 30 minutes late today. Please come at ${plus30(visit.time)} instead. Sorry for the wait.`],
  ['after', 'Follow up after the visit', 'Follow-up sent', () => `Hi ${visit.who}, thank you for coming in. If anything worries you, call us and a dentist will talk to you.`],
]
const plus30 = (t) => {
  let [, h, m, ap] = t.match(/(\d+):(\d+) (..)/)
  let mins = (+h % 12) * 60 + +m + (ap === 'PM' ? 720 : 0) + 30
  return `${((((mins / 60) | 0) + 11) % 12) + 1}:${String(mins % 60).padStart(2, '0')} ${mins >= 720 ? 'PM' : 'AM'}`
}
const row = (k, v) => [el('dt', k), el('dd', v || '', v ? '' : 'empty')]
function slip(title, rows, teeth, cls = '') {
  const s = el('article', '', `slip ${cls}`)
  const dl = el('dl')
  for (const [k, v] of rows) dl.append(...row(k, v))
  s.append(el('h3', title), dl)
  if (teeth) s.append(miniChart(teeth))
  return s
}
let seen = {}
function drawInbox(fresh) {
  const out = []
  if (visit) {
    const s = slip(`Visit request from ${visit.who}`, [['For', visit.why], ['When', visit.when], ['Teeth', visit.teeth.length ? toothList(visit.teeth) : 'None marked']], visit.teeth, `main ${visit.stage ? 'ok' : ''}`)
    const acts = el('div', '', 'acts')
    if (!visit.stage) {
      const b = el('button', 'Confirm this visit', 'btn')
      b.type = 'button'
      b.onclick = () => {
        visit.stage = 1
        $('desk-note').textContent = 'Now try the messages your staff would otherwise type by hand.'
        drawInbox()
        const st = document.querySelector('.stamp')
        if (!calm) st.animate([{ transform: 'rotate(-9deg) scale(2.6)', opacity: 0 }, { transform: 'rotate(-9deg) scale(.94)', opacity: 1, offset: 0.7 }, { transform: 'rotate(-9deg)' }], { duration: 360, easing: 'ease-in' })
        document.querySelector('.acts button').focus({ preventScroll: true })
        if (innerWidth <= 820) $('visit').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' })
        text(`You’re confirmed, ${visit.who}. See you ${visit.when} at ${clinic()}.`, 420)
      }
      acts.append(b)
    } else {
      s.append(el('p', 'Confirmed', 'stamp'))
      for (const [k, label, sent, msg] of DESK) {
        const done = visit.sent.has(k)
        const b = el('button', done ? sent : label, 'act')
        b.type = 'button'
        b.setAttribute('aria-disabled', done)
        b.onclick = () => {
          if (visit.sent.has(k)) return
          visit.sent.add(k)
          b.setAttribute('aria-disabled', true)
          b.textContent = sent
          text(msg(), 160)
        }
        acts.append(b)
      }
    }
    s.append(acts)
    out.push(s)
  } else {
    const d = val('day')
    const now = { For: val('why'), When: d === undefined ? '' : longDay(d) + (val('time') ? `, ${val('time')}` : ''), Teeth: marked.size ? toothList([...marked]) : '' }
    const who = answer('who')
    const s = slip(who ? `Visit request from ${who}` : 'New visit request', Object.entries(now), [...marked], 'main draft')
    s.querySelectorAll('dd').forEach((e, i) => {
      const k = Object.keys(now)[i]
      if (now[k] && now[k] !== seen[k] && !calm) e.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 520, easing: 'ease-out' })
    })
    seen = now
    out.push(s)
  }
  for (const c of inbox) {
    const s = slip(c.title, c.rows, null, `ask-slip${c.done ? ' ok' : ''}${c.id === fresh ? ' new' : ''}`)
    if (c.done) s.append(el('p', 'Handled by staff', 'state'))
    else {
      const b = el('button', 'Mark as handled', 'act')
      b.type = 'button'
      b.onclick = () => { c.done = true; drawInbox() }
      s.append(b)
    }
    out.push(s)
  }
  $('inbox').replaceChildren(...out)
}
const file = (s) => { inbox.unshift({ id: ++count, ...s }); drawInbox(count) }
$('again').onclick = () => {
  swap(() => {
    visit = null
    seen = {}
    marked.clear()
    $('form').reset()
    drawTimes()
    $('care').hidden = true
    $('form').hidden = false
    $('phone-side').hidden = true
    document.querySelector('.visit').classList.remove('done')
    $('desk-note').textContent = 'The slip fills in as the patient answers. Patients never see this side.'
    show(0, false)
    drawMarks()
  })
}

/* Price estimator */
const PRICES = [
  ['Cleaning', '₱1,000 to ₱1,800', 'Heavy tartar takes longer. We check first and tell you which one you need.'],
  ['Filling', '₱1,000 to ₱2,500', 'That’s for each tooth. A cavity that covers more sides of the tooth costs more.'],
  ['Extraction', '₱1,200 to ₱3,000', 'A loose tooth is quick. Wisdom teeth are quoted after an X-ray.'],
  ['Braces consultation', '₱500', 'Covers the check and a written plan with the full cost.'],
]
const ASK = {
  Cleaning: { q: 'When was your last cleaning?', o: [['Within a year', 1000, 1300, 'Light tartar usually takes one short visit.'], ['Longer ago', 1300, 1800, 'More tartar takes longer, and may need a second visit.']] },
  Filling: { q: 'How big does the hole look?', each: true, o: [['A small spot', 1000, 1500, 'One side of the tooth needs filling.'], ['Two sides', 1500, 2000, 'Two sides need more material and more time.'], ['Most of the tooth', 2000, 2500, 'A large filling rebuilds more of the tooth. The dentist may suggest a crown instead.']] },
  Extraction: { q: 'Which is closest?', each: true, o: [['It’s loose', 1200, 1800, 'A loose tooth comes out quickly.'], ['It’s firm', 1800, 3000, 'A firm tooth takes more time and care.'], ['Wisdom tooth', 0, 0, 'Its position decides the price, so the dentist quotes it after an X-ray.']] },
  Braces: { q: '', o: [['', 500, 500, 'Covers the check and a written plan with the full cost. You decide after you’ve read it.']] },
}
const deal = { t: 'Filling', o: 0, n: 1, own: false }
const shown = { lo: 0, hi: 0 }
let tween = 0
const peso = (n) => `₱${Math.round(n).toLocaleString('en-US')}`
$('treat').append(...Object.keys(ASK).map((k) => { const l = option('treat', k, false, k === 'Braces' ? 'Braces check' : k); l.firstChild.checked = k === deal.t; return l }))
$('treat').addEventListener('change', (e) => { deal.t = e.target.value; deal.o = 0; drawAsks(); drawPrice() })
function drawAsks() {
  const a = ASK[deal.t]
  const out = []
  if (a.q) {
    const f = el('fieldset')
    const o = el('div', '', 'opts')
    o.append(...a.o.map((x, i) => { const l = option('size', i, false, x[0]); l.firstChild.checked = i === deal.o; return l }))
    o.addEventListener('change', (e) => { deal.o = +e.target.value; drawPrice() })
    f.append(el('legend', a.q), o)
    out.push(f)
  }
  if (a.each) {
    const f = el('div', '', 'count')
    const less = el('button', '−')
    const more = el('button', '+')
    less.type = more.type = 'button'
    less.setAttribute('aria-label', 'One tooth fewer')
    more.setAttribute('aria-label', 'One tooth more')
    const bump = (d) => () => { deal.n = Math.min(8, Math.max(1, deal.n + d)); deal.own = true; drawPrice() }
    less.onclick = bump(-1)
    more.onclick = bump(1)
    const o = el('output')
    o.id = 'teeth-n'
    f.append(less, o, more)
    out.push(f)
  }
  $('asks').replaceChildren(...out)
  if (!calm) out.forEach((x, i) => x.animate([{ transform: 'translateX(36px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 360, delay: i * 60, fill: 'backwards', easing: 'cubic-bezier(.2,.9,.25,1)' }))
}
function drawPrice() {
  const a = ASK[deal.t]
  if (!deal.own && marked.size) deal.n = Math.min(8, marked.size)
  const n = a.each ? deal.n : 1
  const [, lo, hi, why] = a.o[deal.o]
  if ($('teeth-n')) $('teeth-n').textContent = `${n} ${n === 1 ? 'tooth' : 'teeth'}`
  $('because').textContent = why
  cancelAnimationFrame(tween)
  const put = (l, h) => ($('sum').textContent = l === h ? peso(l) : `${peso(l)} to ${peso(h)}`)
  if (!lo) { shown.lo = shown.hi = 0; return ($('sum').textContent = 'After an X-ray') }
  const from = { ...shown }
  const to = { lo: lo * n, hi: hi * n }
  Object.assign(shown, to)
  if (calm || (from.lo === to.lo && from.hi === to.hi)) return put(to.lo, to.hi)
  $('sum').setAttribute('aria-busy', true)
  const t0 = performance.now()
  const go = (t) => {
    const p = ease(Math.min(1, Math.max(0, (t - t0) / 480)))
    if (p >= 1) { put(to.lo, to.hi); return $('sum').setAttribute('aria-busy', false) }
    const l = Math.round((from.lo + (to.lo - from.lo) * p) / 10) * 10
    const h = Math.round((from.hi + (to.hi - from.hi) * p) / 10) * 10
    $('sum').textContent = to.lo === to.hi ? peso(l) : `${peso(l)} to ${peso(h)}`
    tween = requestAnimationFrame(go)
  }
  tween = requestAnimationFrame(go)
}
$('use').onclick = () => {
  if (visit) $('again').onclick()
  const want = { Cleaning: 'Checkup and cleaning' }[deal.t] || deal.t
  setTimeout(() => {
    $('form').querySelector(`[name=why][value="${want}"]`).checked = true
    $('care').hidden = true
    $('e-why').textContent = ''
    drawInbox()
    show(1)
    $('visit').scrollIntoView()
  }, visit === null ? 0 : 60)
}

/* Make it yours: a name and a set of colors, kept in the link so it can be shared. */
const LOOKS = { gum: ['Gum', '#ffb9c1', '#7d1231'], mint: ['Mint', '#a5ead3', '#0b5a4a'], calamansi: ['Calamansi', '#dbec74', '#2f5713'], ube: ['Ube', '#cfbcf6', '#43208a'] }
const mine = { name: '', look: 'gum' }
const clean = (s) => s.replace(/[<>{}]/g, '').replace(/\s+/g, ' ').trim().slice(0, 36)
function applyName() {
  document.querySelectorAll('[data-name]').forEach((e) => (e.textContent = mine.name || 'Kanto Dental'))
  $('notice').textContent = mine.name ? `A sample by JP Betis, not the real website of ${mine.name}.` : 'This is a sample website for a made-up clinic.'
  document.title = mine.name ? `Sample website for ${mine.name}, by JP Betis` : 'Kanto Dental, a sample clinic website by JP Betis'
}
function applyLook(look, from) {
  mine.look = look
  const go = () => (document.documentElement.dataset.look = look)
  if (!from || calm || !document.startViewTransition) return go()
  const r = from.getBoundingClientRect()
  const x = r.left + r.width / 2
  const y = r.top + r.height / 2
  document.documentElement.classList.add('recolor')
  const v = document.startViewTransition(go)
  v.ready.then(() => document.documentElement.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${Math.hypot(innerWidth, innerHeight)}px at ${x}px ${y}px)`] }, { duration: 700, easing: 'cubic-bezier(.6,0,.2,1)', pseudoElement: '::view-transition-new(root)' }), () => {})
  v.finished.finally(() => document.documentElement.classList.remove('recolor'))
}
const link = () => {
  const q = new URLSearchParams()
  if (mine.name) q.set('clinic', mine.name)
  if (mine.look !== 'gum') q.set('look', mine.look)
  return `${location.origin}${location.pathname}${q.size ? `?${q}` : ''}`
}
{
  const q = new URLSearchParams(location.search)
  mine.name = clean(q.get('clinic') || '')
  if (Object.hasOwn(LOOKS, q.get('look'))) mine.look = q.get('look')
  if (mine.name) document.head.append(Object.assign(document.createElement('meta'), { name: 'robots', content: 'noindex' }))
  $('cname').value = mine.name
  applyName()
  applyLook(mine.look)
}
$('looks').append(...Object.entries(LOOKS).map(([k, [n, bg, deep]]) => {
  const sw = el('i')
  sw.style.background = `linear-gradient(90deg,${bg} 50%,${deep} 50%)`
  const l = option('look', k, false, sw, n)
  l.firstChild.checked = k === mine.look
  return l
}))
$('looks').addEventListener('change', (e) => { applyLook(e.target.value, e.target.parentElement); $('shared').textContent = '' })
$('cname').addEventListener('input', () => { mine.name = clean($('cname').value); applyName(); $('shared').textContent = '' })
$('seeit').onclick = () => scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' })
$('share').onclick = async () => {
  try { await navigator.clipboard.writeText(link()); $('shared').textContent = 'Copied. Anyone who opens the link sees this name and these colors.' }
  catch { $('shared').textContent = link() }
}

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
let typing = 0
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
const send = (t) => {
  t = t.trim()
  if (!t || typing) return
  talk.push(['me', t])
  if (calm || URGENT.test(t.replace(/’/g, "'"))) { reply(t); return drawTalk() }
  drawTalk()
  const dots = el('div', '', 'm dots')
  dots.append(el('i'), el('i'), el('i'))
  $('log').append(dots)
  $('log').scrollTop = 1e6
  typing = setTimeout(() => { typing = 0; reply(t); drawTalk(); if (!calm) $('log').lastChild.animate([{ transform: 'translateY(14px)', opacity: 0 }, { transform: 'none', opacity: 1 }], 220) }, 620)
}
$('quick').append(...MENU.map((q) => { const b = el('button', q); b.type = 'button'; b.onclick = () => send(q); return b }))
$('say').onsubmit = (e) => { e.preventDefault(); send($('msg').value); $('msg').value = '' }
$('ask').onclick = () => { $('chat').showModal(); drawTalk() }
$('shut').onclick = () => $('chat').close()
$('chat').addEventListener('click', (e) => { if (e.target === $('chat')) $('chat').close() })
show(0, false)
drawAsks()
drawMarks()
