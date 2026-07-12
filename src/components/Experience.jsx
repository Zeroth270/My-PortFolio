/**
 * Experience.jsx  — Ch.03 · 経歴
 * Sahil Kesharwani's real academic timeline & achievements.
 */
import { motion } from 'framer-motion'

const TIMELINE = [
  {
    id: 1,
    type: 'education',
    title: 'B.Tech — Computer Science & Engineering',
    org: 'IIST Indore',
    orgJa: '大学',
    period: 'Sept 2024 — Nov 2028',
    location: 'Indore, MP, India',
    bullets: [
      'B.Tech in CSE — deep-diving into **Data Structures & Algorithms (DSA)**, **Java**, and **Systems**.',
      'Core focus: **OOPs**, **Database Management Systems (DBMS)**, and building enterprise backend logic.',
      'Active developer in **college hackathons** and local tech chapters.',
    ],
  },
  {
    id: 2,
    type: 'work',
    title: 'Secretary — Coding Club',
    org: 'IIST Indore',
    orgJa: '学生クラブ',
    period: '2025 — Present',
    location: 'Indore, India',
    bullets: [
      'Appointed **Secretary** of the official **Coding Club** at Indore Institute of Science and Technology.',
      'Organizing student workshops, **competitive coding events**, and collaborative hackathons.',
      'Mentoring club members in core **Java programming**, **OOPs concepts**, and **data structures**.',
    ],
  },
  {
    id: 3,
    type: 'work',
    title: 'SIH 2025 Finalist',
    org: 'Smart India Hackathon',
    orgJa: 'ハッカソン',
    period: '2025',
    location: 'National Level',
    bullets: [
      'National finalist of **Smart India Hackathon (SIH) 2025** with **MediSutra** — an AI-powered medication adherence platform.',
      'Designed and built the full **Spring Boot backend** with **JPA/Hibernate**, **MySQL**, and secure **JWT authentication** dashboards.',
      'Integrated adaptive medication alerts, patient feeling logs, and **Ayushman Bharat API** checks.',
    ],
  },
  {
    id: 4,
    type: 'education',
    title: 'NPTEL Certification — Programming in Java (93%)',
    org: 'NPTEL / IIT',
    orgJa: '資格',
    period: '2025',
    location: 'Online',
    bullets: [
      'Scored **93% (Elite + Gold)** in the official **NPTEL Programming in Java** certification exam.',
      'Ranked as a **top performer** in advanced Java application programming.',
      'Mastered concepts of **multithreading**, **collections framework**, and **networking**.',
    ],
  },
  {
    id: 5,
    type: 'work',
    title: 'Backend Developer — Projects',
    org: 'Self-initiated & Hackathons',
    orgJa: '個人プロジェクト',
    period: '2024 — Present',
    location: 'Indore, India',
    bullets: [
      'Developed **Food Saver** (**Spring Boot** location-based NGO connector with **JWT/OAuth2**) and **DHARMA PRO** (**FastAPI** backend integrations).',
      'Developed **MediSutra** full-stack architecture implementing **Spring Security**, **Hibernate ORM**, and **REST APIs**.',
      'Experienced in containerization with **Docker**, API documentation using **Swagger**, and team collaboration with **Git**.',
    ],
  },
]

/** Helper function to parse **bold** text inside strings */
function formatBullet(text) {
  const parts = text.split(/(\*\*.*?\*\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} style={{ color: 'var(--color-ink)', fontWeight: 800 }}>
          {part.slice(2, -2)}
        </strong>
      )
    }
    return part
  })
}

function TimelineEntry({ entry, index }) {
  const isWork = entry.type === 'work'
  return (
    <motion.div
      style={{ position: 'relative', paddingLeft: '3.25rem' }}
      initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.5, delay: index * 0.12 }}
    >
      {/* Diamond marker */}
      <div aria-hidden="true" style={{
        position: 'absolute', left: '-2px', top: '1.1rem',
        width: '16px', height: '16px',
        background: isWork ? 'var(--color-ink)' : 'var(--color-paper)',
        border: isWork ? '2px solid var(--color-ink)' : '2px solid var(--color-stamp)',
        transform: 'rotate(45deg)', zIndex: 2,
      }} />

      <div className="panel-border ink-shadow-sm" style={{ padding: '1.1rem 1.25rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
          <div>
            <span className="label-mono" style={{ display: 'inline-block', border: `1px solid ${isWork ? 'var(--color-ink)' : 'var(--color-stamp)'}`, color: isWork ? 'var(--color-ink)' : 'var(--color-stamp)', padding: '0.1rem 0.45rem', fontSize: '0.6rem', marginBottom: '0.35rem' }}>
              {isWork ? 'ACHIEVEMENT / WORK' : 'EDUCATION'}
            </span>
            <h3 className="heading-display" style={{ fontSize: '1.3rem' }}>{entry.title}</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.2rem' }}>
              <span style={{ fontFamily: 'var(--font-body)', color: 'var(--color-grey)', fontSize: '0.88rem', fontWeight: 500 }}>{entry.org}</span>
              <span style={{ fontFamily: 'var(--font-japanese)', color: 'var(--color-grey)', fontSize: '0.72rem', opacity: 0.5 }}>{entry.orgJa}</span>
            </div>
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div className="label-mono" style={{ color: 'var(--color-ink)', fontWeight: 700, fontSize: '0.7rem' }}>{entry.period}</div>
            <div className="label-mono" style={{ color: 'var(--color-grey)', marginTop: '0.15rem', fontSize: '0.65rem' }}>{entry.location}</div>
          </div>
        </div>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {entry.bullets.map((bullet, bi) => (
            <li key={bi} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              <span aria-hidden="true" style={{ color: 'var(--color-stamp)', fontWeight: 700, flexShrink: 0, marginTop: '1px' }}>◆</span>
              <span style={{ fontFamily: 'var(--font-body)', color: 'var(--color-grey)', fontSize: '0.88rem', lineHeight: 1.65 }}>
                {formatBullet(bullet)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

export default function Experience() {
  return (
    <section style={{ background: 'var(--color-paper)', padding: '4rem 1.5rem' }}>
      <div style={{ maxWidth: '48rem', margin: '0 auto' }}>
        <div style={{ position: 'relative' }}>
          {/* Ink line */}
          <div aria-hidden="true" style={{ position: 'absolute', left: '6px', top: 0, bottom: 0, width: '2px', background: 'var(--color-ink)', opacity: 0.85 }} />

          {/* Origin marker */}
          <motion.div
            style={{ position: 'relative', paddingLeft: '3.25rem', marginBottom: '2rem' }}
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div aria-hidden="true" style={{ position: 'absolute', left: '-2px', top: '0.2rem', width: '16px', height: '16px', background: 'var(--color-stamp)', border: '2px solid var(--color-stamp)', transform: 'rotate(45deg)' }} />
            <span className="label-mono" style={{ color: 'var(--color-grey)', fontSize: '0.65rem' }}>
              ORIGIN STORY — 始まり · INDORE, 2024
            </span>
          </motion.div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {TIMELINE.map((entry, i) => (
              <TimelineEntry key={entry.id} entry={entry} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
