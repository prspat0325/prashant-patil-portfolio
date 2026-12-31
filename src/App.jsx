import { useEffect, useState } from 'react'
import Game from './game/Game'
import Resume from './Resume'

// The game is the front page. Any #section link opens the plain resume instead.
const readHash = () => window.location.hash.slice(1)

export default function App() {
  const [hash, setHash] = useState(readHash)

  useEffect(() => {
    const update = () => setHash(readHash())
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  const plain = hash !== ''
  useEffect(() => {
    if (plain) document.getElementById(readHash())?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [plain])

  return plain ? <Resume /> : <Game />
}
