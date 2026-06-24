import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FiMail,
  FiMapPin,
  FiGithub,
  FiLinkedin,
  FiSend,
  FiCheck,
} from 'react-icons/fi'
import { profile } from '../data/portfolio'
import SectionHeading from './ui/SectionHeading'

const contactItems = [
  { icon: FiMail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  {
    icon: FiLinkedin,
    label: 'LinkedIn',
    value: 'in/shubhamraturi',
    href: profile.socials.linkedin,
  },
  {
    icon: FiGithub,
    label: 'GitHub',
    value: '@shubhamraturi',
    href: profile.socials.github,
  },
  { icon: FiMapPin, label: 'Location', value: profile.location, href: null },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    // No backend: open the user's mail client pre-filled.
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`,
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="relative">
      <div className="section-pad">
        <SectionHeading
          index="06"
          eyebrow="Contact"
          title="Let's build something great."
          subtitle="Have a role, a project or just want to say hi? My inbox is always open."
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          {/* Info column */}
          <div className="space-y-4">
            {contactItems.map((item, i) => {
              const Inner = (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  whileHover={{ x: 6 }}
                  className="group flex items-center gap-4 rounded-2xl glass p-5 transition-colors hover:border-accent/40"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-accent/20 to-coral/20 text-accent">
                    <item.icon size={20} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-wider text-white/40">
                      {item.label}
                    </p>
                    <p className="truncate text-sm text-white/85 group-hover:text-accent">
                      {item.value}
                    </p>
                  </div>
                </motion.div>
              )
              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  data-cursor="hover"
                >
                  {Inner}
                </a>
              ) : (
                <div key={item.label}>{Inner}</div>
              )
            })}
          </div>

          {/* Form column */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="gradient-border space-y-5 rounded-3xl glass p-7 sm:p-9"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Name"
                value={form.name}
                onChange={update('name')}
                placeholder="Your name"
                required
              />
              <Field
                label="Email"
                type="email"
                value={form.email}
                onChange={update('email')}
                placeholder="you@email.com"
                required
              />
            </div>

            <label className="block">
              <span className="mb-2 block font-mono text-xs uppercase tracking-wider text-white/45">
                Message
              </span>
              <textarea
                value={form.message}
                onChange={update('message')}
                placeholder="Tell me about your project or role..."
                required
                rows={5}
                className="w-full resize-none rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-accent/60 focus:bg-white/[0.07]"
              />
            </label>

            <button
              type="submit"
              data-cursor="hover"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-ink-950 shadow-glow transition-all hover:bg-accent-soft hover:shadow-glow active:scale-[0.99]"
            >
              {sent ? (
                <>
                  <FiCheck /> Opening your mail app…
                </>
              ) : (
                <>
                  <FiSend /> Send Message
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

function Field({ label, type = 'text', ...rest }) {
  return (
    <label className="block">
      <span className="mb-2 block font-mono text-xs uppercase tracking-wider text-white/45">
        {label}
      </span>
      <input
        type={type}
        {...rest}
        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-accent/60 focus:bg-white/[0.07]"
      />
    </label>
  )
}
