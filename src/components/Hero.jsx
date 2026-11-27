import { motion } from 'framer-motion'
import { FiArrowDown, FiDownload, FiMail, FiGithub, FiLinkedin } from 'react-icons/fi'
import { profile } from '../data/portfolio'
import TypingText from './ui/TypingText'
import MagneticButton from './ui/MagneticButton'
import FunnyAvatar from './ui/FunnyAvatar'
import useMousePosition from '../hooks/useMousePosition'

const floatingTags = [
  // positions stay inside the avatar box so nothing gets clipped at the viewport edge
  { label: 'React', side: 'left', x: '-4%', y: '10%', delay: 0 },
  { label: 'TypeScript', side: 'right', x: '-4%', y: '18%', delay: 0.4 },
  { label: 'FastAPI', side: 'left', x: '-2%', y: '76%', delay: 0.8 },
  { label: 'Azure', side: 'right', x: '-2%', y: '70%', delay: 0.6 },
]

export default function Hero() {
  const { nx, ny } = useMousePosition()

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-28"
    >
      {/* Layered animated background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-radial-fade" />
        <div className="absolute inset-0 bg-grid bg-[size:60px_60px] opacity-[0.35] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        {/* glowing orbs */}
        <motion.div
          style={{ x: nx * -30, y: ny * -30 }}
          className="absolute left-[10%] top-[18%] h-72 w-72 rounded-full bg-accent/20 blur-[120px]"
        />
        <motion.div
          style={{ x: nx * 40, y: ny * 40 }}
          className="absolute right-[8%] bottom-[12%] h-80 w-80 rounded-full bg-coral/20 blur-[130px]"
        />
      </div>

      <div className="section-pad grid items-center gap-10 py-0 lg:gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left: copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs font-medium text-white/70"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for opportunities · {profile.location}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="font-display text-5xl font-bold leading-[1.02] tracking-tight text-white sm:text-6xl md:text-7xl text-balance"
          >
            Hi, I'm {profile.firstName}
            <span className="block text-gradient">{profile.name.split(' ')[1]}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-5 font-mono text-lg text-white/70 sm:text-xl"
          >
            <span className="text-accent">&gt;</span>{' '}
            <TypingText words={profile.taglines} className="text-white" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/55 sm:text-lg"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton href={profile.resumeUrl} download variant="primary">
              <FiDownload /> Download Resume
            </MagneticButton>
            <MagneticButton href="#contact" variant="ghost">
              <FiMail /> Contact Me
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.05 }}
            className="mt-8 flex items-center gap-4"
          >
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              data-cursor="hover"
              className="grid h-11 w-11 place-items-center rounded-full glass text-white/70 transition-all hover:-translate-y-1 hover:text-accent"
            >
              <FiGithub />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              data-cursor="hover"
              className="grid h-11 w-11 place-items-center rounded-full glass text-white/70 transition-all hover:-translate-y-1 hover:text-accent"
            >
              <FiLinkedin />
            </a>
            <span className="ml-2 font-mono text-xs text-white/40">
              {profile.company}
            </span>
          </motion.div>
        </div>

        {/* Right: avatar with parallax + floating tags */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative order-first mx-auto aspect-square w-full max-w-[17rem] sm:max-w-xs lg:order-none lg:max-w-sm"
        >
          <motion.div
            style={{ x: nx * 18, y: ny * 18 }}
            className="perspective relative h-full w-full"
          >
            {/* rotating ring */}
            <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-white/10" />
            <div className="absolute inset-6 rounded-full bg-gradient-to-br from-accent/30 via-transparent to-coral/30 blur-2xl" />

            {/* avatar */}
            <div className="gradient-border absolute inset-8 overflow-hidden rounded-[2.5rem]">
              <div className="h-full w-full overflow-hidden rounded-[2.5rem]">
                <FunnyAvatar nx={nx} ny={ny} />
              </div>
            </div>
          </motion.div>

          {/* floating tech badges */}
          {floatingTags.map((tag) => (
            <motion.span
              key={tag.label}
              style={{ [tag.side]: tag.x, top: tag.y, x: nx * 12, y: ny * 12 }}
              animate={{ y: [0, -14, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: tag.delay,
              }}
              className="absolute z-20 whitespace-nowrap rounded-full glass px-3 py-1.5 font-mono text-[10px] text-accent shadow-glass sm:px-4 sm:py-2 sm:text-xs"
            >
              {tag.label}
            </motion.span>
          ))}
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll down"
        data-cursor="hover"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-white/40"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        >
          <FiArrowDown />
        </motion.span>
      </motion.a>
    </section>
  )
}
