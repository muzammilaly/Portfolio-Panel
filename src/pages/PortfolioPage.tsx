import { useMemo, useState, type CSSProperties } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'
import type { Project } from '../types'

const heroParticles = Array.from({ length: 18 })

const sectionNav = [
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'timeline', label: 'Experience' },
  { id: 'contact', label: 'Contact' }
]

type ParticleStyle = CSSProperties & {
  '--rand-x': string
  '--rand-y': string
}

const SectionTitle = ({ label, subtitle }: { label: string; subtitle: string }) => (
  <div className="section-heading">
    <p>{subtitle}</p>
    <h2>{label}</h2>
  </div>
)

export const PortfolioPage = () => {
  const { projects, skills, profile } = usePortfolio()
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [modalProject, setModalProject] = useState<Project | null>(null)
  const [contactState, setContactState] = useState({ name: '', email: '', message: '' })
  const [formStatus, setFormStatus] = useState<string | null>(null)

  const categories = useMemo(
    () => ['All', ...new Set(projects.map((project) => project.category))],
    [projects]
  )

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory)

  const handleContactSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!contactState.name || !contactState.email || !contactState.message) {
      setFormStatus('Please complete every field to send your message.')
      return
    }
    setFormStatus('Your message is staged locally — feel free to customize further!')
    setContactState({ name: '', email: '', message: '' })
  }

  return (
    <div className="portfolio-page">
      <section className="hero" id="hero">
        <div className="particle-field" aria-hidden>
          {heroParticles.map((_, index) => {
            const style: ParticleStyle = {
              animationDelay: `${index * 0.2}s`,
              '--rand-x': Math.random().toString(),
              '--rand-y': Math.random().toString()
            }
            return <span key={index} style={style} />
          })}
        </div>
        <motion.p className="eyebrow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          {profile.intro}
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {profile.name}
          <span>{profile.title}</span>
        </motion.h1>
        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
        >
          {profile.bio}
        </motion.p>
        <motion.div
          className="hero-keywords"
          initial="hidden"
          animate="show"
          variants={{
            show: {
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
        >
          {profile.heroKeywords.map((keyword) => (
            <motion.span
              key={keyword}
              variants={{
                hidden: { opacity: 0, y: 10 },
                show: { opacity: 1, y: 0 }
              }}
            >
              {keyword}
            </motion.span>
          ))}
        </motion.div>
        <div className="section-nav">
          {sectionNav.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              {section.label}
            </a>
          ))}
        </div>
      </section>

      <section id="projects">
        <SectionTitle label="Selected Work" subtitle="Projects" />
        <div className="filter-row">
          {categories.map((category) => (
            <button
              key={category}
              className={category === selectedCategory ? 'chip active' : 'chip'}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="project-grid">
          {filteredProjects.map((project) => (
            <motion.article
              key={project.id}
              className="project-card glass-card"
              whileHover={{ rotateX: 6, rotateY: -6, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              onClick={() => setModalProject(project)}
            >
              <div className="project-image" style={{ backgroundImage: `url(${project.image})` }} />
              <div className="project-content">
                <div className="project-meta">
                  <span>{project.category}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tech-row">
                  {project.techStack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        <AnimatePresence>
          {modalProject && (
            <motion.div
              className="project-modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalProject(null)}
            >
              <motion.div
                className="project-modal-card glass-card"
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 40, opacity: 0 }}
                onClick={(event) => event.stopPropagation()}
              >
                <button className="close-button" onClick={() => setModalProject(null)}>
                  ✕
                </button>
                <img src={modalProject.image} alt={modalProject.title} />
                <h3>{modalProject.title}</h3>
                <p>{modalProject.description}</p>
                <ul>
                  {modalProject.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="tech-row">
                  {modalProject.techStack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <div className="modal-links">
                  {modalProject.demo && (
                    <a href={modalProject.demo} target="_blank" rel="noreferrer">
                      Live Demo <ExternalLink size={16} />
                    </a>
                  )}
                  {modalProject.repo && (
                    <a href={modalProject.repo} target="_blank" rel="noreferrer">
                      Repository <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <section id="about">
        <SectionTitle label="About" subtitle="Profile" />
        <div className="about-grid">
          <div className="glass-card">
            <h3>Highlights</h3>
            <ul>
              {profile.heroHighlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="glass-card">
            <h3>Location</h3>
            <p>{profile.location}</p>
            <h3>Contact</h3>
            <p>{profile.email}</p>
          </div>
        </div>
      </section>

      <section id="skills">
        <SectionTitle label="Skills" subtitle="Capability" />
        <div className="skills-grid">
          {skills.map((skill) => (
            <div key={skill.id} className="skill-meter glass-card">
              <div
                className="gauge"
                style={{
                  background: `conic-gradient(${skill.color} ${skill.level * 3.6}deg, transparent 0)`
                }}
              >
                <span>{skill.level}%</span>
              </div>
              <div>
                <p>{skill.name}</p>
                <small>{skill.category}</small>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="timeline">
        <SectionTitle label="Experience" subtitle="Timeline" />
        <div className="timeline">
          {profile.timeline.map((item, index) => (
            <motion.article
              key={item.id}
              className="timeline-card glass-card"
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span>{item.period}</span>
              <h3>
                {item.role} @ {item.company}
              </h3>
              <p>{item.summary}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="contact">
        <SectionTitle label="Let’s connect" subtitle="Contact" />
        <div className="contact-grid">
          <form className="glass-card contact-form" onSubmit={handleContactSubmit}>
            <div className="form-field">
              <input
                type="text"
                placeholder=" "
                value={contactState.name}
                onChange={(event) => setContactState((prev) => ({ ...prev, name: event.target.value }))}
                required
              />
              <label>Name</label>
            </div>
            <div className="form-field">
              <input
                type="email"
                placeholder=" "
                value={contactState.email}
                onChange={(event) =>
                  setContactState((prev) => ({
                    ...prev,
                    email: event.target.value
                  }))
                }
                required
              />
              <label>Email</label>
            </div>
            <div className="form-field">
              <textarea
                rows={4}
                placeholder=" "
                value={contactState.message}
                onChange={(event) =>
                  setContactState((prev) => ({
                    ...prev,
                    message: event.target.value
                  }))
                }
                required
              />
              <label>Message</label>
            </div>
            {formStatus && <p className="form-status">{formStatus}</p>}
            <button type="submit">Send Message</button>
          </form>
          <div className="glass-card social-panel">
            <p>Find me online</p>
            <div className="social-row">
              {profile.socials.map((social) => (
                <a key={social.label} href={social.url} target="_blank" rel="noreferrer">
                  {social.label === 'GitHub' && <Github />}
                  {social.label === 'LinkedIn' && <Linkedin />}
                  {social.label === 'Dribbble' && <ExternalLink />}
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
            <div className="email-chip">
              <Mail size={16} />
              {profile.email}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}


