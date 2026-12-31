import profile from '../data/profile'

const { identity, experience, incidents, skillGroups, projects, certifications, certificationsVerifyUrl, education } = profile
const external = { target: '_blank', rel: 'noreferrer' }

const Bullets = ({ items }) => <ul className="g-bullets">{items.map((b) => <li key={b}>{b}</li>)}</ul>

const Records = ({ items }) => (
  <ul className="g-records">
    {items.map((r) => <li key={r.title}><div><h3>{r.title}</h3><p>{r.note}</p></div><span>{r.date}</span></li>)}
  </ul>
)

// Every building opens one of these. Each page is one screen the visitor can flip through.
export const PLACES = {
  about: {
    title: 'About',
    pages: [
      <>
        <h3>{profile.headline}</h3>
        <p className="g-lede">{profile.lede.join(' ')}</p>
        <ul className="g-figures">{profile.figures.map((f) => <li key={f.label}><strong>{f.value}</strong>{f.label}</li>)}</ul>
        <dl>
          <dt>Current role</dt><dd>{experience[0].role}, {experience[0].company}</dd>
          <dt>Certified in</dt><dd>{profile.certifiedIn}</dd>
          <dt>Works with</dt><dd>{profile.worksWith}</dd>
          <dt>Based in</dt><dd>{identity.location}</dd>
        </dl>
      </>,
    ],
  },
  experience: {
    title: 'Experience',
    pages: experience.map((j) => (
      <>
        <h3>{j.role}, {j.company}</h3>
        <p>{j.dates}, {j.location}</p>
        <Bullets items={j.bullets} />
      </>
    )),
  },
  incidents: {
    title: 'Issues fixed',
    pages: incidents.map((i) => (
      <>
        <h3>{i.title}</h3>
        <dl><dt>Symptom</dt><dd>{i.symptom}</dd><dt>Root cause</dt><dd>{i.cause}</dd><dt>Fix</dt><dd>{i.fix}</dd></dl>
      </>
    )),
  },
  skills: {
    title: 'Skills',
    pages: [
      <dl className="g-skills">
        {skillGroups.map((s) => <div key={s.id}><dt>{s.category}</dt><dd>{s.skills.map((k) => <span key={k}>{k}</span>)}</dd></div>)}
      </dl>,
    ],
  },
  projects: {
    title: 'Projects',
    pages: projects.map((p) => (
      <>
        <h3>{p.name}</h3>
        <p>{p.dates}</p>
        {p.link && <a className="g-link" href={p.link.url} {...external}>{p.link.label}</a>}
        <Bullets items={p.bullets} />
        <p>{p.tech.join(', ')}</p>
      </>
    )),
  },
  certifications: {
    title: 'Certifications',
    pages: [
      <>
        <a className="g-link" href={certificationsVerifyUrl} {...external}>Verify on LinkedIn</a>
        <Records items={certifications.map((c) => ({ title: c.name, note: c.issuer, date: c.date }))} />
      </>,
    ],
  },
  education: {
    title: 'Education',
    pages: [<Records items={education.map((e) => ({ title: e.degree, note: `${e.school}, ${e.percentage}`, date: e.date }))} />],
  },
  contact: {
    title: 'Contact',
    pages: [
      <nav className="g-list" aria-label="Contact links">
        <a href={`mailto:${identity.email}`}>Email <span>{identity.email}</span></a>
        <a href={`tel:${identity.phone.replace(/\s+/g, '')}`}>Phone <span>{identity.phone}</span></a>
        <a href={identity.linkedin} {...external}>LinkedIn <span>Opens in a new tab</span></a>
        <a href={identity.github} {...external}>GitHub <span>Opens in a new tab</span></a>
        <a href={profile.resume} download>Resume <span>Download PDF</span></a>
      </nav>,
    ],
  },
  resume: {
    title: 'Notice board',
    pages: [
      <nav className="g-list" aria-label="Resume">
        <a href={profile.resume} download>Download resume <span>PDF</span></a>
        <a href="#resume">Read plain resume <span>Everything on one page</span></a>
      </nav>,
    ],
  },
}

export const BUILDINGS = Object.keys(PLACES).filter((k) => k !== 'resume')
