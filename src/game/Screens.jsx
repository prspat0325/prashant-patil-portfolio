import { forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react'
import { BUILDINGS, PLACES } from './places'

/* Speech box. A finishes the line, then moves to the next one. */
export const Talk = forwardRef(function Talk({ name, lines: start, still, onDone }, ref) {
  const [lines, setLines] = useState(start)
  const [pick, setPick] = useState(0)
  const [i, setI] = useState(0)
  const [shown, setShown] = useState(0)
  const line = lines[i].q ?? lines[i]
  const answers = lines[i].a
  const full = still || shown >= line.length

  useEffect(() => {
    if (full) return
    const id = setTimeout(() => setShown((n) => n + 2), 34)
    return () => clearTimeout(id)
  }, [shown, full])

  const next = () => {
    if (!full) setShown(line.length)
    else if (answers) choose(pick)
    else if (i < lines.length - 1) { setI(i + 1); setShown(0) } else onDone()
  }
  const choose = (n) => { setLines([...lines.slice(0, i + 1), ...answers[n][1]]); setI(i + 1); setShown(0); setPick(0) }
  useImperativeHandle(ref, () => ({
    a: next,
    b: () => (full && answers ? choose(answers.length - 1) : next()),
    move(dir) { if (full && answers) setPick((pick + (dir === 'up' || dir === 'left' ? answers.length - 1 : 1)) % answers.length) },
  }))

  return (
    <div className="g-talk" onClick={next}>
      {name && <strong>{name}</strong>}
      <p className="g-sr" role="status">{name ? `${name}: ` : ''}{line}{answers && ` Answers: ${answers.map((a) => a[0]).join(', ')}. ${answers[pick][0]} is selected.`}</p>
      <p aria-hidden="true">{full ? line : line.slice(0, shown)}<span className="g-unread">{full ? '' : line.slice(shown)}</span></p>
      {full && answers && (
        <div className="g-answers">
          {answers.map(([label], n) => <button type="button" key={label} className={n === pick ? 'on' : ''} onMouseDown={(e) => e.preventDefault()} onPointerEnter={() => setPick(n)} onClick={(e) => { e.stopPropagation(); choose(n) }}>{label}</button>)}
        </div>
      )}
      {full && !answers && <i className="g-more" />}
    </div>
  )
})

/* A building's page. The D-pad scrolls and picks links; A opens a link, scrolls on, or turns the page. */
export const Place = forwardRef(function Place({ id, still, onClose }, ref) {
  const { title, pages } = PLACES[id]
  const [page, setPage] = useState(0)
  const [more, setMore] = useState(false)
  const body = useRef(null)
  const isList = id === 'contact' || id === 'resume'

  const measure = () => {
    const b = body.current
    if (b) setMore(b.scrollTop + b.clientHeight < b.scrollHeight - 4)
  }
  useLayoutEffect(() => {
    body.current.scrollTop = 0
    const target = isList ? body.current.querySelector('a') : body.current
    target.focus({ preventScroll: true })
    measure()
    const seen = new ResizeObserver(measure)
    seen.observe(body.current)
    return () => seen.disconnect()
  }, [page, isList])

  const turn = (d) => setPage((p) => Math.max(0, Math.min(pages.length - 1, p + d)))
  const inView = (el) => {
    const a = el.getBoundingClientRect(), b = body.current.getBoundingClientRect()
    return a.top >= b.top - 2 && a.bottom <= b.bottom + 2
  }
  const scroll = (px) => body.current.scrollBy({ top: px, behavior: still ? 'auto' : 'smooth' })
  const active = () => [...body.current.querySelectorAll('a')].find((l) => l === document.activeElement && inView(l))

  useImperativeHandle(ref, () => ({
    move(dir) {
      if (dir === 'left' || dir === 'right') return turn(dir === 'left' ? -1 : 1)
      const d = dir === 'down' ? 1 : -1
      const links = [...body.current.querySelectorAll('a')].filter(inView)
      const now = links.indexOf(document.activeElement)
      const target = now === -1 ? (d === 1 ? links[0] : undefined) : links[now + d]
      if (target) target.focus({ preventScroll: true })
      else {
        if (!isList) body.current.focus({ preventScroll: true })
        scroll(d * 90)
      }
    },
    a() {
      const link = active()
      if (link) link.click()
      else if (more) scroll(body.current.clientHeight * 0.75)
      else if (page < pages.length - 1) turn(1)
      else onClose()
    },
  }))

  return (
    <section className="g-panel" role="dialog" aria-label={title}>
      <header>
        <h2>{title}</h2>
        {pages.length > 1 && (
          <div className="g-pages">
            <button type="button" aria-label="Previous page" disabled={page === 0} onClick={() => turn(-1)}><i className="g-tri left" /></button>
            <span>{page + 1} / {pages.length}</span>
            <button type="button" aria-label="Next page" disabled={page === pages.length - 1} onClick={() => turn(1)}><i className="g-tri right" /></button>
          </div>
        )}
        <button type="button" className="g-close" onClick={onClose}>Close</button>
      </header>
      <div className="g-body" ref={body} tabIndex={-1} onScroll={measure}>{pages[page]}</div>
      {more && <div className="g-fade" aria-hidden="true"><i className="g-more" /></div>}
    </section>
  )
})

/* Start menu: a list of everything, for people who would rather not walk. */
export const Menu = forwardRef(function Menu({ visited, start, onPick, onClose }, ref) {
  const grid = useRef(null)
  const items = [...BUILDINGS, 'resume']
  useEffect(() => { grid.current.children[Math.max(0, items.indexOf(start))].focus() }, [])

  useImperativeHandle(ref, () => ({
    move(dir) {
      const cells = [...grid.current.children]
      const now = cells.indexOf(document.activeElement)
      const to = now === -1 ? 0 : now + { up: -2, down: 2, left: -1, right: 1 }[dir]
      cells[Math.min(to, cells.length - 1)]?.focus()
    },
    a() { if (grid.current.contains(document.activeElement)) document.activeElement.click() },
  }))

  return (
    <section className="g-panel" role="dialog" aria-label="All places">
      <header><h2>All places</h2><button type="button" className="g-close" onClick={onClose}>Close</button></header>
      <div className="g-menu" ref={grid}>
        {items.map((id) => (
          <button type="button" key={id} onClick={() => onPick(id)}>
            {id === 'resume' ? 'Resume' : PLACES[id].title}
            {visited.has(id) && <><i className="g-tick" /><span className="g-sr"> (visited)</span></>}
          </button>
        ))}
      </div>
    </section>
  )
})
