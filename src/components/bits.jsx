import { useRef, useState } from 'react'

export const Check = ({ on }) => (
  <svg className={`check ${on ? 'on' : ''}`} viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="11" />
    <path d="M6.5 12.5l3.6 3.6 7.4-8" pathLength="1" />
  </svg>
)

// Eighteen pieces thrown from one point. Change `fire` to throw again.
export const Confetti = ({ fire }) =>
  fire > 0 && (
    <span className="confetti" key={fire} aria-hidden="true">
      {Array.from({ length: 18 }, (_, i) => {
        const a = (i / 18) * Math.PI * 2
        const r = 60 + ((i * 37) % 70)
        return <i key={i} style={{ '--x': `${Math.cos(a) * r}px`, '--y': `${Math.sin(a) * r - 46}px`, '--r': `${(i * 83) % 360}deg` }} />
      })}
    </span>
  )

// Leans toward a mouse; touch and keyboard users get a plain link.
export function Magnetic(props) {
  const ref = useRef(null)
  return (
    <a
      ref={ref}
      {...props}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const r = ref.current.getBoundingClientRect()
        ref.current.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.22}px ${(e.clientY - r.top - r.height / 2) * 0.3}px`
      }}
      onPointerLeave={() => (ref.current.style.translate = '')}
    />
  )
}

export function CopyEmail({ email }) {
  const [state, setState] = useState('')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setState('Copied')
    } catch {
      setState('Select the address above to copy it')
    }
    setTimeout(() => setState(''), 2200)
  }
  return (
    <button type="button" className="copy" onClick={copy}>
      <Check on={state === 'Copied'} />
      <span aria-live="polite" key={state}>{state || 'Copy address'}</span>
    </button>
  )
}
