// Builds the game into public/small-hours. Run: npm i && npm run build
import { build } from 'esbuild'
import fs from 'node:fs'
const out = process.env.OUT || '../../public/small-hours'; fs.mkdirSync(out + '/fonts', { recursive: true })
await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', target: ['es2021', 'safari15'], outfile: out + '/game.js', legalComments: 'none', logLevel: 'error' })
const css = await build({ entryPoints: ['src/game.css'], minify: true, write: false, external: ['fonts/*'], bundle: true }); fs.writeFileSync(out + '/game.css', css.outputFiles[0].text)
const F = 'node_modules/@fontsource/'; for (const [a, b] of [['sorts-mill-goudy/files/sorts-mill-goudy-latin-400-normal', 'goudy'], ['sorts-mill-goudy/files/sorts-mill-goudy-latin-400-italic', 'goudy-i'], ['courier-prime/files/courier-prime-latin-400-normal', 'typed'], ['courier-prime/files/courier-prime-latin-700-normal', 'typed-b']]) fs.copyFileSync(F + a + '.woff2', `${out}/fonts/${b}.woff2`)
const v = Date.now().toString(36); fs.writeFileSync(out + '/index.html', fs.readFileSync('index.html', 'utf8').replaceAll('?v=1', '?v=' + v))
for (const d of ['figs', 'audio', 'img', 'voice']) if (fs.existsSync('assets/' + d)) fs.cpSync('assets/' + d, out + (d === 'img' ? '' : '/' + d), { recursive: true })
console.log('built', (fs.statSync(out + '/game.js').size / 1024 | 0) + ' KB')
