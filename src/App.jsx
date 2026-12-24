import profile from './data/profile'
import ClusterWheel from './components/ClusterWheel'
import Console from './components/Console'

const { identity, experience, incidents, skillGroups, certifications, certificationsVerifyUrl, education, projects } = profile
const RESUME = '/resume-prashant-patil.pdf'
const external = { target: '_blank', rel: 'noreferrer' }

function Job({ job }) {
  return (
    <article className="job">
      <header>
        <h3>{job.role}</h3>
        <p className="company">{job.company}</p>
        <p className="muted">{job.dates}<br />{job.location}</p>
      </header>
      <ul>{job.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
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
            <h1>DevOps engineer keeping bank workloads running on AWS and Kubernetes</h1>
            <p className="lede">
              I’m Prashant, with 3+ years in fintech at Nasdaq. I build CI/CD pipelines, automate
              infrastructure with Terraform, and have moved 10+ environments from OCI-Exadata to AWS.
            </p>
            <div className="actions">
              <a className="button primary" href={RESUME} download>Download resume</a>
              <a className="button" href={`mailto:${identity.email}`}>Email me</a>
            </div>
            <p className="facts">{identity.location} · KCNA certified</p>
          </div>
          <ClusterWheel />
        </div>
      </div>

      <main id="main">
        <section id="experience" className="band">
          <h2>Experience</h2>
          {experience.map((job) => <Job key={job.company} job={job} />)}
        </section>

        <section id="incidents" className="band tint">
          <h2>Production issues I’ve resolved</h2>
          <p className="intro">Three root cause analyses from client environments at Nasdaq.</p>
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

        <section id="console" className="band night">
          <div className="console-grid">
            <div>
              <h2>Query this resume with kubectl</h2>
              <p className="intro">
                A small simulated shell over the same data as this page. Jobs, incidents, certs and
                projects are resources; skills are pods. Type a command or pick one.
              </p>
            </div>
            <Console />
          </div>
        </section>

        <section id="projects" className="band">
          <h2>Projects</h2>
          <div className="projects">
            {projects.map((p) => (
              <article key={p.id}>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <p className="muted">{p.tech.join(', ')}</p>
                <a href={p.link.url} {...external}>{p.link.label}</a>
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
                    <div><h3>{c.name}</h3><p className="muted">{c.issuer}{c.credential && `, ID ${c.credential}`}</p></div>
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
