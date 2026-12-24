import profile from './data/profile'

const slug = (s) => s.toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

function table(head, rows) {
  const all = [head, ...rows]
  const widths = head.map((_, c) => Math.max(...all.map((r) => r[c].length)))
  return all.map((r) => r.map((v, c) => v.padEnd(widths[c] + 3)).join('').trimEnd()).join('\n')
}

const { identity, skillGroups, experience, incidents, certifications, projects } = profile
const jobs = experience.map((j) => ({ ...j, id: slug(j.company) }))

const resources = {
  jobs: {
    items: jobs,
    list: () => table(['NAME', 'ROLE', 'DATES'], jobs.map((j) => [j.id, j.role, j.dates])),
    describe: (j) => `Name:   ${j.company}\nRole:   ${j.role}\nDates:  ${j.dates}\nWork:\n${j.bullets.map((b) => `  - ${b}`).join('\n')}`,
  },
  incidents: {
    items: incidents,
    list: () => table(['NAME', 'STATUS'], incidents.map((i) => [i.id, 'Resolved'])),
    describe: (i) => `Name:        ${i.id}\nSymptom:     ${i.symptom}\nRoot cause:  ${i.cause}\nFix:         ${i.fix}`,
  },
  certs: {
    items: certifications,
    list: () => table(['NAME', 'ISSUER', 'DATE'], certifications.map((c) => [c.id, c.issuer, c.date])),
    describe: (c) => `Name:    ${c.name}\nIssuer:  ${c.issuer}\nDate:    ${c.date}${c.credential ? `\nID:      ${c.credential}` : ''}`,
  },
  projects: {
    items: projects,
    list: () => table(['NAME', 'TECH'], projects.map((p) => [p.id, p.tech.join(', ')])),
    describe: (p) => `Name:  ${p.name}\nTech:  ${p.tech.join(', ')}\nLink:  ${p.link.url}\n\n${p.description}`,
  },
  namespaces: {
    items: skillGroups,
    list: () => table(['NAME', 'PODS'], skillGroups.map((g) => [g.id, String(g.skills.length)])),
    describe: (g) => `Name:  ${g.id}\nPods:  ${g.skills.join(', ')}`,
  },
}
const aliases = { job: 'jobs', incident: 'incidents', cert: 'certs', project: 'projects', namespace: 'namespaces', ns: 'namespaces', pod: 'pods', po: 'pods' }

export const suggestions = [
  'kubectl get pods -A',
  'kubectl get jobs',
  'kubectl describe incident imds-throttling',
  'kubectl describe cert kcna',
]

const HELP = `Try:
  kubectl get jobs | incidents | certs | projects | namespaces
  kubectl get pods -A
  kubectl get pods -n containers
  kubectl describe incident oracle-wallet
  whoami
  clear`

function getPods(args) {
  const flag = args.findIndex((a) => a === '-n' || a === '--namespace')
  const ns = flag >= 0 ? args[flag + 1] : null
  const groups = ns ? skillGroups.filter((g) => g.id === ns) : skillGroups
  if (!groups.length) return `No resources found in ${ns} namespace.`
  return table(['NAMESPACE', 'NAME', 'STATUS'], groups.flatMap((g) => g.skills.map((s) => [g.id, slug(s), 'Running'])))
}

export function run(input) {
  const [cmd, verb, rawKind, ...args] = input.trim().split(/\s+/)
  if (cmd === 'help') return HELP
  if (cmd === 'whoami') return `${identity.name}, ${identity.location}\n\n${profile.summary}`
  if (cmd !== 'kubectl' && cmd !== 'k') return `command not found: ${cmd}. Type "help" to see what works.`
  if (verb !== 'get' && verb !== 'describe') return HELP

  // Accept kind/name as well as "kind name"
  const [kindPart = '', slashName] = (rawKind || '').split('/')
  const kind = aliases[kindPart] || kindPart
  const name = slashName || args.find((a) => !a.startsWith('-'))
  if (kind === 'pods') return getPods(args)
  if (!Object.hasOwn(resources, kind)) return `error: the server doesn't have a resource type "${kindPart}"\n\n${HELP}`

  const resource = resources[kind]
  if (!name) return verb === 'get' ? resource.list() : resource.items.map(resource.describe).join('\n\n')
  const item = resource.items.find((i) => i.id === name)
  return item ? resource.describe(item) : `Error from server (NotFound): ${kind} "${name}" not found`
}
