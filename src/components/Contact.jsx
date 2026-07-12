/**
 * Contact.jsx  — Ch.04 · 連絡
 * Sahil Kesharwani — real social links + EmailJS form.
 *
 * Setup EmailJS:
 *   1. https://www.emailjs.com/ → create service + template
 *   2. Replace the three IDs below
 *   Template variables needed: {{name}}, {{email}}, {{message}}
 */
import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiSend, FiCode } from 'react-icons/fi'

/* ─── Replace with your real EmailJS credentials ─── */
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY'

const SOCIAL = [
  { icon: FiGithub,   label: 'GitHub',      href: 'https://github.com/Zeroth270'                   },
  { icon: FiLinkedin, label: 'LinkedIn',     href: 'https://www.linkedin.com/in/sahil-kesharwani-388b391b4'              },
  { icon: FiTwitter,  label: 'Twitter / X',  href: 'https://twitter.com/sahilkesharwani'                  },
  { icon: FiCode,     label: 'LeetCode',     href: 'https://leetcode.com/u/Sahil270/'                 },
  { icon: FiMail,     label: 'Email',        href: 'mailto:sahilkesharwani270@gmail.com'                  },
]

const fieldStyle = {
  width: '100%', border: '2px solid var(--color-ink)',
  background: 'var(--color-paper)', color: 'var(--color-ink)',
  fontFamily: 'var(--font-body)', fontSize: '0.9rem',
  padding: '0.65rem 0.85rem', outline: 'none',
  transition: 'border-color 0.15s', display: 'block', boxSizing: 'border-box',
}

export default function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY)
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      console.error('[EmailJS]', err)
      setStatus('error')
    }
  }

  return (
    <section style={{ position: 'relative', background: 'var(--color-paper)', padding: '4rem 1.5rem', overflow: 'hidden' }}>
      <div aria-hidden="true" className="halftone-bg" style={{ position: 'absolute', bottom: 0, left: 0, width: '260px', height: '260px', opacity: 0.1, pointerEvents: 'none' }} />

      <div style={{ maxWidth: '64rem', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="panel-border ink-shadow-lg" style={{ background: 'var(--color-paper)' }}>

            {/* Postcard header */}
            <div style={{ background: 'var(--color-ink)', padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div className="label-mono" style={{ color: 'var(--color-grey)', marginBottom: '0.2rem' }}>
                  MAIL TO SAHIL — 連絡先
                </div>
                <h2 className="heading-display" style={{ color: 'var(--color-paper)', fontSize: 'clamp(1.2rem,3vw,1.6rem)' }}>
                  SEND A MESSAGE
                </h2>
              </div>
              {/* Hanko stamp */}
              <div className="hanko" style={{ width: '60px', height: '60px', fontSize: '0.55rem', fontFamily: 'var(--font-japanese)', color: 'var(--color-stamp)', borderColor: 'var(--color-stamp)', flexDirection: 'column', display: 'flex', gap: '2px' }} aria-label="Replies welcome">
                <span>返信</span>
                <span>歓迎</span>
              </div>
            </div>

            {/* Two-column body */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%,300px),1fr))' }}>

              {/* LEFT — Form */}
              <div className="contact-left" style={{ padding: '1.75rem' }}>
                <p style={{ fontFamily: 'var(--font-body)', color: 'var(--color-grey)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                  Got a project idea, internship opportunity, or just want to connect?
                  Drop me a message — I reply fast. ⚡
                </p>

                <form ref={formRef} onSubmit={onSubmit} noValidate>
                  <div style={{ marginBottom: '1rem' }}>
                    <label className="label-mono" style={{ color: 'var(--color-ink)', display: 'block', marginBottom: '0.4rem', fontSize: '0.65rem' }}>YOUR NAME</label>
                    <input
                      type="text" name="name" id="contact-name"
                      value={form.name} onChange={onChange} required
                      placeholder="Ichigo Kurosaki"
                      style={fieldStyle}
                      onFocus={(e) => { e.target.style.borderColor = 'var(--color-stamp)' }}
                      onBlur={(e) => { e.target.style.borderColor = 'var(--color-ink)' }}
                    />
                  </div>

                  <div style={{ marginBottom: '1rem' }}>
                    <label className="label-mono" style={{ color: 'var(--color-ink)', display: 'block', marginBottom: '0.4rem', fontSize: '0.65rem' }}>EMAIL ADDRESS</label>
                    <input
                      type="email" name="email" id="contact-email"
                      value={form.email} onChange={onChange} required
                      placeholder="you@example.com"
                      style={fieldStyle}
                      onFocus={(e) => { e.target.style.borderColor = 'var(--color-stamp)' }}
                      onBlur={(e) => { e.target.style.borderColor = 'var(--color-ink)' }}
                    />
                  </div>

                  <div style={{ marginBottom: '1.25rem' }}>
                    <label className="label-mono" style={{ color: 'var(--color-ink)', display: 'block', marginBottom: '0.4rem', fontSize: '0.65rem' }}>MESSAGE</label>
                    <textarea
                      name="message" id="contact-message"
                      value={form.message} onChange={onChange} required
                      rows={5} placeholder="Write your message here..."
                      style={{ ...fieldStyle, resize: 'none' }}
                      onFocus={(e) => { e.target.style.borderColor = 'var(--color-stamp)' }}
                      onBlur={(e) => { e.target.style.borderColor = 'var(--color-ink)' }}
                    />
                  </div>

                  <button
                    type="submit" id="contact-submit-btn"
                    disabled={status === 'sending' || status === 'sent'}
                    className="heading-display ink-shadow"
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                      padding: '0.75rem 2rem', background: 'var(--color-ink)', color: 'var(--color-paper)',
                      border: '3px solid var(--color-ink)', fontSize: '0.78rem',
                      cursor: status === 'sent' ? 'default' : 'pointer',
                      transition: 'background 0.2s, color 0.2s',
                      opacity: (status === 'sending' || status === 'sent') ? 0.65 : 1,
                      letterSpacing: '0.1em',
                    }}
                    onMouseEnter={(e) => { if (status === 'idle' || status === 'error') { e.currentTarget.style.background = 'var(--color-paper)'; e.currentTarget.style.color = 'var(--color-ink)' } }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--color-ink)'; e.currentTarget.style.color = 'var(--color-paper)' }}
                  >
                    <FiSend size={14} />
                    {status === 'sending' ? 'SENDING...' : status === 'sent' ? 'SENT! ✓' : 'SEND LETTER'}
                  </button>

                  {status === 'sent' && <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: '#2e7d32', marginTop: '0.75rem' }}>✓ Message delivered! I'll reply soon.</p>}
                  {status === 'error' && <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--color-stamp)', marginTop: '0.75rem' }}>✕ Send failed. Email me directly at sahilkesharwani270@gmail.com</p>}
                </form>
              </div>

              {/* RIGHT — Info sidebar */}
              <div className="contact-right" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>

                <div>
                  <div className="label-mono" style={{ color: 'var(--color-grey)', marginBottom: '0.4rem' }}>DIRECT CONTACT</div>
                  <a href="mailto:sahilkesharwani270@gmail.com"
                    style={{ fontFamily: 'var(--font-body)', color: 'var(--color-ink)', fontSize: '0.9rem', wordBreak: 'break-all', textDecoration: 'none', transition: 'color 0.15s' }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--color-stamp)' }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--color-ink)' }}
                  >
                    sahilkesharwani270@gmail.com
                  </a>
                  <div style={{ fontFamily: 'var(--font-body)', color: 'var(--color-grey)', fontSize: '0.82rem', marginTop: '0.35rem', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                    <span>📞 +91-9529895744</span>
                    <span>📍 Indore, Madhya Pradesh, India</span>
                  </div>
                </div>

                <div>
                  <div className="label-mono" style={{ color: 'var(--color-grey)', marginBottom: '0.75rem' }}>FIND ME ON</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    {SOCIAL.map(({ icon: Icon, label, href }) => (
                      <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                        aria-label={label}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', transition: 'opacity 0.15s' }}
                        onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.65' }}
                        onMouseLeave={(e) => { e.currentTarget.style.opacity = '1' }}
                      >
                        <div style={{ width: '32px', height: '32px', border: '2px solid var(--color-ink)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: 'var(--color-ink)' }}>
                          <Icon size={14} />
                        </div>
                        <span className="label-mono" style={{ color: 'var(--color-ink)', fontSize: '0.65rem' }}>{label.toUpperCase()}</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Availability stamp */}
                <div style={{ marginTop: 'auto' }}>
                  <div className="panel-border-stamp ink-shadow-stamp" style={{ display: 'inline-block', padding: '0.65rem 1rem', transform: 'rotate(-3deg)' }}>
                    <div className="label-mono" style={{ color: 'var(--color-stamp)', fontSize: '0.6rem' }}>STATUS</div>
                    <div className="heading-display" style={{ color: 'var(--color-stamp)', fontSize: '1rem' }}>OPEN TO INTERNSHIP</div>
                    <div style={{ fontFamily: 'var(--font-japanese)', color: 'var(--color-stamp)', fontSize: '0.7rem', opacity: 0.7, marginTop: '0.15rem' }}>インターン募集中</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (min-width: 640px) {
          .contact-left { border-right: 3px solid var(--color-ink) !important; }
        }
      `}</style>
    </section>
  )
}
