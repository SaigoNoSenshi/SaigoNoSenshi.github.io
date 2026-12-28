// Writes one page per trade from public/demo/trades.js. Run: node scripts/demos.mjs
import { mkdirSync, writeFileSync } from 'node:fs'
import { TRADES } from '../public/demo/trades.js'
const head = (title, desc, url, a, og = '/og.png') => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="${a}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website">
<meta property="og:url" content="https://saigonosenshi.github.io/demo/${url}">
<meta property="og:image" content="https://saigonosenshi.github.io${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg">
<link rel="stylesheet" href="/demo/style.css?v=1">
</head>
`
const art = (t) => `<svg class="art" viewBox="0 0 120 120" aria-hidden="true">${t.art}</svg>`
for (const [slug, t] of Object.entries(TRADES)) {
  mkdirSync(`public/demo/${slug}`, { recursive: true })
  writeFileSync(`public/demo/${slug}/index.html`, head(`A working sample for ${t.owner}, by JP Betis`, `Send a request as a customer, then answer it as the ${t.team.toLowerCase()}.`, slug + '/', t.c[0], `/demo/${slug}/og.png`) + `<body data-trade="${slug}" style="--a:${t.c[0]};--b:${t.c[1]}">
<p class="note" id="note">A sample by JP Betis for ${t.owner}. The business is made up, and nothing you enter is sent.</p>
<header class="top"><div><p class="biz" id="biz">${t.name}</p><h1>${t.head}</h1><p class="how">Send a request like a customer would, then answer it from the ${t.team.toLowerCase()} side. All prices are samples.</p></div>${art(t)}</header>
<div class="tabs" aria-label="Side to show"><button type="button" data-v="customer" aria-pressed="true">Customer</button><button type="button" data-v="team" aria-pressed="false">${t.team}</button></div>
<main class="work" data-view="customer">
<section class="panel customer" aria-labelledby="ch"><h2 id="ch">What your customer sees</h2>
<form id="form" novalidate>
<fieldset><legend>What do you need?</legend><div class="svc" id="svc"></div></fieldset>
<fieldset><legend id="ask"></legend><div class="chips" id="opts"></div></fieldset>
<fieldset><legend>When?</legend><div class="chips" id="slots"></div></fieldset>
<fieldset><legend><label for="n" id="wholabel">Your name</label></legend><input type="text" id="n" name="n" maxlength="30" autocomplete="off" aria-describedby="err"></fieldset>
<p class="total"><span>Sample price</span><span id="sum"></span></p><p class="err" id="err" role="alert"></p>
<button class="go">Send request</button></form>
<div id="done" tabindex="-1" hidden><ul class="chat" id="chat" aria-live="polite"></ul><div class="acts"><button type="button" class="main" id="see">Answer it as the ${t.team.toLowerCase()}</button><button type="button" id="again">Start over</button></div></div>
</section>
<section class="panel team" aria-labelledby="th"><h2 id="th">What your ${t.team.toLowerCase()} sees</h2><p id="told" role="status">Every request in one list, with the next step ready.</p><div id="board"></div></section>
</main>
<footer class="foot"><div><h2>Want one with your real services?</h2><p>I can make a free one-page sample with your own prices, hours and photos. Reply to my message and tell me what to change.</p><p class="links"><a href="/">See my portfolio</a><a href="mailto:jpaulbetis@gmail.com">jpaulbetis@gmail.com</a></p></div></footer>
<script type="module" src="/demo/app.js?v=1"></script>
</body></html>
`)
}
writeFileSync('public/demo/index.html', head('Working samples for local businesses, by JP Betis', 'Pick your trade, send a request as a customer, then answer it as the shop.', '', '#f3f1ff') + `<body class="home">
<header class="top"><div><h1>Pick your trade and try it</h1><p class="how">Each sample works on both sides: send a request as a customer, then answer it as the shop. The businesses and prices are made up.</p></div></header>
<main class="all">${Object.entries(TRADES).map(([s, t]) => `<a href="/demo/${s}/" style="--a:${t.c[0]};--b:${t.c[1]}">${art(t)}<span>${t.owner[0].toUpperCase() + t.owner.slice(1)}</span></a>`).join('')}<a href="/clinic/" style="--a:#7d1231;--b:#ffb9c1"><svg class="art" viewBox="0 0 32 32" aria-hidden="true"><path d="M9 7c3-2 4 0 7 0s4-2 7 0c4 3 1 9 0 12-1 4-1 7-3 7s-2-6-4-6-2 6-4 6-2-3-3-7C8 16 5 10 9 7z"/></svg><span>Dental clinics</span></a></main>
<footer class="foot" style="--b:#ffd23f"><div><h2>Don’t see your trade?</h2><p>Tell me what you do and I’ll make a sample for it.</p><p class="links"><a href="/">See my portfolio</a><a href="mailto:jpaulbetis@gmail.com">jpaulbetis@gmail.com</a></p></div></footer>
</body></html>
`)
console.log(Object.keys(TRADES).length, 'trade pages')
