/**
 * Experience.jsx  — Ch.03 · 経歴
 * Sahil Kesharwani's real academic timeline & achievements.
 */
import { motion } from 'framer-motion'

const TIMELINE = [
  {
    id: 1,
    type: 'work',
    title: 'SIH 2025 Finalist',
    org: 'Smart India Hackathon',
    orgJa: 'ハッカソン',
    period: '2025',
    location: 'National Level',
    bullets: [
      'Reached the national finals of SIH 2025 with SmartMedSutra — an AI-powered medication adherence and monitoring system.',
      'Designed and built the full Spring Boot backend: REST APIs, medicine reminder workflows, Ngrok mobile integration.',
      'Integrated Ayushman Bharat eligibility checker, nearby hospital finder, and generic medicine recommender.',
    ],
  },
  {
    id: 2,
    type: 'work',
    title: 'Backend Developer — Projects',
    org: 'Self-initiated & Hackathons',
    orgJa: '個人プロジェクト',
    period: '2024 — Present',
    location: 'Indore, India',
    bullets: [
      'Built SmartMedSutra, Dharma (temple crowd management), Food Saver, and MentorTrack AI from scratch.',
      'Worked with Spring Boot 3.5, Java 21, JPA/Hibernate, MySQL, MongoDB, Docker, and Swagger.',
      'Debugged complex JPA entity mappings, Hibernate ORM associations, CORS issues, and Ngrok mobile connectivity.',
    ],
  },
  {
    id: 3,
    type: 'education',
    title: 'B.Tech — Computer Science & Engineering',
    org: 'IIST Indore',
    orgJa: '大学',
    period: 'Sept 2024 — Nov 2028',
    location: 'Indore, MP, India',
    bullets: [
      'Sem 1 SGPA: 6.52  |  Sem 2 SGPA: 6.95  |  Current CGPA: 7.09',
      'Core focus: Data Structures & Algorithms (Java), Backend Development, AI/ML fundamentals.',
      'Actively building DSA logic — arrays, recursion, binary search, greedy, two-pointers, and backtracking.',
    ],
  },
  {
    id: 4,
    type: 'education',
    title: 'NPTEL Certification — 93%',
    org: 'NPTEL / IIT',
    orgJa: '資格',
    period: '2025',
    location: 'Online',
    bullets: [
      'Scored 93% in NPTEL exam — top performer in the cohort.',
      'Studying cloud computing & AWS: EC2, S3, RDS, Lambda, VPC, IAM, CloudFormation, Route 53.',
      'Additional learning: Docker, Vercel deployments, and Spring AI for LLM integration.',
    ],
  },
]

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
              <span style={{ fontFamily: 'var(--font-body)', color: 'var(--color-grey)', fontSize: '0.88rem', lineHeight: 1.65 }}>{bullet}</span>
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

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {TIMELINE.map((entry, i) => (
              <TimelineEntry key={entry.id} entry={entry} index={i} />
            ))}
          </div>

          {/* Origin marker */}
          <motion.div
            style={{ position: 'relative', paddingLeft: '3.25rem', marginTop: '2rem' }}
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div aria-hidden="true" style={{ position: 'absolute', left: '-2px', top: '0.2rem', width: '16px', height: '16px', background: 'var(--color-stamp)', border: '2px solid var(--color-stamp)', transform: 'rotate(45deg)' }} />
            <span className="label-mono" style={{ color: 'var(--color-grey)', fontSize: '0.65rem' }}>
              ORIGIN STORY — 始まり · INDORE, 2024
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
