import { useEffect, useRef } from 'react'
import usePointerFine from '../hooks/usePointerFine'

/**
 * A smooth custom cursor: a small dot that follows instantly and a
 * larger ring that lags behind and expands over [data-cursor="hover"]
 * elements (and links/buttons).
 */
export default function CustomCursor() {
  const fine = usePointerFine()
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const pos = useRef({ x: 0, y: 0 })
  const ring = useRef({ x: 0, y: 0 })
  const raf = useRef(null)

  useEffect(() => {
    if (!fine) return
    document.body.classList.add('custom-cursor-on')

    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`
      }
    }

    const loop = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.18
      ring.current.y += (pos.current.y - ring.current.y) * 0.18
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0) translate(-50%, -50%)`
      }
      raf.current = requestAnimationFrame(loop)
    }

    const over = (e) => {
      const interactive = e.target.closest(
        'a, button, [data-cursor="hover"], input, textarea',
      )
      ringRef.current?.classList.toggle('cursor-grow', !!interactive)
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    raf.current = requestAnimationFrame(loop)

    return () => {
      document.body.classList.remove('custom-cursor-on')
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
      cancelAnimationFrame(raf.current)
    }
  }, [fine])

  if (!fine) return null

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[120] h-1.5 w-1.5 rounded-full bg-accent"
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[119] h-9 w-9 rounded-full border border-accent/60 transition-[width,height,background-color,border-color] duration-200 [&.cursor-grow]:h-16 [&.cursor-grow]:w-16 [&.cursor-grow]:border-coral/70 [&.cursor-grow]:bg-coral/10"
      />
    </>
  )
}
