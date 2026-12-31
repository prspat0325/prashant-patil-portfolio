// Small pixel-drawing toolkit. Every picture in the game is drawn in code with these helpers.
export const T = 16
export const INK = '#2b2340'

export function hash(x, y, s = 0) {
  let h = (x * 374761393 + y * 668265263 + s * 1274126177) | 0
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}

// Smooth value noise, 0..1
export function noise(x, y, s = 0) {
  const xi = Math.floor(x), yi = Math.floor(y)
  const f = (t) => t * t * (3 - 2 * t)
  const u = f(x - xi), v = f(y - yi)
  const a = hash(xi, yi, s), b = hash(xi + 1, yi, s), c = hash(xi, yi + 1, s), d = hash(xi + 1, yi + 1, s)
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v
}

export function sprite(w, h, draw) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const g = c.getContext('2d')
  const r = (x, y, rw, rh, col) => {
    g.fillStyle = col
    g.fillRect(Math.round(x), Math.round(y), Math.round(rw), Math.round(rh))
  }
  draw(r, g)
  return c
}

export const flip = (img) =>
  sprite(img.width, img.height, (r, g) => {
    g.translate(img.width, 0)
    g.scale(-1, 1)
    g.drawImage(img, 0, 0)
  })

// Outlined rectangle
export function box(r, x, y, w, h, fill, line = INK) {
  r(x, y, w, h, line)
  r(x + 1, y + 1, w - 2, h - 2, fill)
}

// Shaded cluster of circles: leaves, bushes, rocks, clouds. `tones` runs dark to light.
export function blob(r, circles, tones, { grain = 0.35, seed = 1, line = INK } = {}) {
  const inside = (x, y) => {
    for (let i = circles.length - 1; i >= 0; i--) {
      const [cx, cy, rad] = circles[i]
      const dx = x + 0.5 - cx, dy = y + 0.5 - cy
      if (dx * dx + dy * dy <= rad * rad) return [dx / rad, dy / rad]
    }
    return null
  }
  const x0 = Math.floor(Math.min(...circles.map((c) => c[0] - c[2]))) - 1
  const x1 = Math.ceil(Math.max(...circles.map((c) => c[0] + c[2]))) + 1
  const y0 = Math.floor(Math.min(...circles.map((c) => c[1] - c[2]))) - 1
  const y1 = Math.ceil(Math.max(...circles.map((c) => c[1] + c[2]))) + 1
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const n = inside(x, y)
      if (!n) continue
      const edge = !inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1) || !inside(x, y + 1)
      if (edge && line) {
        r(x, y, 1, 1, line)
        continue
      }
      const light = -n[0] * 0.45 - n[1] * 0.75 + (hash(x >> 1, y >> 1, seed) - 0.5) * grain
      const i = Math.max(0, Math.min(tones.length - 1, Math.floor((light + 0.85) / 1.7 * tones.length)))
      r(x, y, 1, 1, tones[i])
    }
  }
}

// Five-pixel-high lettering for signs on buildings.
const GLYPHS = {
  A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110',
  E: '111100110100111', F: '111100110100100', G: '011100101101011', H: '101101111101101',
  I: '11111', J: '001001001101010', K: '101101110101101', L: '100100100100111',
  M: '1000111011101011000110001', N: '10011101101110011001', O: '010101101101010',
  P: '110101110100100', R: '110101110101101', S: '011100010001110', T: '111010010010010',
  U: '101101101101111', V: '101101101101010', W: '1000110001101011101110001', X: '101101010101101',
  Y: '101101010010010', ' ': '0000000000',
}
export const textWidth = (s) => [...s].reduce((w, ch) => w + GLYPHS[ch].length / 5 + 1, -1)
export function text(r, s, x, y, col) {
  for (const ch of s) {
    const bits = GLYPHS[ch]
    const w = bits.length / 5
    ;[...bits].forEach((b, i) => b === '1' && r(x + (i % w), y + Math.floor(i / w), 1, 1, col))
    x += w + 1
  }
}
