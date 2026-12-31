import profile from '../data/profile'

const [cka, kcsa] = profile.certifications
const [masters] = profile.education
const wing = profile.projects.find((p) => p.link)

// Named areas for the label in the corner: name, then left, top, right, bottom tile.
export const AREAS = [
  ['Town plaza', 16, 13, 25, 20],
  ['The docks', 0, 28, 41, 37],
  ['Education', 4, 3, 11, 11],
  ['Certifications', 15, 3, 24, 11],
  ['Projects', 29, 3, 38, 11],
  ['About', 4, 12, 11, 20],
  ['Experience', 30, 12, 39, 20],
  ['Skills', 4, 21, 11, 27],
  ['Contact', 12, 21, 19, 27],
  ['Issues fixed', 29, 21, 39, 27],
]

export const WELCOME = [
  'Hi, I’m Prashant. Welcome to DevOps Harbour!',
  'Every building holds one part of my work. Walk up to a door and press A to look inside.',
  'In a hurry? Press Start for a list of everything.',
]

export const NPCS = [
  { look: 'prashant', name: profile.identity.name, x: 21, y: 19, dir: 'left', lines: profile.lede },
  { look: 'captain', name: 'Captain', x: 19, y: 34, dir: 'up', lines: ['Kubernetes is Greek for helmsman, so we feel at home here.', `Prashant holds the ${cka.name} and the ${kcsa.name}. Both are on show at the hall up north.`] },
  { look: 'gardener', name: 'Gardener', x: 11, y: 19, dir: 'up', roam: 1, lines: ['Hold B while you walk and you’ll run.', 'The red-roofed cottage is where you can read about Prashant.'] },
  { look: 'engineer', name: 'Engineer', x: 32, y: 26, dir: 'down', roam: 1, lines: [`There are ${profile.incidents.length} root cause stories in the repair shop.`, 'Each one has the symptom, the cause and the fix.'] },
  { look: 'student', name: 'Student', x: 12, y: 10, dir: 'left', roam: 1, lines: [`${masters.degree}, ${masters.percentage}.`, `That was ${masters.school}, in ${masters.date}. The schoolhouse has the rest.`] },
  { look: 'gardener', name: 'Visitor', x: 31, y: 10, dir: 'down', roam: 1, lines: ['The lab with the dome is where the projects live.', `${wing.name.split(':')[0]} is live, and you can open it from in there.`] },
  { look: 'dog', name: 'Dog', x: 23, y: 20, dir: 'left', roam: 3, lines: ['Woof!'] },
  { look: 'cat', name: 'Cat', x: 10, y: 18, dir: 'left', lines: ['Meow.'] },
]

export const OBJECT_LINES = {
  fountain: ['A bronze ship’s wheel, turning over the town fountain.'],
  containers: ['Shipping containers, stacked and ready.', profile.experience[0].bullets[1]],
  lighthouse: ['The harbour lighthouse.', profile.experience[1].bullets[1]],
  crate: ['A crate of Helm charts.', profile.experience[0].bullets[3]],
  barrel: ['An empty barrel.'],
  'veg-0': ['Carrots and tomatoes, coming along nicely.'],
  'veg-1': ['Carrots and tomatoes, coming along nicely.'],
}
