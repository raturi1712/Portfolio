import { motion } from 'framer-motion'
import { achievements } from '../data/portfolio'
import SectionHeading from './ui/SectionHeading'
import Icon from './ui/Icon'

export default function Achievements() {
  return (
    <section id="achievements" className="relative">
      <div className="section-pad">
        <SectionHeading
          index="05"
          eyebrow="Achievements"
          title="Milestones worth marking."
          align="center"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="gradient-border group relative overflow-hidden rounded-3xl glass p-6 text-center"
            >
              <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <span className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-accent/20 to-coral/20 text-2xl text-accent transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                <Icon name={item.icon} />
              </span>

              <h3 className="mb-2 font-display text-lg font-semibold leading-snug text-white">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-white/55">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
