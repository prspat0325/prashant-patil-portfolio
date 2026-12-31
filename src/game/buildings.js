import { INK, box, blob, sprite, text, textWidth } from './pixels'

const GLASS = ['#4f8fc9', '#8fd0f0', '#d8f4ff']

function pane(r, x, y, w, h, frame = '#fff6e0', glass = GLASS) {
  box(r, x, y, w, h, frame)
  r(x + 2, y + 2, w - 4, h - 4, glass[1])
  r(x + 2, y + h - 4, w - 4, 2, glass[0])
  for (let i = 0; i < Math.min(w, h) - 5; i++) r(x + w - 4 - i, y + 2 + i, 1, 1, glass[2])
  if (w > 11) r(x + (w >> 1) - 1, y + 1, 2, h - 2, frame)
  if (h > 11) r(x + 1, y + (h >> 1), w - 2, 1, frame)
}

function door(r, x, y, w, h, [light, mid, dark], knob = '#ffd75e') {
  box(r, x, y, w, h, mid)
  r(x + 1, y + 1, w - 2, 1, light)
  const leaves = w > 18 ? 2 : 1
  const lw = (w - 2) / leaves
  for (let i = 0; i < leaves; i++) {
    const lx = x + 1 + i * lw
    r(lx + 2, y + 4, lw - 4, 6, dark)
    r(lx + 3, y + 5, lw - 6, 5, light)
    r(lx + 2, y + 13, lw - 4, h - 16, dark)
    r(lx + 3, y + 14, lw - 6, h - 18, mid)
    r(leaves === 2 && i === 0 ? lx + lw - 2 : lx + (leaves === 2 ? 1 : lw - 3), y + 11, 2, 2, knob)
  }
  if (leaves === 2) r(x + w / 2 - 0.5, y + 1, 1, h - 1, INK)
}

// Sloped roof made of overlapping tiles
function roof(r, x, y, w, h, [light, mid, dark], slope = 0.6) {
  for (let i = 0; i < h; i++) {
    const inset = Math.round((h - 1 - i) * slope)
    const rx = x + inset, rw = w - inset * 2
    const band = Math.floor(i / 5), k = i % 5
    r(rx, y + i, rw, 1, INK)
    if (i === 0) continue
    r(rx + 1, y + i, rw - 2, 1, k === 4 ? dark : k === 0 || i < 4 ? light : mid)
    if (k !== 4) for (let c = x + ((band % 2) * 4); c < x + w; c += 8) if (c > rx + 1 && c < rx + rw - 2) r(c, y + i, 1, 1, dark)
  }
  r(x - 1, y + h, w + 2, 4, INK)
  r(x, y + h + 1, w, 1, light)
  r(x, y + h + 2, w, 1, dark)
}

function wall(r, x, y, w, h, [light, mid, dark], base = ['#a99fb0', '#857b92']) {
  box(r, x, y, w, h, mid)
  r(x + 1, y + 1, 2, h - 2, light)
  r(x + w - 4, y + 1, 3, h - 2, dark)
  r(x + 1, y + 1, w - 2, 3, dark)
  if (base) {
    r(x + 1, y + h - 5, w - 2, 4, base[0])
    r(x + 1, y + h - 2, w - 2, 1, base[1])
    for (let i = x + 6; i < x + w - 3; i += 8) r(i, y + h - 5, 1, 4, base[1])
  }
}

function bricks(r, x, y, w, h, line) {
  for (let j = 0; j < h; j += 4) {
    r(x, y + j, w, 1, line)
    for (let i = (j / 4) % 2 ? 4 : 0; i < w; i += 8) r(x + i, y + j, 1, Math.min(4, h - j), line)
  }
}

function plate(r, label, cx, y, bg, fg, line = INK) {
  const w = textWidth(label) + 8
  const x = Math.round(cx - w / 2)
  box(r, x, y, w, 11, bg, line)
  r(x + 1, y + 1, w - 2, 1, '#ffffff66')
  text(r, label, x + 4, y + 3, fg)
}

function flowerbox(r, x, y, w) {
  box(r, x, y, w, 4, '#9a5a3c')
  for (let i = 0; i < w - 1; i += 3) {
    r(x + i, y - 2, 2, 2, ['#ff6b81', '#ffd75e', '#ffffff'][(i / 3) % 3])
    r(x + i + 1, y - 1, 1, 1, '#4e9c50')
  }
}

const step = (r, x, y, w) => {
  r(x, y, w, 3, INK)
  r(x + 1, y, w - 2, 2, '#d9d3dd')
}

/* About: a cottage */
export const home = () => sprite(80, 84, (r) => {
  box(r, 57, 3, 12, 22, '#b86a55'); bricks(r, 58, 5, 10, 18, '#8d4a43'); box(r, 55, 1, 16, 5, '#d9d3dd')
  wall(r, 5, 44, 70, 39, ['#fffaf0', '#ffeecb', '#e8c999'])
  for (const x of [6, 26, 52, 72]) r(x, 48, 2, 30, '#b98353')
  roof(r, 1, 11, 78, 35, ['#ff9068', '#e8634f', '#b53f45'], 0.42)
  // Dormer
  for (let i = 0; i < 11; i++) { r(39 - i, 17 + i, 2 + i * 2, 1, INK); if (i > 1) r(41 - i, 17 + i, i * 2 - 2, 1, '#ff9068') }
  box(r, 31, 28, 18, 15, '#ffeecb'); pane(r, 34, 30, 12, 11)
  pane(r, 10, 57, 14, 14); flowerbox(r, 9, 71, 16)
  pane(r, 56, 57, 14, 14); flowerbox(r, 55, 71, 16)
  door(r, 32, 60, 16, 23, ['#7fb4e8', '#4b7fce', '#325aa3'])
  plate(r, 'ABOUT', 40, 48, '#fff6e0', '#7a3b3f')
  step(r, 30, 81, 20)
})

/* Education: a schoolhouse with a clock gable */
export const school = () => sprite(96, 92, (r) => {
  wall(r, 4, 48, 88, 43, ['#ffe9a8', '#f7cf77', '#d9a24f'])
  bricks(r, 7, 53, 82, 32, '#eabb62')
  roof(r, 0, 22, 96, 26, ['#6fcf97', '#3fa577', '#2a7563'], 0.5)
  // Bell and clock gable
  box(r, 41, 0, 14, 3, '#e8634f'); box(r, 42, 2, 12, 12, '#fff6e0'); r(45, 5, 6, 7, '#5d4a63'); r(46, 5, 4, 5, '#ffd75e'); r(47, 10, 2, 2, '#c98a2e')
  for (let i = 0; i < 18; i++) { r(47 - i * 1.15, 13 + i, 2 + i * 2.3, 1, INK); if (i > 1) r(48 - i * 1.15, 13 + i, i * 2.3, 1, i < 4 ? '#6fcf97' : '#3fa577') }
  box(r, 28, 30, 40, 36, '#fff0c4'); r(29, 31, 38, 2, '#d9a24f')
  blob(r, [[48, 42, 8]], ['#ffffff'], { grain: 0 }); r(47, 37, 2, 6, INK); r(48, 42, 4, 1, INK); r(47, 41, 2, 2, '#e8634f')
  pane(r, 9, 58, 16, 18); pane(r, 71, 58, 16, 18)
  plate(r, 'EDUCATION', 48, 52, '#2a7563', '#fff6e0')
  door(r, 36, 66, 24, 25, ['#d98a5b', '#b0603f', '#7e3f35'])
  step(r, 33, 89, 30)
})

/* Certifications: a columned trophy hall */
export const hall = () => sprite(96, 90, (r) => {
  wall(r, 5, 36, 86, 50, ['#fdfbff', '#e6e0f0', '#b9afcf'], null)
  r(8, 42, 80, 40, '#a398bf')
  // Pediment
  for (let i = 0; i < 26; i++) { r(47 - i * 1.85, 6 + i, 2 + i * 3.7, 1, INK); if (i > 1) r(48 - i * 1.85, 6 + i, i * 3.7, 1, i < 5 ? '#ffffff' : '#efeaf7') }
  for (let i = 9; i < 23; i++) r(48 - (i - 5) * 1.85, 7 + i, (i - 5) * 3.7, 1, '#c9bfe0')
  // Trophy
  box(r, 42, 13, 12, 9, '#ffd75e'); r(39, 14, 3, 1, INK); r(38, 15, 1, 3, INK); r(39, 18, 3, 1, INK); r(54, 14, 3, 1, INK); r(57, 15, 1, 3, INK); r(54, 18, 3, 1, INK)
  r(44, 14, 2, 6, '#fff3b8'); r(46, 22, 4, 4, '#c98a2e'); box(r, 43, 25, 10, 4, '#e0a63a')
  box(r, 0, 31, 96, 6, '#ffd75e'); r(1, 32, 94, 1, '#fff3b8'); r(1, 35, 94, 1, '#d69a35')
  box(r, 2, 36, 92, 6, '#efeaf7')
  for (const x of [8, 24, 62, 78]) {
    box(r, x, 42, 10, 40, '#f7f4fc'); r(x + 2, 43, 2, 38, '#ffffff'); r(x + 6, 43, 1, 38, '#c9bfe0'); r(x + 8, 43, 1, 38, '#b9afcf')
    box(r, x - 1, 41, 12, 4, '#ffffff'); box(r, x - 1, 79, 12, 4, '#ffffff')
  }
  door(r, 36, 58, 24, 26, ['#b98be8', '#8457c2', '#5d3a94'])
  plate(r, 'CERTIFICATIONS', 48, 45, '#5d3a94', '#ffe89a')
  box(r, 3, 82, 90, 4, '#ffffff'); box(r, 0, 85, 96, 5, '#d5cce6'); r(1, 86, 94, 1, '#ffffff')
})

/* Projects: a lab with an observatory dome */
export const lab = () => sprite(96, 96, (r, g) => {
  wall(r, 3, 48, 90, 47, ['#ffffff', '#e3f2f1', '#a9cfd0'], ['#6ea7ad', '#4b7f8c'])
  box(r, 0, 42, 96, 9, '#46b3ae'); r(1, 43, 94, 2, '#8be0d2'); r(1, 48, 94, 2, '#2f8791')
  // Dome
  blob(r, [[34, 40, 25]], ['#7a9bb8', '#a6c4d8', '#d2e6ef', '#f5fcff'], { grain: 0.06 })
  g.clearRect(0, 66, 0, 0)
  box(r, 7, 38, 54, 7, '#cfdfe8'); r(8, 39, 52, 2, '#ffffff')
  box(r, 0, 42, 96, 9, '#46b3ae'); r(1, 43, 94, 2, '#8be0d2'); r(1, 48, 94, 2, '#2f8791')
  r(3, 51, 90, 1, INK); r(4, 52, 88, 14, '#e3f2f1'); r(4, 52, 88, 3, '#a9cfd0'); r(4, 52, 2, 14, '#fff'); r(89, 52, 3, 14, '#a9cfd0')
  // Slit and telescope
  for (let i = 0; i < 20; i++) r(37 + i * 0.35, 17 + i, 9, 1, i === 0 || i === 19 ? INK : '#3b3560')
  for (let i = 0; i < 15; i++) { r(40 + i, 24 - i * 0.8, 7, 5, INK) }
  for (let i = 0; i < 14; i++) { r(41 + i, 25 - i * 0.8, 5, 3, i > 10 ? '#ffd75e' : '#f08a5d') }
  // Dish
  r(77, 30, 2, 12, INK); box(r, 73, 38, 10, 5, '#cfdfe8')
  for (let i = 0; i < 12; i++) { const w = Math.round(Math.sqrt(144 - i * i) * 0.8); r(78 - w + i * 0.4, 19 + i, w * 2, 1, INK); if (w > 1) r(79 - w + i * 0.4, 19 + i, w * 2 - 2, 1, i < 3 ? '#fff' : '#c5d8e4') }
  r(77, 13, 1, 7, INK); r(76, 11, 3, 3, '#ff6b81')
  for (const x of [8, 72]) { box(r, x, 63, 16, 16, '#2f8791'); blob(r, [[x + 8, 71, 7]], [GLASS[0], GLASS[1], GLASS[2]], { grain: 0 }) }
  plate(r, 'PROJECTS', 48, 55, '#2b3a67', '#8be0d2')
  door(r, 36, 70, 24, 25, ['#8be0d2', '#46b3ae', '#2f8791'], '#fff')
  step(r, 33, 93, 30)
})

/* Experience: a glass office tower */
export const office = () => sprite(96, 110, (r) => {
  r(80, 0, 2, 14, INK)
  box(r, 14, 6, 22, 10, '#b9c4d8'); for (let i = 17; i < 33; i += 3) r(i, 8, 1, 6, '#7f8cab')
  box(r, 42, 9, 14, 7, '#cdd6e6')
  box(r, 6, 14, 84, 80, '#3a5fae'); r(7, 15, 82, 2, '#9fc3ff')
  box(r, 3, 13, 90, 6, '#eef3fb'); r(4, 17, 88, 1, '#aab8d4')
  for (let row = 0; row < 5; row++) for (let col = 0; col < 7; col++) {
    const x = 11 + col * 11, y = 23 + row * 11
    r(x, y, 8, 8, '#24407f')
    const lit = (row * 5 + col * 3) % 7 === 0
    r(x, y, 8, 7, lit ? '#ffe89a' : '#79b6ee')
    r(x, y + 5, 8, 2, lit ? '#f5c451' : '#568fd6')
    if (!lit) { r(x + 5, y, 2, 1, '#dff3ff'); r(x + 4, y + 1, 2, 1, '#dff3ff'); r(x + 3, y + 2, 2, 1, '#dff3ff') }
  }
  r(86, 19, 3, 74, '#2c4b92'); r(7, 19, 2, 74, '#5f8adb')
  wall(r, 2, 78, 92, 31, ['#ffffff', '#e4e9f4', '#aab8d4'], ['#7f8cab', '#5f6b8d'])
  r(5, 84, 86, 18, '#5f8adb'); r(5, 84, 86, 3, '#24407f'); r(5, 98, 86, 4, '#3a5fae')
  for (let x = 14; x < 91; x += 11) r(x, 84, 1, 18, '#e4e9f4')
  door(r, 34, 85, 28, 24, ['#d8f4ff', '#8fd0f0', '#4f8fc9'], '#fff')
  box(r, 20, 74, 56, 12, '#1f3a7a'); text(r, 'EXPERIENCE', 48 - textWidth('EXPERIENCE') / 2, 78, '#ffffff'); r(21, 75, 54, 1, '#5f8adb')
  step(r, 31, 107, 34)
})

/* Skills: a training hall */
export const dojo = () => sprite(96, 84, (r) => {
  wall(r, 6, 42, 84, 41, ['#fff3da', '#f3dcb0', '#cfa878'], ['#7b5a4b', '#5c4039'])
  for (const x of [7, 28, 64, 85]) { r(x, 46, 4, 32, '#a5522f'); r(x, 46, 1, 32, '#d07b46') }
  r(7, 54, 82, 2, '#a5522f')
  roof(r, 4, 24, 88, 17, ['#7f86d9', '#535bb8', '#383a87'], 0.35)
  // Upturned eaves
  for (const [x, d] of [[0, 1], [95, -1]]) for (let i = 0; i < 9; i++) { r(x + d * i, 36 + i * 0.8, 1, 5, INK); if (i > 0) r(x + d * i, 37 + i * 0.8, 1, 2, '#7f86d9') }
  roof(r, 20, 5, 56, 14, ['#7f86d9', '#535bb8', '#383a87'], 0.6)
  box(r, 26, 3, 44, 5, '#ffd75e'); r(24, 0, 4, 6, INK); r(25, 1, 2, 4, '#ffd75e'); r(68, 0, 4, 6, INK); r(69, 1, 2, 4, '#ffd75e')
  // Paper screens
  for (const x of [13, 70]) { box(r, x, 58, 13, 18, '#fffaf0', '#7b3f2c'); r(x + 4, 59, 1, 16, '#d9a77a'); r(x + 8, 59, 1, 16, '#d9a77a'); r(x + 1, 64, 11, 1, '#d9a77a'); r(x + 1, 70, 11, 1, '#d9a77a') }
  // Lanterns
  for (const x of [30, 59]) { r(x + 3, 45, 1, 3, INK); box(r, x, 47, 7, 9, '#ff6b5e'); r(x + 1, 49, 5, 1, '#ffb199'); r(x + 1, 52, 5, 1, '#c93f45') }
  door(r, 36, 60, 24, 23, ['#e5a566', '#c67a45', '#8a4a34'], '#383a87')
  plate(r, 'SKILLS', 48, 47, '#c93f45', '#fff3da')
  step(r, 33, 81, 30)
})

/* Issues resolved: a repair shop */
export const repair = () => sprite(96, 82, (r) => {
  wall(r, 3, 34, 90, 47, ['#f2a37e', '#db7a5d', '#a9514b'], ['#7c7488', '#5b5469'])
  bricks(r, 6, 40, 84, 36, '#c0644f')
  // Corrugated roof
  box(r, 0, 18, 96, 19, '#a9b7c6'); for (let x = 3; x < 95; x += 5) { r(x, 19, 2, 17, '#d8e2ea'); r(x + 2, 19, 1, 17, '#7f8ea3') } r(1, 34, 94, 2, '#7f8ea3')
  // Beacon base, vent
  box(r, 12, 8, 14, 12, '#8593a8'); r(14, 10, 10, 1, INK); r(14, 13, 10, 1, INK); r(14, 16, 10, 1, INK)
  box(r, 76, 13, 10, 6, '#5b5469')
  // Wrench sign
  box(r, 34, 3, 28, 20, '#ffd75e'); for (let i = 0; i < 12; i++) r(41 + i, 17 - i, 3, 3, '#5b5469')
  for (const [x, y] of [[38, 16], [52, 5]]) { r(x, y, 6, 5, '#5b5469') } r(38, 18, 3, 2, '#ffd75e'); r(55, 5, 3, 2, '#ffd75e')
  // Roll-up door and tools
  box(r, 65, 50, 25, 30, '#e8edf2'); for (let y = 53; y < 79; y += 4) r(66, y, 23, 1, '#a9b7c6'); r(75, 74, 5, 2, INK)
  pane(r, 9, 52, 20, 14, '#ffd75e')
  r(3, 70, 0, 0, INK)
  door(r, 34, 57, 28, 24, ['#6b7890', '#4b566e', '#343c52'])
  plate(r, 'ISSUES FIXED', 48, 41, '#343c52', '#ffd75e')
  for (let x = 32; x < 64; x += 8) { r(x, 79, 4, 3, '#ffd75e'); r(x + 4, 79, 4, 3, INK) }
})

/* Contact: the post office */
export const post = () => sprite(80, 80, (r) => {
  wall(r, 4, 36, 72, 43, ['#fff', '#ffe3dc', '#e3a9a4'], ['#8c6f9c', '#6b527c'])
  roof(r, 0, 14, 80, 22, ['#ffb14e', '#f08a3c', '#b95a35'], 0.35)
  // Envelope sign
  box(r, 27, 0, 26, 18, '#ffffff'); for (let i = 0; i < 11; i++) { r(29 + i, 2 + i * 0.7, 1, 2, '#e8634f'); r(50 - i, 2 + i * 0.7, 1, 2, '#e8634f') } r(39, 18, 2, 4, INK)
  // Awning
  for (let i = 0; i < 11; i++) { r(3, 49, 0, 0, INK) }
  pane(r, 8, 53, 17, 15); pane(r, 55, 53, 17, 15)
  for (const x of [6, 53]) { r(x - 1, 49, 22, 8, INK); for (let i = 0; i < 5; i++) r(x + i * 4, 50, 4, 5 + (i % 2), i % 2 ? '#fff' : '#e8634f') }
  door(r, 32, 56, 16, 23, ['#ffcf6b', '#f0a53c', '#b9702f'], '#fff')
  plate(r, 'CONTACT', 40, 41, '#e8634f', '#ffffff')
  step(r, 30, 77, 20)
})

export const lighthouse = () => sprite(36, 92, (r) => {
  for (let y = 26; y < 86; y++) {
    const half = 8 + (y - 26) * 0.09
    const red = Math.floor((y - 26) / 12) % 2 === 0
    r(18 - half - 1, y, half * 2 + 2, 1, INK)
    r(18 - half, y, half * 2, 1, red ? '#e8634f' : '#fffaf0')
    r(18 - half, y, 3, 1, red ? '#ff9a80' : '#ffffff')
    r(18 + half - 4, y, 4, 1, red ? '#b53f45' : '#d3c7d6')
  }
  box(r, 6, 22, 24, 5, '#5b5469'); for (let x = 7; x < 30; x += 4) r(x, 17, 1, 5, INK); r(6, 17, 24, 1, INK)
  box(r, 10, 10, 16, 13, '#fff3b8'); r(17, 11, 1, 11, INK); r(12, 12, 3, 9, '#ffffff')
  for (let i = 0; i < 8; i++) r(17 - i * 1.4, 3 + i, 2 + i * 2.8, 1, i === 7 ? INK : i < 2 ? INK : '#e8634f'); r(17, 0, 2, 4, INK)
  pane(r, 14, 40, 8, 9); box(r, 13, 70, 10, 16, '#4b7fce'); r(20, 78, 1, 2, '#ffd75e')
  box(r, 2, 85, 32, 7, '#b9afc4'); r(3, 86, 30, 2, '#e6e0ec')
})
