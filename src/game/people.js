import { INK, box, sprite, flip } from './pixels'

// Heads and bodies are drawn as half-grids and mirrored; letters are palette slots.
const DOWN = ['......oo', '....oohh', '...ohhjj', '..ohhjjh', '..ohhhhh', '..ohhhsh', '..ohshss', '..ohsess', '..osseSs', '..oosrss', '...ooSSS', '...occcc', '..oclccc', '..oCcccc', '..osCccc', '...oCCCC']
const UP = ['......oo', '....oohh', '...ohhjj', '..ohhjjh', '..ohhhhh', '..ohhhhh', '..ohhhhh', '..ohhhhh', '..oHhhhh', '..oHHhhh', '...oHHHH', '...occcc', '..oclccc', '..oCcccc', '..osCccc', '...oCCCC']
const SIDE = ['.....oooooo.....', '...oohhhhhhoo...', '..ohjjjhhhhhho..', '..ohjhhhhhhhho..', '..ohhhhhhhhhho..', '..oshhhhhhhhho..', '..osshshhhhhho..', '..oseshshhhhHo..', '..osesssshhHo...', '..orssssshHo....', '...ooSSSoooo....', '....occcccco....', '....oclcccCo....', '....ocCsccCo....', '....ocCssCCo....', '....oCCCCCCo....']
const LEGS = {
  front: [['...oppppppppo...', '...oppPoopPpo...', '...obbo..obbo...', '...oooo..oooo...'], ['...oppppppppo...', '...oppPooobbo...', '...obbo..ooo....', '...oooo.........'], ['...oppppppppo...', '...obbooPpppo...', '....ooo..obbo...', '.........oooo...']],
  side: [['....opppppPo....', '....oppppPo.....', '....obbbbo......', '....oooooo......'], ['...oppppppPo....', '..oppPooppPoo...', '..obbo..oPbbo...', '..oooo...ooo....'], ['....opppppPo....', '....oPpppPo.....', '.....obbbo......', '.....ooooo......']],
}
const mirror = (s) => s + [...s].reverse().join('')

function figure(colors, view, step) {
  const top = view === 'left' ? [...SIDE, SIDE[14]] : (view === 'up' ? UP : DOWN).map(mirror)
  const legs = LEGS[view === 'left' ? 'side' : 'front'][step]
  const pal = { o: INK, s: '#ffd3ac', S: '#e8a57d', r: '#ff9d8c', e: INK, ...colors }
  return sprite(16, 22, (r) => {
    const lift = step ? 1 : 0
    ;[...top, ...legs].forEach((row, y) => [...row].forEach((ch, x) => ch !== '.' && r(x, y + 2 - (y < 16 ? lift : 0), 1, 1, pal[ch])))
    if (lift) [...top[15]].forEach((ch, x) => ch !== '.' && r(x, 17, 1, 1, pal[ch]))
    const Y = 2 - lift
    const hat = colors.hat
    if (hat === 'hard' || hat === 'captain' || hat === 'straw') {
      const [l, m] = { hard: ['#fff0a8', '#ffc93c'], captain: ['#ffffff', '#e6ebf5'], straw: ['#ffe9a8', '#eebf5d'] }[hat]
      box(r, 3, Y - 2, 10, 6, m); r(4, Y - 1, 8, 2, l)
      if (hat === 'captain') r(3, Y + 2, 10, 2, '#1f3a7a')
      if (hat === 'straw') { r(3, Y + 2, 10, 2, '#e8634f'); box(r, 0, Y + 3, 16, 3, l) } else box(r, view === 'left' ? 0 : 2, Y + 3, 12, 3, hat === 'captain' ? '#1f3a7a' : m)
    }
    if (hat === 'phones') { r(2, Y + 1, 12, 1, '#ffd75e'); if (view === 'left') box(r, 7, Y + 5, 4, 5, '#ffd75e'); else { box(r, 1, Y + 5, 3, 5, '#ffd75e'); box(r, 12, Y + 5, 3, 5, '#ffd75e') } }
    if (colors.long) for (const x of view === 'left' ? [10] : [2, 12]) { r(x, Y + 9, 2, 5, colors.h); r(x, Y + 14, 2, 1, INK) }
    if (colors.pack && view === 'up') { box(r, 4, Y + 11, 8, 6, '#46b3ae'); r(6, Y + 13, 4, 1, '#8be0d2') }
    if (colors.pack && view === 'left') box(r, 10, Y + 11, 4, 6, '#46b3ae')
  })
}

export function person(colors) {
  const out = {}
  for (const v of ['down', 'up', 'left']) out[v] = [0, 1, 2].map((s) => figure(colors, v, s))
  out.right = out.left.map(flip)
  return out
}

export const CAST = {
  player: { h: '#5b3a55', H: '#40284a', j: '#8a5a70', c: '#ff8a4a', C: '#d65f35', l: '#ffc08a', p: '#4b5fa8', P: '#34437f', b: '#fff', hat: 'phones', pack: true },
  prashant: { h: '#2f2b45', H: '#211d35', j: '#54507a', c: '#3f77dc', C: '#2a55ab', l: '#8fb4ff', p: '#5b5469', P: '#443e55', b: '#8f5a3c', s: '#e5ac7e', S: '#c4835a' },
  captain: { h: '#e6e0ec', H: '#b9afc4', j: '#ffffff', c: '#2f4f91', C: '#1f3a7a', l: '#ffd75e', p: '#f4f1f8', P: '#c9bfe0', b: INK, hat: 'captain' },
  gardener: { h: '#a5522f', H: '#7b3f2c', j: '#d07b46', c: '#74c465', C: '#48a35a', l: '#a9de7a', p: '#7b5a4b', P: '#5c4039', b: '#5b5469', hat: 'straw', long: true },
  engineer: { h: '#40284a', H: '#2b2340', j: '#6b4a78', c: '#ffb14e', C: '#d98033', l: '#fff3b8', p: '#4b566e', P: '#343c52', b: '#2b2340', hat: 'hard', s: '#b97b55', S: '#935a40' },
  student: { h: '#d0772f', H: '#a3522f', j: '#f9c457', c: '#b98be8', C: '#8457c2', l: '#e2cbff', p: '#fff6e0', P: '#d9c4b4', b: '#e8634f', long: true },
}

export const dog = (f) => sprite(18, 14, (r) => {
  box(r, 4, 4, 11, 6, '#e8ab6d'); r(5, 8, 8, 1, '#fff3da'); box(r, 0, 1, 8, 7, '#e8ab6d'); r(1, 5, 3, 2, '#fff3da'); r(0, 4, 2, 1, INK); r(3, 3, 1, 2, INK); box(r, 5, 0, 3, 6, '#a5633f')
  for (const x of f ? [4, 11] : [5, 12]) box(r, x, 9, 3, 5, '#fff3da'); box(r, 14, f ? 1 : 2, 3, 5, '#a5633f')
})
export const cat = () => sprite(14, 14, (r) => {
  box(r, 3, 6, 9, 8, '#8d87a3'); box(r, 1, 2, 9, 7, '#8d87a3'); r(1, 0, 3, 3, INK); r(7, 0, 3, 3, INK); r(2, 1, 1, 2, '#ff9d8c'); r(8, 1, 1, 2, '#ff9d8c'); r(3, 5, 1, 2, '#ffd75e'); r(7, 5, 1, 2, '#ffd75e'); r(4, 11, 5, 2, '#fff'); r(12, 7, 2, 6, INK)
})
