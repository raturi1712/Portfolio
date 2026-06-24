import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FiExternalLink, FiGithub, FiArrowUpRight } from 'react-icons/fi'
import { projects } from '../data/portfolio'
import SectionHeading from './ui/SectionHeading'

function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })

  const handleMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setTilt({ rx: (py - 0.5) * -10, ry: (px - 0.5) * 12 })
  }
  const reset = () => setTilt({ rx: 0, ry: 0 })

  const isCoral = project.accent === 'coral'

  return (
    <motion.article
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.1 }}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 0.2s ease-out',
      }}
      className="group gradient-border relative flex flex-col overflow-hidden rounded-[1.75rem] glass"
      data-cursor="hover"
    >
      {/* image */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/40 to-transparent" />
        <div
          className={`absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${
            isCoral
              ? 'bg-gradient-to-tr from-coral/30 to-transparent'
              : 'bg-gradient-to-tr from-accent/30 to-transparent'
          }`}
        />

        {/* quick actions on hover */}
        <div className="absolute right-4 top-4 flex translate-y-[-10px] gap-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            aria-label="Live demo"
            className="grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink-950 transition-transform hover:scale-110"
          >
            <FiExternalLink size={15} />
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub repo"
            className="grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink-950 transition-transform hover:scale-110"
          >
            <FiGithub size={15} />
          </a>
        </div>
      </div>

      {/* body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-accent">
            {project.title}
          </h3>
          <FiArrowUpRight className="mt-1 shrink-0 text-white/30 transition-all duration-300 group-hover:rotate-45 group-hover:text-accent" />
        </div>

        <p className="mb-5 flex-1 text-sm leading-relaxed text-white/55">
          {project.description}
        </p>

        <div className="mb-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-[11px] text-white/60"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex gap-3">
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-accent/90 px-4 py-2.5 text-xs font-semibold text-ink-950 transition-colors hover:bg-accent"
          >
            <FiExternalLink size={13} /> Live Demo
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium text-white/80 transition-colors hover:border-accent/50 hover:text-accent"
          >
            <FiGithub size={13} /> GitHub
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative">
      <div className="section-pad">
        <SectionHeading
          index="04"
          eyebrow="Projects"
          title="Selected work & experiments."
          subtitle="A mix of enterprise dashboards, internal tooling and analytics products."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
