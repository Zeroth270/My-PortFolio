import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

// Lazy-load pages for automatic code splitting
const HomePage    = lazy(() => import('./pages/HomePage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

/**
 * Minimal manga-style inline loading state.
 * Full-height so the footer doesn't jump up while loading.
 */
function PageLoader() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--color-paper)',
      }}
    >
      <span
        className="heading-display"
        style={{ fontSize: '1.75rem', color: 'var(--color-ink)', opacity: 0.4 }}
      >
        ロード中...
      </span>
    </div>
  )
}

export default function App() {
  return (
    <>
      {/* Sticky navigation — renders on all routes */}
      <Navbar />

      {/* Page content — code-split per route */}
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/"  element={<HomePage />} />
          <Route path="*"  element={<NotFoundPage />} />
        </Routes>
      </Suspense>

      {/* Footer — renders on all routes */}
      <Footer />
    </>
  )
}
