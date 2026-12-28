import { useEffect, useState } from 'react'

const ZONES = [
  ['America/New_York', 'New York'],
  ['America/Denver', 'Denver'],
  ['America/Los_Angeles', 'Los Angeles'],
  ['Europe/London', 'London'],
  ['Australia/Sydney', 'Sydney'],
]
const HOME = 'Asia/Manila'
const HOURS = Array.from({ length: 24 }, (_, h) => h)

const parts = (date, timeZone) => {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', { timeZone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' })
      .formatToParts(date)
      .map((x) => [x.type, Number(x.value)]),
  )
  return { hour: p.hour, minute: p.minute, stamp: Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) }
}
const label = (date, timeZone) => new Intl.DateTimeFormat('en-US', { timeZone, hour: 'numeric', minute: '2-digit' }).format(date)
const short = (h) => (h % 12 || 12) + (h < 12 ? ' AM' : ' PM')

// The visitor's 9 to 5 laid over a full Manila day. Time is read after mount so the prerendered page never shows a stale hour.
export default function Clock() {
  const [zone, setZone] = useState('America/Denver')
  const [now, setNow] = useState(null)

  useEffect(() => {
    const local = Intl.DateTimeFormat().resolvedOptions().timeZone
    if (ZONES.some(([z]) => z === local)) setZone(local)
    const tick = () => setNow(new Date())
    tick()
    const id = setInterval(tick, 15000)
    return () => clearInterval(id)
  }, [])

  const city = ZONES.find(([z]) => z === zone)[1]
  const home = now && parts(now, HOME)
  const ahead = now ? Math.round((home.stamp - parts(now, zone).stamp) / 3600000) : 15
  const clientHour = (h) => (((h - ahead) % 24) + 24) % 24
  const start = (9 + ahead) % 24

  return (
    <div className="clock">
      <div className="clock-head">
        <p className="clock-now">
          {now ? (
            <>
              It’s <b>{label(now, HOME)}</b> for me in Manila and <b>{label(now, zone)}</b> in {city}.
            </>
          ) : (
            <>I’m in Manila and work with teams on US hours.</>
          )}
        </p>
        <label className="clock-pick">
          Your city
          <select id="zone" value={zone} onChange={(e) => setZone(e.target.value)}>
            {ZONES.map(([z, name]) => (
              <option key={z} value={z}>
                {name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="day" role="img" aria-label={`9 AM to 5 PM in ${city} is ${short(start)} to ${short((start + 8) % 24)} in Manila.`}>
        {HOURS.map((h) => {
          const c = clientHour(h)
          const office = c >= 9 && c < 17
          return (
            <span key={h} style={{ '--n': h }} className={`hour ${h >= 6 && h < 18 ? 'light' : 'dark'} ${office ? 'office' : ''}`}>
              <i>{h % 3 === 0 ? short(h) : ''}</i>
              {office && <u className={c === 16 ? 'end' : ''}>{c === 9 ? <b>9</b> : c === 16 ? <b>5</b> : ''}</u>}
            </span>
          )
        })}
        {home && <span className="hand" style={{ left: `${((home.hour + home.minute / 60) / 24) * 100}%` }} />}
      </div>
      <p className="clock-key">One day in Manila. Yellow is 9 to 5 in {city}, which is {short(start)} to {short((start + 8) % 24)} here.</p>
    </div>
  )
}
