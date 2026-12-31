import { T, INK, blob, hash, sprite, text } from './pixels'
import { H, W, artwork, layout, paintGround, paintShadows, resolve, rules } from './world'
import { CAST, bird, cat, dog, heart, person } from './people'
import { duck, gull } from './props'
import { AREAS } from './town'
import { NPCS, REACT, SITTING } from './chat'
import { Life } from './life'

const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }
const OPPOSITE = { up: 'down', down: 'up', left: 'right', right: 'left' }
const WALK = 0.21
const RUN = 0.12

// Drawing the town takes a moment, so it is made once and kept.
let town
function buildTown() {
  if (town) return town
  const { ground, objects: raw } = layout()
  const objects = resolve(raw, artwork())
  const { solid, things } = rules(ground, objects)
  const grounds = paintGround(ground)
  grounds.forEach((c) => paintShadows(c.getContext('2d'), objects))
  const cloud = sprite(150, 80, (r) => blob(r, [[40, 48, 26], [104, 50, 26], [72, 36, 32], [72, 54, 24]], ['#22285a'], { grain: 0, line: null }))
  const bubble = sprite(13, 15, (r) => { r(1, 0, 11, 12, INK); r(0, 1, 13, 10, INK); r(1, 1, 11, 10, '#fff'); r(5, 12, 3, 1, INK); r(6, 13, 1, 1, INK); r(5, 11, 3, 1, '#fff'); r(4, 2, 5, 8, '#ffcf4d'); text(r, 'A', 5, 4, INK) })
  const arrow = sprite(11, 9, (r) => { r(3, 0, 5, 4, INK); r(4, 1, 3, 4, '#ffcf4d'); for (let i = 0; i < 5; i++) { r(i, 3 + i, 11 - i * 2, 1, INK); if (i < 4) r(i + 1, 3 + i + (i ? 0 : 1), 9 - i * 2, 1, '#ffcf4d') } })
  const pets = { dog: [dog(0), dog(1)], cat: [cat(), cat()] }
  const pet = (frames) => { const right = frames.map((f) => sprite(f.width, f.height, (r, g) => { g.translate(f.width, 0); g.scale(-1, 1); g.drawImage(f, 0, 0) })); return { left: frames, right, up: right, down: frames } }
  const looks = Object.fromEntries(Object.entries(CAST).map(([k, v]) => [k, person(v)]))
  looks.dog = pet(pets.dog); looks.cat = pet(pets.cat)
  town = { ground, objects, solid, things, grounds, cloud, bubble, arrow, looks, duck: duck(), gulls: [gull(0), gull(1)], birds: [bird(0), bird(1), bird(2)], heart: heart() }
  return town
}

export class Engine {
  constructor(canvas, { onInteract, onArea, onSit, layer, still = false }) {
    Object.assign(this, { canvas, onInteract, onArea, onSit, still, t: 0, paused: true, title: true, running: false, held: [], queued: null, area: undefined, visited: new Set() })
    this.g = canvas.getContext('2d')
    this.town = buildTown()
    this.player = this.actor({ look: 'player', x: 20, y: 19, dir: 'right' })
    this.npcs = NPCS.map((n) => this.actor(n))
    this.life = new Life(this, layer)
    this.last = performance.now()
    const tick = (now) => {
      this.frame = requestAnimationFrame(tick)
      const dt = Math.max(0, Math.min(0.05, (now - this.last) / 1000)) // the first frame can be stamped before we started
      this.last = now
      this.update(dt)
      this.draw()
    }
    this.frame = requestAnimationFrame(tick)
  }

  destroy() { cancelAnimationFrame(this.frame); this.life.clear() }

  actor(n) { return { ...n, home: [n.x, n.y], fx: n.x, fy: n.y, k: 1, foot: 0, bump: 0, wait: 1 + hash(n.x, n.y) * 3 } }

  // Pick a whole-number pixel zoom so the art stays crisp at any screen size.
  resize(cssW, cssH) {
    const dpr = window.devicePixelRatio || 1
    const w = cssW * dpr, h = cssH * dpr, tall = cssH > cssW * 0.8
    const zoom = Math.max(1, Math.round(Math.min(w / (tall ? 170 : 240), h / (tall ? 150 : 160))))
    this.canvas.width = Math.ceil(w / zoom)
    this.canvas.height = Math.ceil(h / zoom)
    this.css = zoom / dpr
    this.canvas.style.width = `${(this.canvas.width * zoom) / dpr}px`
    this.canvas.style.height = `${(this.canvas.height * zoom) / dpr}px`
    this.draw()
  }

  press(dir) {
    this.release(dir)
    this.held.push(dir)
    this.queued = dir
    this.fresh = true
  }

  release(dir) { this.held = this.held.filter((d) => d !== dir) }
  letGo() { this.held = []; this.queued = null; this.running = false }

  someoneAt(x, y) { return this.npcs.find((n) => n.x === x && n.y === y) }
  blocked(x, y) { return x < 0 || y < 0 || x >= W || y >= H || this.town.solid[y][x] || !!this.someoneAt(x, y) }

  facing() {
    const p = this.player
    if (p.sit) {
      const by = this.npcs.find((n) => n.sit && n.y === p.y && Math.abs(n.x - p.x) === 1)
      return by ? { type: 'npc', npc: by, x: by.x, y: by.y } : { type: 'seat', x: p.x, y: p.y }
    }
    const [dx, dy] = DIRS[p.dir]
    const x = this.player.x + dx, y = this.player.y + dy
    const npc = this.someoneAt(x, y)
    return npc ? { type: 'npc', npc, x, y } : this.town.things.has(`${x},${y}`) ? { ...this.town.things.get(`${x},${y}`), x, y } : null
  }

  interact() {
    const f = this.facing(), p = this.player
    if (!f || p.k < 1) return
    if (f.type === 'seat') return this.think()
    if (f.type === 'bench') return this.sitDown(f)
    if (f.npc && !f.npc.sit) f.npc.dir = OPPOSITE[p.dir]
    if (f.npc?.pet) return this.pet(f.npc)
    if (f.npc) { this.life.hush(); f.npc.turn = (f.npc.turn ?? -1) + 1; f.npc.hiAt = this.t; return this.onInteract({ ...f, lines: f.npc.talks[f.npc.turn % f.npc.talks.length] }) }
    const answer = REACT[f.kind]
    if (!answer) return this.onInteract(f)
    const [me, it] = answer.lines[(f.o.hits = (f.o.hits ?? -1) + 1) % answer.lines.length]
    this.life.chat(p, me, f.o, it)
    this.life.fx(answer.fx, f)
    this.onInteract({ type: 'react', text: [me, it].filter(Boolean).join(' ') })
  }

  pet(n) {
    n.turn = (n.turn ?? -1) + 1
    const me = n.me[n.turn % n.me.length], it = n.says[n.turn % n.says.length]
    this.life.chat(this.player, me, n, it)
    this.life.fx('hearts', { npc: n })
    n.hiAt = this.t
    n.wait = 2
    if (n.look === 'dog') n.follow = this.t + 25
    this.onInteract({ type: 'react', text: `${me} ${it}` })
  }

  sitDown({ x, y }) {
    const p = this.player
    p.back = [p.x, p.y]
    Object.assign(p, { fx: p.x, fy: p.y, x, y, k: 0, dir: 'down', sit: true })
    this.fresh = false
    this.queued = null
    p.thought = -1
    this.nextThought = this.t + 0.5
    this.onSit(true)
    this.onInteract({ type: 'react', text: 'You sit down on the bench. Press a direction to get up.' })
  }

  think() {
    const p = this.player
    p.thought = (p.thought + 1) % SITTING.length
    this.life.hush()
    this.life.say(p, SITTING[p.thought], 2.8)
    this.nextThought = this.t + 9
  }

  // Get up the way you pressed if there is room, or back to where you came from.
  standUp(dir) {
    const p = this.player, [dx, dy] = DIRS[dir] ?? [0, 0]
    const [x, y] = dir && !this.blocked(p.x + dx, p.y + dy) ? [p.x + dx, p.y + dy] : this.someoneAt(...p.back) ? [p.x, p.y + 1] : p.back
    if (this.blocked(x, y)) return
    Object.assign(p, { fx: p.x, fy: p.y, x, y, k: 0, dir: dir ?? 'down', sit: false })
    this.life.hush()
    this.onSit(false)
  }

  step(a, dir) {
    a.dir = dir
    const [dx, dy] = DIRS[dir]
    a.fx = a.x; a.fy = a.y; a.x += dx; a.y += dy; a.k = 0; a.foot ^= 1
  }

  advance(a, dt, time) {
    if (a.k < 1) a.k = Math.min(1, a.k + dt / time)
    if (a.bump > 0) a.bump -= dt
  }

  update(dt) {
    this.t += dt
    const p = this.player
    this.advance(p, dt, this.running ? RUN : WALK)
    if (!this.paused && p.k === 1) {
      const dir = this.held.at(-1) || this.queued
      this.queued = null
      if (p.sit) {
        if (dir && this.fresh) this.standUp(dir)
        else if (this.t > this.nextThought) this.think()
        this.fresh = false
      } else if (dir) {
        const [dx, dy] = DIRS[dir], who = this.someoneAt(p.x + dx, p.y + dy)
        if (who?.follow > this.t && who.k === 1) Object.assign(who, { fx: who.x, fy: who.y, x: p.x, y: p.y, k: 0 }) // the dog trades places, so it never blocks you
        if (!this.blocked(p.x + dx, p.y + dy)) this.step(p, dir)
        else {
          p.dir = dir
          if (this.fresh && this.facing()?.type === 'door') this.interact()
          else if (p.bump <= 0) { p.bump = 0.34; p.foot ^= 1 }
        }
        this.fresh = false
      }
    }
    for (const n of this.npcs) {
      const gap = Math.abs(n.x - p.x) + Math.abs(n.y - p.y)
      if (n.follow > this.t) {
        this.advance(n, dt, this.running ? RUN : WALK)
        if (!this.paused && n.k === 1 && gap > 1) this.chase(n, p)
        n.home = [n.x, n.y]
        continue
      }
      this.advance(n, dt, n.quick ? 0.26 : 0.42)
      if (!n.roam || this.still || this.paused || n.k < 1 || (n.wait -= dt) > 0 || gap <= 1) continue
      n.wait = (n.quick ? 0.2 : 0.8) + Math.random() * (n.quick ? 1.4 : 3)
      const dir = Object.keys(DIRS)[Math.floor(Math.random() * 4)], [dx, dy] = DIRS[dir], x = n.x + dx, y = n.y + dy
      const far = Math.abs(x - n.home[0]) > n.roam || Math.abs(y - n.home[1]) > n.roam
      if (far || this.blocked(x, y) || (x === p.x && y === p.y) || this.town.things.get(`${x},${y - 1}`)?.type === 'door') { if (!far) n.dir = dir } else this.step(n, dir)
    }
    this.life.update(dt)
    const area = AREAS.find(([, x0, y0, x1, y1]) => p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1)?.[0] ?? null
    if (area !== this.area) { this.area = area; this.onArea(area) }
  }

  chase(n, p) {
    const dx = p.x - n.x, dy = p.y - n.y
    const ways = [dx && (dx > 0 ? 'right' : 'left'), dy && (dy > 0 ? 'down' : 'up')].filter(Boolean)
    if (Math.abs(dy) > Math.abs(dx)) ways.reverse()
    const way = ways.find((d) => !this.blocked(n.x + DIRS[d][0], n.y + DIRS[d][1]) && !(n.x + DIRS[d][0] === p.x && n.y + DIRS[d][1] === p.y))
    if (way) this.step(n, way)
  }

  draw() {
    const { g, town: w, player: p } = this
    const vw = this.canvas.width, vh = this.canvas.height
    const t = this.still ? 0 : this.t
    const pos = (a) => [(a.fx + (a.x - a.fx) * a.k) * T, (a.fy + (a.y - a.fy) * a.k) * T]
    const [px, py] = pos(p)
    let cx = px + 8 - vw / 2, cy = py + 4 - vh / 2
    if (this.title) { cx = 21 * T - vw / 2 + Math.sin(t / 9) * 150; cy = 10 * T - vh / 2 + Math.sin(t / 13) * 50 }
    cx = Math.round(Math.max(0, Math.min(W * T - vw, cx)))
    cy = Math.round(Math.max(0, Math.min(H * T - vh, cy)))
    g.setTransform(1, 0, 0, 1, -cx, -cy)
    const seen = (x, y, iw, ih) => x + iw > cx && y + ih > cy && x < cx + vw && y < cy + vh
    const put = (img, x, y) => seen(x, y, img.width, img.height) && g.drawImage(img, Math.round(x), Math.round(y))

    g.drawImage(w.grounds[[0, 1, 2, 3, 2, 1][Math.floor(t * 2.5) % 6]], cx, cy, vw, vh, cx, cy, vw, vh)

    const list = []
    for (const o of w.objects) {
      if (!seen(o.px, o.py - 2, o.frames[0].width, o.frames[0].height + 4)) continue
      let f = 0, x = o.px, y = o.py
      if (o.kind === 'fountain') f = Math.floor(t * 8) % 4
      else if (o.kind === 'flowers') f = Math.floor(t * 1.6 + o.x * 0.3 + o.y * 0.2) % 2
      else if (o.kind === 'tuft') f = (p.x === o.x && p.y === o.y && p.k < 1) || Math.floor(t * 1.2 + o.x * 0.4) % 4 === 0 ? 1 : 0
      else if (o.kind === 'ship') y += Math.round(Math.sin(t * 1.3))
      else if (o.kind === 'sailboat') { x += Math.sin(t / 9) * 44; y += Math.round(Math.sin(t * 1.7)) }
      if (o.shake > this.t && !this.still) x += Math.round(Math.sin(this.t * 42) * 1.6)
      list.push([o.key, o.frames[f], x, y])
    }
    for (const a of [...this.npcs, p]) {
      const seated = a.sit && a.k === 1
      const [x, y] = pos(a), look = w.looks[a.look][seated ? 'sit' : a.dir]
      const walking = (a.k < 1 && a.k > 0.15 && a.k < 0.75) || a.bump > 0.17
      const img = look[walking ? (look.length > 2 ? 1 + a.foot : 1) : 0]
      const lead = a.sit ? 1 : a === p ? 0.5 : 0
      if (a === p && this.title) continue
      list.push([y + T - 0.5 + lead, img, x + (T - img.width) / 2, y + T - img.height - (seated ? 4 : 1), !seated])
    }
    this.life.stand(list, t)
    list.sort((a, b) => a[0] - b[0])
    for (const [, img, x, y, shadow] of list) {
      if (shadow) { g.fillStyle = 'rgba(34,40,84,.25)'; g.fillRect(Math.round(x + img.width / 2 - 5), Math.round(y + img.height - 2), 10, 3) }
      put(img, x, y)
    }
    this.ambience(put, t)
    this.life.draw(put, t)
    this.life.place(pos, cx, cy)

    // Arrows over buildings still to visit, and an A bubble over whatever you can use
    if (!this.title) {
      const f = !this.paused && p.k === 1 && this.facing()
      for (const o of w.objects) if (o.doors && !this.visited.has(o.place) && !(f?.type === 'door' && f.place === o.place)) {
        put(w.arrow, (o.x + o.w / 2) * T - 5, o.py - 12 + Math.round(Math.sin(t * 4) * 2))
      }
      if (f && f.type !== 'seat' && !this.life.busy(p) && !this.life.busy(f.npc ?? f.o)) put(w.bubble, f.x * T + 2, f.y * T - (f.npc ? (f.npc.pet ? 15 : 22) : f.type === 'door' ? 7 : 16) + Math.round(Math.sin(t * 5)))
    }
    g.setTransform(1, 0, 0, 1, 0, 0)
  }

  ambience(put, t) {
    const { g, town: w } = this
    // Pond ducks
    for (let i = 0; i < 2; i++) put(w.duck, 11.6 * T + i * 26 + Math.sin(t / 3 + i * 2) * 9, 13.7 * T + i * 12 + Math.round(Math.sin(t * 2 + i)))
    // Chimney smoke, lighthouse lamp, repair-shop beacon
    if (!this.still) for (let i = 0; i < 4; i++) {
      const k = (t / 3 + i / 4) % 1, s = 2 + Math.round(k * 4)
      g.fillStyle = `rgba(255,255,255,${0.75 * (1 - k)})`
      g.fillRect(Math.round(5 * T + 61 + Math.sin(k * 6 + i) * 3), Math.round(18 * T - 86 - k * 26), s, s)
    }
    if (Math.floor(t * 1.5) % 2 === 0) {
      g.fillStyle = '#ff5d5d'; g.fillRect(31 * T + 17, 25 * T - 77, 5, 4); g.fillStyle = '#ffd0c8'; g.fillRect(31 * T + 18, 25 * T - 77, 1, 2)
      g.fillStyle = 'rgba(255,243,184,.35)'; g.fillRect(38 * T - 13, 31 * T - 82, 26, 13); g.fillRect(38 * T - 18, 31 * T - 79, 36, 7)
    }
    if (this.still) return
    // Blossom petals
    for (const o of w.objects) if (o.kind === 'tree-pink') for (let i = 0; i < 3; i++) {
      const k = (t / 5 + i / 3 + hash(o.x, o.y)) % 1
      g.fillStyle = k > 0.85 ? '#ffe0e2' : '#fbb9c6'
      g.fillRect(Math.round(o.px + 6 + i * 9 + Math.sin(k * 9 + i) * 5 + k * 10), Math.round(o.py + 16 + k * 30), 2, 1)
    }
    // Gulls over the harbour
    for (let i = 0; i < 3; i++) {
      const x = ((t * (16 + i * 4) + i * 260) % (W * T + 160)) - 60, y = (28.5 + i * 2.6) * T + Math.sin(t + i * 2) * 9
      put(w.gulls[Math.floor(t * 4 + i) % 2], x, y)
    }
    // Cloud shadows
    g.globalAlpha = 0.09
    for (let i = 0; i < 4; i++) put(w.cloud, ((t * 9 + i * 230) % (W * T + 200)) - 160, 40 + i * 150)
    g.globalAlpha = 1
  }
}
