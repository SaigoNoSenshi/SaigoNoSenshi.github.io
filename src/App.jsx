import Clock from './components/Clock'
import { CopyEmail, Magnetic } from './components/bits'
import Flow from './components/Flow'
import { Academy, Assistant, Diamond, Drawing, Helpdesk, Marketing } from './components/Demos'
import { Count, Name, Nav } from './motion'
import { certifications, education, experience, howIWork, profile, projects, skills, stats } from './content'

const { links } = profile
const DEMOS = {
  Leo: Assistant,
  'Drawing Revision Diff': Drawing,
  'Marketing Intelligence Command Center': Marketing,
  'AI Learning Academy': Academy,
  'IT Helpdesk Portal': Helpdesk,
  'PJ’s Diamond World': Diamond,
}
const key = (name) => name.replace("'", '’')
const featured = Object.keys(DEMOS).map((n) => projects.find((p) => key(p.name) === n))
const more = projects.filter((p) => !p.featured)
const Out = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
)

function Project({ p }) {
  const Demo = DEMOS[key(p.name)]
  return (
    <li>
      <Demo />
      <div className="about">
        <h3>{key(p.name)}</h3>
        <p>{p.summary}</p>
        <p className="stack">{p.stack.join(', ')}</p>
        {p.live && (
          <p className="go">
            <Out href={p.live}>Open the app</Out> <Out href={`${links.github}/${p.repo}`}>See the code</Out>
          </p>
        )}
      </div>
    </li>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <header className="hero" id="top">
        <div className="intro">
          <Name text={profile.name} />
          <div>
            <p>{profile.pitch}</p>
            <p className="cta">
              <Magnetic href={`mailto:${links.email}`}>Email me</Magnetic>
              <a href="#work">Try the demos</a>
            </p>
            <p className="clinic">
              Run a local business? <a href="/demo/">Try a working sample for your trade</a>
            </p>
          </div>
        </div>
        <Clock />
      </header>

      <main id="main">
        <section className="numbers" aria-label="Results">
          <dl>
            {stats.map((s) => (
              <div key={s.label}>
                <dt><Count value={s.value} /></dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="work">
          <h2>Things I’ve built</h2>
          <p className="lead">The previews are small rebuilds with made-up data. Employer code and screens stay private.</p>
          <ul className="projects">
            {featured.map((p) => (
              <Project key={p.name} p={p} />
            ))}
          </ul>
          <h3 className="sub">See how the rest work</h3>
          <p className="lead">Pick an app and watch what goes in, what it does and what comes out.</p>
          <Flow projects={more} />
        </section>

        <section className="how">
          <h2>How I work</h2>
          <ul>
            {howIWork.map((h, i) => (
              <li key={h.title} style={{ '--i': i }}>
                <h3>{h.title}</h3>
                <p>{h.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="experience">
          <h2>Experience</h2>
          <ol className="jobs">
            {experience.map((e) => (
              <li key={e.org}>
                <div>
                  <p className="when">{e.period}</p>
                  <p>{e.org}</p>
                  {e.orgNote && <p className="note">{e.orgNote}</p>}
                </div>
                <div>
                  <h3>{e.role}</h3>
                  <ul>
                    {e.points.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="skills">
          <h2>Skills and certifications</h2>
          <div className="split-2">
            <dl>
              {Object.entries(skills).map(([g, list]) => (
                <div key={g}>
                  <dt>{g}</dt>
                  <dd>{list.join(', ')}</dd>
                </div>
              ))}
            </dl>
            <div>
              <ul className="certs">
                {certifications.map((c) => (
                  <li key={c.name}>
                    <b>{c.name}</b>
                    <span>{c.issuer}</span>
                  </li>
                ))}
              </ul>
              <p><Out href={links.credentials}>View my credentials</Out></p>
              <p className="edu">
                <b>{education.degree}</b>, {education.school}, {education.period}. {education.note}.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact">
        <h2>Tell me which task eats your week</h2>
        <p>I’ll reply with a simple plan and what I’d build first.</p>
        <a className="mail" href={`mailto:${links.email}`}>{links.email}</a>
        <CopyEmail email={links.email} />
        <p className="foot">
          <Out href={links.linkedin}>LinkedIn</Out>
          <Out href={links.github}>GitHub</Out>
          <span>John Paul Betis, Philippines</span>
        </p>
      </footer>
    </>
  )
}
