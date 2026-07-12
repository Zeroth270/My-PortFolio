/**
 * Hero.jsx — Manga Cover Page (Improved)
 *
 *  ┌──────────────────────────────────────────────────┐
 *  │ [CAP BOX]              ← caption                 │  Top panel
 *  │   ●  ● ●  ●   ●   ●  ●  ←── bokeh orbs         │  Bokeh atmos.
 *  │         SAHIL                                    │
 *  │         KESHARWANI         [SK stamp]           │
 *  │   バックエンド開発者 & AI愛好者                     │
 *  │   tagline · SIH 2025 FINALIST                   │
 *  ├──────────────────────┬───────────────────────────┤  5px gutter
 *  │  \\\\  SPEED  \\\\   │  SK CHARACTER CARD        │  Bottom panels
 *  │   \\\\\ LINES \\\\  │  ◆ SIH 2025 FINALIST      │
 *  │    \\\ IMPACT \\\  │  ◆ JAVA BACKEND DEV        │
 *  │     \\\\\\\\\\\\   │  [ READ RESUME ]            │
 *  │                      │  [ CONTACT  ME ]           │
 *  └──────────────────────┴───────────────────────────┘
 */
import { motion } from 'framer-motion'
import resumePdf from '../assets/Sahil_Resume_2.0 (270).pdf'

/* ──────────────────────────────────────────────────────────
   BOKEH DATA — scattered glowing orbs (paper-white tones)
   Higher opacity so they're clearly visible in the panel
   ────────────────────────────────────────────────────────── */
const BOKEH = [
  /* Large anchor orbs */
  { w: 140, x: 5,  y: 8,  op: 0.72, dur: 4.0, d: 0    },
  { w: 160, x: 48, y: 4,  op: 0.65, dur: 4.5, d: 0.35 },
  { w: 110, x: 88, y: 10, op: 0.68, dur: 3.8, d: 0.6  },
  { w: 130, x: 78, y: 55, op: 0.60, dur: 5.0, d: 1.2  },
  { w: 100, x: 4,  y: 60, op: 0.55, dur: 4.2, d: 0.9  },
  /* Medium orbs */
  { w: 80,  x: 22, y: 35, op: 0.52, dur: 4.8, d: 0.7  },
  { w: 70,  x: 64, y: 28, op: 0.48, dur: 3.6, d: 1.4  },
  { w: 90,  x: 38, y: 62, op: 0.50, dur: 4.3, d: 0.2  },
  { w: 75,  x: 92, y: 42, op: 0.55, dur: 4.7, d: 0.5  },
  { w: 65,  x: 55, y: 72, op: 0.42, dur: 3.9, d: 1.1  },
  /* Small accent orbs */
  { w: 45,  x: 32, y: 15, op: 0.45, dur: 3.4, d: 0.4  },
  { w: 40,  x: 70, y: 50, op: 0.40, dur: 4.1, d: 0.8  },
  { w: 55,  x: 15, y: 78, op: 0.38, dur: 3.7, d: 1.6  },
  { w: 48,  x: 82, y: 78, op: 0.42, dur: 4.4, d: 0.3  },
  { w: 35,  x: 44, y: 40, op: 0.35, dur: 3.5, d: 1.0  },
]

/** Floating bokeh circles — soft glowing orbs */
function Bokeh() {
  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {BOKEH.map((c, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            width:  `${c.w}px`,
            height: `${c.w}px`,
            left:  `${c.x}%`,
            top:   `${c.y}%`,
            borderRadius: '50%',
            background: `radial-gradient(
              circle at 35% 35%,
              rgba(255,255,255,1.00)  0%,
              rgba(235,228,212,0.80) 35%,
              rgba(215,208,192,0.35) 60%,
              transparent            80%
            )`,
            filter: 'blur(7px)',
            opacity: c.op,
            animation: `bokeh-pulse ${c.dur}s ease-in-out infinite ${c.d}s`,
            willChange: 'transform',
          }}
        />
      ))}
    </div>
  )
}

/** Dramatic speed-line burst from a focal point */
function SpeedLines({ cx = 28, cy = 55, opacity = 1, lineGap = 3.8 }) {
  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {/* Primary — dense lines */}
      <div style={{
        position: 'absolute', inset: '-15%',
        background: `repeating-conic-gradient(
          from 0deg at ${cx}% ${cy}%,
          rgba(18,17,22,0.85) 0deg 0.55deg,
          rgba(242,237,225,0.04) 0.55deg ${lineGap}deg
        )`,
        opacity,
      }} />
      {/* Bright focal-point glow */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(
          circle 160px at ${cx}% ${cy}%,
          rgba(242,237,225,1.00)   0%,
          rgba(242,237,225,0.65)  22%,
          rgba(242,237,225,0.20)  50%,
          transparent              75%
        )`,
      }} />
      {/* Secondary offset lines — depth */}
      <div style={{
        position: 'absolute', inset: '-15%',
        background: `repeating-conic-gradient(
          from 10deg at ${cx}% ${cy}%,
          rgba(18,17,22,0.30) 0deg 0.3deg,
          transparent 0.3deg ${lineGap + 1.5}deg
        )`,
        opacity: 0.5,
      }} />
    </div>
  )
}

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

/* Manga badge/stat row */
function StatBadge({ label, value }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      <span style={{ color: 'var(--color-stamp)', fontWeight: 800, fontSize: '0.7rem' }}>◆</span>
      <span className="label-mono" style={{ color: 'var(--color-grey)', fontSize: '0.58rem' }}>{label}</span>
      {value && (
        <span className="label-mono" style={{ color: 'var(--color-ink)', fontSize: '0.62rem', marginLeft: 'auto', fontWeight: 700 }}>{value}</span>
      )}
    </div>
  )
}

/* ──────────────────────────────────────────────────────────
   HERO
   ────────────────────────────────────────────────────────── */
export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        background: 'var(--color-ink)', /* ink shows as panel gutters */
        paddingTop: '56px',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        boxSizing: 'border-box',
      }}
    >
      <div style={{
        display: 'flex', flexDirection: 'column', flex: 1,
        gap: '5px', padding: '5px',
        minHeight: 'calc(100vh - 56px)',
        boxSizing: 'border-box',
      }}>

        {/* ══════════════════════════════════════════════════════
            TOP PANEL — Bokeh atmosphere + Name
            ══════════════════════════════════════════════════════ */}
        <div style={{
          flex: '1 1 55%',
          background: 'var(--color-paper)',
          position: 'relative', overflow: 'hidden',
          minHeight: '280px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {/* Bokeh circles — clearly visible glowing orbs */}
          <Bokeh />

          {/* Halftone texture overlay */}
          <div aria-hidden="true" className="halftone-bg-sm" style={{ position: 'absolute', inset: 0, opacity: 0.12, pointerEvents: 'none' }} />

          {/* ── Caption box — top-left ── */}
          <motion.div
            style={{
              position: 'absolute', top: '0.9rem', left: '0.9rem',
              background: 'var(--color-paper)', border: '2.5px solid var(--color-ink)',
              padding: '0.2rem 0.7rem', zIndex: 2,
            }}
            initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            <span className="label-mono" style={{ fontSize: '0.58rem', color: 'var(--color-ink)' }}>
              VOL.01 — ポートフォリオ
            </span>
          </motion.div>

          {/* ── Page number — bottom-right ── */}
          <div
            aria-hidden="true"
            style={{ position: 'absolute', bottom: '0.75rem', right: '0.9rem', zIndex: 2 }}
          >
            <span className="label-mono" style={{ color: 'var(--color-grey)', fontSize: '0.55rem', opacity: 0.45 }}>— 1 —</span>
          </div>

          {/* ── Vertical spine text ── */}
          <div aria-hidden="true" className="vertical-jp" style={{ position: 'absolute', right: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-ink)', opacity: 0.18, fontSize: '0.7rem', userSelect: 'none', pointerEvents: 'none' }}>
            バックエンド開発者
          </div>

          {/* ── Main content ── */}
          <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: '2rem 1.5rem', width: '100%' }}>

            {/* Vol. divider */}
            <motion.div
              style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', justifyContent: 'center', marginBottom: '1.25rem' }}
              initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <div style={{ height: '1px', width: '2.5rem', background: 'var(--color-ink)', opacity: 0.4 }} />
              <span className="label-mono" style={{ color: 'var(--color-grey)', fontSize: '0.6rem' }}>MANGA PORTFOLIO — VOL. 01</span>
              <div style={{ height: '1px', width: '2.5rem', background: 'var(--color-ink)', opacity: 0.4 }} />
            </motion.div>

            {/* ── Giant name ── */}
            <div style={{ position: 'relative', display: 'inline-block' }}>
              <motion.h1
                className="heading-display"
                style={{
                  fontSize: 'clamp(2.8rem, 9.5vw, 8.5rem)',
                  lineHeight: 0.88, color: 'var(--color-ink)',
                  position: 'relative', zIndex: 1,
                  /* Subtle ink-bleed shadow on the huge type */
                  textShadow: '3px 3px 0 rgba(18,17,22,0.08)',
                }}
                initial={{ opacity: 0, y: 44 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                SAHIL
                <br />
                KESHARWANI
              </motion.h1>

              {/* Hanko stamp — top-right of name block */}
              <motion.div
                className="hanko"
                style={{
                  position: 'absolute', top: '-0.4rem', right: '-1.5rem',
                  width: '4.2rem', height: '4.2rem',
                  fontSize: '0.6rem', fontFamily: 'var(--font-japanese)',
                  flexDirection: 'column', display: 'flex', gap: '2px',
                }}
                initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: -14 }}
                transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 1.0 }}
                aria-label="SK Certified"
              >
                <span>S.K.</span>
                <span>公認</span>
              </motion.div>
            </div>

            {/* Japanese subtitle */}
            <motion.p
              style={{ fontFamily: 'var(--font-japanese)', color: 'var(--color-ink)', opacity: 0.58, fontSize: 'clamp(0.8rem, 1.5vw, 1.1rem)', marginTop: '0.9rem', letterSpacing: '0.06em' }}
              initial={{ opacity: 0 }} animate={{ opacity: 0.58 }}
              transition={{ duration: 0.8, delay: 0.52 }}
              aria-hidden="true"
            >
              バックエンド開発者 &amp; AI愛好者
            </motion.p>

            {/* Tagline */}
            <motion.p
              style={{ fontFamily: 'var(--font-body)', color: 'var(--color-grey)', maxWidth: '28rem', fontSize: 'clamp(0.8rem, 1.2vw, 0.95rem)', lineHeight: 1.8, margin: '0.65rem auto 0' }}
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.68 }}
            >
              B.Tech CSE · IIST Indore. Building scalable systems with Java &amp; Spring Boot.{' '}
              <span style={{ color: 'var(--color-stamp)', fontWeight: 700 }}>SIH 2025 Finalist.</span>
            </motion.p>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════
            BOTTOM ROW — two panels
            ══════════════════════════════════════════════════════ */}
        <div
          className="hero-bottom-row"
          style={{ flex: '1 1 45%', display: 'grid', gridTemplateColumns: '3fr 2fr', gap: '5px', minHeight: '240px' }}
        >

          {/* ── LEFT: Dramatic speed lines ── */}
          <div style={{ background: 'var(--color-paper)', position: 'relative', overflow: 'hidden' }}>
            <SpeedLines cx={25} cy={52} opacity={1} lineGap={3.4} />

            {/* Impact label */}
            <div style={{ position: 'absolute', bottom: '0.75rem', left: '0.85rem', zIndex: 2 }}>
              <span className="label-mono" style={{ color: 'var(--color-ink)', fontSize: '0.52rem', opacity: 0.45 }}>
                スピード
              </span>
            </div>
          </div>

          {/* ── RIGHT: Character card + CTAs ── */}
          <div style={{
            background: 'var(--color-paper)',
            position: 'relative', overflow: 'hidden',
            display: 'flex', flexDirection: 'column',
            padding: '1.25rem 1.1rem',
            gap: '0.8rem',
          }}>
            {/* Subtle speed lines from opposite corner */}
            <SpeedLines cx={90} cy={15} opacity={0.12} lineGap={5} />

            {/* ── Character name plate ── */}
            <motion.div
              style={{ position: 'relative', zIndex: 1 }}
              initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              {/* Big faded SK watermark — like character silhouette */}
              <div
                aria-hidden="true"
                className="heading-display"
                style={{
                  position: 'absolute', top: '-0.5rem', right: '-0.5rem',
                  fontSize: 'clamp(4rem, 11vw, 8rem)',
                  color: 'var(--color-ink)', opacity: 0.055,
                  userSelect: 'none', lineHeight: 1, letterSpacing: '-0.03em',
                }}
              >
                SK
              </div>

              {/* Name plate — manga style */}
              <div style={{
                border: '2.5px solid var(--color-ink)',
                padding: '0.5rem 0.75rem',
                background: 'var(--color-paper)',
                position: 'relative',
              }}>
                {/* Black label bar */}
                <div style={{
                  background: 'var(--color-ink)',
                  margin: '-0.5rem -0.75rem 0.5rem',
                  padding: '0.2rem 0.75rem',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                }}>
                  <span className="label-mono" style={{ color: 'var(--color-paper)', fontSize: '0.55rem' }}>CHARACTER</span>
                  <span style={{ fontFamily: 'var(--font-japanese)', color: 'var(--color-grey)', fontSize: '0.55rem', opacity: 0.6 }}>キャラ</span>
                </div>

                <div className="heading-display" style={{ fontSize: 'clamp(0.75rem, 2vw, 1rem)', lineHeight: 1.15 }}>
                  SAHIL KESHARWANI
                </div>
                <div className="label-mono" style={{ color: 'var(--color-grey)', fontSize: '0.55rem', marginTop: '0.2rem' }}>
                  BACKEND DEV · AI ENTHUSIAST
                </div>
              </div>
            </motion.div>

            {/* ── Stat badges ── */}
            <motion.div
              style={{
                position: 'relative', zIndex: 1,
                border: '1.5px solid rgba(169,164,154,0.3)',
                padding: '0.65rem 0.75rem',
                display: 'flex', flexDirection: 'column', gap: '0.45rem',
                background: 'rgba(242,237,225,0.6)',
              }}
              initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.55 }}
            >
              <StatBadge label="SIH 2025" value="FINALIST" />
              <StatBadge label="NPTEL SCORE" value="93%" />
              <StatBadge label="JAVA / SPRING BOOT" value="MAIN" />
              <StatBadge label="STATUS" value="OPEN TO INTERN" />
            </motion.div>

            {/* ── CTA Buttons ── */}
            <motion.div
              style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', position: 'relative', zIndex: 1, marginTop: 'auto' }}
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.85 }}
            >
              <a
                href={resumePdf}
                target="_blank" rel="noopener noreferrer"
                id="hero-resume-btn"
                className="heading-display ink-shadow-sm"
                style={{
                  display: 'block', textAlign: 'center',
                  padding: '0.58rem 1rem',
                  background: 'var(--color-ink)', color: 'var(--color-paper)',
                  border: '2.5px solid var(--color-ink)',
                  fontSize: '0.66rem', textDecoration: 'none',
                  transition: 'background 0.18s, color 0.18s', letterSpacing: '0.1em',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--color-paper)'; e.currentTarget.style.color = 'var(--color-ink)' }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--color-ink)'; e.currentTarget.style.color = 'var(--color-paper)' }}
              >
                READ RESUME
              </a>
              <button
                onClick={() => scrollTo('contact')}
                id="hero-contact-btn"
                className="heading-display"
                style={{
                  display: 'block', width: '100%',
                  padding: '0.58rem 1rem',
                  background: 'transparent', color: 'var(--color-ink)',
                  border: '2.5px solid var(--color-ink)',
                  fontSize: '0.66rem', cursor: 'pointer',
                  transition: 'background 0.18s, color 0.18s', letterSpacing: '0.1em',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--color-ink)'; e.currentTarget.style.color = 'var(--color-paper)' }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--color-ink)' }}
              >
                CONTACT ME
              </button>
            </motion.div>

            {/* ── Scroll indicator ── */}
            <motion.div
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem',
                position: 'relative', zIndex: 1,
              }}
              initial={{ opacity: 0 }} animate={{ opacity: 0.38 }}
              transition={{ duration: 0.8, delay: 1.3 }}
            >
              <motion.div
                style={{ width: '1px', height: '1.2rem', background: 'var(--color-ink)', transformOrigin: 'top' }}
                animate={{ scaleY: [0, 1, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              />
              <span className="label-mono" style={{ color: 'var(--color-grey)', fontSize: '0.5rem', letterSpacing: '0.15em' }}>SCROLL</span>
            </motion.div>
          </div>

        </div>
      </div>

      <style>{`
        @media (max-width: 580px) {
          .hero-bottom-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
