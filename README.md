# Shubham Raturi — Portfolio

A premium, fully responsive developer portfolio built with **React + Vite**, **Tailwind CSS**, **Framer Motion**, **GSAP** and **React Icons**. Dark theme, glassmorphism, custom cursor, particle background, animated timeline, 3D project cards and more.

## Quick start

```bash
npm install
npm run dev      # start dev server at http://localhost:5173
npm run build    # production build into /dist
npm run preview  # preview the production build
```

> Requires Node.js 18+.

## Editing content (read this first)

**Everything you'll want to change lives in one file:**

```
src/data/portfolio.js
```

That file controls your name, role, summary, avatar, resume link, email, social
links, experience, skills (and their progress-bar levels), projects,
achievements and nav links. Update it and the whole site updates — the design,
theme and animations stay exactly the same.

### Common changes
- **Profile photo** → `profile.avatar` (paste a URL, or drop an image in `src/assets/` and import it).
- **Resume** → replace `public/resume.pdf` with your own (keep the filename) or change `profile.resumeUrl`.
- **Email / GitHub / LinkedIn** → `profile.email` and `profile.socials`.
- **Swap projects** → edit the `projects` array. Keep the same shape (`title`, `description`, `tech`, `image`, `demo`, `github`, `accent`) and the cards/animations carry over automatically. `accent` can be `"cyan"` or `"coral"`.
- **Skill bars** → each skill has a `level` (0–100) that drives the animated bar.

### Theme / colors
Colors, fonts, shadows and animations are defined in `tailwind.config.js`
(`accent` = cyan, `coral` = warm highlight, `ink` = dark background scale).
Fonts are loaded in `index.html` (Clash Display + Satoshi + JetBrains Mono).

## Folder structure

```
shubham-portfolio/
├── index.html              # SEO meta, fonts, structured data
├── tailwind.config.js      # theme tokens, colors, animations
├── vite.config.js
├── public/
│   ├── favicon.svg
│   └── resume.pdf          # ← replace with your resume
└── src/
    ├── main.jsx
    ├── App.jsx             # composes all sections
    ├── index.css          # global styles, cursor, scrollbar, glass utils
    ├── data/
    │   └── portfolio.js    # ← ALL CONTENT LIVES HERE
    ├── hooks/
    │   ├── useMousePosition.js
    │   └── usePointerFine.js
    └── components/
        ├── LoadingScreen.jsx
        ├── CustomCursor.jsx
        ├── ParticleBackground.jsx
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Experience.jsx     # GSAP ScrollTrigger timeline
        ├── Skills.jsx
        ├── Projects.jsx       # 3D tilt cards
        ├── Achievements.jsx
        ├── Contact.jsx        # mailto-based form (no backend needed)
        ├── Footer.jsx
        └── ui/                # reusable building blocks
            ├── SectionHeading.jsx
            ├── MagneticButton.jsx
            ├── TypingText.jsx
            ├── AnimatedCounter.jsx
            └── Icon.jsx
```

## Notes
- The contact form opens the visitor's mail client (`mailto:`) — no server
  required. To collect submissions instead, wire it to a service like Formspree,
  Resend or your own API in `src/components/Contact.jsx`.
- Custom cursor and particle effects auto-disable on touch devices and respect
  `prefers-reduced-motion`.

## Deploy
Works out of the box on **Vercel** or **Netlify**: import the repo, framework
preset = Vite, build command `npm run build`, output dir `dist`.
```bash
# Vercel
npm i -g vercel && vercel
```
