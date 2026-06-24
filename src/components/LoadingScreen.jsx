import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { profile } from '../data/portfolio'

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    let current = 0
    const interval = setInterval(() => {
      // accelerate towards the end for a natural feel
      current += Math.random() * 12 + 4
      if (current >= 100) {
        current = 100
        clearInterval(interval)
        setTimeout(() => setDone(true), 350)
        setTimeout(() => onComplete?.(), 1100)
      }
      setProgress(Math.floor(current))
    }, 130)
    return () => clearInterval(interval)
  }, [onComplete])

  const initials = profile.name
    .split(' ')
    .map((n) => n[0])
    .join('')

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink-950"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="relative mb-8"
          >
            <span className="font-display text-7xl font-bold text-gradient sm:text-8xl">
              {initials}
            </span>
            <motion.span
              className="absolute -inset-6 rounded-full border border-accent/20"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            />
          </motion.div>

          <div className="h-[3px] w-56 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-accent to-coral"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut' }}
            />
          </div>

          <div className="mt-4 flex w-56 items-center justify-between font-mono text-xs text-white/40">
            <span>LOADING</span>
            <span className="tabular-nums text-accent">{progress}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
