// Puts the finished page text into dist/index.html, so search engines and link readers see it without running scripts.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
const { html } = await import('../.ssr/prerender.js')
const file = 'dist/index.html'
const page = readFileSync(file, 'utf8')
const out = page.replace('<div id="root"></div>', () => `<div id="root">${html()}</div>`)
if (out === page) throw new Error('Prerender failed: root element not found')
writeFileSync(file, out)
rmSync('.ssr', { recursive: true })
