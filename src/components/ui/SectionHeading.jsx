import { motion } from 'framer-motion'

/**
 * Consistent animated section header used across all sections.
 * Props: index (e.g. "01"), eyebrow, title, subtitle
 */
export default function SectionHeading({ index, eyebrow, title, subtitle, align = 'left' }) {
  const centered = align === 'center'
  return (
    <div className={`mb-14 max-w-2xl ${centered ? 'mx-auto text-center' : ''}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
        className={`mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-accent ${
          centered ? 'justify-center' : ''
        }`}
      >
        {index && <span className="text-coral">/ {index}</span>}
        <span>{eyebrow}</span>
        <span className="h-px w-10 bg-gradient-to-r from-accent to-transparent" />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, delay: 0.05 }}
        className="font-display text-4xl font-semibold leading-[1.05] text-white sm:text-5xl md:text-6xl text-balance"
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="mt-5 text-base leading-relaxed text-white/55"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}
