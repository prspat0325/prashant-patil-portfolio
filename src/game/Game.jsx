import { useEffect, useRef, useState } from 'react'
import profile from '../data/profile'
import { Engine } from './engine'
import { BUILDINGS, PLACES } from './places'
import { Menu, Place, Talk } from './Screens'
import { OBJECT_LINES, WELCOME } from './town'
import './game.css'

const KEYS = {
  ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
  KeyW: 'up', KeyS: 'down', KeyA: 'left', KeyD: 'right',
  Enter: 'a', Space: 'a', KeyZ: 'a', Escape: 'b', KeyX: 'b', Backspace: 'b',
}
const STORE = 'town-visited'
const SOUND = 'town-sound'
const load = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback } }
const save = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* private mode */ } }

let audio
function blip(up) {
  audio ??= new AudioContext()
  audio.resume()
  const osc = audio.createOscillator(), gain = audio.createGain(), now = audio.currentTime
  osc.type = 'square'
  osc.frequency.setValueAtTime(up ? 520 : 390, now)
  osc.frequency.setValueAtTime(up ? 780 : 300, now + 0.06)
  gain.gain.setValueAtTime(0.045, now)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16)
  osc.connect(gain).connect(audio.destination)
  osc.start(now)
  osc.stop(now + 0.17)
}

function Dpad({ onPress, onRelease }) {
  const pad = useRef(null)
  const [dir, setDir] = useState(null)
  const live = useRef(null)

  const change = (next) => {
    if (next === live.current) return
    if (live.current) onRelease(live.current)
    live.current = next
    setDir(next)
    if (next) onPress(next)
  }
  const track = (e) => {
    const b = pad.current.getBoundingClientRect()
    const x = e.clientX - b.left - b.width / 2, y = e.clientY - b.top - b.height / 2
    if (Math.hypot(x, y) < b.width * 0.09) return
    change(Math.abs(x) > Math.abs(y) ? (x < 0 ? 'left' : 'right') : y < 0 ? 'up' : 'down')
  }
  return (
    <div
      className={`g-dpad ${dir ?? ''}`} ref={pad} role="group" aria-label="Direction pad"
      onPointerDown={(e) => { pad.current.setPointerCapture(e.pointerId); track(e) }}
      onPointerMove={(e) => live.current && track(e)}
      onPointerUp={() => change(null)} onPointerCancel={() => change(null)} onLostPointerCapture={() => change(null)}
      onMouseDown={(e) => e.preventDefault()} onContextMenu={(e) => e.preventDefault()}
    >
      {['up', 'left', 'right', 'down'].map((d) => (
        <button key={d} type="button" className={d} aria-label={`Move ${d}`} onClick={(e) => { if (e.detail === 0) { onPress(d); onRelease(d) } }}><i className={`g-tri ${d}`} /></button>
      ))}
    </div>
  )
}

// Acts on press for a snappy feel, except where a tap may open a link: browsers only allow that on click.
function RoundButton({ label, name, onPress, onRelease, waitForClick }) {
  const done = useRef(false)
  return (
    <button
      type="button" className={`g-round ${label.toLowerCase()}`} aria-label={name}
      onPointerDown={() => { done.current = !waitForClick(); if (done.current) onPress() }}
      onPointerUp={onRelease} onPointerCancel={onRelease} onPointerLeave={onRelease}
      onMouseDown={(e) => e.preventDefault()} onContextMenu={(e) => e.preventDefault()}
      onClick={(e) => { if (e.detail === 0 || !done.current) { onPress(); onRelease?.() } done.current = false }}
    >{label}</button>
  )
}

export default function Game() {
  const screen = useRef(null), canvas = useRef(null), engine = useRef(null), layer = useRef(null), chats = useRef(0), front = useRef(null), repeat = useRef(null)
  const [ui, setUi] = useState({ mode: 'title' })
  const [area, setArea] = useState(null)
  const [sitting, setSitting] = useState(false)
  const [heard, setHeard] = useState('')
  const [visited, setVisited] = useState(() => new Set(load(STORE, []).filter((k) => BUILDINGS.includes(k))))
  const [sound, setSound] = useState(() => load(SOUND, false))
  const [still, setStill] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const { mode } = ui

  const beep = (up) => sound && blip(up)
  const openPlace = (id, from) => {
    beep(true)
    const next = visited.has(id) || id === 'resume' ? visited : new Set(visited).add(id)
    if (next !== visited) { setVisited(next); save(STORE, [...next]) }
    setUi({ mode: 'place', id, from, finished: next !== visited && next.size === BUILDINGS.length })
  }
  const talk = (name, lines) => { beep(true); setUi({ mode: 'talk', n: ++chats.current, name, lines }) }
  const play = () => setUi({ mode: 'play' })
  const begin = () => talk(profile.identity.name, WELCOME)
  const close = () => {
    beep(false)
    if (ui.finished) return talk(null, ['You’ve been inside all eight buildings. Thanks for looking around!', 'The notice board in the plaza has the resume to take away.'])
    if (ui.from === 'menu') return setUi({ mode: 'menu', start: ui.id })
    play()
  }

  const onInteract = (thing) => {
    if (thing.npc) return talk(thing.npc.name, thing.lines)
    if (thing.type === 'react') { beep(true); return setHeard(thing.text) }
    if (thing.type === 'door') return openPlace(thing.place)
    if (thing.kind === 'board') return openPlace('resume')
    if (thing.kind === 'mailbox') return openPlace('contact')
    if (thing.kind === 'sign') return talk('Sign', [`${PLACES[thing.place].title}. Go up to the door and press A.`])
    if (OBJECT_LINES[thing.kind]) return talk(null, OBJECT_LINES[thing.kind])
  }

  const press = (key) => {
    if (key === 'start') {
      if (mode === 'title') return begin()
      beep(mode !== 'menu')
      return setUi(mode === 'menu' ? { mode: 'play' } : { mode: 'menu' })
    }
    if (mode === 'title') return key === 'a' && begin()
    if (mode === 'play') {
      if (key === 'a') engine.current.interact()
      else if (key === 'b' && engine.current.player.sit) engine.current.standUp()
      else if (key === 'b') engine.current.running = true
      else engine.current.press(key)
      return
    }
    if (key === 'a') front.current?.a()
    else if (key === 'b') mode === 'talk' ? front.current?.b() : close()
    else front.current?.move(key)
  }
  const release = (key) => {
    if (key === 'b') engine.current.running = false
    else engine.current.release(key)
  }

  // The listeners below live as long as the page, so they always call the newest handlers.
  const latest = useRef({})
  latest.current = { press, release, onInteract, mode }

  useEffect(() => {
    const e = new Engine(canvas.current, { onInteract: (t) => latest.current.onInteract(t), onArea: setArea, onSit: setSitting, layer: layer.current })
    engine.current = e
    if (import.meta.env.DEV) window.__engine = e
    const fit = () => e.resize(screen.current.clientWidth, screen.current.clientHeight)
    const watch = new ResizeObserver(fit)
    watch.observe(screen.current)
    fit()

    const down = (ev) => {
      const key = KEYS[ev.code]
      if (!key || ev.ctrlKey || ev.metaKey || ev.altKey) return
      const onControl = ev.target.closest?.('a, button')
      if (onControl && (ev.code === 'Enter' || ev.code === 'Space')) return
      ev.preventDefault()
      const playing = latest.current.mode === 'play'
      if (ev.repeat && (playing || key === 'a' || key === 'b')) return
      latest.current.press(key)
    }
    const up = (ev) => KEYS[ev.code] && KEYS[ev.code] !== 'a' && latest.current.release(KEYS[ev.code])
    const letGo = () => e.letGo()
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('blur', letGo)
    return () => {
      e.destroy()
      watch.disconnect()
      clearInterval(repeat.current)
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('blur', letGo)
    }
  }, [])

  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setStill(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const e = engine.current
    e.still = still
    e.visited = visited
    e.title = mode === 'title'
    e.paused = mode !== 'play'
    if (e.paused) e.letGo()
    if (mode === 'play' || mode === 'talk') screen.current.focus({ preventScroll: true })
  }, [mode, still, visited])

  // Holding the on-screen D-pad keeps scrolling lists and panels, as a held key does.
  const padPress = (dir) => {
    clearInterval(repeat.current)
    latest.current.press(dir)
    repeat.current = setInterval(() => latest.current.mode !== 'play' && latest.current.press(dir), 190)
  }
  const padRelease = (dir) => { clearInterval(repeat.current); release(dir) }
  const waitForClick = () => mode === 'place' || mode === 'menu'

  return (
    <div className="game">
      <header className="g-top">
        <h1>{profile.identity.name}<small>{profile.experience[0].role}</small></h1>
        <nav aria-label="Resume">
          <a className="g-btn dark" href={profile.resume} download>Download resume</a>
          <a className="g-btn" href="#resume">Read plain resume</a>
        </nav>
      </header>

      <main className="g-console">
        <div className="g-bezel">
          <div className="g-screen" ref={screen} tabIndex={-1}>
            <canvas ref={canvas} role="img" aria-label="Pixel-art map of a seaside town. Each building opens one section of the portfolio. Press Start for a list of all sections." />
            <div className={`g-says ${mode === 'play' ? '' : 'off'}`} ref={layer} aria-hidden="true" />
            <p className="g-sr" role="status">{mode === 'play' ? heard : ''}</p>
            {mode === 'play' && sitting && <p className="g-hint">Any direction to get up</p>}
            {mode === 'title' && (
              <div className="g-title" onClick={begin}>
                <p className="g-logo">DevOps Harbour</p>
                <p>Walk around and explore my work</p>
                <button type="button" onClick={(e) => { e.stopPropagation(); begin() }}>Press Start</button>
              </div>
            )}
            {(mode === 'play' || mode === 'talk') && (
              <div className="g-hud">
                <span className="g-area">{area}</span>
                <span className="g-count">{visited.size} of {BUILDINGS.length} visited</span>
              </div>
            )}
            {mode === 'talk' && <Talk key={ui.n} ref={front} name={ui.name} lines={ui.lines} still={still} onDone={play} />}
            {mode === 'place' && <Place key={ui.id} ref={front} id={ui.id} still={still} onClose={close} />}
            {mode === 'menu' && <Menu ref={front} visited={visited} start={ui.start} onPick={(id) => openPlace(id, 'menu')} onClose={close} />}
          </div>
        </div>
        <Dpad onPress={padPress} onRelease={padRelease} />
        <div className="g-ab">
          <RoundButton label="B" name="B button: back, or hold to run" onPress={() => press('b')} onRelease={() => release('b')} waitForClick={waitForClick} />
          <RoundButton label="A" name="A button: select" onPress={() => press('a')} waitForClick={waitForClick} />
        </div>
        <button type="button" className="g-pill sound" aria-pressed={sound} onMouseDown={(e) => e.preventDefault()} onClick={() => { setSound(!sound); save(SOUND, !sound); if (!sound) blip(true) }}>Sound {sound ? 'on' : 'off'}</button>
        <button type="button" className="g-pill start" onMouseDown={(e) => e.preventDefault()} onClick={() => press('start')}>Start</button>
      </main>

      <p className="g-help">Arrow keys or WASD to walk, Enter or Z for A, Esc or X for B. Hold B to run.</p>
    </div>
  )
}
