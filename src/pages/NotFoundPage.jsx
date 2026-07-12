/**
 * NotFoundPage.jsx
 * 404 — "Torn Page" error screen.
 * Styled as a physically torn manga page with Japanese "page missing" text.
 */
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function NotFoundPage() {
  return (
    <motion.div
      className="flex flex-col items-center justify-center px-6 text-center"
      style={{ minHeight: '100vh', background: 'var(--color-paper)', paddingTop: '4rem' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* ── Torn page card ── */}
      <div
        className="relative panel-border ink-shadow-lg"
        style={{ maxWidth: '560px', width: '100%', background: 'var(--color-paper)' }}
      >
        {/* Torn marks at top — simulated rip texture */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '-12px',
            left: 0,
            right: 0,
            height: '12px',
            background: `repeating-linear-gradient(
              90deg,
              var(--color-paper) 0px,
              var(--color-paper) 8px,
              transparent 8px,
              transparent 14px
            )`,
          }}
        />

        <div style={{ padding: '3rem 2rem' }}>
          {/* Giant faded 404 */}
          <div
            className="heading-display select-none"
            style={{ fontSize: 'clamp(5rem,18vw,9rem)', lineHeight: 1, opacity: 0.08 }}
          >
            404
          </div>

          {/* Japanese torn-page message */}
          <p
            style={{
              fontFamily: 'var(--font-japanese)',
              fontSize: '1.5rem',
              fontWeight: 800,
              color: 'var(--color-ink)',
              marginTop: '1rem',
            }}
          >
            この頁は破れています
          </p>

          {/* English subtitle */}
          <p
            className="label-mono"
            style={{ color: 'var(--color-grey)', marginTop: '0.5rem' }}
          >
            THIS PAGE HAS BEEN TORN OUT
          </p>

          {/* Decorative dashed divider with stamp text */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              margin: '2rem 0',
            }}
          >
            <div style={{ flex: 1, borderTop: '2px dashed var(--color-ink)', opacity: 0.3 }} />
            <span
              style={{
                fontFamily: 'var(--font-japanese)',
                color: 'var(--color-stamp)',
                fontWeight: 700,
              }}
            >
              頁不明
            </span>
            <div style={{ flex: 1, borderTop: '2px dashed var(--color-ink)', opacity: 0.3 }} />
          </div>

          <p
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--color-grey)',
              fontSize: '0.9rem',
              lineHeight: 1.7,
              marginBottom: '2rem',
            }}
          >
            The chapter you're looking for doesn't exist in this volume.<br />
            Return to the cover page to continue reading.
          </p>

          {/* Back to home CTA */}
          <Link
            to="/"
            className="heading-display ink-shadow"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 2rem',
              background: 'var(--color-ink)',
              color: 'var(--color-paper)',
              border: '3px solid var(--color-ink)',
              fontSize: '0.85rem',
              textDecoration: 'none',
              transition: 'background 0.2s, color 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--color-paper)'
              e.currentTarget.style.color = 'var(--color-ink)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'var(--color-ink)'
              e.currentTarget.style.color = 'var(--color-paper)'
            }}
          >
            ← 表紙へ戻る
            <span className="label-mono" style={{ opacity: 0.6, fontSize: '0.65rem' }}>
              BACK TO COVER
            </span>
          </Link>
        </div>

        {/* Torn marks at bottom */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: '-12px',
            left: 0,
            right: 0,
            height: '12px',
            background: `repeating-linear-gradient(
              90deg,
              var(--color-paper) 0px,
              var(--color-paper) 6px,
              transparent 6px,
              transparent 12px
            )`,
          }}
        />
      </div>

      {/* Volume colophon */}
      <p
        className="label-mono"
        style={{ color: 'var(--color-grey)', marginTop: '3rem', opacity: 0.4 }}
      >
        VOL. 1 — ERROR — 誤ページ
      </p>
    </motion.div>
  )
}
