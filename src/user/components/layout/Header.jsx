import { useState, useEffect } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { SpecularButton } from '../animations/ReactBitsText'
import WhatsAppModal from '../../../shared/components/WhatsAppModal'
import './Header.css'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/our-story', label: 'Our Story' },
  { to: '/jewellery', label: 'Jewellery' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/contact', label: 'Contact' },
]

function Header() {
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [navQuery, setNavQuery] = useState('')
  const [waOpen, setWaOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
    setSearchOpen(false)
  }

  const handleNavSearch = (e) => {
    e.preventDefault()
    const q = navQuery.trim()
    navigate(q ? `/jewellery?q=${encodeURIComponent(q)}` : '/jewellery')
    setSearchOpen(false)
  }

  return (
    <>
      <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
        <div className="main-nav">
          <div className="container main-nav__inner">
            {/* Left: Brand Logo (Fresh Start on Click) */}
            <div className="main-nav__left">
              <Link
                to="/"
                onClick={handleLogoClick}
                className="brand-mark"
                aria-label="Maruti Jewellery Home"
              >
                <img src="/logo.png" alt="Maruti Jewellery emblem" className="brand-mark__logo" />
                <div className="brand-mark__text">
                  <span className="brand-mark__name">MARUTI</span>
                  <span className="brand-mark__sub">JEWELLERY</span>
                </div>
              </Link>
            </div>

            {/* Center: All 5 Pages Always Visible */}
            <nav className="desktop-nav" aria-label="Primary Navigation">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })}
                  className={({ isActive }) =>
                    `desktop-nav__link ${isActive ? 'desktop-nav__link--active' : ''}`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{link.label}</span>
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-underline"
                          className="desktop-nav__indicator"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Right: Search & Specular "Enquiry Now" Button */}
            <div className="main-nav__right">
              {searchOpen ? (
                <form onSubmit={handleNavSearch} className="nav-search-form">
                  <input
                    type="search"
                    value={navQuery}
                    onChange={(e) => setNavQuery(e.target.value)}
                    placeholder="Search gold, rings..."
                    aria-label="Search jewellery"
                    autoFocus
                  />
                  <button
                    type="button"
                    className="nav-search-close"
                    onClick={() => setSearchOpen(false)}
                    aria-label="Close search"
                  >
                    <X size={15} />
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  className="nav-search-btn"
                  onClick={() => setSearchOpen(true)}
                  aria-label="Open jewellery search"
                >
                  <Search size={17} aria-hidden="true" />
                </button>
              )}

              <SpecularButton onClick={() => setWaOpen(true)}>
                Enquiry Now
              </SpecularButton>
            </div>
          </div>
        </div>
      </header>

      <WhatsAppModal isOpen={waOpen} onClose={() => setWaOpen(false)} />
    </>
  )
}

export default Header
