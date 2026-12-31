import { INK, box, blob, sprite, hash } from './pixels'

const LEAF = ['#1f5f4a', '#2f8152', '#48a35a', '#74c465', '#a9de7a']
const PINK = ['#a8486f', '#d56a8e', '#f093ac', '#fbb9c6', '#ffe0e2']
const GOLD = ['#a3522f', '#d0772f', '#ee9f3c', '#f9c457', '#ffe58a']

export const tree = (kind = 'leaf') => sprite(32, 42, (r) => {
  const tones = { leaf: LEAF, pink: PINK, gold: GOLD }[kind]
  box(r, 12, 28, 8, 13, '#8f5a3c'); r(13, 29, 2, 11, '#b97b4d'); r(10, 38, 2, 3, INK); r(20, 38, 2, 3, INK)
  blob(r, [[9, 20, 8.5], [23, 20, 8.5], [16, 24, 9], [16, 12, 11.5]], tones, { seed: kind.length, grain: 0.5 })
  if (kind === 'leaf') for (const [x, y] of [[8, 19], [20, 12], [22, 23]]) { r(x, y, 3, 3, '#e8634f'); r(x, y, 1, 1, '#ffb199') }
})

export const pine = () => sprite(32, 46, (r) => {
  box(r, 13, 36, 6, 9, '#8f5a3c')
  for (const [top, h, half] of [[20, 19, 14], [11, 17, 12], [1, 16, 9]]) for (let i = 0; i < h; i++) {
    const w = Math.max(1, Math.round((i / h) * half) + (i % 5 === 4 ? 1 : 0))
    for (let x = -w; x < w; x++) {
      const edge = x === -w || x === w - 1 || i === h - 1
      const l = -x / w * 0.5 + 0.55 - i / h * 0.5 + (hash(x >> 1, i >> 1, top) - 0.5) * 0.4
      r(16 + x, top + i, 1, 1, edge ? '#173f3d' : ['#1d5a4c', '#28735a', '#3b9166', '#69b978'][Math.max(0, Math.min(3, Math.floor(l * 4)))])
    }
  }
})

export const palm = () => sprite(40, 46, (r) => {
  for (let i = 0; i < 27; i++) { const x = 18 + Math.sin(i / 11) * 3; r(x - 1, 45 - i, 6, 1, INK); r(x, 45 - i, 4, 1, i % 4 ? '#c08a55' : '#8f5a3c') }
  for (const [dx, dy] of [[-1, 0.05], [1, 0.05], [-0.8, -0.55], [0.8, -0.55], [-0.55, 0.7], [0.55, 0.7]]) for (let i = 0; i < 17; i++) {
    const x = 21 + dx * i, y = 17 + dy * i + (i * i) / 34
    const w = 5 - Math.abs(i - 7) * 0.35
    r(x - 1, y - w / 2 - 1, 3, w + 2, '#1f5f4a')
    r(x, y - w / 2, 1.5, w, i % 3 ? '#48a35a' : '#74c465')
  }
  box(r, 17, 17, 4, 4, '#8f5a3c'); box(r, 22, 18, 4, 4, '#8f5a3c')
})

export const bush = (bloom) => sprite(16, 14, (r) => {
  blob(r, [[5, 8, 5], [11, 8, 5], [8, 6, 5.5]], LEAF, { seed: 4, grain: 0.5 })
  if (bloom) for (const [x, y] of [[4, 5], [9, 3], [11, 8], [6, 9]]) { r(x, y, 2, 2, bloom); r(x, y, 1, 1, '#fff') }
})

export const rock = (big) => sprite(big ? 24 : 16, big ? 18 : 12, (r) => blob(r, big ? [[8, 11, 7], [16, 11, 6.5], [11, 8, 7]] : [[6, 7, 4.6], [10, 7, 4]], ['#6d6684', '#8d87a3', '#b3aec4', '#dcd9e6'], { grain: 0.15 }))

export const fence = (left, right, up, down) => sprite(16, 18, (r) => {
  if (up) box(r, 7, 0, 3, 10, '#f5ead8')
  for (const y of [7, 12]) { if (left) { r(0, y - 1, 7, 4, INK); r(0, y, 7, 2, '#fff8ea') } if (right) { r(10, y - 1, 6, 4, INK); r(10, y, 6, 2, '#fff8ea') } }
  if (down) box(r, 7, 14, 3, 4, '#f5ead8')
  box(r, 5, 3, 6, 15, '#fff8ea'); r(9, 4, 1, 13, '#d9c4b4'); r(6, 2, 4, 1, INK)
})

export const lamp = () => sprite(16, 36, (r) => {
  r(6, 10, 4, 24, INK); r(7, 10, 1, 24, '#7f8cab'); r(8, 10, 1, 24, '#4b566e'); box(r, 4, 32, 8, 4, '#5b6684')
  box(r, 3, 2, 10, 10, '#ffe89a'); r(5, 4, 3, 6, '#ffffff'); r(2, 1, 12, 2, INK); r(6, 0, 4, 1, INK)
})

export const bench = () => sprite(32, 16, (r) => {
  box(r, 1, 1, 30, 5, '#d9935a'); box(r, 0, 7, 32, 5, '#e8ab6d'); r(1, 8, 30, 1, '#ffd19a')
  for (const x of [3, 26]) box(r, x, 11, 3, 5, '#5b6684')
})

export const signpost = () => sprite(16, 18, (r) => {
  box(r, 6, 10, 4, 8, '#8f5a3c'); box(r, 0, 1, 16, 11, '#e0a868'); r(1, 2, 14, 1, '#ffd19a')
  r(3, 4, 10, 1, '#7b4a33'); r(3, 6, 8, 1, '#7b4a33'); r(3, 8, 9, 1, '#7b4a33')
})

export const board = () => sprite(48, 36, (r) => {
  for (const x of [5, 39]) box(r, x, 8, 4, 28, '#8f5a3c')
  box(r, 2, 8, 44, 22, '#c98d57'); box(r, 5, 11, 38, 16, '#4b7a63')
  for (const [x, y, w, h, c] of [[8, 13, 10, 12, '#fff'], [21, 13, 8, 7, '#ffe89a'], [31, 13, 9, 11, '#fff'], [22, 21, 7, 4, '#ffb9b0']]) { r(x, y, w, h, c); for (let j = y + 2; j < y + h - 1; j += 2) r(x + 1, j, w - 3, 1, '#7f8cab'); r(x + w / 2, y, 1, 1, '#e8634f') }
  for (let i = 0; i < 7; i++) { r(6 - i, 1 + i, 36 + i * 2, 1, INK); if (i) r(7 - i, 1 + i, 34 + i * 2, 1, i < 3 ? '#ff9068' : '#e8634f') } r(0, 8, 48, 1, INK)
})

export const mailbox = () => sprite(16, 24, (r) => {
  box(r, 5, 15, 6, 9, '#8c6f9c'); box(r, 1, 3, 14, 13, '#e8634f'); r(2, 4, 12, 2, '#ff9a80'); r(4, 8, 8, 2, INK); r(5, 11, 6, 3, '#fff'); r(3, 2, 10, 1, INK)
})

export const barrel = () => sprite(14, 18, (r) => { box(r, 1, 2, 12, 16, '#b9764a'); r(3, 3, 2, 14, '#dd9c67'); r(1, 6, 12, 2, '#5b5469'); r(1, 13, 12, 2, '#5b5469'); r(3, 1, 8, 1, INK); r(3, 3, 8, 1, '#7b4a33') })
export const crate = () => sprite(16, 17, (r) => { box(r, 0, 1, 16, 16, '#d49a5c'); box(r, 2, 6, 12, 9, '#b87c48', '#8f5a3c'); r(1, 2, 14, 3, '#edbd80'); for (let i = 0; i < 7; i++) r(4 + i, 13 - i, 2, 1, '#edbd80') })

const steel = (r, x, y, [l, m, d]) => {
  box(r, x, y, 46, 21, m); r(x + 1, y + 1, 44, 4, l); r(x + 1, y + 5, 44, 1, d)
  for (let i = 3; i < 44; i += 4) { r(x + i, y + 7, 1, 12, d); r(x + i + 1, y + 7, 1, 12, l) }
}
const HUES = [['#ff9a80', '#e8634f', '#b53f45'], ['#8be0d2', '#46b3ae', '#2f8791'], ['#ffe08a', '#f5b942', '#c98a2e'], ['#8fb4ff', '#4b7fce', '#325aa3']]
export const containers = () => sprite(64, 41, (r) => { steel(r, 0, 20, HUES[3]); r(46, 20, 18, 21, INK); r(47, 21, 16, 19, '#46b3ae'); for (let i = 49; i < 63; i += 4) r(i, 26, 1, 14, '#2f8791'); steel(r, 9, 0, HUES[0]) })

export const ship = () => sprite(128, 66, (r) => {
  for (let i = 0; i < 24; i++) { const a = Math.max(0, i - 2) * 0.55, b = i * 0.9; r(a, 40 + i, 128 - a - b, 1, INK); r(a + 1, 40 + i, 126 - a - b, 1, i < 3 ? '#fff6e0' : i < 13 ? '#2f4f91' : i < 15 ? '#fff' : '#d5514b') }
  steel(r, 32, 20, HUES[2]); steel(r, 78, 20, HUES[1]); steel(r, 52, 0, HUES[0])
  box(r, 6, 10, 24, 31, '#fffaf0'); r(7, 11, 22, 2, '#fff'); box(r, 4, 7, 28, 5, '#e8634f'); r(9, 16, 18, 6, INK); r(10, 17, 5, 4, '#8fd0f0'); r(16, 17, 5, 4, '#8fd0f0'); r(22, 17, 4, 4, '#8fd0f0')
  for (const x of [10, 17, 24]) r(x, 29, 3, 3, '#4b7fce'); box(r, 11, 0, 8, 8, '#f5b942'); r(12, 3, 6, 2, '#2f4f91')
  for (let i = 0; i < 6; i++) r(104 + i * 3, 45, 2, 2, '#8fb4ff')
})

export const sailboat = () => sprite(34, 40, (r) => {
  r(16, 1, 2, 30, INK)
  for (let i = 0; i < 26; i++) { const q = Math.floor(i * 0.5); r(18, 2 + i, 2 + q, 1, INK); if (i < 25) r(18, 2 + i, q + 1, 1, '#fffaf0'); r(15 - i * 0.4, 4 + i * 0.95, 1 + i * 0.4, 1, i % 8 < 4 ? '#ff9a80' : '#e8634f') }
  for (let i = 0; i < 8; i++) { r(1 + i, 31 + i, 32 - i * 2, 1, INK); if (i < 7) r(2 + i, 31 + i, 30 - i * 2, 1, i < 2 ? '#e8ab6d' : '#a5633f') }
})

export const umbrella = () => sprite(34, 32, (r) => {
  r(16, 10, 2, 20, INK); box(r, 20, 25, 13, 6, '#fffaf0'); r(22, 26, 3, 4, '#46b3ae'); r(28, 26, 3, 4, '#46b3ae')
  for (let i = 0; i < 14; i++) { const w = Math.round(Math.sqrt(1 - ((14 - i) / 15) ** 2) * 16); r(17 - w, i, w * 2, 1, INK); for (let x = 1 - w; x < w - 1; x++) r(17 + x, i, 1, i === 13 ? 0 : 1, Math.floor((x / Math.max(1, w) + 1) * 3) % 2 ? '#fffaf0' : '#ffb14e') }
})

export const veg = (k) => sprite(16, 16, (r) => {
  r(0, 2, 16, 14, '#8a5a41'); r(0, 8, 16, 1, '#6f4636'); r(0, 15, 16, 1, '#6f4636'); r(0, 2, 16, 1, '#a87355')
  for (const x of [1, 9]) for (const y of [2, 9]) { r(x, y, 6, 4, '#2f8152'); r(x + 1, y - 1, 4, 4, '#74c465'); r(x + 2, y - 1, 1, 2, '#c5ee9a'); if (k) { r(x + 1, y + 3, 2, 2, '#ff9a4a'); r(x + 4, y + 2, 2, 2, '#ff9a4a') } else { r(x + 2, y + 2, 3, 3, '#e8634f'); r(x + 2, y + 2, 1, 1, '#ffb199') } }
})

export const flower = (col, f) => sprite(8, 9, (r) => {
  r(3 + f, 5, 1, 4, '#2f8152'); r(1, 7, 2, 1, '#48a35a'); r(5, 6, 2, 1, '#48a35a')
  r(2 + f, 1, 3, 5, col); r(1 + f, 2, 5, 3, col); r(3 + f, 3, 1, 1, '#fff3b8')
})

export const grassTuft = (f) => sprite(16, 13, (r) => {
  for (let i = 0; i < 6; i++) { const x = i * 2.7, h = 7 + (i % 2) * 3; r(x, 13 - h, 2, h, '#1f6b4c'); r(x + (f ? 1 : 0), 12 - h, 1, 3, '#4eaf5f'); r(x + 1, 15 - h, 1, h - 3, '#3a9455') }
})

export const fountain = (f) => sprite(64, 60, (r, g) => {
  const oval = (cx, cy, a, b, col) => { for (let y = -b; y <= b; y++) { const w = Math.round(a * Math.sqrt(1 - (y / (b + 0.5)) ** 2)); r(cx - w, cy + y, w * 2, 1, col) } }
  oval(32, 44, 32, 15, INK); oval(32, 43, 31, 14, '#9d95ac'); oval(32, 40, 31, 14, '#eee9f2'); oval(32, 40, 27, 11, '#8f86a3'); oval(32, 42, 27, 9, '#4aa3df'); oval(32, 41, 24, 7, '#6fc0ee')
  for (let i = 0; i < 9; i++) r(12 + ((i * 17 + f * 5) % 40), 37 + ((i * 5) % 9), 5, 1, '#dff5ff')
  box(r, 26, 30, 12, 14, '#d9d3dd'); r(27, 31, 3, 12, '#fff')
  // Bronze ship's wheel
  for (const [c, grow] of [[INK, 1.1], ['#e0a63a', 0]]) for (let a = 0; a < 720; a++) {
    const t = (a / 720) * Math.PI * 2, spoke = a % 90 < 1
    for (let q = spoke ? 0 : 10.5 - grow; q < (spoke ? 17 + grow : 13 + grow); q += 0.5) { g.fillStyle = c === INK ? c : q > 13 ? '#c98a2e' : t > 3.1 && t < 5 ? '#ffe08a' : c; const s = spoke ? 1 + grow : 1; g.fillRect(Math.round(32 + Math.cos(t) * q - s / 2), Math.round(18 + Math.sin(t) * q - s / 2), Math.ceil(s), Math.ceil(s)) }
  }
  box(r, 29, 15, 6, 6, '#ffe08a')
  for (const d of [-1, 1]) for (let i = 0; i < 9; i++) { const k = (i + f / 4) / 9; r(32 + d * (7 + k * 14), 33 - Math.sin(k * 3) * 9 + k * 7, 2, 2, i % 2 ? '#fff' : '#9fdcf8') }
})

export const duck = () => sprite(12, 10, (r) => { box(r, 1, 4, 9, 5, '#fff'); box(r, 6, 0, 5, 6, '#fff'); r(7, 4, 3, 1, '#fff'); r(8, 2, 1, 1, INK); r(10, 3, 2, 2, '#ff9a4a') })
export const gull = (f) => sprite(16, 8, (r) => { r(6, 3, 4, 3, '#fff'); r(1, f ? 5 : 1, 5, 2, '#eef3fb'); r(10, f ? 5 : 1, 5, 2, '#eef3fb'); r(0, f ? 6 : 0, 2, 1, INK); r(14, f ? 6 : 0, 2, 1, INK); r(7, 6, 2, 1, '#ff9a4a') })
