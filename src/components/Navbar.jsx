/**
 * Navbar.jsx
 * Sticky manga table-of-contents navigation.
 * Desktop: chapter number + label links.
 * Mobile: hamburger labeled MENU / CLOSE.
 */
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

/** Chapter navigation items */
const NAV_ITEMS = [
  { num: '01', label: 'ABOUT',    ja: '人物', href: 'about'    },
  { num: '02', label: 'WORKS',    ja: '作品', href: 'works'    },
  { num: '03', label: 'TIMELINE', ja: '経歴', href: 'timeline' },
  { num: '04', label: 'CONTACT',  ja: '連絡', href: 'contact'  },
]

/** Smooth-scroll to a section by id */
function scrollTo(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Navbar() {
  const [menuOpen, setMenuOpen]   = useState(false)
  const [scrolled, setScrolled]   = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const handleNavClick = (href) => {
    setMenuOpen(false)
    scrollTo(href)
  }

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 50,
        background: 'var(--color-paper)',
        borderBottom: scrolled ? '4px solid var(--color-ink)' : '3px solid var(--color-ink)',
        transition: 'border-bottom 0.2s',
      }}
    >
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '56px' }}>

          {/* ── Logo / Brand — SK hanko ── */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none' }}>
            <div className="hanko" style={{ width: '36px', height: '36px', fontSize: '0.6rem' }}>
              SK
            </div>
            <span
              className="heading-display"
              style={{ fontSize: '1.05rem', color: 'var(--color-ink)', display: 'none' }}
              id="nav-brand"
            >
              SAHIL.DEV
            </span>
          </Link>

          {/* ── Desktop nav ── */}
          <ul
            className="desktop-nav"
            style={{ display: 'none', listStyle: 'none', margin: 0, padding: 0, gap: '0.25rem' }}
          >
            {NAV_ITEMS.map((item) => (
              <li key={item.num}>
                <button
                  onClick={() => handleNavClick(item.href)}
                  style={{
                    display: 'flex', alignItems: 'baseline', gap: '0.35rem',
                    padding: '0.4rem 0.75rem',
                    background: 'transparent', border: 'none', cursor: 'pointer',
                    transition: 'background 0.15s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--color-ink)'
                    e.currentTarget.querySelector('.nav-num').style.color = 'var(--color-grey)'
                    e.currentTarget.querySelector('.nav-label').style.color = 'var(--color-paper)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent'
                    e.currentTarget.querySelector('.nav-num').style.color = 'var(--color-grey)'
                    e.currentTarget.querySelector('.nav-label').style.color = 'var(--color-ink)'
                  }}
                >
                  <span className="nav-num label-mono" style={{ color: 'var(--color-grey)', transition: 'color 0.15s' }}>
                    {item.num}
                  </span>
                  <span className="nav-label heading-display" style={{ fontSize: '0.8rem', color: 'var(--color-ink)', transition: 'color 0.15s' }}>
                    {item.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>

          {/* ── Mobile hamburger ── */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="heading-display mobile-menu-btn"
            style={{
              fontSize: '0.75rem', padding: '0.35rem 0.75rem',
              border: '2px solid var(--color-ink)',
              background: 'transparent', color: 'var(--color-ink)',
              cursor: 'pointer',
              boxShadow: '2px 2px 0 var(--color-ink)',
              transition: 'background 0.15s, color 0.15s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--color-ink)'; e.currentTarget.style.color = 'var(--color-paper)' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--color-ink)' }}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? 'CLOSE' : 'MENU'}
          </button>
        </div>
      </div>

      {/* ── Mobile dropdown ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            style={{ overflow: 'hidden', borderTop: '2px solid var(--color-ink)', background: 'var(--color-paper)' }}
          >
            <ul style={{ listStyle: 'none', margin: 0, padding: '0.5rem 1.5rem 1rem' }}>
              {NAV_ITEMS.map((item) => (
                <li key={item.num}>
                  <button
                    onClick={() => handleNavClick(item.href)}
                    style={{
                      width: '100%', display: 'flex', alignItems: 'center', gap: '0.75rem',
                      padding: '0.85rem 0.5rem',
                      background: 'transparent', border: 'none',
                      borderBottom: '1px solid rgba(169,164,154,0.25)',
                      cursor: 'pointer', textAlign: 'left',
                      transition: 'background 0.15s',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(18,17,22,0.05)' }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
                  >
                    <span className="label-mono" style={{ color: 'var(--color-grey)', width: '1.5rem', flexShrink: 0 }}>{item.num}</span>
                    <span className="heading-display" style={{ fontSize: '1rem', color: 'var(--color-ink)' }}>{item.label}</span>
                    <span style={{ fontFamily: 'var(--font-japanese)', color: 'var(--color-grey)', fontSize: '0.85rem', marginLeft: 'auto' }}>{item.ja}</span>
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (min-width: 768px) {
          .desktop-nav { display: flex !important; }
          .mobile-menu-btn { display: none !important; }
          #nav-brand { display: block !important; }
        }
      `}</style>
    </motion.nav>
  )
}
