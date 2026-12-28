// Writes one page per trade from public/demo/scenes/. Run: node scripts/demos.mjs
import { mkdirSync, writeFileSync } from 'node:fs'
const V = 6
const ORDER = ['plumbing', 'aircon', 'pest', 'repairs', 'auto', 'cleaning', 'skin', 'vet', 'therapy', 'laundry', 'venue', 'catering', 'gym', 'salon', 'resort', 'school', 'printing', 'photo']
const T = {}
for (const s of ORDER) try { T[s] = (await import(`../public/demo/scenes/${s}.js`)).default } catch (e) { console.log('skipped', s, e.message) }
const cap = (s) => s[0].toUpperCase() + s.slice(1)
const head = (title, desc, url, color, og, extra = '') => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="${color}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website">
<meta property="og:url" content="https://saigonosenshi.github.io/demo/${url}">
<meta property="og:image" content="https://saigonosenshi.github.io${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg">
<link rel="stylesheet" href="/demo/core.css?v=${V}">
${extra}</head>
`
const face = (f) => `@font-face{font-family:${f};src:url(/demo/fonts/${f}.woff2) format("woff2");font-weight:100 900;font-display:swap}`
for (const [slug, t] of Object.entries(T)) {
  mkdirSync(`public/demo/${slug}`, { recursive: true })
  const vars = Object.entries(t.vars).map(([k, v]) => `--${k}:${v}`).join(';')
  const style = `<link rel="preload" href="/demo/fonts/${t.face}.woff2" as="font" type="font/woff2" crossorigin>\n<style>${face(t.face)}:root{--face:${t.face};--fw:${t.fw};--fs:${t.fs};--mk1:${t.mk?.[0] || t.vars.pop};--mk2:${t.mk?.[1] || '#1b1b1b'};${vars}}${t.css}</style>\n`
  writeFileSync(`public/demo/${slug}/index.html`, head(`A working sample for ${t.owner}, by JP Betis`, `${t.head}. ${t.lead}`.replace('?.', '?'), slug + '/', t.vars.bg, `/demo/${slug}/og.png?v=${V}`, style) + `<body data-trade="${slug}">
<p class="note" id="note">A sample by JP Betis for ${t.owner}. The business is made up, and nothing you enter is sent.</p>
<header class="bar" id="top"><span class="biz" id="biz">${t.name}</span><a class="btn" href="#request">${t.cta}</a></header>
<main>
<section class="hero ${t.layout}" aria-labelledby="h1"><div class="say"><h1 id="h1">${t.head}</h1><p class="lead">${t.lead}</p><div class="ctl" id="ctl"></div><p class="pick" aria-live="polite"><b id="what"></b><span class="p" id="cost"></span><small id="more"></small></p></div><div class="stage" id="stage"></div></section>
<section class="flow${t.flip ? ' flip' : ''}" id="request">
<div class="cust"><form id="form" novalidate><h2>${t.formh}</h2><fieldset><legend>${t.slotLabel || 'Pick a time'}</legend><div class="chips" id="slots"></div></fieldset><label class="lab" for="n">${t.who || 'Your name'}</label><input type="text" id="n" maxlength="30" autocomplete="off" aria-describedby="err"><p class="err" id="err" role="alert"></p><button class="btn send" id="send"><i></i><span>${t.send || 'Send request'}</span></button></form>
<div class="done" id="done" tabindex="-1" hidden><h2>On the customer’s phone</h2><ul class="thread" id="chat" aria-live="polite"></ul><button type="button" class="btn line" id="again">Start over</button></div></div>
<div class="crew" id="crew"><h2>${t.crewh}</h2><p class="sub" id="crewsub">The ${t.job.toLowerCase()} fills in while the customer is still choosing.</p>
<article class="tk ${t.ticket}"><header><h3 id="tkname"></h3><em id="tkstate"></em></header><dl id="rows"></dl><ol class="track" id="track"></ol><div class="acts" id="acts"></div></article>
<p class="told" id="told" role="status"></p><ul class="rest" aria-label="Other jobs today">${t.rest.map(([a, b]) => `<li><span>${a}</span><span>${b}</span></li>`).join('')}</ul></div>
</section>
<section class="mine"><h2 id="yours">Want one for your business?</h2><p>This one uses made-up prices. I’m JP Betis, a Manager of AI and Data Architecture based in Las Piñas. I can make a free one-page version with your real services, prices and photos, so you can decide from something real.</p><div class="links"><a class="btn" href="mailto:jpaulbetis@gmail.com?subject=A%20sample%20for%20my%20business">Email me about yours</a><a class="btn line" href="/">See my other work</a></div></section>
</main>
<script type="module">import T from '/demo/scenes/${slug}.js?v=${V}';import{run}from'/demo/core.js?v=${V}';run(T)</script>
</body></html>
`)
}
const L = [...Object.entries(T).map(([s, t]) => [`/demo/${s}/`, `/demo/${s}/thumb.webp`, cap(t.owner), t.vars]), ['/clinic/', '/demo/clinic.webp', 'Dental clinics', { bg: '#ffb9c1', ink: '#3a0a1a' }]]
writeFileSync('public/demo/index.html', head('Working samples for local businesses, by JP Betis', 'Pick your trade, play with it as a customer, then answer it as the shop.', '', '#ffffff', '/og.png', `<style>${face('bricolage-grotesque')}:root{--face:bricolage-grotesque;--fw:800;--fs:1;--bg:#fff;--ink:#111;--pop:#111;--popink:#fff;--r:8px}.top{padding:clamp(28px,6vw,80px) var(--pad) clamp(20px,3vw,40px)}.top h1{max-width:12em}.all{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr));gap:0}.all a{display:block;background:var(--b);color:var(--i);text-decoration:none;font-weight:700;font-size:21px}.all img{display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;transition:transform .5s var(--e)}.all span{display:block;padding:14px var(--pad) 22px 20px;position:relative;background:var(--b)}.all div{overflow:hidden}.all a:hover img{transform:scale(1.04)}</style>\n`) + `<body>
<header class="top"><h1>Every trade works differently, so every sample does too</h1><p class="lead">Play with one as a customer, then answer it as the shop. The businesses and prices are made up.</p></header>
<main class="all">${L.map(([u, img, n, v]) => `<a href="${u}" style="--b:${v.bg};--i:${v.ink}"><div><img src="${img}?v=${V}" alt="" width="720" height="480" loading="lazy"></div><span>${n}</span></a>`).join('')}</main>
<section class="mine"><h2>Don’t see your trade?</h2><p>Tell me what you do and I’ll make a sample for it.</p><div class="links"><a class="btn" href="mailto:jpaulbetis@gmail.com">Email JP Betis</a><a class="btn line" href="/">See my portfolio</a></div></section>
</body></html>
`)
console.log(Object.keys(T).length, 'trade pages')
