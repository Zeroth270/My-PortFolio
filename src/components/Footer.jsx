/**
 * Footer.jsx
 * Sahil Kesharwani — manga volume colophon footer.
 */
import { FiGithub, FiLinkedin, FiTwitter, FiCode } from 'react-icons/fi'

const SOCIAL = [
  { icon: FiGithub,   href: 'https://github.com/Zeroth270',                            label: 'GitHub'   },
  { icon: FiLinkedin, href: 'https://www.linkedin.com/in/sahil-kesharwani-388b391b4',   label: 'LinkedIn' },
  { icon: FiTwitter,  href: 'https://twitter.com/sahilkesharwani',                      label: 'Twitter'  },
  { icon: FiCode,     href: 'https://leetcode.com/u/Sahil270/',                         label: 'LeetCode' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{ background: 'var(--color-ink)', color: 'var(--color-paper)', lineHeight: 'normal' }}>
      {/* Stamp-red top accent line */}
      <div style={{ height: '4px', background: 'var(--color-stamp)' }} />

      <div style={{
        maxWidth: '80rem', margin: '0 auto', padding: '2rem 1.5rem',
        display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem',
      }}>

        {/* Left: Colophon */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {/* SK hanko mark */}
          <div aria-hidden="true" style={{
            width: '44px', height: '44px', borderRadius: '50%',
            border: '2px solid var(--color-stamp)', color: 'var(--color-stamp)',
            fontFamily: 'var(--font-japanese)', fontSize: '0.65rem', fontWeight: 800,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transform: 'rotate(-10deg)', opacity: 0.75, textAlign: 'center', flexShrink: 0,
          }}>
            SK
          </div>
          <div>
            <div className="heading-display" style={{ color: 'var(--color-paper)', fontSize: '0.85rem', letterSpacing: '0.15em' }}>
              SAHIL KESHARWANI
            </div>
            <div className="label-mono" style={{ color: 'var(--color-grey)', marginTop: '0.2rem' }}>
              VOL. 01 © {year} — B.TECH CSE · IIST INDORE
            </div>
            <div style={{ fontFamily: 'var(--font-japanese)', color: 'var(--color-grey)', fontSize: '0.7rem', marginTop: '0.15rem', opacity: 0.45 }}>
              無断転載を禁じます
            </div>
          </div>
        </div>

        {/* Center: Social icons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          {SOCIAL.map(({ icon: Icon, href, label }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
              style={{ width: '36px', height: '36px', border: '1px solid var(--color-grey)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-grey)', transition: 'border-color 0.15s, color 0.15s' }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-paper)'; e.currentTarget.style.color = 'var(--color-paper)' }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--color-grey)'; e.currentTarget.style.color = 'var(--color-grey)' }}
            >
              <Icon size={15} />
            </a>
          ))}
        </div>

        {/* Right: Stack */}
        <div style={{ textAlign: 'right' }}>
          <div className="label-mono" style={{ color: 'var(--color-grey)' }}>BUILT WITH</div>
          <div className="label-mono" style={{ color: 'var(--color-paper)', marginTop: '0.2rem' }}>
            REACT · VITE · TAILWIND v4
          </div>
          <div style={{ fontFamily: 'var(--font-japanese)', color: 'var(--color-grey)', fontSize: '0.7rem', marginTop: '0.15rem', opacity: 0.35 }} aria-hidden="true">
            印刷中
          </div>
        </div>
      </div>
    </footer>
  )
}
