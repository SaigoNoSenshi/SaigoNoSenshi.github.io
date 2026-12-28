import { Fragment, useEffect, useRef, useState } from 'react'
import { flows } from '../flows'
import { Check } from './bits'

const NAMES = Object.keys(flows)
const N = 26
const ease = (p) => p * p * (3 - 2 * p)

// A stream between two points: a smooth bend with a travelling ripple that dies out at both ends.
const stream = (a, b, t, wide, phase, k) => {
  const run = Math.abs(wide ? b[0] - a[0] : b[1] - a[1])
  const amp = Math.min(11, run * 0.07)
  const turns = Math.max(3.2, run / 26)
  let d = ''
  for (let i = 0; i <= N; i++) {
    const p = i / N
    const ripple = (Math.sin(p * turns - t * 1.8 + phase + k * 0.9) * amp + (k - 1) * 4) * Math.sin(Math.PI * p)
    const main = (wide ? a[0] : a[1]) + ((wide ? b[0] : b[1]) - (wide ? a[0] : a[1])) * p
    const side = (wide ? a[1] : a[0]) + ((wide ? b[1] : b[0]) - (wide ? a[1] : a[0])) * ease(p) + ripple
    d += `${i ? 'L' : 'M'}${(wide ? main : side).toFixed(1)} ${(wide ? side : main).toFixed(1)}`
  }
  return d
}

export default function Flow({ projects }) {
  const [name, setName] = useState(NAMES[0])
  const [run, setRun] = useState(0)
  const [phase, setPhase] = useState(4)
  const [pill, setPill] = useState(null)
  const stage = useRef(null)
  const picker = useRef(null)
  const seen = useRef(false)
  const [inputs, steps, outputs] = flows[name]
  const app = projects.find((p) => p.name === name)

  // Phases: 0 inputs arrive, 1 to 3 the steps, 4 outputs. It rests on the finished state, which is also what loads without scripts.
  useEffect(() => {
    if (!run) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setPhase(4)
    setPhase(0)
    const ids = [700, 1900, 3100, 4300].map((ms, i) => setTimeout(() => setPhase(i + 1), ms))
    return () => ids.forEach(clearTimeout)
  }, [run])

  useEffect(() => {
    const place = () => {
      const b = picker.current.querySelector('[aria-pressed=true]')
      setPill({ width: b.offsetWidth, height: b.offsetHeight, transform: `translate(${b.offsetLeft}px,${b.offsetTop}px)` })
    }
    place()
    document.fonts.ready.then(place)
    addEventListener('resize', place)
    return () => removeEventListener('resize', place)
  }, [name])

  // Draw the water only while it is on screen.
  useEffect(() => {
    const box = stage.current
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let pts = null
    const measure = () => {
      const o = box.getBoundingClientRect()
      const at = (el, fx, fy) => {
        const r = el.getBoundingClientRect()
        return [r.left - o.left + r.width * fx, r.top - o.top + r.height * fy]
      }
      const wide = o.width > 640
      const core = box.querySelector('.core')
      const [ins, outs] = ['.in li', '.out li'].map((s) => [...box.querySelectorAll(s)])
      pts = {
        wide,
        a: ins.map((e) => [at(e, wide ? 1 : 0.5, wide ? 0.5 : 1), at(core, wide ? 0.04 : 0.5, wide ? 0.5 : 0.04)]),
        b: outs.map((e) => [at(core, wide ? 0.96 : 0.5, wide ? 0.5 : 0.96), at(e, wide ? 0 : 0.5, wide ? 0.5 : 0)]),
      }
    }
    const draw = (ms) => {
      const paths = box.querySelectorAll('.water path')
      ;[...pts.a, ...pts.b].forEach(([p, q], i) => {
        for (let k = 0; k < 3; k++) {
          const d = stream(p, q, calm ? 0 : ms / 1000, pts.wide, i * 1.7, k)
          paths[i * 6 + k * 2]?.setAttribute('d', d)
          paths[i * 6 + k * 2 + 1]?.setAttribute('d', d)
        }
      })
      if (!calm) raf = requestAnimationFrame(draw)
    }
    const ro = new ResizeObserver(() => {
      measure()
      if (calm) draw(0)
    })
    ro.observe(box)
    const io = new IntersectionObserver(
      ([e]) => {
        cancelAnimationFrame(raf)
        if (!e.isIntersecting) return
        measure()
        raf = requestAnimationFrame(draw)
        if (!seen.current && e.intersectionRatio > 0.35) {
          seen.current = true
          setRun(1)
        }
      },
      { threshold: [0, 0.4] },
    )
    io.observe(box)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [name])

  const pick = (n) => {
    seen.current = true
    setName(n)
    setRun((r) => r + 1)
  }
  const busy = phase < 4
  const status = phase === 0 ? 'Taking it in' : busy ? steps[phase - 1] : 'Done'

  return (
    <div className="flow">
      <div className="picker" ref={picker} role="group" aria-label="Choose an app to see how it works">
        {pill && <i className="glide" aria-hidden="true" style={pill} />}
        {NAMES.map((n) => (
          <button key={n} type="button" aria-pressed={n === name} onClick={() => pick(n)}>
            {n}
          </button>
        ))}
      </div>
      <div className={`stage p${phase}`} ref={stage}>
        <svg className="water" aria-hidden="true">
          {[...inputs, ...outputs].map((x, i) => (
            <g key={x} className={i < inputs.length ? 'to' : 'from'}>
              {[0, 1, 2].map((k) => (
                <Fragment key={k}>
                  <path className="bed" pathLength="1" />
                  <path className={`wet s${k}`} pathLength="1" style={{ '--n': i + k * 1.5 }} />
                </Fragment>
              ))}
            </g>
          ))}
        </svg>
        <ul className="in" aria-label="Goes in">
          {inputs.map((x, i) => (
            <li key={name + x} style={{ '--n': i }}>{x}</li>
          ))}
        </ul>
        <div className="core">
          <b>{name}</b>
          <span className="status" aria-live="polite">
            <span key={status}>{status}</span>
          </span>
          <button type="button" onClick={() => setRun((r) => r + 1)} disabled={busy} className={busy ? 'busy' : ''}>
            <i aria-hidden="true" style={{ transform: `scaleX(${busy ? (phase + 1) / 5 : 0})` }} />
            <span>{busy ? 'Working' : 'Run it again'}</span>
          </button>
        </div>
        <ul className="out" aria-label="Comes out">
          {outputs.map((x, i) => (
            <li key={name + x} className={busy ? 'wait' : ''} style={{ '--n': i }}>
              <span>{x}</span>
              <Check on={!busy} />
            </li>
          ))}
        </ul>
      </div>
      <p className="flow-note">
        {app.summary}{' '}
        {app.live && (
          <a href={app.live} target="_blank" rel="noopener noreferrer">
            Open the app
          </a>
        )}
        <small>A simplified sketch of the app, not the app itself.</small>
      </p>
    </div>
  )
}
