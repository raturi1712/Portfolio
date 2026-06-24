import { useEffect, useState } from 'react'

/**
 * Cycles through `words`, typing then erasing each one.
 */
export default function TypingText({
  words = [],
  typingSpeed = 90,
  erasingSpeed = 45,
  pause = 1400,
  className = '',
}) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [phase, setPhase] = useState('typing') // typing | pausing | erasing

  useEffect(() => {
    const current = words[index % words.length] || ''
    let timeout

    if (phase === 'typing') {
      if (text.length < current.length) {
        timeout = setTimeout(
          () => setText(current.slice(0, text.length + 1)),
          typingSpeed,
        )
      } else {
        timeout = setTimeout(() => setPhase('erasing'), pause)
      }
    } else if (phase === 'erasing') {
      if (text.length > 0) {
        timeout = setTimeout(
          () => setText(current.slice(0, text.length - 1)),
          erasingSpeed,
        )
      } else {
        setPhase('typing')
        setIndex((i) => i + 1)
      }
    }

    return () => clearTimeout(timeout)
  }, [text, phase, index, words, typingSpeed, erasingSpeed, pause])

  return (
    <span className={className}>
      {text}
      <span className="ml-1 inline-block h-[1em] w-[3px] translate-y-[2px] animate-pulse bg-accent align-middle" />
    </span>
  )
}
