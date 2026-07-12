/**
 * ChapterDivider.jsx
 * Jagged/torn black bar that separates manga chapters.
 * The zigzag SVG edges simulate torn paper at the top and bottom.
 *
 * Props:
 *   number  — chapter number string, e.g. "01"
 *   labelEn — English label, e.g. "ABOUT"
 *   labelJa — Japanese label, e.g. "人物紹介"
 */
import { motion } from 'framer-motion'

/** Build a zigzag SVG path that fills the bottom of the viewbox with a torn top edge */
function buildZigzag(width, height, teeth) {
  const step = width / teeth
  // Start at bottom-left, zigzag across, close at bottom-right
  let d = `M0,${height}`
  for (let i = 0; i <= teeth; i++) {
    const x   = Math.round(i * step)
    const y   = i % 2 === 0 ? Math.round(height * 0.55) : 0
    d += ` L${x},${y}`
  }
  d += ` L${width},${height} Z`
  return d
}

const ZIGZAG_PATH = buildZigzag(1440, 44, 28)

export default function ChapterDivider({ number, labelEn, labelJa }) {
  return (
    <div style={{ position: 'relative', width: '100%', lineHeight: 0 }}>

      {/* ── Top torn edge — paper into black ── */}
      <svg
        viewBox="0 0 1440 44"
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{ width: '100%', height: '44px', display: 'block' }}
      >
        <path d={ZIGZAG_PATH} fill="var(--color-ink)" />
      </svg>

      {/* ── Black chapter label band ── */}
      <div
        style={{
          background: 'var(--color-ink)',
          padding: '1.25rem 1.5rem',
        }}
      >
        <div
          style={{
            maxWidth: '80rem',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* Left: chapter number + label */}
          <motion.div
            style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}
            initial={{ x: -24, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            {/* Large faded number watermark */}
            <span
              className="heading-display"
              style={{
                fontSize: 'clamp(3rem, 8vw, 5rem)',
                lineHeight: 1,
                color: 'var(--color-paper)',
                opacity: 0.08,
                userSelect: 'none',
              }}
              aria-hidden="true"
            >
              {number}
            </span>

            <div>
              <p
                className="label-mono"
                style={{ color: 'var(--color-grey)', marginBottom: '0.2rem' }}
              >
                CHAPTER {number}
              </p>
              <h2
                className="heading-display"
                style={{
                  fontSize: 'clamp(1.4rem, 4vw, 2rem)',
                  color: 'var(--color-paper)',
                  lineHeight: 1,
                }}
              >
                {labelEn}
              </h2>
            </div>
          </motion.div>

          {/* Right: Japanese label — vertical */}
          <motion.span
            className="vertical-jp"
            style={{
              color: 'var(--color-paper)',
              opacity: 0.25,
              fontSize: '1rem',
              height: '56px',
              userSelect: 'none',
            }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.25 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            aria-hidden="true"
          >
            {labelJa}
          </motion.span>
        </div>
      </div>

      {/* ── Bottom torn edge — black into paper ── */}
      <svg
        viewBox="0 0 1440 44"
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{ width: '100%', height: '44px', display: 'block', transform: 'rotate(180deg)' }}
      >
        <path d={ZIGZAG_PATH} fill="var(--color-ink)" />
      </svg>
    </div>
  )
}
