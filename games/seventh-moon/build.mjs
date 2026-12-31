// npm i, then: node build.mjs   Writes the bundle into public/seventh-moon.
import * as es from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const here = path.dirname(fileURLToPath(import.meta.url))
await es.build({
  entryPoints: [path.join(here, 'src/main.js')], bundle: true, format: 'esm', minify: true, target: 'es2022',
  outfile: path.join(here, '../../public/seventh-moon/main.bundle.js'),
  plugins: [{ name: 'three-webgpu', setup(b) {
    b.onResolve({ filter: /^three$/ }, () => ({ path: path.join(here, 'node_modules/three/build/three.webgpu.js') }))
    // Shaders are prepared in the background. Skip an object for a frame while its pipeline is pending instead of failing the frame.
    b.onLoad({ filter: /three\.webgpu\.js$/ }, a => {
      const guard = 'if ( pipelineData.error === true ) return;', s = fs.readFileSync(a.path, 'utf8')
      if (s.split(guard).length !== 2) throw new Error('three.js changed: review the pending pipeline patch')
      return { contents: s.replace(guard, 'if ( pipelineData.error === true || pipelineGPU === undefined ) return;'), loader: 'js' }
    })
  } }],
})
