/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT EVERYTHING HERE
 *  This is the single source of truth for all portfolio content.
 *  Change text, links, projects, skills etc. without touching
 *  any component code. The design/theme stays identical.
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: 'Shubham Raturi',
  firstName: 'Shubham',
  role: 'Full Stack Developer',
  company: 'AAYS Analytics',
  location: 'India',
  // Typing animation rotates through these phrases
  taglines: [
    'Full Stack Developer',
    'React.js Specialist',
    'Python FastAPI Engineer',
    'Azure-Hosted App Builder',
  ],
  summary:
    "I'm a Full Stack Developer at AAYS Analytics who builds fast, accessible and visually refined enterprise applications. My focus is React.js, data-rich dashboards, Python FastAPI backends and Azure-hosted products — turning complex analytics into interfaces people actually enjoy using.",
  // Replace with a real headshot URL or import a local image into /src/assets
  avatar:
    'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=600&auto=format&fit=crop',
  resumeUrl: '/resume.pdf', // drop your resume.pdf into /public
  email: 'shubham.raturi@example.com', // ← update
  socials: {
    github: 'https://github.com/shubhamraturi', // ← update
    linkedin: 'https://linkedin.com/in/shubhamraturi', // ← update
  },
}

export const stats = [
  { value: 1, suffix: '+', label: 'Years Experience' },
  { value: 5, suffix: '+', label: 'Projects Shipped' },
  { value: 14, suffix: '', label: 'Technologies' },
  { value: 100, suffix: '%', label: 'Responsive Builds' },
]

export const about = {
  paragraphs: [
    "My journey started as a Frontend Developer Intern at AAYS Analytics in July 2024, where I shipped React.js features, integrated APIs and built responsive dashboards. The work earned a full-time conversion in October 2024, where I grew into a Full Stack Developer role.",
    'Today I work across enterprise applications — building Python FastAPI services, architecting React dashboards, optimizing performance and deploying to Azure. I care about clean architecture, reusable components and pixel-level polish.',
    "Outside of feature work, I obsess over micro-interactions, accessibility and making interfaces feel premium without sacrificing speed.",
  ],
}

export const experience = [
  {
    id: 'aays-fulltime',
    role: 'Full Stack Developer',
    company: 'AAYS Analytics',
    period: 'October 2024 — Present',
    type: 'Full-time',
    current: true,
    points: [
      'Build and maintain enterprise React applications used across the organization.',
      'Design and build Python FastAPI services powering web products.',
      'Develop interactive dashboards and optimize rendering performance.',
      'Deploy and maintain Azure-hosted applications with REST API integration.',
    ],
    stack: ['React.js', 'TypeScript', 'Python', 'FastAPI', 'Azure', 'REST APIs'],
  },
  {
    id: 'aays-intern',
    role: 'Frontend Developer Intern',
    company: 'AAYS Analytics',
    period: 'July 2024 — October 2024',
    type: 'Internship',
    current: false,
    points: [
      'Developed React.js application features and reusable UI components.',
      'Handled API integrations and connected frontends to backend services.',
      'Built responsive dashboards and resolved cross-browser bugs.',
      'Delivered consistent, mobile-first responsive designs.',
    ],
    stack: ['React.js', 'JavaScript', 'CSS3', 'REST APIs'],
  },
]

/**
 * Skill categories. `level` (0-100) drives the animated progress bars.
 */
export const skillCategories = [
  {
    title: 'Frontend',
    icon: 'layout',
    skills: [
      { name: 'React.js', level: 92 },
      { name: 'JavaScript', level: 90 },
      { name: 'TypeScript', level: 84 },
      { name: 'HTML5', level: 95 },
      { name: 'CSS3', level: 92 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'Responsive Design', level: 93 },
    ],
  },
  {
    title: 'Backend',
    icon: 'server',
    skills: [
      { name: 'Python', level: 82 },
      { name: 'FastAPI', level: 80 },
      { name: 'REST APIs', level: 88 },
    ],
  },
  {
    title: 'Database',
    icon: 'database',
    skills: [{ name: 'MySQL', level: 80 }],
  },
  {
    title: 'Cloud',
    icon: 'cloud',
    skills: [{ name: 'Azure', level: 78 }],
  },
  {
    title: 'Tools',
    icon: 'tool',
    skills: [
      { name: 'Git', level: 88 },
      { name: 'GitHub', level: 88 },
    ],
  },
]

/**
 * Projects. Swap these out later with your personal projects —
 * keep the same shape and the cards/animations stay identical.
 * `image` can be a remote URL or a local import.
 */
export const projects = [
  {
    id: 'ai-assistant',
    title: 'AI Assistant Dashboard',
    description:
      'A conversational analytics dashboard that surfaces insights through an AI assistant, with real-time charts and a responsive command palette.',
    tech: ['React.js', 'TypeScript', 'REST APIs', 'Tailwind CSS'],
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop',
    demo: '#',
    github: '#',
    accent: 'cyan',
  },
  {
    id: 'data-pulse',
    title: 'Data Pulse Dashboard',
    description:
      'A live KPI monitoring dashboard with streaming metrics, animated cards and drill-down views for enterprise reporting.',
    tech: ['React.js', 'FastAPI', 'Azure', 'REST APIs'],
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
    demo: '#',
    github: '#',
    accent: 'coral',
  },
  {
    id: 'leave-management',
    title: 'Leave Management System',
    description:
      'An end-to-end leave workflow with role-based approvals, calendar views and email notifications, backed by a Python FastAPI service.',
    tech: ['React.js', 'Python', 'FastAPI', 'MySQL'],
    image:
      'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=1200&auto=format&fit=crop',
    demo: '#',
    github: '#',
    accent: 'cyan',
  },
  {
    id: 'fastapi-service',
    title: 'FastAPI Data Service',
    description:
      'A high-performance Python FastAPI backend with JWT auth, async endpoints and auto-generated OpenAPI docs, consumed by a React frontend.',
    tech: ['React.js', 'Python', 'FastAPI', 'Azure'],
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
    demo: '#',
    github: '#',
    accent: 'coral',
  },
  {
    id: 'analytics-platform',
    title: 'Analytics Platform',
    description:
      'A modular analytics platform with configurable widgets, data connectors and a performance-tuned rendering pipeline.',
    tech: ['React.js', 'TypeScript', 'Azure', 'Tailwind CSS'],
    image:
      'https://images.unsplash.com/photo-1543286386-713bdd548da4?q=80&w=1200&auto=format&fit=crop',
    demo: '#',
    github: '#',
    accent: 'cyan',
  },
]

export const achievements = [
  {
    title: 'Internship → Full-Time',
    description:
      'Converted from a Frontend Developer Intern into a full-time Full Stack Developer at AAYS Analytics within months.',
    icon: 'trophy',
  },
  {
    title: 'Enterprise Dashboard Development',
    description:
      'Designed and shipped data-rich dashboards used across enterprise teams.',
    icon: 'chart',
  },
  {
    title: 'Python FastAPI Backends',
    description:
      'Hands-on experience building and integrating Python FastAPI services with React products.',
    icon: 'plug',
  },
  {
    title: 'Azure Cloud Experience',
    description:
      'Deployed and maintained production applications hosted on Microsoft Azure.',
    icon: 'cloud',
  },
]

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]
