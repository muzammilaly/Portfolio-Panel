import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import {
  Layers,
  LayoutGrid,
  Pencil,
  Plus,
  Trash2,
  Users,
  Palette,
  FileText
} from 'lucide-react'
import { DndContext, PointerSensor, closestCenter, useSensor, useSensors } from '@dnd-kit/core'
import type { DragEndEvent } from '@dnd-kit/core'
import { SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { usePortfolio } from '../context/PortfolioContext'
import type { Project } from '../types'

type ProjectFormState = {
  id?: string
  title: string
  description: string
  techStack: string
  image: string
  category: string
  highlights: string
  repo: string
  demo: string
}

type SkillFormState = {
  name: string
  level: number
  category: string
  color: string
}

const emptyProjectForm: ProjectFormState = {
  title: '',
  description: '',
  techStack: '',
  image: '',
  category: 'React',
  highlights: '',
  repo: '',
  demo: ''
}

const emptySkillForm: SkillFormState = {
  name: '',
  level: 80,
  category: 'Frontend',
  color: '#a5b4fc'
}

const sidebarLinks = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
  { id: 'projects', label: 'Projects', icon: Layers },
  { id: 'skills', label: 'Skills', icon: Palette },
  { id: 'profile', label: 'Profile', icon: Users }
]

export const AdminPanel = () => {
  const {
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
  } = usePortfolio()

  const [activeView, setActiveView] = useState('dashboard')
  const [projectForm, setProjectForm] = useState<ProjectFormState>(emptyProjectForm)
  const [skillForm, setSkillForm] = useState<SkillFormState>(emptySkillForm)
  const [editingSkillId, setEditingSkillId] = useState<string | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [pendingDelete, setPendingDelete] = useState<Project | null>(null)

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 10 } }))

  const metrics = useMemo(
    () => [
      { label: 'Total Projects', value: projects.length },
      { label: 'Skills Added', value: skills.length },
      { label: 'Experience Entries', value: profile.timeline.length }
    ],
    [projects, skills, profile.timeline]
  )

  const openProjectDrawer = (project?: Project) => {
    if (project) {
      setProjectForm({
        id: project.id,
        title: project.title,
        description: project.description,
        techStack: project.techStack.join(', '),
        image: project.image,
        category: project.category,
        highlights: project.highlights.join(', '),
        repo: project.repo ?? '',
        demo: project.demo ?? ''
      })
    } else {
      setProjectForm(emptyProjectForm)
    }
    setDrawerOpen(true)
  }

  const handleProjectSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const payload = {
      title: projectForm.title,
      description: projectForm.description,
      category: projectForm.category,
      image: projectForm.image || 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a',
      techStack: projectForm.techStack.split(',').map((tag) => tag.trim()).filter(Boolean),
      highlights: projectForm.highlights.split(',').map((tag) => tag.trim()).filter(Boolean),
      repo: projectForm.repo || undefined,
      demo: projectForm.demo || undefined
    }

    if (projectForm.id) {
      updateProject(projectForm.id, payload)
      toast.success('Project updated!')
    } else {
      addProject(payload)
      toast.success('Project added!')
    }
    setDrawerOpen(false)
  }

  const handleSkillSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const payload = {
      name: skillForm.name,
      level: Number(skillForm.level),
      category: skillForm.category,
      color: skillForm.color
    }
    if (editingSkillId) {
      updateSkill(editingSkillId, payload)
      toast.success('Skill updated')
    } else {
      addSkill(payload)
      toast.success('Skill added')
    }
    setSkillForm(emptySkillForm)
    setEditingSkillId(null)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIndex = skills.findIndex((skill) => skill.id === active.id)
    const newIndex = skills.findIndex((skill) => skill.id === over.id)
    reorderSkills(oldIndex, newIndex)
  }

  return (
    <div className="admin-panel">
      <aside className="admin-sidebar glass-card">
        <div className="sidebar-title">
          <FileText size={18} />
          Control Center
        </div>
        <div className="sidebar-links">
          {sidebarLinks.map((link) => {
            const Icon = link.icon
            return (
              <button
                key={link.id}
                className={activeView === link.id ? 'sidebar-link active' : 'sidebar-link'}
                onClick={() => setActiveView(link.id)}
              >
                <Icon size={16} />
                {link.label}
              </button>
            )
          })}
        </div>
      </aside>
      <motion.section
        key={activeView}
        className="admin-content"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {activeView === 'dashboard' && (
          <div className="dashboard-grid">
            {metrics.map((metric) => (
              <div key={metric.label} className="metric-card glass-card">
                <p>{metric.label}</p>
                <h3>{metric.value}</h3>
              </div>
            ))}
          </div>
        )}

        {activeView === 'projects' && (
          <div className="admin-section">
            <header>
              <div>
                <h2>Project Management</h2>
                <p>CRUD with pastel neon micro-interactions.</p>
              </div>
              <button className="primary" onClick={() => openProjectDrawer()}>
                <Plus size={16} />
                Add Project
              </button>
            </header>
            <div className="project-admin-grid">
              {projects.map((project) => (
                <motion.article key={project.id} className="glass-card project-admin-card">
                  <div className="card-actions">
                    <button onClick={() => openProjectDrawer(project)}>
                      <Pencil size={14} />
                    </button>
                    <button onClick={() => setPendingDelete(project)}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div
                    className="thumbnail"
                    style={{ backgroundImage: `url(${project.image})` }}
                  />
                  <span className="badge">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tech-row">
                    {project.techStack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        )}

        {activeView === 'skills' && (
          <div className="admin-section">
            <header>
              <div>
                <h2>Skills & Motion</h2>
                <p>Drag to rearrange, inline edit to fine-tune.</p>
              </div>
            </header>
            <div className="skills-admin">
              <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                <SortableContext items={skills.map((skill) => skill.id)} strategy={verticalListSortingStrategy}>
                  {skills.map((skill) => (
                    <SortableSkillCard
                      key={skill.id}
                      skill={skill}
                      onEdit={() => {
                        setSkillForm({
                          name: skill.name,
                          level: skill.level,
                          category: skill.category,
                          color: skill.color
                        })
                        setEditingSkillId(skill.id)
                      }}
                      onDelete={() => deleteSkill(skill.id)}
                    />
                  ))}
                </SortableContext>
              </DndContext>
              <form className="skill-form glass-card" onSubmit={handleSkillSubmit}>
                <h3>{editingSkillId ? 'Update Skill' : 'Add Skill'}</h3>
                <label>
                  Name
                  <input
                    value={skillForm.name}
                    onChange={(event) => setSkillForm((prev) => ({ ...prev, name: event.target.value }))}
                    required
                  />
                </label>
                <label>
                  Level (%)
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={skillForm.level}
                    onChange={(event) => setSkillForm((prev) => ({ ...prev, level: Number(event.target.value) }))}
                    required
                  />
                </label>
                <label>
                  Category
                  <input
                    value={skillForm.category}
                    onChange={(event) => setSkillForm((prev) => ({ ...prev, category: event.target.value }))}
                    required
                  />
                </label>
                <label>
                  Accent Color
                  <input
                    type="color"
                    value={skillForm.color}
                    onChange={(event) => setSkillForm((prev) => ({ ...prev, color: event.target.value }))}
                  />
                </label>
                <button type="submit" className="primary">
                  {editingSkillId ? 'Save Changes' : 'Add Skill'}
                </button>
              </form>
            </div>
          </div>
        )}

        {activeView === 'profile' && (
          <div className="admin-section">
            <header>
              <div>
                <h2>Profile</h2>
                <p>Edit bio, hero copy, and contact links.</p>
              </div>
            </header>
            <form
              className="glass-card profile-form"
              onSubmit={(event) => {
                event.preventDefault()
                updateProfile({
                  bio: (event.currentTarget.elements.namedItem('bio') as HTMLTextAreaElement).value,
                  intro: (event.currentTarget.elements.namedItem('intro') as HTMLInputElement).value,
                  location: (event.currentTarget.elements.namedItem('location') as HTMLInputElement).value,
                  email: (event.currentTarget.elements.namedItem('email') as HTMLInputElement).value
                })
                toast.success('Profile updated')
              }}
            >
              <label>
                Intro
                <input name="intro" defaultValue={profile.intro} required />
              </label>
              <label>
                Bio
                <textarea name="bio" rows={4} defaultValue={profile.bio} required />
              </label>
              <div className="two-col">
                <label>
                  Location
                  <input name="location" defaultValue={profile.location} required />
                </label>
                <label>
                  Email
                  <input type="email" name="email" defaultValue={profile.email} required />
                </label>
              </div>
              <button className="primary">Save Profile</button>
            </form>
          </div>
        )}
      </motion.section>

      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
          >
            <motion.div
              className="drawer glass-card"
              initial={{ x: 200, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 200, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
            >
              <header>
                <h3>{projectForm.id ? 'Edit Project' : 'New Project'}</h3>
                <button onClick={() => setDrawerOpen(false)}>✕</button>
              </header>
              <form onSubmit={handleProjectSubmit} className="drawer-form">
                <label>
                  Title
                  <input
                    value={projectForm.title}
                    onChange={(event) => setProjectForm((prev) => ({ ...prev, title: event.target.value }))}
                    required
                  />
                </label>
                <label>
                  Description
                  <textarea
                    rows={3}
                    value={projectForm.description}
                    onChange={(event) => setProjectForm((prev) => ({ ...prev, description: event.target.value }))}
                    required
                  />
                </label>
                <label>
                  Tech Stack (comma separated)
                  <input
                    value={projectForm.techStack}
                    onChange={(event) => setProjectForm((prev) => ({ ...prev, techStack: event.target.value }))}
                    required
                  />
                </label>
                <label>
                  Highlights (comma separated)
                  <input
                    value={projectForm.highlights}
                    onChange={(event) => setProjectForm((prev) => ({ ...prev, highlights: event.target.value }))}
                  />
                </label>
                <label>
                  Category
                  <input
                    value={projectForm.category}
                    onChange={(event) => setProjectForm((prev) => ({ ...prev, category: event.target.value }))}
                    required
                  />
                </label>
                <label>
                  Image URL
                  <input
                    value={projectForm.image}
                    onChange={(event) => setProjectForm((prev) => ({ ...prev, image: event.target.value }))}
                  />
                </label>
                <div className="two-col">
                  <label>
                    Repo URL
                    <input
                      value={projectForm.repo}
                      onChange={(event) => setProjectForm((prev) => ({ ...prev, repo: event.target.value }))}
                    />
                  </label>
                  <label>
                    Demo URL
                    <input
                      value={projectForm.demo}
                      onChange={(event) => setProjectForm((prev) => ({ ...prev, demo: event.target.value }))}
                    />
                  </label>
                </div>
                <button type="submit" className="primary">
                  {projectForm.id ? 'Save Project' : 'Create Project'}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {pendingDelete && (
          <motion.div
            className="project-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPendingDelete(null)}
          >
            <motion.div
              className="glass-card confirm-card"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
            >
              <h3>Delete “{pendingDelete.title}”?</h3>
              <p>This action removes the project from both portfolio and admin views.</p>
              <div className="confirm-actions">
                <button onClick={() => setPendingDelete(null)}>Cancel</button>
                <button
                  className="danger"
                  onClick={() => {
                    deleteProject(pendingDelete.id)
                    toast.success('Project deleted')
                    setPendingDelete(null)
                  }}
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

type SortableSkillProps = {
  skill: {
    id: string
    name: string
    level: number
    category: string
    color: string
  }
  onEdit: () => void
  onDelete: () => void
}

const SortableSkillCard = ({ skill, onEdit, onDelete }: SortableSkillProps) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: skill.id
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.6 : 1
  }

  return (
    <div ref={setNodeRef} style={style} className="skill-admin-card glass-card">
      <div className="drag-handle" {...attributes} {...listeners}>
        ⋮⋮
      </div>
      <div className="skill-info">
        <h4>{skill.name}</h4>
        <p>{skill.category}</p>
      </div>
      <span className="skill-level">{skill.level}%</span>
      <div className="skill-actions">
        <button onClick={onEdit}>
          <Pencil size={14} />
        </button>
        <button onClick={onDelete}>
          <Trash2 size={14} />
        </button>
      </div>
      <span className="color-swatch" style={{ background: skill.color }} />
    </div>
  )
}


