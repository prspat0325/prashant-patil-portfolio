import { useMemo } from 'react'
import profile from './data/profile'
import * as buildings from './game/buildings'

const { identity, experience, incidents, skillGroups, certifications, certificationsVerifyUrl, education, projects, resume: RESUME } = profile
const external = { target: '_blank', rel: 'noreferrer' }

// The same buildings as in the game, drawn at a whole-number scale so the pixels stay crisp.
function Building({ name, scale = 1 }) {
  const art = useMemo(() => { const c = buildings[name](); return { src: c.toDataURL(), width: c.width, height: c.height } }, [name])
  return <img className="building" src={art.src} width={art.width * scale} height={art.height * scale} alt="" />
}

function Heading({ building, children }) {
  return <div className="heading"><Building name={building} /><h2>{children}</h2></div>
}

function Glance() {
  return (
    <div className="glance">
      <div className="panel">
        <ul className="figures">
          {profile.figures.map((f) => <li key={f.label}><strong>{f.value}</strong> {f.label}</li>)}
        </ul>
        <dl>
          <dt>Current role</dt><dd>{experience[0].role}, {experience[0].company}</dd>
          <dt>Certified in</dt><dd>{profile.certifiedIn}</dd>
          <dt>Works with</dt><dd>{profile.worksWith}</dd>
        </dl>
      </div>
    </div>
  )
}

function Job({ job }) {
  return (
    <article className="job">
      <header>
        <h3>{job.role}</h3>
        <p className="company">{job.company}</p>
        <p className="muted">{job.dates}<br />{job.location}</p>
      </header>
      <ul className="bullets">{job.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
    </article>
  )
}

export default function Resume() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="hero band">
        <header className="topbar">
          <a className="brand" href="#resume">{identity.name}</a>
          <nav aria-label="Sections">
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="button play" href="#">Play the game</a>
        </header>
        <div className="hero-grid">
          <div>
            <h1>{profile.headline}</h1>
            <p className="lede">{profile.lede.join(' ')}</p>
            <div className="actions">
              <a className="button primary" href={RESUME} download>Download resume</a>
              <a className="button" href={`mailto:${identity.email}`}>Email me</a>
            </div>
            <p className="facts">{identity.location}</p>
          </div>
          <Glance />
        </div>
        <div className="street" aria-hidden="true">
          {['home', 'office', 'dojo', 'lab', 'hall', 'school', 'repair', 'post'].map((b) => <Building key={b} name={b} />)}
        </div>
      </div>

      <main id="main">
        <section id="experience" className="band">
          <Heading building="office">Experience</Heading>
          {experience.map((job) => <Job key={job.company} job={job} />)}
        </section>

        <section id="incidents" className="band tint">
          <Heading building="repair">Issues I’ve resolved</Heading>
          <p className="intro">Root cause analysis from my work as a DevOps Engineer at Nasdaq.</p>
          <div className="incidents">
            {incidents.map((i) => (
              <article key={i.id}>
                <h3>{i.title}</h3>
                <dl>
                  <dt>Symptom</dt><dd>{i.symptom}</dd>
                  <dt>Root cause</dt><dd>{i.cause}</dd>
                  <dt>Fix</dt><dd>{i.fix}</dd>
                </dl>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="band">
          <Heading building="dojo">Skills</Heading>
          <dl className="skills">
            {skillGroups.map((g) => (
              <div key={g.id} id={g.id}>
                <dt>{g.category}</dt>
                <dd>{g.skills.map((s) => <span key={s}>{s}</span>)}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="projects" className="band">
          <Heading building="lab">Projects</Heading>
          <div className="projects">
            {projects.map((p) => (
              <article key={p.id}>
                <h3>{p.name}</h3>
                <p className="muted">{p.dates}</p>
                <ul className="bullets">{p.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                <p className="muted">{p.tech.join(', ')}</p>
                {p.link && <a href={p.link.url} {...external}>{p.link.label}</a>}
              </article>
            ))}
          </div>
        </section>

        <section id="credentials" className="band tint">
          <div className="credentials">
            <div>
              <Heading building="hall">Certifications</Heading>
              <ul className="records">
                {certifications.map((c) => (
                  <li key={c.id}>
                    <div><h3>{c.name}</h3><p className="muted">{c.issuer}</p></div>
                    <span>{c.date}</span>
                  </li>
                ))}
              </ul>
              <a href={certificationsVerifyUrl} {...external}>Verify on LinkedIn</a>
            </div>
            <div>
              <Heading building="school">Education</Heading>
              <ul className="records">
                {education.map((e) => (
                  <li key={e.degree}>
                    <div><h3>{e.degree}</h3><p className="muted">{e.school}, {e.percentage}</p></div>
                    <span>{e.date}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="band">
        <Heading building="post">Contact</Heading>
        <a className="email" href={`mailto:${identity.email}`}>{identity.email}</a>
        <nav aria-label="Contact links">
          <a href={`tel:${identity.phone.replace(/\s+/g, '')}`}>{identity.phone}</a>
          <a href={identity.linkedin} {...external}>LinkedIn</a>
          <a href={identity.github} {...external}>GitHub</a>
          <a href={RESUME} download>Resume (PDF)</a>
        </nav>
      </footer>
    </>
  )
}
