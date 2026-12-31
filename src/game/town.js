import profile from '../data/profile'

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
  'Say hi to people, pet the dog, sit on a bench or talk to a tree. A works on everything.',
  'In a hurry? Press Start for a list of everything.',
]

export const OBJECT_LINES = {
  containers: ['Shipping containers, stacked and ready.', profile.experience[0].bullets[1]],
  lighthouse: ['The harbour lighthouse.', profile.experience[1].bullets[1]],
  crate: ['A crate of Helm charts.', profile.experience[0].bullets[3]],
}
