import { T, hash } from './pixels'

const PLACES = [[18, 16], [22, 14], [24, 19], [17, 19], [20, 24], [21, 11], [9, 20], [33, 20], [22, 29], [28, 19]]
const TINTS = { fruit: ['#74c465', '#48a35a', '#a9de7a'], needles: ['#48a35a', '#74c465'], petals: ['#fbb9c6', '#f093ac', '#ffe0e2'], gold: ['#f9c457', '#ee9f3c', '#ffe58a'], coconut: ['#74c465', '#48a35a'], splash: ['#dff5ff', '#9fdcf8', '#ffffff'], dust: ['#efe3d0', '#d9c4b4'], sparkle: ['#fff3b8', '#ffffff'] }
const pick = (list) => list[Math.floor(Math.random() * list.length)]

/* Everything that makes the town react: speech bubbles, falling leaves, hearts, birds and butterflies. */
export class Life {
  constructor(engine, layer) {
    Object.assign(this, { e: engine, layer, says: [], bits: [], mutter: 5 })
    this.birds = PLACES.slice(0, 6).map(([x, y], i) => ({ x: x * T + 4 + (i % 3) * 3, y: y * T + 6, vx: 0, vy: 0, hop: i * 0.7, away: 0, flip: i % 2 }))
    this.blooms = engine.town.objects.filter((o) => o.kind === 'flowers' && hash(o.x, o.y, 21) < 0.09)
  }

  clear() { this.hush() }

  /* Speech */
  say(who, text, time = 1.5 + text.length * 0.045, delay = 0) {
    const el = document.createElement('div')
    el.className = 'g-say'
    el.textContent = text
    el.style.visibility = 'hidden'
    this.layer.append(el)
    this.says.push({ who, el, from: this.e.t + delay, until: this.e.t + delay + time, w: el.offsetWidth, h: el.offsetHeight })
  }

  // You say something, then get an answer
  chat(me, mine, them, theirs) {
    this.hush()
    const wait = mine ? 0.9 + mine.length * 0.025 : 0
    if (mine) this.say(me, mine, theirs ? wait : undefined)
    if (theirs) this.say(them, theirs, undefined, wait)
  }

  hush() { for (const s of this.says) s.el.remove(); this.says = [] }
  busy(who) { return this.says.some((s) => s.who === who) }

  place(pos, cx, cy) {
    const { e } = this, sw = this.layer.clientWidth
    this.says = this.says.filter((s) => { if (e.t > s.until) s.el.remove(); return e.t <= s.until })
    for (const s of this.says) {
      const a = s.who, k = e.css
      const [x, y] = a.fx === undefined ? [a.mid ?? a.px + a.frames[0].width / 2, a.top ?? a.py] : (([px, py]) => [px + 8, py - (a.pet ? 1 : a.sit ? 11 : 8)])(pos(a))
      const sx = (x - cx) * k, above = (y - cy) * k - 9, under = above < s.h + 46
      const sy = under ? (pos(e.player)[1] + T + 1 - cy) * k + 9 + s.h : above // no room above: go under your feet
      const left = Math.max(6, Math.min(sw - s.w - 6, sx - s.w / 2))
      const off = sx < -30 || sx > sw + 30 || (y - cy) * k > this.layer.clientHeight + 40
      s.el.style.visibility = e.t < s.from || off ? 'hidden' : ''
      s.el.style.transform = `translate(${Math.round(left)}px, ${Math.round(sy - s.h)}px)`
      s.el.classList.toggle('under', under)
      s.el.style.setProperty('--tail', `${Math.round(Math.max(12, Math.min(s.w - 18, sx - left)))}px`)
    }
  }

  /* Things you can see happen */
  fx(kind, f) {
    const { e } = this, o = f.o
    if (kind === 'lamp') { o.lit = !o.lit; return }
    if (e.still || !kind) return
    if (kind === 'hearts') {
      for (let i = 0; i < 4; i++) this.bits.push({ x: f.npc.x * T + 1 + i * 4, y: f.npc.y * T - 2 + (i % 2) * 4, vx: (i - 1.5) * 5, vy: -16 - i * 3, ay: 0, life: 1.1 + i * 0.15, img: e.town.heart })
      return
    }
    if (o.frames && !['fountain', 'fence', 'ship', 'sailboat'].includes(o.kind)) o.shake = e.t + 0.55
    const tints = TINTS[kind], wet = kind === 'splash', dust = kind === 'dust' || kind === 'sparkle'
    const x = o.frames && !wet ? o.px + o.frames[0].width / 2 : f.x * T + 8
    const y = wet ? f.y * T + 8 : dust ? f.y * T + 6 : o.py + Math.min(16, o.frames[0].height / 3)
    const wide = o.frames && !wet ? o.frames[0].width * 0.4 : 5
    for (let i = 0; i < (dust ? 7 : 16); i++) this.bits.push({
      x: x + (Math.random() - 0.5) * 2 * wide, y: y + Math.random() * 6, vx: (Math.random() - 0.5) * (wet ? 50 : 24), vy: wet ? -35 - Math.random() * 45 : dust ? -10 - Math.random() * 10 : -8 + Math.random() * 14,
      ay: wet ? 190 : dust ? 10 : 26, sway: !wet && !dust, life: wet ? 0.75 : dust ? 0.6 : 1.2 + Math.random() * 0.9, floor: wet ? y + 5 : (f.y + 1) * T + Math.random() * 6, col: pick(tints), s: Math.random() < 0.5 ? 2 : 1 + Math.round(Math.random()),
    })
    if (kind === 'fruit' || kind === 'coconut') this.bits.push({ x: x + (Math.random() - 0.5) * 14, y: y + 4, vx: (Math.random() - 0.5) * 16, vy: 0, ay: 240, bounce: 0.4, life: 4, floor: (o.y + 1) * T + 3, col: kind === 'fruit' ? '#e8634f' : '#8f5a3c', s: 4 })
    if (wet && o.kind === 'sea') for (let i = 1; i < 5; i++) this.bits.push({ x: x + (f.x - e.player.x) * i * 13, y: y + (f.y - e.player.y) * i * 11, vx: 0, vy: 0, ay: 0, ring: true, wait: i * 0.16, life: 0.6, col: '#dff5ff', s: 2 })
  }

  update(dt) {
    const { e } = this, p = e.player
    for (const b of this.bits) {
      if (b.wait > 0) { b.wait -= dt; continue }
      b.life -= dt
      b.vy += b.ay * dt
      b.x += (b.vx + (b.sway ? Math.sin(b.life * 9 + b.floor) * 14 : 0)) * dt
      b.y += b.vy * dt
      if (b.y > b.floor) { b.y = b.floor; if (b.bounce && b.vy > 20) b.vy *= -b.bounce; else { b.vy = 0; b.vx = 0; b.sway = false } }
    }
    this.bits = this.bits.filter((b) => b.life > 0)

    if (e.paused) return
    // People say hello as you walk up, and mutter to themselves the rest of the time
    for (const n of e.npcs) {
      const near = Math.abs(n.x - p.x) + Math.abs(n.y - p.y) <= 2
      if (!near || !n.hi || n.follow > e.t || this.says.length || e.t < (n.hiAt ?? -99) + 22) continue
      n.hiAt = e.t
      n.met = (n.met ?? -1) + 1
      if (!n.sit && n.k === 1) n.dir = Math.abs(p.x - n.x) >= Math.abs(p.y - n.y) ? (p.x > n.x ? 'right' : 'left') : p.y > n.y ? 'down' : 'up'
      n.wait = 2.2
      this.say(n, n.hi[n.met % n.hi.length])
    }
    if ((this.mutter -= dt) < 0) {
      this.mutter = 5 + Math.random() * 5
      const near = e.npcs.filter((n) => { const d = Math.abs(n.x - p.x) + Math.abs(n.y - p.y); return n.idle && d > 2 && d < 8 })
      if (near.length && !this.says.length) { const n = pick(near); this.say(n, pick(n.idle)) }
    }
    if (e.still) return
    for (const b of this.birds) {
      if (b.away > 0) {
        b.away -= dt; b.x += b.vx * dt; b.y += b.vy * dt
        if (b.away <= 0) {
          const spots = PLACES.filter(([x, y]) => Math.abs(x - p.x) + Math.abs(y - p.y) > 5 && !e.blocked(x, y) && !this.birds.some((q) => q !== b && q.away <= 0 && Math.floor(q.x / T) === x && Math.floor(q.y / T) === y))
          const [x, y] = pick(spots)
          b.x = x * T + 2 + Math.random() * 7; b.y = y * T + 5 + Math.random() * 6
        }
      } else if (Math.hypot(b.x / T - p.x - 0.3, b.y / T - p.y - 0.3) < 1.9) {
        const side = b.x > p.x * T + 4 ? 1 : -1
        Object.assign(b, { away: 6 + Math.random() * 5, vx: side * (45 + Math.random() * 40), vy: -60 - Math.random() * 30, flip: side > 0 })
      } else if ((b.hop -= dt) < 0) {
        b.hop = 0.5 + Math.random() * 2.2; b.flip = Math.random() < 0.5
      }
    }
  }

  // Birds on the ground are sorted with everything else that stands up
  stand(list, t) {
    if (this.e.still) return
    for (const [i, b] of this.birds.entries()) if (b.away <= 0) list.push([b.y + 8, this.birdArt(Math.floor(t * 2 + i) % 5 === 0 ? 1 : 0, b.flip), b.x, b.y - (b.hop < 0.12 ? 2 : 0)])
  }

  birdArt(f, flip) {
    this.art ??= {}
    return this.art[`${f}${flip}`] ??= (() => { const src = this.e.town.birds[f], c = document.createElement('canvas'), g = c.getContext('2d'); c.width = src.width; c.height = src.height; if (flip) { g.translate(c.width, 0); g.scale(-1, 1) } g.drawImage(src, 0, 0); return c })()
  }

  draw(put, t) {
    const { e } = this, { g } = e
    for (const o of e.town.objects) if (o.lit) {
      const x = o.px + 8, y = o.py + 7
      for (const [r, a] of [[26, 0.13], [18, 0.16], [11, 0.22]]) { g.fillStyle = `rgba(255,236,140,${a})`; for (let i = -r; i < r; i += 2) { const w = Math.round(Math.sqrt(r * r - i * i)); g.fillRect(x - w, y + i, w * 2, 2) } }
    }
    for (const b of this.bits) {
      if (b.wait > 0) continue
      if (b.img) { put(b.img, b.x - 4, b.y - 4); continue }
      g.fillStyle = b.col
      if (b.ring) { const r = Math.round((0.6 - b.life) * 14) + 2; g.fillRect(Math.round(b.x - r), Math.round(b.y), r * 2, 1); g.fillRect(Math.round(b.x - r + 2), Math.round(b.y - 2), r * 2 - 4, 1) } else g.fillRect(Math.round(b.x), Math.round(b.y - b.s), b.s, b.s)
    }
    if (e.still) return
    for (const b of this.birds) if (b.away > 0 && b.y > -20) put(this.birdArt(Math.floor(t * 14) % 2 ? 2 : 0, b.flip), b.x, b.y)
    for (const [i, o] of this.blooms.entries()) {
      const x = Math.round(o.x * T + 8 + Math.sin(t * 0.7 + i) * 13), y = Math.round(o.y * T + 2 + Math.sin(t * 1.9 + i * 2) * 7), open = Math.floor(t * 7 + i) % 2
      g.fillStyle = ['#ffffff', '#ffd75e', '#8fb4ff', '#ff9ab0'][i % 4]
      g.fillRect(x - (open ? 3 : 1), y, open ? 3 : 1, 3); g.fillRect(x + 1, y, open ? 3 : 1, 3)
      g.fillStyle = '#2b2340'; g.fillRect(x, y, 1, 4)
    }
  }
}
