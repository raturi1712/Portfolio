import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiBriefcase, FiMapPin } from 'react-icons/fi'
import { experience } from '../data/portfolio'
import SectionHeading from './ui/SectionHeading'

gsap.registerPlugin(ScrollTrigger)

export default function Experience() {
  const lineRef = useRef(null)
  const sectionRef = useRef(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !lineRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            end: 'bottom 75%',
            scrub: 0.6,
          },
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="experience" ref={sectionRef} className="relative">
      <div className="section-pad">
        <SectionHeading
          index="02"
          eyebrow="Experience"
          title="A short journey, shipping real products."
        />

        <div className="relative ml-3 sm:ml-6">
          {/* track */}
          <div className="absolute left-0 top-2 h-full w-px bg-white/10" />
          {/* animated fill */}
          <div
            ref={lineRef}
            className="absolute left-0 top-2 h-full w-px origin-top bg-gradient-to-b from-accent via-accent to-coral"
          />

          <div className="space-y-12">
            {experience.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative pl-10 sm:pl-14"
              >
                {/* node */}
                <span className="absolute left-0 top-2 grid h-7 w-7 -translate-x-[13px] place-items-center rounded-full border border-accent/40 bg-ink-900">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      exp.current ? 'animate-pulse bg-accent' : 'bg-white/40'
                    }`}
                  />
                </span>

                <div className="gradient-border group relative overflow-hidden rounded-3xl glass p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-8">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
                      <FiBriefcase size={12} /> {exp.type}
                    </span>
                    <span className="font-mono text-xs text-white/45">
                      {exp.period}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-white">
                    {exp.role}
                  </h3>
                  <p className="mb-4 flex items-center gap-1.5 text-sm text-white/55">
                    <FiMapPin size={13} /> {exp.company}
                  </p>

                  <ul className="space-y-2">
                    {exp.points.map((point, j) => (
                      <li
                        key={j}
                        className="flex gap-2.5 text-sm leading-relaxed text-white/60"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-coral" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-[11px] text-white/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
