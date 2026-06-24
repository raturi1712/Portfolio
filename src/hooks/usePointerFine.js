import { useEffect, useState } from 'react'

/**
 * Returns true when the device supports a fine pointer with hover
 * (i.e. a real mouse). Used to conditionally enable the custom cursor.
 */
export default function usePointerFine() {
  const [fine, setFine] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    setFine(mq.matches)
    const handler = (e) => setFine(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  return fine
}
