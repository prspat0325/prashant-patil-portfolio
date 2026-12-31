import { T, hash, noise, sprite } from './pixels'
import * as B from './buildings'
import * as P from './props'

export const W = 42
export const H = 38

// Ground: g grass, p path, z plaza, s sand, w water, b bridge, d dock
export function layout() {
  const ground = Array.from({ length: H }, () => Array(W).fill('g'))
  const fill = (x0, y0, x1, y1, k) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) ground[y][x] = k }
  fill(0, 28, W - 1, 30, 's'); fill(0, 31, W - 1, H - 1, 'w')
  fill(27, 0, 28, 30, 'w'); fill(26, 5, 26, 7, 'w'); fill(29, 14, 29, 16, 'w')
  fill(11, 13, 14, 15, 'w')
  for (const y of [10, 19, 26]) { fill(4, y, 37, y + 1, 'p'); fill(26, y, 29, y + 1, 'b') }
  fill(20, 9, 21, 28, 'p'); fill(16, 13, 25, 20, 'z')
  // Paths up to each door
  fill(7, 9, 8, 9, 'p'); fill(19, 9, 20, 9, 'p'); fill(33, 9, 34, 9, 'p'); fill(7, 18, 7, 18, 'p'); fill(34, 18, 35, 18, 'p')
  fill(7, 25, 8, 25, 'p'); fill(16, 25, 16, 25, 'p'); fill(33, 25, 34, 25, 'p')
  fill(20, 28, 21, 35, 'd'); fill(18, 34, 23, 35, 'd')

  const objects = []
  const put = (kind, x, y, w = 1, extra = {}) => objects.push({ kind, x, y, w, ...extra })
  // Buildings: x = left tile, y = bottom tile
  put('school', 5, 8, 6, { place: 'education' }); put('hall', 17, 8, 6, { place: 'certifications' }); put('lab', 31, 8, 6, { place: 'projects' })
  put('home', 5, 17, 5, { place: 'about' }); put('office', 32, 17, 6, { place: 'experience' })
  put('dojo', 5, 24, 6, { place: 'skills' }); put('post', 14, 24, 5, { place: 'contact' }); put('repair', 31, 24, 6, { place: 'incidents' })
  put('fountain', 19, 17, 4); put('board', 16, 14, 3); put('lighthouse', 37, 30, 2)

  const taken = (x, y, w = 1, h = 1, pad = 0) => {
    for (let j = y - h + 1 - pad; j <= y + pad; j++) for (let i = x - pad; i < x + w + pad; i++) {
      if (i < 0 || j < 0 || i >= W || j >= H) continue
      if (ground[j][i] !== 'g') return true
      if (objects.some((o) => i >= o.x && i < o.x + o.w && j <= o.y && j > o.y - (o.kind in B ? 7 : o.kind.startsWith('tree') || o.kind === 'pine' ? 2 : 1))) return true
    }
    return false
  }
  const plant = (x, y, kind) => !taken(x, y, 2, 2) && put(kind, x, y, 2)
  const kinds = (x, y) => (hash(x, y, 5) < 0.4 ? 'pine' : 'tree')
  // Forest edge
  for (const y of [0, 2]) for (let x = 0; x < W; x += 2) plant(x, y, kinds(x, y))
  for (let y = 4; y < 28; y += 2) for (const x of [0, 2, 38, 40]) plant(x, y, kinds(x, y))
  // Groves and orchard
  for (const [x, y, k] of [[12, 5, 'tree-pink'], [14, 7, 'tree-pink'], [12, 8, 'pine'], [24, 5, 'tree-gold'], [24, 8, 'pine'], [29, 5, 'tree-pink'], [29, 8, 'tree'], [30, 13, 'pine'], [29, 24, 'tree-gold'], [25, 24, 'tree-gold'], [11, 23, 'tree'], [12, 25, 'tree-pink'], [36, 12, 'pine'], [30, 18, 'tree']]) plant(x, y, k)
  for (const [x, y, place] of [[9, 9, 'education'], [21, 9, 'certifications'], [35, 9, 'projects'], [9, 18, 'about'], [36, 18, 'experience'], [9, 25, 'skills'], [17, 25, 'contact'], [35, 25, 'incidents']]) put('sign', x, y, 1, { place })
  // Garden beside the cottage
  for (const y of [16, 17]) for (const x of [11, 12, 13, 14]) put(`veg-${(x + y) % 2}`, x, y)
  for (const [x0, x1, y] of [[22, 26, 22], [9, 16, 9], [11, 15, 18], [22, 25, 9], [30, 32, 9]]) for (let x = x0; x <= x1; x++) if (!taken(x, y)) put('fence', x, y)
  // Tall grass
  for (const [x0, y0, x1, y1] of [[22, 23, 26, 24], [10, 5, 11, 8], [15, 3, 16, 6], [30, 14, 31, 17], [4, 22, 4, 24], [22, 11, 25, 12]]) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (!taken(x, y)) put('tuft', x, y)
  for (const [x, y] of [[16, 20], [25, 20], [16, 16], [25, 14]]) put('lamp', x, y)
  for (const [x, y] of [[17, 18], [23, 18]]) put('bench', x, y, 2)
  put('mailbox', 18, 25)
  // Harbour and beach
  put('containers', 14, 29, 4); put('crate', 18, 30); put('barrel', 19, 29); put('ship', 10, 34, 8); put('sailboat', 31, 35, 2)
  for (const [x, y] of [[2, 30], [9, 29], [25, 29], [35, 29]]) put('palm', x, y)
  put('umbrella', 5, 30, 2); put('umbrella', 31, 30, 2); put('rock-big', 39, 31); put('rock', 24, 30); put('rock', 12, 30); put('rock', 11, 12); put('rock-big', 7, 34)
  // Bushes and flowers wherever there is spare grass
  for (let y = 3; y < 28; y++) for (let x = 3; x < 39; x++) {
    if (taken(x, y)) continue
    const n = hash(x, y, 9), nearPath = [[0, 1], [0, -1], [1, 0], [-1, 0]].some(([a, b]) => 'pz'.includes(ground[y + b][x + a]))
    if (nearPath ? n < 0.62 : n < 0.34) put('flowers', x, y, 1, { hue: Math.floor(noise(x / 4, y / 4, 3) * 5) })
    else if (n > 0.93 && !nearPath) put(`bush-${Math.floor(n * 1000) % 3}`, x, y)
  }
  return { ground, objects }
}

const FLOWERS = ['#ff6b81', '#ffd75e', '#ffffff', '#c79bf2', '#ff9a4a']

export function artwork() {
  const one = (img) => [img]
  return {
    school: one(B.school()), hall: one(B.hall()), lab: one(B.lab()), home: one(B.home()), office: one(B.office()), dojo: one(B.dojo()), post: one(B.post()), repair: one(B.repair()), lighthouse: one(B.lighthouse()),
    fountain: [0, 1, 2, 3].map(P.fountain), board: one(P.board()), tree: one(P.tree()), 'tree-pink': one(P.tree('pink')), 'tree-gold': one(P.tree('gold')), pine: one(P.pine()), palm: one(P.palm()),
    'veg-0': one(P.veg(0)), 'veg-1': one(P.veg(1)), lamp: one(P.lamp()), bench: one(P.bench()), sign: one(P.signpost()), mailbox: one(P.mailbox()), containers: one(P.containers()), crate: one(P.crate()), barrel: one(P.barrel()),
    ship: one(P.ship()), sailboat: one(P.sailboat()), umbrella: one(P.umbrella()), rock: one(P.rock()), 'rock-big': one(P.rock(true)), 'bush-0': one(P.bush()), 'bush-1': one(P.bush('#ff6b81')), 'bush-2': one(P.bush('#ffffff')),
    tuft: [P.grassTuft(0), P.grassTuft(1)], fence: (o, all) => { const at = (x, y) => all.some((q) => q.kind === 'fence' && q.x === x && q.y === y); return one(P.fence(at(o.x - 1, o.y), at(o.x + 1, o.y), at(o.x, o.y - 1), at(o.x, o.y + 1))) },
    flowers: (o) => [0, 1].map((f) => sprite(16, 16, (r, g) => { const a = P.flower(FLOWERS[o.hue], f), b = P.flower(FLOWERS[(o.hue + 1) % 5], f); g.drawImage(a, 0, 1); g.drawImage(b, 8, 6); if (hash(o.x, o.y, 2) > 0.4) g.drawImage(a, 8, 0); if (hash(o.x, o.y, 3) > 0.5) g.drawImage(b, 1, 7) })),
  }
}

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
const C = Object.fromEntries(Object.entries({
  g0: '#6fbf62', g1: '#82cd6b', g2: '#97da78', gd: '#4f9f58', gl: '#b9ea8e', p0: '#eed49a', p1: '#f7e3b0', pd: '#cfa86d', z0: '#d9cbd2', z1: '#e8dde0', z2: '#cbbac6', zd: '#a897ab',
  s0: '#f7e2a8', s1: '#ffefc2', sd: '#e2c283', w0: '#3f8fdc', w1: '#57a9ea', w2: '#7cc7f3', wd: '#3179c6', foam: '#e6f9ff', bank: '#a8744f', bankd: '#7b4f42', b0: '#d9995c', b1: '#c07f49', bd: '#7b4a33',
}).map(([k, v]) => [k, rgb(v)]))

// Paint the ground, softening tile corners so nothing looks blocky. Returns one canvas per water frame.
export function paintGround(ground, count = 4) {
  const w = W * T, h = H * T
  const at = (x, y) => ground[Math.max(0, Math.min(H - 1, Math.floor(y / T)))][Math.max(0, Math.min(W - 1, Math.floor(x / T)))]
  const M = new Array(w * h)
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let k = at(x, y)
    if (!'zbd'.includes(k)) {
      const jx = x + (noise(x / 7, y / 7, 1) - 0.5) * 7, jy = y + (noise(x / 7, y / 7, 2) - 0.5) * 7
      const j = at(jx, jy); if (!'zbd'.includes(j)) k = j
      const lx = ((jx % T) + T) % T - 7.5, ly = ((jy % T) + T) % T - 7.5
      const nx = at(jx + Math.sign(lx) * T, jy), ny = at(jx, jy + Math.sign(ly) * T)
      if (nx === ny && nx !== k && !'zbd'.includes(nx) && Math.hypot(Math.max(0, Math.abs(lx) - 2), Math.max(0, Math.abs(ly) - 2)) > 5.6) k = nx
    }
    M[y * w + x] = k
  }
  const m = (x, y) => M[Math.max(0, Math.min(h - 1, y)) * w + Math.max(0, Math.min(w - 1, x))]
  const near = (x, y, k, d) => m(x - d, y) === k || m(x + d, y) === k || m(x, y - d) === k || m(x, y + d) === k
  let img
  return Array.from({ length: count }, (_, frame) => sprite(w, h, (_r, g) => {
    img ??= g.createImageData(w, h)
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const k = m(x, y)
      if (frame && k !== 'w') continue
      const n = hash(x, y), big = noise(x / 26, y / 26, 6)
      let c
      if (k === 'g') {
        c = big + ((x + y) % 2) * 0.05 > 0.6 ? C.g2 : big + ((x + y) % 2) * 0.05 < 0.34 ? C.g0 : C.g1
        const cx = Math.floor(x / 9), cy = Math.floor(y / 8), q = hash(cx, cy, 7), lx = x % 9, ly = y % 8
        if (q < 0.32 && ((ly === 3 && (lx === 2 || lx === 6)) || (ly === 4 && (lx === 3 || lx === 5)) || (ly === 5 && lx === 4))) c = q < 0.2 ? C.gd : C.gl
        if (near(x, y, 'p', 1) || near(x, y, 'z', 1)) c = C.gd; else if (near(x, y, 'p', 2) && n > 0.4) c = C.g0
      } else if (k === 'p') {
        c = noise(x / 11, y / 11, 8) > 0.6 ? C.p1 : C.p0
        if (n > 0.975) c = C.pd
        if (m(x, y - 1) === 'g' || m(x, y - 2) === 'g') c = C.pd; else if (near(x, y, 'g', 1)) c = C.p1
      } else if (k === 'z') {
        const row = Math.floor(y / 8), bx = Math.floor((x + (row % 2) * 6) / 12), q = hash(bx, row, 4)
        c = (x + (row % 2) * 6) % 12 === 0 || y % 8 === 0 ? C.zd : q < 0.3 ? C.z2 : q < 0.7 ? C.z0 : C.z1
        if (m(x - 4, y) !== 'z' || m(x + 4, y) !== 'z' || m(x, y - 4) !== 'z' || m(x, y + 4) !== 'z') { const e = near(x, y, 'g', 1); c = e || (x + y) % 10 === 0 ? C.zd : C.z1 }
      } else if (k === 's') {
        c = noise(x / 13, y / 9, 3) > 0.58 ? C.s1 : C.s0
        if (n > 0.965) c = C.sd
        if (near(x, y, 'w', 2) || near(x, y, 'w', 4)) c = C.sd
        if (m(x, y - 1) === 'g') c = C.pd
      } else if (k === 'b' || k === 'd') {
        const flat = k === 'b', u = flat ? x : y, v = flat ? y : x
        c = u % 5 === 0 ? C.bd : hash(Math.floor(u / 5), flat ? Math.floor(y / 32) : Math.floor(x / 32), 3) > 0.5 ? C.b0 : C.b1
        if (u % 5 !== 0 && hash(Math.floor(u), v >> 3, 5) > 0.93) c = C.bd
        const e1 = flat ? m(x, y - 1) !== k || m(x, y + 1) !== k : m(x - 1, y) !== k || m(x + 1, y) !== k || m(x, y + 1) !== k
        const e2 = flat ? m(x, y - 4) !== k || m(x, y + 4) !== k : m(x - 3, y) !== k || m(x + 3, y) !== k
        if (e1) c = C.bd; else if (e2) c = u % 16 < 4 ? C.p1 : C.b0
      } else {
        let d = 1; while (d < 30 && !(m(x - d, y) !== 'w' || m(x + d, y) !== 'w' || m(x, y - d) !== 'w' || m(x, y + d) !== 'w')) d += d < 6 ? 1 : 3
        const dep = d + noise(x / 9, y / 9, 4) * 8
        c = dep > 26 ? C.wd : dep > 11 ? C.w0 : C.w1
        const row = Math.floor(y / 6), sx = x + Math.round(noise(row, 1, 9) * 40) + frame * 2, cell = Math.floor(sx / 18), q = hash(cell, row, 11)
        if (y % 6 === 2 && q < 0.42 && sx % 18 > 5 && sx % 18 < 9 + q * 16) c = dep > 26 ? C.w1 : C.w2
        const up = m(x, y - 1) === 'g' || m(x, y - 2) === 'g' || m(x, y - 3) === 'g' || m(x, y - 4) === 'g'
        if (up) c = m(x, y - 1) === 'g' ? C.gd : m(x, y - 3) === 'g' ? C.bank : C.bankd
        else if (d <= 1 + ((frame + (x >> 3)) % 4 < 2 ? 1 : 0)) c = C.foam
        if ('bd'.includes(m(x, y - 3)) || 'bd'.includes(m(x, y - 6))) c = C.wd
      }
      const i = (y * w + x) * 4
      img.data[i] = c[0]; img.data[i + 1] = c[1]; img.data[i + 2] = c[2]; img.data[i + 3] = 255
    }
    g.putImageData(img, 0, 0)
  }))
}

const FLAT = new Set(['flowers', 'veg-0', 'veg-1'])

// Soft shadows under everything that stands up
export function paintShadows(g, objects) {
  g.fillStyle = 'rgba(34,40,84,.22)'
  for (const o of objects) {
    if (FLAT.has(o.kind) || ['tuft', 'ship', 'sailboat', 'fence', 'rock-big'].includes(o.kind)) continue
    const base = (o.y + 1) * T
    if (o.w >= 5) g.fillRect(o.x * T + 4, base - 40, o.w * T + 5, 43)
    else { const cx = (o.x + o.w / 2) * T + 2, a = o.w * 8 - (o.w > 1 ? 1 : 0); for (let y = -5; y <= 4; y++) { const q = Math.round(a * Math.sqrt(1 - (y / 5.5) ** 2)); g.fillRect(cx - q, base - 3 + y, q * 2, 1) } }
  }
}

export function resolve(objects, art) {
  return objects.map((o) => {
    const a = art[o.kind], frames = typeof a === 'function' ? a(o, objects) : a, img = frames[0]
    return { ...o, frames, px: Math.round(o.x * T + (o.w * T - img.width) / 2), py: (o.y + 1) * T - img.height, key: FLAT.has(o.kind) ? -1 : (o.y + 1) * T + (o.kind === 'tuft' ? 1 : 0) }
  })
}

const TALL = new Set(['school', 'hall', 'lab', 'home', 'office', 'dojo', 'post', 'repair', 'lighthouse', 'fountain', 'board', 'containers'])

// Which tiles block walking, and which tiles do something when you press A
export function rules(ground, objects) {
  const solid = Array.from({ length: H }, (_, y) => Array.from({ length: W }, (_, x) => ground[y][x] === 'w'))
  const things = new Map()
  for (const o of objects) {
    if (o.kind === 'flowers' || o.kind === 'tuft') continue
    const rows = TALL.has(o.kind) ? Math.floor(o.frames[0].height / T) : /^(tree|pine)/.test(o.kind) ? 2 : 1
    for (let y = Math.max(0, o.y - rows + 1); y <= o.y; y++) for (let x = o.x; x < Math.min(W, o.x + o.w); x++) {
      solid[y][x] = true
      if (!things.has(`${x},${y}`)) things.set(`${x},${y}`, { type: o.kind === 'bench' ? 'bench' : 'object', kind: o.kind, place: o.place, o })
    }
    if (o.place && o.kind !== 'sign') {
      o.doors = o.w === 6 ? [o.x + 2, o.x + 3] : [o.x + 2]
      for (let x = o.x; x < o.x + o.w; x++) things.delete(`${x},${o.y}`)
      for (const x of o.doors) things.set(`${x},${o.y}`, { type: 'door', place: o.place })
    }
  }
  // Water you can reach: the duck pond, and the sea around the dock
  const pond = { kind: 'pond', mid: 12.8 * T, top: 13.6 * T }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (ground[y][x] !== 'w' || things.has(`${x},${y}`)) continue
    if (x >= 11 && x <= 14 && y >= 13 && y <= 15) things.set(`${x},${y}`, { type: 'object', kind: 'pond', o: pond })
    else if ([[0, 1], [0, -1], [1, 0], [-1, 0]].some(([a, b]) => ground[y + b]?.[x + a] === 'd')) things.set(`${x},${y}`, { type: 'object', kind: 'sea', o: { kind: 'sea', mid: x * T + 8, top: y * T } })
  }
  return { solid, things }
}
