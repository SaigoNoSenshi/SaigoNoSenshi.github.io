// npm i, then: node build.mjs   Writes the bundle into public/seventh-moon.
import * as es from 'esbuild'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const here = path.dirname(fileURLToPath(import.meta.url))
await es.build({
  entryPoints: [path.join(here, 'src/main.js')], bundle: true, format: 'esm', minify: true, target: 'es2022',
  outfile: path.join(here, '../../public/seventh-moon/main.bundle.js'),
  plugins: [{ name: 'three-webgpu', setup(b) { b.onResolve({ filter: /^three$/ }, () => ({ path: path.join(here, 'node_modules/three/build/three.webgpu.js') })) } }],
})
