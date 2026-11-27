import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

// Rotating one-liners shown in the speech bubble
const quips = [
  'It works on my machine 🤷',
  "console.log('here') 🔍",
  'git push --force 😬',
  'Just one more feature…',
  'Have you tried turning it off and on?',
  '99 bugs in the code… 🐛',
  'Coffee → Code ☕',
  'Who wrote this?! …oh, me.',
]

/**
 * A playful, fully-SVG cartoon developer that replaces the stock photo.
 * Blinks, sips coffee, sweats a little, and cycles dev jokes.
 * Clicking it skips to the next joke and makes it do a little jump.
 */
export default function FunnyAvatar({ nx = 0, ny = 0 }) {
  const [quip, setQuip] = useState(0)
  const [boing, setBoing] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setQuip((q) => (q + 1) % quips.length), 3200)
    return () => clearInterval(id)
  }, [])

  const poke = () => {
    setQuip((q) => (q + 1) % quips.length)
    setBoing((b) => b + 1)
  }

  // pupils follow the mouse a little
  const px = nx * 3
  const py = ny * 2.5

  return (
    <div className="relative h-full w-full">
      {/* speech bubble */}
      <div className="pointer-events-none absolute left-1/2 top-3 z-10 w-max max-w-[88%] -translate-x-1/2 sm:top-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={quip}
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="relative rounded-2xl glass px-3 py-1.5 text-center font-mono text-[10px] sm:px-4 sm:py-2 sm:text-xs text-white/90 shadow-glass"
          >
            {quips[quip]}
            <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-white/10 bg-ink-800/80" />
          </motion.div>
        </AnimatePresence>
      </div>

      <motion.button
        type="button"
        onClick={poke}
        aria-label="Poke the developer for another joke"
        data-cursor="hover"
        key={boing}
        initial={boing ? { y: 0, rotate: 0 } : false}
        animate={boing ? { y: [0, -18, 0], rotate: [0, -4, 4, 0] } : {}}
        transition={{ duration: 0.5 }}
        className="block h-full w-full cursor-pointer focus:outline-none"
      >
        <svg viewBox="0 0 300 300" className="h-full w-full" role="img">
          <title>Cartoon developer drinking coffee at a laptop</title>
          <defs>
            <linearGradient id="fa-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#131318" />
              <stop offset="100%" stopColor="#0a0a0c" />
            </linearGradient>
            <linearGradient id="fa-hoodie" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#0891b2" />
            </linearGradient>
            <linearGradient id="fa-screen" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ff7a59" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.35" />
            </linearGradient>
          </defs>

          <rect width="300" height="300" fill="url(#fa-bg)" />

          {/* floating code glyphs */}
          {[
            { t: '{ }', x: 36, y: 70, d: 0 },
            { t: '</>', x: 238, y: 86, d: 0.8 },
            { t: ';', x: 258, y: 160, d: 1.4 },
            { t: '=>', x: 28, y: 150, d: 2 },
          ].map((g) => (
            <motion.text
              key={g.t}
              x={g.x}
              y={g.y}
              fill="#67e8f9"
              fillOpacity="0.35"
              fontFamily="JetBrains Mono, monospace"
              fontSize="16"
              animate={{ y: [g.y, g.y - 10, g.y] }}
              transition={{ duration: 4, repeat: Infinity, delay: g.d, ease: 'easeInOut' }}
            >
              {g.t}
            </motion.text>
          ))}

          {/* body / hoodie */}
          <path d="M70 300 C70 230 105 205 150 205 C195 205 230 230 230 300 Z" fill="url(#fa-hoodie)" />
          <path d="M128 207 L150 235 L172 207" fill="none" stroke="#0e7490" strokeWidth="4" strokeLinecap="round" />
          <line x1="140" y1="228" x2="138" y2="252" stroke="#e5e7eb" strokeWidth="3" strokeLinecap="round" />
          <line x1="160" y1="228" x2="162" y2="252" stroke="#e5e7eb" strokeWidth="3" strokeLinecap="round" />

          {/* head bob */}
          <motion.g
            animate={{ rotate: [0, 2, 0, -2, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '150px', originY: '200px' }}
          >
            {/* neck */}
            <rect x="138" y="180" width="24" height="28" rx="8" fill="#e0a77c" />
            {/* ears */}
            <circle cx="96" cy="135" r="13" fill="#e0a77c" />
            <circle cx="204" cy="135" r="13" fill="#e0a77c" />
            {/* face */}
            <ellipse cx="150" cy="132" rx="54" ry="58" fill="#f0b98e" />

            {/* messy hair */}
            <path
              d="M94 120 C88 70 120 58 150 60 C185 58 214 74 206 122 C200 104 190 96 176 94 C182 104 178 110 170 98 C160 104 146 100 140 92 C134 104 118 104 112 96 C108 106 100 110 94 120 Z"
              fill="#1f1a17"
            />
            <path d="M150 62 C146 46 160 40 166 48" fill="none" stroke="#1f1a17" strokeWidth="5" strokeLinecap="round" />

            {/* headphones */}
            <path d="M92 128 C88 62 212 62 208 128" fill="none" stroke="#26262f" strokeWidth="8" strokeLinecap="round" />
            <rect x="80" y="118" width="20" height="34" rx="9" fill="#ff7a59" />
            <rect x="200" y="118" width="20" height="34" rx="9" fill="#ff7a59" />

            {/* glasses */}
            <g fill="rgba(103,232,249,0.12)" stroke="#111" strokeWidth="4">
              <rect x="108" y="116" width="36" height="28" rx="10" />
              <rect x="156" y="116" width="36" height="28" rx="10" />
            </g>
            <line x1="144" y1="128" x2="156" y2="128" stroke="#111" strokeWidth="4" />

            {/* eyes (blink by scaling Y) */}
            <motion.g
              animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
              transition={{ duration: 4, repeat: Infinity, times: [0, 0.9, 0.93, 0.96, 1] }}
              style={{ originX: '150px', originY: '130px' }}
            >
              <circle cx="126" cy="130" r="8" fill="#fff" />
              <circle cx="174" cy="130" r="8" fill="#fff" />
              <circle cx={126 + px} cy={130 + py} r="4" fill="#111" />
              <circle cx={174 + px} cy={130 + py} r="4" fill="#111" />
            </motion.g>

            {/* one raised eyebrow — the "hmm, why does this work?" look */}
            <path d="M112 108 Q126 102 140 108" fill="none" stroke="#1f1a17" strokeWidth="4" strokeLinecap="round" />
            <path d="M160 104 Q174 94 188 102" fill="none" stroke="#1f1a17" strokeWidth="4" strokeLinecap="round" />

            {/* cheeks */}
            <ellipse cx="112" cy="158" rx="9" ry="5" fill="#ff7a59" opacity="0.35" />
            <ellipse cx="188" cy="158" rx="9" ry="5" fill="#ff7a59" opacity="0.35" />

            {/* nervous grin */}
            <path d="M128 164 Q150 182 172 164" fill="#3b1d14" stroke="#3b1d14" strokeWidth="3" strokeLinejoin="round" />
            <path d="M134 166 Q150 172 166 166 L166 168 Q150 174 134 168 Z" fill="#fff" />

            {/* sweat drop */}
            <motion.path
              d="M204 96 C200 104 198 108 202 112 C206 114 210 110 208 104 Z"
              fill="#67e8f9"
              animate={{ y: [0, 14, 14], opacity: [0, 1, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.2 }}
            />
          </motion.g>

          {/* laptop */}
          <path d="M60 300 L84 244 L216 244 L240 300 Z" fill="#26262f" />
          <path d="M84 244 L216 244 L224 262 L76 262 Z" fill="url(#fa-screen)" />
          <circle cx="150" cy="276" r="7" fill="#ff7a59" opacity="0.8" />
          <text x="150" y="281" textAnchor="middle" fontSize="9" fill="#fff">🐛</text>

          {/* coffee mug that gets sipped */}
          <motion.g
            animate={{ x: [0, 0, -26, -26, 0, 0], y: [0, 0, -52, -52, 0, 0], rotate: [0, 0, -25, -25, 0, 0] }}
            transition={{ duration: 6, repeat: Infinity, times: [0, 0.55, 0.65, 0.8, 0.9, 1], ease: 'easeInOut' }}
            style={{ originX: '242px', originY: '248px' }}
          >
            <rect x="226" y="228" width="34" height="40" rx="6" fill="#f5f5f4" />
            <path d="M260 238 C274 238 274 258 260 258" fill="none" stroke="#f5f5f4" strokeWidth="5" />
            <text x="243" y="253" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#0891b2">
              JS
            </text>
            {[0, 1, 2].map((i) => (
              <motion.path
                key={i}
                d={`M${234 + i * 9} 222 C${230 + i * 9} 214 ${238 + i * 9} 210 ${234 + i * 9} 202`}
                fill="none"
                stroke="#ffffff"
                strokeOpacity="0.4"
                strokeWidth="2.5"
                strokeLinecap="round"
                animate={{ y: [0, -8], opacity: [0, 0.8, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
              />
            ))}
          </motion.g>
        </svg>
      </motion.button>
    </div>
  )
}
