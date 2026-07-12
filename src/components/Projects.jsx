/**
 * Projects.jsx  — Ch.02 · 制作実績
 * Sahil Kesharwani's real projects:
 * SmartMedSutra, Dharma, Food Saver, MentorTrack AI
 */
import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink } from 'react-icons/fi'

const PROJECTS = [
  {
    id: 1,
    featured: true,
    label: '01 — FEATURED · SIH 2025',
    title: 'MediSutra',
    titleJa: 'メディスートラ',
    desc: 'An AI-Powered Medication Adherence & Monitoring System. Features real-time tracking, medication scheduling, and role-based dashboards with secure JWT auth. Integrated adaptive medicine reminders, symptom logs, caregiver notifications, and Ayushman Bharat benefits.',
    tech: ['Spring Boot', 'React.js', 'MySQL', 'JPA (Hibernate)', 'Spring Security', 'JWT', 'REST APIs', 'AI Integration'],
    github: 'https://github.com/Zeroth270/My-PortFolio',
    live: null,
  },
  {
    id: 2,
    featured: false,
    label: '02 — PLATFORM',
    title: 'Food Saver',
    titleJa: 'フードセーバー',
    desc: 'Location-based food redistribution platform connecting surplus food providers with nearby NGOs and individuals. Secure JWT & OAuth2 authentication with role-based access controls.',
    tech: ['Spring Boot', 'React.js', 'MySQL', 'JPA (Hibernate)', 'Spring Security', 'JWT', 'OAuth2'],
    github: 'https://github.com/Zeroth270/My-PortFolio',
    live: null,
  },
  {
    id: 3,
    featured: false,
    label: '03 — CROWD MANAGEMENT',
    title: 'DHARMA PRO',
    titleJa: 'ダルマプロ',
    desc: 'Temple & Pilgrimage Crowd Management System. Developed responsive React interfaces for live crowd flow, queue visualizations, and admin dashboards with FastAPI backend APIs.',
    tech: ['Python', 'FastAPI', 'Uvicorn', 'Twilio API', 'ngrok', 'React.js', 'JavaScript'],
    github: 'https://github.com/Zeroth270/My-PortFolio',
    live: null,
  },
]

function ProjectCard({ project, index }) {
  const minH = project.featured ? '300px' : '220px'

  return (
    <motion.article
      className="slice-reveal-card panel-border ink-shadow"
      style={{ gridColumn: project.featured ? 'span 2' : 'span 1', minHeight: minH, display: 'flex', flexDirection: 'column' }}
      initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.48, delay: index * 0.09 }}
    >
      {/* Base layer */}
      <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
          <span className="label-mono" style={{ color: 'var(--color-grey)', fontSize: '0.65rem' }}>{project.label}</span>
          <span style={{ fontFamily: 'var(--font-japanese)', color: 'var(--color-grey)', fontSize: '0.7rem', opacity: 0.5 }}>{project.titleJa}</span>
        </div>
        <h3 className="heading-display" style={{ fontSize: project.featured ? '1.8rem' : '1.3rem', marginBottom: '0.6rem' }}>{project.title}</h3>
        <p style={{ fontFamily: 'var(--font-body)', color: 'var(--color-grey)', fontSize: '0.88rem', lineHeight: 1.7, flex: 1, marginBottom: '1rem' }}>{project.desc}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          {project.tech.map((t) => (
            <span key={t} className="label-mono" style={{ border: '1px solid var(--color-ink)', color: 'var(--color-ink)', padding: '0.15rem 0.55rem', fontSize: '0.62rem' }}>{t}</span>
          ))}
        </div>
      </div>

      {/* Slice-reveal overlay */}
      <div className="slice-reveal-overlay">
        <span className="label-mono" style={{ color: 'var(--color-grey)', fontSize: '0.62rem', marginBottom: '0.5rem', display: 'block', opacity: 0.7 }}>{project.label}</span>
        <h3 className="heading-display" style={{ color: 'var(--color-paper)', fontSize: project.featured ? '1.8rem' : '1.3rem', marginBottom: '0.5rem' }}>{project.title}</h3>
        <p style={{ fontFamily: 'var(--font-body)', color: 'var(--color-grey)', fontSize: '0.85rem', lineHeight: 1.65, marginBottom: '1rem' }}>{project.desc}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.1rem' }}>
          {project.tech.map((t) => (
            <span key={t} className="label-mono" style={{ border: '1px solid var(--color-grey)', color: 'var(--color-paper)', padding: '0.15rem 0.55rem', fontSize: '0.62rem' }}>{t}</span>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <a href={project.github} target="_blank" rel="noopener noreferrer"
            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-paper)', textDecoration: 'none', transition: 'opacity 0.15s' }}
            onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.7' }}
            onMouseLeave={(e) => { e.currentTarget.style.opacity = '1' }}
            aria-label={`${project.title} on GitHub`}
          >
            <FiGithub size={16} />
            <span className="label-mono" style={{ fontSize: '0.65rem', color: 'var(--color-paper)' }}>GITHUB</span>
          </a>
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer"
              style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-paper)', textDecoration: 'none', transition: 'opacity 0.15s' }}
              onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.7' }}
              onMouseLeave={(e) => { e.currentTarget.style.opacity = '1' }}
            >
              <FiExternalLink size={16} />
              <span className="label-mono" style={{ fontSize: '0.65rem', color: 'var(--color-paper)' }}>LIVE DEMO</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section style={{ background: 'var(--color-paper)', padding: '4rem 1.5rem', position: 'relative' }}>
      <div style={{ maxWidth: '72rem', margin: '0 auto' }}>
        <div className="projects-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <motion.div
          style={{ marginTop: '2.5rem', textAlign: 'center' }}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.35 }}
        >
          <a
            href="https://github.com/sahilkesharwani"
            target="_blank" rel="noopener noreferrer"
            id="projects-view-all-btn"
            className="heading-display ink-shadow-sm"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.65rem 1.75rem', border: '2px solid var(--color-ink)',
              background: 'var(--color-paper)', color: 'var(--color-ink)',
              fontSize: '0.78rem', textDecoration: 'none',
              transition: 'background 0.2s, color 0.2s', letterSpacing: '0.1em',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--color-ink)'; e.currentTarget.style.color = 'var(--color-paper)' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--color-paper)'; e.currentTarget.style.color = 'var(--color-ink)' }}
          >
            <FiGithub size={15} />
            VIEW ALL WORKS
          </a>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .projects-grid { grid-template-columns: 1fr !important; }
          .projects-grid article { grid-column: span 1 !important; }
        }
      `}</style>
    </section>
  )
}
