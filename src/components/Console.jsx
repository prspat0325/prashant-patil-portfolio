import { useEffect, useRef, useState } from 'react'
import { run, suggestions } from '../kubectl'

const first = 'kubectl get incidents'

export default function Console() {
  const [log, setLog] = useState([{ cmd: first, out: run(first) }])
  const [value, setValue] = useState('')
  const [cursor, setCursor] = useState(null)
  const screen = useRef(null)
  const history = log.map((l) => l.cmd)

  // Bring the newest command to the top of the panel, without moving the page.
  useEffect(() => {
    const el = screen.current
    const last = el.lastElementChild
    if (last) el.scrollTop = last.offsetTop - el.offsetTop - 16
  }, [log])

  function submit(cmd) {
    if (!cmd.trim()) return
    setLog(cmd.trim() === 'clear' ? [] : [...log, { cmd, out: run(cmd) }])
    setValue('')
    setCursor(null)
  }

  function onKeyDown(e) {
    if ((e.key !== 'ArrowUp' && e.key !== 'ArrowDown') || !history.length) return
    e.preventDefault()
    const next = (cursor ?? history.length) + (e.key === 'ArrowUp' ? -1 : 1)
    const clamped = Math.max(0, Math.min(history.length, next))
    setCursor(clamped)
    setValue(history[clamped] ?? '')
  }

  return (
    <div className="console">
      <div className="console-screen" ref={screen} role="log" aria-label="Console output" tabIndex={0}>
        {log.map((l, i) => (
          <div key={i} className="entry">
            <p><b>$</b> {l.cmd}</p>
            <pre>{l.out}</pre>
          </div>
        ))}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); submit(value) }}>
        <label htmlFor="cmd" aria-label="Command">$</label>
        <input
          id="cmd" value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={onKeyDown}
          placeholder="kubectl get projects" autoComplete="off" autoCapitalize="none" spellCheck="false"
        />
        <button type="submit">Run</button>
      </form>
      <div className="suggestions">
        {suggestions.map((s) => <button type="button" key={s} onClick={() => submit(s)}>{s}</button>)}
      </div>
    </div>
  )
}
