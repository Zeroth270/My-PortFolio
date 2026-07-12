/**
 * About.jsx  — Ch.01 · 人物紹介
 * Sahil Kesharwani — B.Tech CSE, IIST Indore.
 * Backend Developer & AI Enthusiast. SIH 2025 Finalist.
 */
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import personalImg from '../assets/personal.jpeg'

/** Real skills aligned with resume */
const SKILLS = [
  { name: 'Java & OOPs',               level: 88 },
  { name: 'Spring Boot / Spring AI',   level: 85 },
  { name: 'Data Structures & Algos',   level: 80 },
  { name: 'MySQL / PostgreSQL / Mongo',level: 78 },
  { name: 'JavaScript & React.js',     level: 76 },
  { name: 'FastAPI / Python',          level: 70 },
]

const QUICK_STATS = [
  { value: '2nd',  label: 'Year CSE'      },
  { value: '3+',   label: 'Projects'      },
  { value: 'SIH',  label: '2025 Finalist' },
]

const PROFILE_INFO = [
  { key: 'LOCATION',  val: 'Indore, MP, India'      },
  { key: 'AVAILABLE', val: 'Open to Internships ✓'  },
  { key: 'SPECIALTY', val: 'Backend Dev / AI'        },
  { key: 'LANGUAGE',  val: 'EN · हिंदी(Hindi) · मराठी(Marathi)'              },
]

const sectionStyle = {
  position: 'relative', background: 'var(--color-paper)', padding: '4rem 1.5rem', overflow: 'hidden',
}

export default function About() {
  const [isZoomed, setIsZoomed] = useState(false)

  return (
    <section style={sectionStyle}>
      {/* Decorative halftone — top-right */}
      <div aria-hidden="true" className="halftone-bg" style={{ position: 'absolute', top: 0, right: 0, width: '240px', height: '240px', opacity: 0.1, pointerEvents: 'none' }} />

      <div style={{
        maxWidth: '72rem', margin: '0 auto',
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%,320px), 1fr))',
        gap: '3rem', alignItems: 'start',
      }}>

        {/* ════ LEFT — Portrait + bio ════ */}
        <motion.div
          initial={{ opacity: 0, x: -36 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          {/* Portrait frame */}
          <div
            style={{ position: 'relative', marginBottom: '2rem', display: 'inline-block', cursor: 'zoom-in' }}
            onClick={() => setIsZoomed(true)}
            title="Click to enlarge"
          >
            <motion.div
              className="panel-border ink-shadow-lg"
              style={{ width: '280px', aspectRatio: '3/4', background: 'var(--color-paper-dark)', position: 'relative', overflow: 'hidden' }}
              whileHover={{ scale: 1.025 }}
              transition={{ duration: 0.2 }}
            >
               <img
                src={personalImg}
                alt="Sahil Kesharwani"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />

              {/* Halftone texture overlay on top of the image */}
              <div className="halftone-bg" style={{ position: 'absolute', inset: 0, opacity: 0.22, pointerEvents: 'none' }} aria-hidden="true" />

              {/* Corner crop marks */}
              {[{t:'6px',l:'6px',b1:'borderTop',b2:'borderLeft'},{t:'6px',r:'6px',b1:'borderTop',b2:'borderRight'},{b:'6px',l:'6px',b1:'borderBottom',b2:'borderLeft'},{b:'6px',r:'6px',b1:'borderBottom',b2:'borderRight'}].map((c, i) => (
                <div key={i} aria-hidden="true" style={{ position:'absolute', top:c.t, bottom:c.b, left:c.l, right:c.r, width:'14px', height:'14px', [c.b1]:'2px solid var(--color-ink)', [c.b2]:'2px solid var(--color-ink)' }} />
              ))}

              {/* Caption bar */}
              <div style={{ position:'absolute', bottom:0, left:0, right:0, background:'var(--color-ink)', padding:'0.4rem 0.75rem', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <span className="label-mono" style={{ color:'var(--color-paper)', fontSize:'0.6rem' }}>CHARACTER FILE</span>
                <span style={{ fontFamily:'var(--font-japanese)', color:'var(--color-paper)', fontSize:'0.65rem', opacity:0.5 }}>キャラクターファイル</span>
              </div>
            </motion.div>

            {/* Hanko stamp */}
            <div className="hanko" style={{ position:'absolute', bottom:'-14px', right:'-14px', width:'68px', height:'68px', fontSize:'0.55rem', fontFamily:'var(--font-japanese)', flexDirection:'column', display:'flex', gap:'2px' }} aria-hidden="true">
              <span>認証</span>
              <span>済み</span>
            </div>
          </div>

          {/* Bio */}
          <div style={{ maxWidth: '340px' }}>
            <h3 className="heading-display" style={{ fontSize: '1.55rem', marginBottom: '0.2rem' }}>SAHIL KESHARWANI</h3>
            <p className="label-mono" style={{ color: 'var(--color-grey)', marginBottom: '1rem' }}>
              BACKEND DEVELOPER & AI ENTHUSIAST
            </p>

            <div style={{ borderLeft: '4px solid var(--color-stamp)', paddingLeft: '1rem', fontFamily: 'var(--font-body)', color: 'var(--color-grey)', lineHeight: 1.75, fontSize: '0.9rem' }}>
              <p>
                Hey! I'm a 2nd-year B.Tech CSE student at IIST Indore with a passion for building
                scalable backend systems. I love Java, Spring Boot, and crafting AI-powered applications.
              </p>
              <p style={{ marginTop: '0.75rem' }}>
                SIH 2025 Finalist. NPTEL certified (93%). When I'm not coding, I'm grinding DSA on
                LeetCode, exploring AWS, or reading manga.
              </p>
            </div>

            {/* Quick stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '0.6rem', marginTop: '1.5rem' }}>
              {QUICK_STATS.map(({ value, label }) => (
                <div key={label} className="panel-border-thin" style={{ textAlign: 'center', padding: '0.7rem 0.4rem' }}>
                  <div className="heading-display" style={{ fontSize: '1.4rem' }}>{value}</div>
                  <div className="label-mono" style={{ color: 'var(--color-grey)', marginTop: '0.2rem', fontSize: '0.6rem' }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ════ RIGHT — Ability parameters ════ */}
        <motion.div
          initial={{ opacity: 0, x: 36 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
        >
          {/* Header */}
          <div style={{ background: 'var(--color-ink)', border: '3px solid var(--color-ink)', padding: '0.75rem 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span className="heading-display" style={{ color: 'var(--color-paper)', fontSize: '0.82rem', letterSpacing: '0.1em' }}>ABILITY PARAMETERS</span>
            <span style={{ fontFamily: 'var(--font-japanese)', color: 'var(--color-grey)', fontSize: '0.75rem' }}>能力値</span>
          </div>

          {/* Skill bars */}
          <div className="panel-border" style={{ borderTop: 'none', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            {SKILLS.map((skill, i) => (
              <motion.div key={skill.name}
                initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.35, delay: 0.06 * i }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.35rem' }}>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.88rem', color: 'var(--color-ink)', fontWeight: 500 }}>{skill.name}</span>
                  <span className="label-mono" style={{ color: 'var(--color-grey)', fontSize: '0.65rem' }}>{skill.level}/100</span>
                </div>
                <div className="skill-bar-track">
                  <motion.div className="skill-bar-fill" style={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }} viewport={{ once: true }}
                    transition={{ duration: 0.85, delay: 0.08 * i, ease: 'easeOut' }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Profile info */}
          <div className="panel-border" style={{ borderTop: 'none', padding: '1rem 1.25rem', background: 'var(--color-paper-dark)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.9rem 1.5rem' }}>
            {PROFILE_INFO.map(({ key, val }) => (
              <div key={key}>
                <div className="label-mono" style={{ color: 'var(--color-grey)', fontSize: '0.62rem' }}>{key}</div>
                <div style={{ fontFamily: 'var(--font-body)', color: 'var(--color-ink)', fontSize: '0.85rem', fontWeight: 500, marginTop: '0.15rem' }}>{val}</div>
              </div>
            ))}
          </div>

          {/* Tech stack badges */}
          <div className="panel-border" style={{ borderTop: 'none', padding: '1rem 1.25rem' }}>
            <div className="label-mono" style={{ color: 'var(--color-grey)', fontSize: '0.62rem', marginBottom: '0.65rem' }}>ALSO WORKS WITH</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {['C++', 'Docker', 'Git & GitHub', 'Postman', 'DBeaver', 'VS Code', 'IntelliJ IDEA', 'JWT / OAuth2'].map(t => (
                <span key={t} className="label-mono" style={{ border: '1px solid var(--color-ink)', color: 'var(--color-ink)', padding: '0.15rem 0.55rem', fontSize: '0.6rem' }}>{t}</span>
              ))}
            </div>
          </div>
        </motion.div>

      </div>

      {/* ── Manga Portrait Lightbox Overlay ── */}
      <AnimatePresence>
        {isZoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsZoomed(false)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 100,
              background: 'rgba(18, 17, 22, 0.85)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem',
              cursor: 'zoom-out',
            }}
          >
            <motion.div
              initial={{ scale: 0.9, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="panel-border ink-shadow-lg"
              style={{
                width: '100%',
                maxWidth: '480px',
                aspectRatio: '3/4',
                background: 'var(--color-paper)',
                position: 'relative',
                overflow: 'hidden',
              }}
              onClick={(e) => e.stopPropagation()} // prevent overlay close click
            >
              <img
                src={personalImg}
                alt="Sahil Kesharwani (Enlarged)"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />

              {/* Halftone texture overlay */}
              <div className="halftone-bg" style={{ position: 'absolute', inset: 0, opacity: 0.16, pointerEvents: 'none' }} aria-hidden="true" />

              {/* Close Button badge */}
              <button
                onClick={() => setIsZoomed(false)}
                className="heading-display ink-shadow-sm"
                style={{
                  position: 'absolute',
                  top: '0.85rem',
                  right: '0.85rem',
                  background: 'var(--color-paper)',
                  border: '2px solid var(--color-ink)',
                  color: 'var(--color-ink)',
                  fontSize: '0.65rem',
                  padding: '0.25rem 0.6rem',
                  cursor: 'pointer',
                  zIndex: 10,
                }}
              >
                CLOSE [X]
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
