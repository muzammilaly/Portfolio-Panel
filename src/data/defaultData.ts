import type { Profile, Project, Skill } from '../types'

export const defaultProjects: Project[] = [
  {
    id: 'proj-react-dashboard',
    title: 'NeoWave Analytics',
    description:
      'Realtime analytics dashboard for product teams with configurable KPIs, anomaly alerts, and collaborative annotations.',
    techStack: ['React', 'TypeScript', 'Supabase', 'Tailwind', 'Framer Motion'],
    image:
      'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=60',
    category: 'Full Stack',
    highlights: ['Live metrics streaming', 'Customizable widgets', 'Team workspaces'],
    repo: 'https://github.com/aliak/neo-wave',
    demo: 'https://demo.neowave.dev'
  },
  {
    id: 'proj-portfolio',
    title: 'Aurora Portfolio Kit',
    description:
      'Configurable designer portfolio with generative gradients, mood-based theming, and inline CMS.',
    techStack: ['React', 'Vite', 'Three.js', 'GSAP'],
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=60',
    category: 'Frontend',
    highlights: ['Dynamic theming', 'Content authoring mode', '3D hero treatment'],
    repo: 'https://github.com/aliak/aurora-kit',
    demo: 'https://aurora.aliak.dev'
  },
  {
    id: 'proj-experimental',
    title: 'Signal Studio',
    description:
      'Audio-reactive visual playground that transforms sound inputs into neon particle worlds.',
    techStack: ['React', 'Web Audio API', 'Canvas', 'Zustand'],
    image:
      'https://images.unsplash.com/photo-1482192597420-4817fdd7e8b0?auto=format&fit=crop&w=1200&q=60',
    category: 'Experimental',
    highlights: ['Procedural shaders', 'MIDI integrations', 'Preset marketplace']
  },
  {
    id: 'proj-ui-systems',
    title: 'Pulse UI System',
    description:
      'Component system for fintech apps with accessibility baked in and adaptive motion presets.',
    techStack: ['Storybook', 'React', 'Radix', 'Framer Motion'],
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=60',
    category: 'React',
    highlights: ['Token-driven theming', 'Audit-ready accessibility', 'Motion presets']
  }
]

export const defaultSkills: Skill[] = [
  { id: 'skill-react', name: 'React', level: 92, category: 'Frontend', color: '#6ee7b7' },
  { id: 'skill-ts', name: 'TypeScript', level: 90, category: 'Engineering', color: '#93c5fd' },
  { id: 'skill-framer', name: 'Framer Motion', level: 82, category: 'UI Motion', color: '#fda4af' },
  { id: 'skill-node', name: 'Node & APIs', level: 78, category: 'Backend', color: '#fcd34d' },
  { id: 'skill-ux', name: 'UX Strategy', level: 85, category: 'Product', color: '#c4b5fd' }
]

export const defaultProfile: Profile = {
  name: 'Ali Akbar',
  title: 'Full-Stack Product Engineer',
  intro: 'Crafting pastel-neon experiences that feel alive and data-aware.',
  bio: 'Over 6 years building immersive interfaces, design systems, and product tooling for startups and creative teams. I bridge UX strategy with performant engineering to ship interfaces that feel effortless.',
  heroKeywords: ['Immersive', 'Adaptive', 'Data-aware', 'Delightful'],
  heroHighlights: ['Pastel neon aesthetic', 'Micro-interaction evangelist', 'Systems thinker'],
  location: 'Islamabad, PK',
  email: 'aliak@example.com',
  socials: [
    { label: 'GitHub', url: 'https://github.com/aliak' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/aliak' },
    { label: 'Dribbble', url: 'https://dribbble.com/aliak' }
  ],
  timeline: [
    {
      id: 'tl-01',
      role: 'Lead Frontend Engineer',
      company: 'Lumos Labs',
      period: '2023 — Present',
      summary: 'Own the design system and admin suite powering 40+ internal dashboards.'
    },
    {
      id: 'tl-02',
      role: 'Product Engineer',
      company: 'Northwind Studio',
      period: '2021 — 2023',
      summary: 'Prototyped immersive marketing sites and data tools for fintech brands.'
    },
    {
      id: 'tl-03',
      role: 'UI Engineer',
      company: 'Freelance',
      period: '2018 — 2021',
      summary: 'Delivered bespoke portfolios and microsites with editorial-grade polish.'
    }
  ]
}


