import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

/**
 * A button/link with a subtle magnetic pull toward the cursor.
 * Renders as <a> when `href` is given, otherwise a <button>.
 */
export default function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  download,
  target,
  rel,
  ...rest
}) {
  const ref = useRef(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const handleMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - (rect.left + rect.width / 2)
    const y = e.clientY - (rect.top + rect.height / 2)
    setOffset({ x: x * 0.25, y: y * 0.25 })
  }

  const reset = () => setOffset({ x: 0, y: 0 })

  const base =
    'relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300 will-change-transform'

  const variants = {
    primary:
      'bg-accent text-ink-950 hover:bg-accent-soft shadow-glow font-semibold',
    ghost:
      'glass text-white hover:border-accent/50 hover:text-accent',
    coral:
      'bg-coral text-ink-950 hover:bg-coral-soft shadow-glow-coral font-semibold',
  }

  const Comp = motion[href ? 'a' : 'button']

  return (
    <Comp
      ref={ref}
      href={href}
      onClick={onClick}
      download={download}
      target={target}
      rel={rel}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 200, damping: 15, mass: 0.4 }}
      className={`${base} ${variants[variant]} ${className}`}
      data-cursor="hover"
      {...rest}
    >
      {children}
    </Comp>
  )
}
