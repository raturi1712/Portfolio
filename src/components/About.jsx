import { motion } from 'framer-motion'
import { about, stats, profile } from '../data/portfolio'
import SectionHeading from './ui/SectionHeading'
import AnimatedCounter from './ui/AnimatedCounter'

export default function About() {
  return (
    <section id="about" className="relative">
      <div className="section-pad">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Crafting interfaces that feel premium."
        />

        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          {/* Narrative */}
          <div className="space-y-5">
            {about.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="text-base leading-relaxed text-white/60 sm:text-lg"
              >
                {p}
              </motion.p>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-3 pt-2"
            >
              {['Performance', 'Accessibility', 'Clean Architecture', 'Micro-interactions'].map(
                (chip) => (
                  <span
                    key={chip}
                    className="rounded-full glass px-4 py-1.5 text-xs text-white/70"
                  >
                    {chip}
                  </span>
                ),
              )}
            </motion.div>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-2 gap-4 self-start">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="gradient-border group relative overflow-hidden rounded-3xl glass p-6"
              >
                <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-accent/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                <div className="font-display text-4xl font-bold text-gradient sm:text-5xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-2 text-sm text-white/55">{stat.label}</p>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="col-span-2 rounded-3xl bg-gradient-to-r from-accent/15 to-coral/15 p-6 ring-1 ring-white/10"
            >
              <p className="text-sm text-white/70">
                Currently building enterprise products at{' '}
                <span className="font-semibold text-accent">{profile.company}</span>{' '}
                — focused on React, Python FastAPI &amp; Azure.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
