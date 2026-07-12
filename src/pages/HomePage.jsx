/**
 * HomePage.jsx
 * Assembles all manga "chapters" in order.
 * Chapter dividers act as the torn-paper transitions between sections.
 */
import Hero         from '../components/Hero'
import About        from '../components/About'
import Projects     from '../components/Projects'
import Experience   from '../components/Experience'
import Contact      from '../components/Contact'
import ChapterDivider from '../components/ChapterDivider'

export default function HomePage() {
  return (
    <>
      {/* ── Cover Page ── */}
      <Hero />

      {/* ── Ch.01 · 人物紹介 — Character Introduction ── */}
      <ChapterDivider number="01" labelEn="ABOUT" labelJa="人物紹介" />
      <section id="about">
        <About />
      </section>

      {/* ── Ch.02 · 制作実績 — Works / Projects ── */}
      <ChapterDivider number="02" labelEn="WORKS" labelJa="制作実績" />
      <section id="works">
        <Projects />
      </section>

      {/* ── Ch.03 · 経歴 — Career / Timeline ── */}
      <ChapterDivider number="03" labelEn="TIMELINE" labelJa="経歴" />
      <section id="timeline">
        <Experience />
      </section>

      {/* ── Ch.04 · 連絡 — Contact ── */}
      <ChapterDivider number="04" labelEn="CONTACT" labelJa="連絡" />
      <section id="contact">
        <Contact />
      </section>
    </>
  )
}
