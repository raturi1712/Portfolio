import { motion } from 'framer-motion'
import { skillCategories } from '../data/portfolio'
import SectionHeading from './ui/SectionHeading'
import Icon from './ui/Icon'

function SkillBar({ name, level, delay }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="text-white/75">{name}</span>
        <span className="font-mono text-xs text-accent">{level}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/8">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 1, delay, ease: 'easeOut' }}
          className="relative h-full rounded-full bg-gradient-to-r from-accent to-coral"
        >
          <span className="absolute inset-0 -skew-x-12 animate-shimmer bg-gradient-to-r from-transparent via-white/40 to-transparent" />
        </motion.div>
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative">
      <div className="section-pad">
        <SectionHeading
          index="03"
          eyebrow="Skills"
          title="The toolkit behind the work."
          subtitle="Comfortable across the full stack — from React interfaces to Python FastAPI services and the cloud."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className={`gradient-border group relative overflow-hidden rounded-3xl glass p-6 ${
                cat.title === 'Frontend' ? 'lg:row-span-2' : ''
              }`}
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

              <div className="mb-5 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-accent/20 to-coral/20 text-accent">
                  <Icon name={cat.icon} className="text-xl" />
                </span>
                <h3 className="font-display text-xl font-semibold text-white">
                  {cat.title}
                </h3>
              </div>

              <div className="space-y-4">
                {cat.skills.map((skill, j) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    delay={j * 0.06}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
