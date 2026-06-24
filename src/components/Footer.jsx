import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from 'react-icons/fi'
import { profile, navLinks } from '../data/portfolio'

export default function Footer() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative border-t border-white/5">
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8">
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:justify-between">
          {/* brand */}
          <div className="text-center md:text-left">
            <a
              href="#top"
              className="font-display text-2xl font-bold text-gradient"
              data-cursor="hover"
            >
              {profile.name}
            </a>
            <p className="mt-2 max-w-xs text-sm text-white/45">
              {profile.role} at {profile.company}. Building premium, performant
              interfaces.
            </p>
          </div>

          {/* quick links */}
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-cursor="hover"
                className="text-sm text-white/55 transition-colors hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* socials */}
          <div className="flex gap-3">
            {[
              { icon: FiGithub, href: profile.socials.github, label: 'GitHub' },
              { icon: FiLinkedin, href: profile.socials.linkedin, label: 'LinkedIn' },
              { icon: FiMail, href: `mailto:${profile.email}`, label: 'Email' },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label={s.label}
                data-cursor="hover"
                className="grid h-11 w-11 place-items-center rounded-full glass text-white/70 transition-all hover:-translate-y-1 hover:text-accent"
              >
                <s.icon />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 sm:flex-row">
          <p className="font-mono text-xs text-white/35">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono text-xs text-white/35">
            Built with React · Tailwind · Framer Motion · GSAP
          </p>
        </div>
      </div>

      {/* Back to top */}
      <AnimatePresence>
        {show && (
          <motion.button
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            onClick={toTop}
            aria-label="Back to top"
            data-cursor="hover"
            className="fixed bottom-6 right-6 z-50 grid h-12 w-12 place-items-center rounded-full bg-accent text-ink-950 shadow-glow transition-colors hover:bg-accent-soft"
          >
            <FiArrowUp />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  )
}
