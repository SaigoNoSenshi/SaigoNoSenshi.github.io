import { useState } from 'react'

// Small working illustrations with invented data. None of this is employer code, data or screens.

const CHAT = {
  'Which reports are late?': ['Two of 14: the May summary and the vendor list. Both are waiting on review.', 'From: report tracker, 14 rows'],
  'Show me everyone’s salary': ['You don’t have access to that. I’ve only searched sources you can open.', 'Access checked for this user'],
  'What changed since Friday?': ['Three files were updated and one request was closed. The largest change is in the site plan.', 'From: shared documents, 4 items'],
}

export function Assistant() {
  const [q, setQ] = useState('Which reports are late?')
  const [answer, source] = CHAT[q]
  return (
    <div className="demo assistant">
      <div className="ask" role="group" aria-label="Sample questions">
        {Object.keys(CHAT).map((k) => (
          <button key={k} type="button" aria-pressed={k === q} onClick={() => setQ(k)}>
            {k}
          </button>
        ))}
      </div>
      <div className="reply" aria-live="polite">
        <p>{answer}</p>
        <small>{source}</small>
      </div>
    </div>
  )
}

export function Drawing() {
  const [x, setX] = useState(55)
  const wall = { fill: 'none', stroke: 'currentColor', strokeWidth: 5, strokeLinecap: 'square' }
  return (
    <div className="demo drawing">
      <div className="sheet">
        <svg viewBox="0 0 400 230" aria-hidden="true">
          <path {...wall} d="M30 25H370V205H30ZM170 25V95M170 135V205M170 95H250" />
          <path fill="none" stroke="currentColor" strokeWidth="1.5" d="M170 135a40 40 0 0 1 40-40" />
          <text x="60" y="120">Office</text><text x="265" y="150">Storage</text>
        </svg>
        <svg viewBox="0 0 400 230" aria-hidden="true" className="after" style={{ clipPath: `inset(0 0 0 ${x}%)` }}>
          <rect width="400" height="230" fill="#fff" />
          <path {...wall} d="M30 25H370V205H30ZM170 25V95M170 135V205M170 95H210" />
          <path {...wall} stroke="#d3122f" d="M280 25V205" />
          <text x="60" y="120">Office</text><text x="190" y="165">Storage</text><text x="298" y="120" fill="#d3122f">New unit</text>
        </svg>
        <span className="split" style={{ left: `${x}%` }} />
      </div>
      <label htmlFor="rev">
        <span>Revision A</span>
        <input id="rev" type="range" min="5" max="95" value={x} onChange={(e) => setX(Number(e.target.value))} aria-label="Compare revision A with revision B" />
        <span>Revision B</span>
      </label>
    </div>
  )
}

const MONTHS = [38, 44, 41, 52, 58, 55, 67, 74]
export function Marketing() {
  return (
    <div className="demo marketing" role="img" aria-label="Sample chart of leads rising over eight months">
      <p>
        <b>74</b> leads last month
      </p>
      <div className="bars">
        {MONTHS.map((v, i) => (
          <span key={i} style={{ height: `${(v / 74) * 100}%` }} />
        ))}
      </div>
    </div>
  )
}

const RANKS = [['Ana', 920], ['Marco', 780], ['Lea', 640]]
export function Academy() {
  return (
    <ol className="demo academy" aria-label="Sample leaderboard">
      {RANKS.map(([name, xp]) => (
        <li key={name}>
          <span>{name}</span>
          <span className="xp">
            <i style={{ width: `${xp / 10}%` }} />
          </span>
          <span>{xp}</span>
        </li>
      ))}
    </ol>
  )
}

export function Helpdesk() {
  const [n, setN] = useState(0)
  const step = ['New', 'Assigned', 'Solved'][n]
  return (
    <div className="demo helpdesk">
      <p>Laptop won’t connect to the printer</p>
      <div className="steps">
        {['New', 'Assigned', 'Solved'].map((s, i) => (
          <span key={s} className={i <= n ? 'on' : ''}>
            {s}
          </span>
        ))}
      </div>
      <button type="button" onClick={() => setN((n + 1) % 3)}>
        {step === 'Solved' ? 'Reopen ticket' : 'Move ticket forward'}
      </button>
    </div>
  )
}

export function Diamond() {
  return (
    <svg className="demo diamond" viewBox="0 0 400 200" aria-hidden="true">
      <path d="M0 150Q100 120 200 150T400 150V200H0Z" fill="#0a7fb5" />
      <path d="M60 150q50-62 100 0z" fill="#ffcf24" /><path d="M250 152q45-52 90 0z" fill="#ffcf24" />
      <path d="M110 128V84" stroke="#7a4a12" strokeWidth="7" /><path d="M110 86q-34-20-46 8q26-12 46-8q30-26 48 4q-28-8-48-4" fill="#13824b" />
      <path d="M205 30l26 26-36 48-36-48 26-26z" transform="translate(8 6)" fill="#fff" /><path d="M167 62h72M195 36l-10 26 18 46 18-46-10-26" fill="none" stroke="#0a7fb5" strokeWidth="3" />
      <path d="M295 128l22-30 22 30z" fill="#d3122f" />
    </svg>
  )
}
