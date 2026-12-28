import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

export const THEMES = ['Cobalt', 'Midnight', 'Crimson', 'Espresso']
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// One set of parts, four sets of colour tokens. The new colours open in a circle from the button.
export function ThemeButton() {
  const [i, setI] = useState(0)
  useEffect(() => {
    setI(Math.max(0, THEMES.findIndex((t) => t.toLowerCase() === document.documentElement.dataset.theme)))
  }, [])
  const next = (i + 1) % THEMES.length
  const change = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = r.left + r.width / 2
    const y = r.top + r.height / 2
    const apply = () => {
      flushSync(() => setI(next))
      const name = THEMES[next].toLowerCase()
      document.documentElement.dataset.theme = name
      try {
        localStorage.setItem('theme', name)
      } catch {
        // Storage can be blocked; the theme still changes for this visit.
      }
    }
    if (!document.startViewTransition || still()) return apply()
    const size = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    document.startViewTransition(apply).ready.then(
      () =>
        document.documentElement.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${size}px at ${x}px ${y}px)`] },
          { duration: 620, easing: 'cubic-bezier(.65,0,.2,1)', pseudoElement: '::view-transition-new(root)' },
        ),
      () => {},
    )
  }
  return (
    <button id="theme" type="button" className="theme" onClick={change} aria-label={`Colours: ${THEMES[i]}. Change to ${THEMES[next]}`}>
      <i aria-hidden="true" />
      {THEMES[i]}
    </button>
  )
}

const LINKS = [['Work', 'work'], ['Experience', 'experience'], ['Skills', 'skills'], ['Contact', 'contact']]

// The marker slides to the section being read.
export function Nav() {
  const bar = useRef(null)
  const [on, setOn] = useState('')
  const [mark, setMark] = useState({ left: 0, width: 0 })
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setOn(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    document.querySelectorAll('#top,#work,#experience,#skills,#contact').forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    const place = () => {
      const a = bar.current.querySelector(`[href="#${on}"]`)
      setMark(a ? { left: a.offsetLeft, width: a.offsetWidth } : { left: 0, width: 0 })
    }
    place()
    addEventListener('resize', place)
    return () => removeEventListener('resize', place)
  }, [on])
  return (
    <nav aria-label="Main">
      <a href="#top">JP Betis</a>
      <span ref={bar}>
        {LINKS.map(([t, id]) => (
          <a key={id} href={`#${id}`} aria-current={on === id ? 'true' : undefined}>
            {t}
          </a>
        ))}
        <i className="mark" aria-hidden="true" style={{ width: mark.width, transform: `translateX(${mark.left}px)` }} />
      </span>
      <ThemeButton />
    </nav>
  )
}

// Letters rise into place on load. The whole name is one label for screen readers.
export function Name({ text }) {
  let n = 0
  return (
    <h1 aria-label={text}>
      {text.split(' ').map((w) => (
        <span key={w} className="word" aria-hidden="true">
          {[...w].map((c, k) => (
            <span key={k} style={{ '--n': n++ }}>
              {c}
            </span>
          ))}
        </span>
      ))}
    </h1>
  )
}

// Counts up once when seen. The real figure is in the page from the start.
export function Count({ value }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const end = parseInt(value, 10)
    const tail = value.slice(String(end).length)
    if (still()) return
    let raf = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const step = (t) => {
        const p = Math.min(1, Math.max(0, (t - t0) / 1100))
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 4))) + tail
        if (p < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      el.textContent = value
    }
  }, [value])
  return <span ref={ref}>{value}</span>
}
