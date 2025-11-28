import { createContext, useContext, useMemo } from 'react'
import type { ReactNode } from 'react'
import { useLocalStorageState } from '../hooks/useLocalStorage'
import { defaultProfile, defaultProjects, defaultSkills } from '../data/defaultData'
import type { Profile, Project, Skill } from '../types'

type ProjectInput = Omit<Project, 'id'>
type SkillInput = Omit<Skill, 'id'>

type PortfolioContextValue = {
  projects: Project[]
  skills: Skill[]
  profile: Profile
  addProject: (data: ProjectInput) => void
  updateProject: (id: string, data: ProjectInput) => void
  deleteProject: (id: string) => void
  addSkill: (data: SkillInput) => void
  updateSkill: (id: string, data: SkillInput) => void
  deleteSkill: (id: string) => void
  reorderSkills: (sourceIndex: number, destinationIndex: number) => void
  updateProfile: (data: Partial<Profile>) => void
}

const PortfolioContext = createContext<PortfolioContextValue | undefined>(undefined)

const uuid = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2)

export const PortfolioProvider = ({ children }: { children: ReactNode }) => {
  const [projects, setProjects] = useLocalStorageState<Project[]>('pp-projects', defaultProjects)
  const [skills, setSkills] = useLocalStorageState<Skill[]>('pp-skills', defaultSkills)
  const [profile, setProfile] = useLocalStorageState<Profile>('pp-profile', defaultProfile)

  const addProject = (data: ProjectInput) =>
    setProjects((prev) => [...prev, { ...data, id: uuid() }])

  const updateProject = (id: string, data: ProjectInput) =>
    setProjects((prev) => prev.map((project) => (project.id === id ? { ...data, id } : project)))

  const deleteProject = (id: string) => setProjects((prev) => prev.filter((p) => p.id !== id))

  const addSkill = (data: SkillInput) => setSkills((prev) => [...prev, { ...data, id: uuid() }])

  const updateSkill = (id: string, data: SkillInput) =>
    setSkills((prev) => prev.map((skill) => (skill.id === id ? { ...data, id } : skill)))

  const deleteSkill = (id: string) => setSkills((prev) => prev.filter((skill) => skill.id !== id))

  const reorderSkills = (sourceIndex: number, destinationIndex: number) =>
    setSkills((prev) => {
      const next = [...prev]
      const [removed] = next.splice(sourceIndex, 1)
      next.splice(destinationIndex, 0, removed)
      return next
    })

  const updateProfile = (data: Partial<Profile>) =>
    setProfile((prev) => ({
      ...prev,
      ...data,
      socials: data.socials ?? prev.socials,
      timeline: data.timeline ?? prev.timeline
    }))

  const value = useMemo(
    () => ({
      projects,
      skills,
      profile,
      addProject,
      updateProject,
      deleteProject,
      addSkill,
      updateSkill,
      deleteSkill,
      reorderSkills,
      updateProfile
    }),
    [projects, skills, profile]
  )

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>
}

export const usePortfolio = () => {
  const context = useContext(PortfolioContext)
  if (!context) throw new Error('usePortfolio must be used within PortfolioProvider')
  return context
}


