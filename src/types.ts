export type ProjectCategory =
  | 'React'
  | 'Full Stack'
  | 'Frontend'
  | 'UI/UX'
  | 'Experimental'
  | string

export type Project = {
  id: string
  title: string
  description: string
  techStack: string[]
  image: string
  category: ProjectCategory
  highlights: string[]
  repo?: string
  demo?: string
}

export type Skill = {
  id: string
  name: string
  level: number // 0 - 100
  category: string
  color: string
}

export type TimelineEntry = {
  id: string
  role: string
  company: string
  period: string
  summary: string
}

export type Profile = {
  name: string
  title: string
  intro: string
  bio: string
  heroKeywords: string[]
  heroHighlights: string[]
  location: string
  email: string
  socials: {
    label: string
    url: string
  }[]
  timeline: TimelineEntry[]
}


