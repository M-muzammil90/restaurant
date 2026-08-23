// ─── Navbar ───────────────────────────────────────────────────────────────────
import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ShoppingCart, Search, Menu, X, User, LogOut, ChevronDown, Heart } from 'lucide-react'
import { NAV_LINKS, BRAND } from '../../constants'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import Button from '../common/Button'
import { SearchBar } from '../forms/FormComponents'

export default function Navbar() {
  const [scrolled,      setScrolled]      = useState(false)
  const [menuOpen,      setMenuOpen]      = useState(false)
  const [searchOpen,    setSearchOpen]    = useState(false)
  const [searchQuery,   setSearchQuery]   = useState('')
  const [profileOpen,   setProfileOpen]   = useState(false)
  const { itemCount } = useCart()
  const { user, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const profileRef = useRef(null)

  // Scroll state
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  // Close profile dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target))
        setProfileOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/menu?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
      setSearchOpen(false)
    }
  }

  const activeLinkCls = ({ isActive }) =>
    `text-sm font-medium transition-smooth px-1 pb-0.5 border-b-2 ${
      isActive
        ? 'text-primary border-primary'
        : 'text-current border-transparent hover:text-primary hover:border-primary/40'
    }`

  return (
    <>
      {/* Main navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-400 ${
          scrolled
            ? 'bg-secondary/97 backdrop-blur-md shadow-lg'
            : 'bg-gradient-to-b from-secondary/80 to-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* ── Logo ── */}
            <Link
              to="/"
              className="flex items-center gap-2.5 shrink-0"
              aria-label="Lahori Darbar — Home"
            >
              <div className="w-9 h-9 lg:w-11 lg:h-11 rounded-xl bg-primary flex items-center justify-center text-white font-display font-bold text-base lg:text-lg">
                LD
              </div>
              <div className="hidden sm:block">
                <p className="text-white font-display font-bold text-base lg:text-xl leading-none">
                  Lahori Darbar
                </p>
                <p className="text-white/50 text-[10px] tracking-widest uppercase leading-none mt-0.5">
                  Authentic Pakistani Cuisine
                </p>
              </div>
            </Link>

            {/* ── Desktop Nav Links ── */}
            <nav className="hidden lg:flex items-center gap-6 text-white" aria-label="Main navigation">
              {NAV_LINKS.map((link) => (
                <NavLink key={link.path} to={link.path} end={link.path === '/'} className={activeLinkCls}>
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* ── Desktop Actions ── */}
            <div className="flex items-center gap-2 lg:gap-3">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Open search"
                className="p-2 text-white/80 hover:text-white transition-smooth hover:bg-white/10 rounded-lg"
              >
                <Search size={20} />
              </button>

              {/* Wishlist (desktop) */}
              <Link
                to="/profile/wishlist"
                aria-label="Wishlist"
                className="hidden md:flex p-2 text-white/80 hover:text-white transition-smooth hover:bg-white/10 rounded-lg"
              >
                <Heart size={20} />
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                aria-label={`Cart — ${itemCount} item${itemCount !== 1 ? 's' : ''}`}
                className="relative p-2 text-white/80 hover:text-white transition-smooth hover:bg-white/10 rounded-lg"
              >
                <ShoppingCart size={20} />
                {itemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center leading-none">
                    {itemCount > 99 ? '99+' : itemCount}
                  </span>
                )}
              </Link>

              {/* Auth */}
              {isAuthenticated ? (
                <div className="relative hidden md:block" ref={profileRef}>
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    aria-expanded={profileOpen}
                    aria-haspopup="true"
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-smooth text-sm font-medium"
                  >
                    <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold">
                      {user?.name?.charAt(0).toUpperCase()}
                    </div>
                    <span className="max-w-[80px] truncate">{user?.name?.split(' ')[0]}</span>
                    <ChevronDown size={14} className={`transition-transform ${profileOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {profileOpen && (
                    <div className="absolute right-0 top-full mt-2 w-52 bg-surface rounded-xl shadow-xl border border-border overflow-hidden animate-slide-down">
                      <div className="px-4 py-3 border-b border-border">
                        <p className="text-sm font-semibold text-secondary">{user?.name}</p>
                        <p className="text-xs text-text-muted truncate">{user?.email}</p>
                      </div>
                      {[
                        { to: '/profile',              label: 'My Profile' },
                        { to: '/profile/orders',       label: 'My Orders' },
                        { to: '/profile/reservations', label: 'Reservations' },
                        { to: '/profile/wishlist',     label: 'Wishlist' },
                      ].map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center px-4 py-2.5 text-sm text-secondary hover:bg-surface-alt transition-smooth"
                        >
                          {item.label}
                        </Link>
                      ))}
                      <div className="border-t border-border">
                        <button
                          onClick={() => { logout(); setProfileOpen(false) }}
                          className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-error hover:bg-red-50 transition-smooth"
                        >
                          <LogOut size={14} />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to="/login"
                  className="hidden md:flex items-center gap-1.5 px-3 py-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-smooth text-sm font-medium"
                >
                  <User size={16} />
                  Login
                </Link>
              )}

              {/* Order Now (desktop) */}
              <Button
                variant="primary"
                size="sm"
                className="hidden lg:flex"
                onClick={() => navigate('/menu')}
              >
                Order Now
              </Button>

              {/* Hamburger */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                className="lg:hidden p-2 text-white/80 hover:text-white transition-smooth hover:bg-white/10 rounded-lg"
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Mobile Menu ── */}
      {menuOpen && (
        <div className="fixed inset-0 z-[99] lg:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-secondary/60 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          />
          {/* Drawer */}
          <nav
            className="absolute top-0 right-0 h-full w-72 max-w-[85vw] bg-secondary flex flex-col overflow-y-auto animate-slide-down"
            aria-label="Mobile navigation"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-white/10">
              <Link to="/" onClick={() => setMenuOpen(false)} className="text-white font-display font-bold text-lg">
                Lahori Darbar
              </Link>
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="p-2 text-white/70 hover:text-white rounded-lg"
              >
                <X size={20} />
              </button>
            </div>

            {/* Auth on mobile */}
            <div className="p-4 border-b border-white/10">
              {isAuthenticated ? (
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{user?.name}</p>
                    <p className="text-xs text-white/50">{user?.email}</p>
                  </div>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="flex-1 px-4 py-2 text-center text-sm text-white border border-white/20 rounded-lg hover:bg-white/10"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMenuOpen(false)}
                    className="flex-1 px-4 py-2 text-center text-sm bg-primary text-white rounded-lg"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>

            {/* Nav links */}
            <div className="flex-1 py-3">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center px-6 py-3.5 text-sm font-medium transition-smooth ${
                      isActive
                        ? 'text-primary bg-primary/10 border-r-2 border-primary'
                        : 'text-white/80 hover:text-white hover:bg-white/5'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            {/* CTA */}
            <div className="p-4 border-t border-white/10 space-y-2">
              <Link
                to="/menu"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center w-full py-3 bg-primary text-white text-sm font-semibold rounded-xl"
              >
                Order Online
              </Link>
              <Link
                to="/reservation"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center w-full py-3 border border-white/20 text-white text-sm font-medium rounded-xl hover:bg-white/5"
              >
                Reserve a Table
              </Link>
              {isAuthenticated && (
                <button
                  onClick={() => { logout(); setMenuOpen(false) }}
                  className="flex items-center justify-center gap-2 w-full py-3 text-red-400 text-sm"
                >
                  <LogOut size={14} />
                  Sign Out
                </button>
              )}
            </div>
          </nav>
        </div>
      )}

      {/* ── Search Overlay ── */}
      {searchOpen && (
        <div className="fixed inset-0 z-[150] flex items-start justify-center pt-24 px-4">
          <div
            className="absolute inset-0 bg-secondary/80 backdrop-blur-sm"
            onClick={() => setSearchOpen(false)}
          />
          <div className="relative w-full max-w-xl animate-scale-in">
            <form onSubmit={handleSearch}>
              <SearchBar
                placeholder="Search for food, dishes, categories…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onClear={() => setSearchQuery('')}
                className="shadow-xl"
              />
            </form>
          </div>
        </div>
      )}
    </>
  )
}
