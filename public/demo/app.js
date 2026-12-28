import { TRADES } from './trades.js?v=1'
const T = TRADES[document.body.dataset.trade], $ = (s) => document.querySelector(s)
const el = (t, p = {}, ...kids) => { const e = Object.assign(document.createElement(t), p); e.append(...kids); return e }
// ?for= only changes the name shown. The trade comes from the page's own address, so a link can't open the wrong trade.
const given = (new URLSearchParams(location.search).get('for') || '').replace(/[<>{}]/g, '').replace(/\s+/g, ' ').trim().slice(0, 48)
const biz = given || T.name
$('#biz').textContent = biz
if (given) { document.title = `${biz}: a sample by JP Betis`; $('#note').textContent = `A sample JP Betis made for ${biz}. It isn’t their website, and nothing you enter is sent.` }
const peso = (n) => n ? '₱' + n.toLocaleString('en-US') : 'Free'
const day = (d) => { const x = new Date(); x.setDate(x.getDate() + d); return x.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) }
const SLOTS = [`${day(1)}, 9 AM`, `${day(1)}, 2 PM`, `${day(2)}, 10 AM`, `${day(3)}, 4 PM`]
const form = $('#form'), done = $('#done'), chat = $('#chat'), board = $('#board'), work = $('.work')
const radio = (name, i, body, on) => el('label', {}, el('input', { type: 'radio', name, value: i, checked: on }), body)
T.services.forEach(([n, p, info], i) => $('#svc').append(radio('s', i, el('span', { className: 'c' }, el('b', { textContent: n }), el('i', { textContent: p ? 'from ' + peso(p) : 'Free' }), el('small', { textContent: info })), !i)))
T.opts.forEach((o, i) => $('#opts').append(radio('o', i, el('span', { textContent: o }), !i)))
SLOTS.forEach((o, i) => $('#slots').append(radio('t', i, el('span', { textContent: o }), !i)))
$('#ask').textContent = T.ask; if (T.who) $('#wholabel').textContent = T.who
const pick = () => { const f = new FormData(form); return { s: T.services[f.get('s')], o: +f.get('o'), t: SLOTS[f.get('t')], n: f.get('n').trim() } }
const price = (p) => T.times ? p.s[1] * T.times[p.o] : p.s[1]
const sum = () => { $('#sum').textContent = (T.times ? 'about ' : price(pick()) ? 'from ' : '') + peso(price(pick())) }
form.addEventListener('input', sum); sum()
let mine = null
const fill = (m) => m.replaceAll('{t}', mine.t).replaceAll('{n}', mine.n).replaceAll('{s}', mine.s[0].toLowerCase().replace('cctv', 'CCTV'))
const say = (m, me) => chat.append(el('li', { className: me ? 'me' : '', textContent: m }))
const PAST = { Confirm: 'Confirmed', Remind: 'Reminded', 'Offer a visit': 'Visit offered', 'Send directions': 'Directions sent', 'Send proof': 'Proof sent' }
const names = ['New', ...T.steps.map((s) => s[0])]
const view = (v) => { work.dataset.view = v; document.querySelectorAll('.tabs button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === v)) }
document.querySelectorAll('.tabs button').forEach((b) => b.onclick = () => view(b.dataset.v))
const jobs = T.jobs.map(([n, s, step]) => ({ n, s, step, t: 'Today' }))
function draw(focus) {
  board.replaceChildren(...jobs.map((j) => {
    const acts = el('div', { className: 'acts' }), next = T.steps[j.step]
    const act = (label, main, fn) => acts.append(el('button', { type: 'button', textContent: label, className: main ? 'main' : '', onclick: () => { fn(); draw(true) } }))
    if (next) act(next[0], true, () => { j.step++; if (j.mine) { say(fill(next[1])); $('#told').textContent = `Sent to ${j.n}: ${fill(next[1])}` } })
    if (j.mine && next && j.step && !j.late) act('Tell them about a delay', false, () => { j.late = true; say(fill(T.late)); $('#told').textContent = `Sent to ${j.n}: ${fill(T.late)}` })
    if (j.mine && !next && !j.after) act(T.after[0], true, () => { j.after = true; say(fill(T.after[1])); $('#told').textContent = `Sent to ${j.n}: ${fill(T.after[1])}` })
    const a = el('article', { className: 'job' + (j.mine ? ' new' : '') }, el('header', {}, el('h3', { textContent: j.n }), el('em', { textContent: j.step ? (j.step === T.steps.length ? 'Finished' : PAST[names[j.step]] || names[j.step]) : 'New' })),
      el('p', { textContent: [j.s, j.o, j.t].filter(Boolean).join(', ') }), el('div', { className: 'bar', ariaHidden: 'true' }, ...names.map((_, i) => el('i', { className: i <= j.step ? 'on' : '' }))), acts)
    return a
  }))
  if (focus) board.querySelector('.new .acts button')?.focus({ preventScroll: true })
}
draw()
form.addEventListener('submit', (e) => {
  e.preventDefault(); const p = pick()
  if (!p.n) { $('#err').textContent = 'Type any name to try it.'; $('#n').focus(); return }
  $('#err').textContent = ''; mine = p; jobs.unshift({ n: p.n, s: p.s[0], o: T.opts[p.o], t: p.t, step: 0, mine: true })
  say(`Hi, I’d like to book: ${p.s[0]}. ${T.opts[p.o]}. ${p.t}, please.`, true); say(`Thanks, ${p.n}! We got your request and will confirm soon.`)
  $('#told').textContent = 'A new request just came in.'; form.hidden = true; done.hidden = false; draw(); done.focus()
})
$('#see').onclick = () => { view('team'); $('.team').scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }) }
$('#again').onclick = () => { jobs.splice(jobs.findIndex((j) => j.mine), 1); mine = null; chat.replaceChildren(); $('#told').textContent = ''; form.reset(); sum(); done.hidden = true; form.hidden = false; view('customer'); draw() }
