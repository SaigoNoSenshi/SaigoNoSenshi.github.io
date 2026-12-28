// The parts every sample shares: the name in the link, the request, the messages and the desk.
// Everything you see and touch at the top of a page lives in /demo/scenes/<trade>.js.
export function run(T) {
  const $ = (s) => document.querySelector(s)
  const el = (t, p = {}, ...kids) => { const e = Object.assign(document.createElement(t), p); e.append(...kids); return e }
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches
  // ?for= only changes the name shown. The trade comes from the page's own address, so a link can't open the wrong trade.
  const given = (new URLSearchParams(location.search).get('for') || '').replace(/[<>{}]/g, '').replace(/\s+/g, ' ').trim().slice(0, 48)
  const biz = given || T.name
  $('#biz').textContent = biz
  if (given) { document.title = `${biz}: a sample by JP Betis`; $('#note').textContent = `A sample JP Betis made for ${biz}. It isn’t their website, and nothing you enter is sent.`; $('#yours').textContent = `Want this for ${biz}?` }
  const peso = (n) => '₱' + Math.round(n).toLocaleString('en-US')
  const day = (d) => { const x = new Date(); x.setDate(x.getDate() + d); return x.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) }
  const SLOTS = T.slots ? T.slots(day) : [`${day(1)}, 9 AM`, `${day(1)}, 2 PM`, `${day(2)}, 10 AM`, `${day(3)}, 4 PM`]
  let now = { title: '', rows: [] }, sent = null, step = 0, late = false, after = false
  const form = $('#form'), who = $('#n')
  const swap = (node, text, cls = 'roll') => { if (node.dataset.v === text) return; node.dataset.v = text; node.replaceChildren(el('span', { className: cls, textContent: text })) }
  const c = {
    stage: $('#stage'), ctl: $('#ctl'), peso, day, el, calm,
    svg: (inner, box = '0 0 800 640', label = '') => { c.stage.innerHTML = `<svg viewBox="${box}" role="group" aria-label="${label}">${inner}</svg>`; return c.stage.firstChild },
    q: (s) => c.stage.querySelector(s), all: (s) => [...c.stage.querySelectorAll(s)],
    // Makes drawn shapes work with a mouse, a finger and the keyboard.
    tap: (fn, sel = '[data-k]') => c.all(sel).forEach((g) => {
      g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0')
      g.addEventListener('click', () => fn(g.dataset.k, g)); g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(g.dataset.k, g) } })
    }),
    press: (k) => c.all('[data-k]').forEach((g) => { const on = Array.isArray(k) ? k.includes(g.dataset.k) : g.dataset.k === k; g.setAttribute('aria-pressed', on); g.classList.toggle('on', on) }),
    chips: (label, list, fn, on = 0) => { const box = el('div', { className: 'chips' }); box.setAttribute('role', 'group'); box.setAttribute('aria-label', label); const bs = list.map((t, i) => el('button', { type: 'button', textContent: t, onclick: () => { bs.forEach((b, j) => b.setAttribute('aria-pressed', i === j)); fn(i) } })); bs.forEach((b, i) => b.setAttribute('aria-pressed', i === on)); box.append(...bs); c.ctl.append(box); return bs },
    range: (label, min, max, val, say, fn) => { const o = el('output'), r = el('input', { type: 'range', min, max, value: val, id: 'r' + c.ctl.children.length }), l = el('label', { htmlFor: r.id }, label, o); const go = () => { o.textContent = say(+r.value); r.setAttribute('aria-valuetext', say(+r.value)); fn(+r.value) }; r.addEventListener('input', go); c.ctl.append(el('div', { className: 'range' }, l, r)); go(); return r },
    replay: (n, cls) => { n.classList.remove(cls); void n.getBoundingClientRect(); n.classList.add(cls) },
    set: (v) => {
      now = v; swap($('#what'), v.title); swap($('#cost'), v.cost ?? (v.price == null ? '' : v.price ? `${v.pre ?? 'from '}${peso(v.price)}` : 'Free')); $('#more').textContent = v.info || ''
      if (!sent) draft()
    },
  }
  const time = () => SLOTS[new FormData(form).get('t') || 0]
  const rows = (list) => $('#rows').replaceChildren(...list.filter((r) => r[1]).flatMap(([k, v]) => [el('dt', { textContent: k }), el('dd', { textContent: v })]))
  const facts = () => [[T.whatLabel || 'Needs', now.title], ...(now.rows || []), ['When', time()], ['Price', $('#cost').textContent]]
  function draft() { $('#tkname').textContent = who.value.trim() || 'New request'; $('#tkstate').textContent = 'Being filled in'; rows(facts()) }
  SLOTS.forEach((o, i) => { const r = el('input', { type: 'radio', name: 't', value: i, checked: !i }); $('#slots').append(el('label', {}, r, el('span', { textContent: o }))) })
  form.addEventListener('input', () => { if (who.value) $('#err').textContent = ''; draft() })
  const fill = (m) => m.replaceAll('{t}', sent.t).replaceAll('{n}', sent.n).replaceAll('{s}', sent.s)
  const say = (m, me) => $('#chat').append(el('li', { className: me ? 'me' : '', textContent: m }))
  const tell = (m) => { say(m); const s = $('#told'); s.innerHTML = '<svg viewBox="0 0 26 26" aria-hidden="true"><path d="M4 14l6 6L22 6"/></svg>'; s.append(`Sent to ${sent.n}: ${m}`) }
  const mk = el('li', { ariaHidden: 'true' }); mk.style.cssText = 'position:absolute;inset:0;border:0;padding:0;pointer-events:none'; mk.innerHTML = `<svg class="mk" viewBox="0 0 120 120">${T.mark}</svg>`
  const track = () => { mk.firstChild.style.left = `calc(${step} * (100% + 6px) / ${T.steps.length + 1} + 4px)`; $('#track').replaceChildren(mk, ...['Received', ...T.steps.map((s) => s[2] || s[0])].map((n, i) => el('li', { className: i <= step ? 'on' : '', textContent: n }))) }
  function desk(focus) {
    const box = $('#acts'); box.replaceChildren(); track(); const next = T.steps[step]
    $('#tkstate').textContent = step ? T.steps[step - 1][2] || T.steps[step - 1][0] : 'Just came in'
    const add = (label, cls, fn, hold) => {
      const b = el('button', { type: 'button', className: 'btn ' + cls }, ...(hold ? [el('i')] : []), el('span', { textContent: label }))
      if (hold && !calm) { // Press and hold, so nobody confirms a booking by accident. Keyboard and screen readers confirm with one press.
        let t; const off = () => { clearTimeout(t); b.classList.remove('on') }
        b.onpointerdown = () => { b.classList.add('on'); t = setTimeout(() => { off(); fn() }, 700) }; b.onpointerup = b.onpointerleave = b.onpointercancel = off; b.oncontextmenu = (e) => e.preventDefault()
        b.onclick = (e) => { if (!e.detail) fn() }
      } else b.onclick = fn
      box.append(b)
    }
    if (next) add(step ? next[0] : `Hold: ${next[0].toLowerCase()}`, step ? '' : 'hold', () => { step++; tell(fill(next[1])); T.onstep?.(step, c); desk(true) }, !step)
    if (next && step && !late) add('Running late', 'line', () => { late = true; tell(fill(T.late)); desk(true) })
    if (!next && !after) add(T.after[0], '', () => { after = true; tell(fill(T.after[1])); desk(true) })
    if (focus) (box.querySelector('button') || $('#told')).focus({ preventScroll: true })
  }
  form.addEventListener('submit', (e) => {
    e.preventDefault(); const n = who.value.trim(), b = $('#send')
    if (!n) { $('#err').textContent = 'Type any name to try it.'; c.replay(who, 'shake'); who.focus(); return }
    if (b.classList.contains('go')) return
    b.classList.add('go'); b.querySelector('span').textContent = 'Sending'
    setTimeout(() => {
      const f = facts(); sent = { n, t: time(), s: now.short || now.title.toLowerCase() }; step = 0; late = after = false
      form.hidden = true; $('#done').hidden = false; $('#chat').replaceChildren(); $('#tkname').textContent = n; rows(f)
      say(`Hi, I’d like to ask about ${now.ask || now.title.toLowerCase()}. ${T.plain ? sent.t + ', please.' : `Is ${sent.t} okay?`}`, true); setTimeout(() => say(`Thanks, ${n}! We got your request and will confirm soon.`), calm ? 0 : 450)
      $('#told').textContent = ''; $('#crewsub').textContent = T.crewsub || 'It arrived with everything filled in. Answer it and watch the customer’s messages.'
      desk(); $('#done').focus({ preventScroll: true }); b.classList.remove('go'); b.querySelector('span').textContent = T.send || 'Send request'
      if (innerWidth < 861) $('#crew').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' })
    }, calm ? 0 : 800)
  })
  $('#again').onclick = () => { sent = null; $('#done').hidden = true; form.hidden = false; form.reset(); $('#acts').replaceChildren(); $('#track').replaceChildren(); $('#told').textContent = ''; T.onstep?.(0, c); draft(); $('#top').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }) }
  T.mount(c); draft()
}
