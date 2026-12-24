import profile from './data/profile'

const { identity, experience, incidents, skillGroups, certifications, certificationsVerifyUrl, education, projects } = profile
const RESUME = '/resume-prashant-patil.pdf'
const external = { target: '_blank', rel: 'noreferrer' }

// Seven-spoke wheel outline: a quiet nod to Kubernetes behind the summary panel.
const rim = Array.from({ length: 7 }, (_, i) => {
  const angle = (i / 7) * 2 * Math.PI - Math.PI / 2
  return [100 + 92 * Math.cos(angle), 100 + 92 * Math.sin(angle)]
})

function Glance() {
  return (
    <div className="glance">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <polygon points={rim.map((p) => p.join()).join(' ')} />
        {rim.map(([x, y]) => <line key={x} x1="100" y1="100" x2={x} y2={y} />)}
      </svg>
      <div className="panel">
        <ul className="figures">
          <li><strong>3+</strong> years in fintech</li>
          <li><strong>10+</strong> environments migrated</li>
          <li><strong>{certifications.length}</strong> certifications</li>
        </ul>
        <dl>
          <dt>Current role</dt><dd>{experience[0].role}, {experience[0].company}</dd>
          <dt>Certified in</dt><dd>Kubernetes (CKA, KCSA, KCNA), Terraform</dd>
          <dt>Works with</dt><dd>AWS, Kubernetes, Terraform, Helm, Argo CD, Jenkins</dd>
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

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="hero band">
        <header className="topbar">
          <a className="brand" href="/">{identity.name}</a>
          <nav aria-label="Sections">
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>
        <div className="hero-grid">
          <div>
            <h1>CKA-certified DevOps Engineer for Kubernetes, AWS and Terraform</h1>
            <p className="lede">
              I’m Prashant, with 3+ years in regulated fintech at Nasdaq. I deliver CI/CD pipelines,
              Kubernetes workloads and Terraform-managed AWS infrastructure for global banking
              clients, and have migrated 10+ environments from OCI-Exadata to AWS.
            </p>
            <div className="actions">
              <a className="button primary" href={RESUME} download>Download resume</a>
              <a className="button" href={`mailto:${identity.email}`}>Email me</a>
            </div>
            <p className="facts">{identity.location}</p>
          </div>
          <Glance />
        </div>
      </div>

      <main id="main">
        <section id="experience" className="band">
          <h2>Experience</h2>
          {experience.map((job) => <Job key={job.company} job={job} />)}
        </section>

        <section id="incidents" className="band tint">
          <h2>Issues I’ve resolved</h2>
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
          <h2>Skills</h2>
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
          <h2>Projects</h2>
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
              <h2>Certifications</h2>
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
              <h2>Education</h2>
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
        <h2>Contact</h2>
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
