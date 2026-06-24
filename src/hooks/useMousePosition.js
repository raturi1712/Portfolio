import { useEffect, useState } from 'react'

/**
 * Tracks the global mouse position.
 * Returns { x, y } in pixels and { nx, ny } normalized to [-1, 1]
 * relative to the viewport center (handy for parallax / tilt).
 */
export default function useMousePosition() {
  const [pos, setPos] = useState({ x: 0, y: 0, nx: 0, ny: 0 })

  useEffect(() => {
    const handle = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2
      const ny = (e.clientY / window.innerHeight - 0.5) * 2
      setPos({ x: e.clientX, y: e.clientY, nx, ny })
    }
    window.addEventListener('mousemove', handle)
    return () => window.removeEventListener('mousemove', handle)
  }, [])

  return pos
}
