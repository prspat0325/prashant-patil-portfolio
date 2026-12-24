import profile from '../data/profile'

// Seven skill groups on a heptagon. Coordinates are percentages, so the SVG
// lines and the HTML labels stay aligned at any size.
const nodes = profile.skillGroups.map((group, i, all) => {
  const angle = (i / all.length) * 2 * Math.PI - Math.PI / 2
  return { ...group, x: 50 + 37 * Math.cos(angle), y: 51 + 41 * Math.sin(angle) }
})
const outline = nodes.map((n) => `${n.x},${n.y}`).join(' ')

export default function ClusterWheel() {
  return (
    <nav className="wheel" aria-label="Skill groups">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <polygon className="wheel-face" points={outline} />
        {nodes.map((n) => (
          <g key={n.id}>
            <line className="spoke" x1="50" y1="51" x2={n.x} y2={n.y} />
            <line className="traffic" x1={n.x} y1={n.y} x2="50" y2="51" pathLength="100" />
          </g>
        ))}
      </svg>
      <span className="hub">Production</span>
      {nodes.map((n) => (
        <a key={n.id} className="node" href={`#${n.id}`} style={{ left: `${n.x}%`, top: `${n.y}%` }}>
          {n.category}
          <span className="pods" aria-hidden="true">
            {n.skills.map((s) => <i key={s} />)}
          </span>
        </a>
      ))}
    </nav>
  )
}
