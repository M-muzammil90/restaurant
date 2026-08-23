// ─── Main Layout ──────────────────────────────────────────────────────────────
import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

// Pages where navbar is transparent over hero (full overlay)
const HERO_PAGES = ['/', '/about', '/menu', '/deals', '/gallery', '/locations', '/contact', '/reservation']

export default function MainLayout() {
  const { pathname } = useLocation()

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  const isHeroPage = HERO_PAGES.includes(pathname)

  return (
    <>
      <Navbar isHeroPage={isHeroPage} />
      <main id="main-content" className="min-h-screen">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
