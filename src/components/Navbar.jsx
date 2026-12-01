import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { FaBars, FaTimes, FaWhatsapp, FaPhoneAlt } from 'react-icons/fa'
import config, { whatsappLink, telLink } from '../config'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/booking', label: 'Booking' },
  { to: '/blog', label: 'Blog' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header className={`gw-navbar ${scrolled ? 'navbar-scrolled' : 'navbar-transparent'}`}>
        <div className="container nav-inner">
          <Link to="/" className="brand" onClick={() => setOpen(false)}>
            <img src="/logo.svg" alt="Glamour World logo" className="brand-logo" />
            <span className="brand-text">
              <span className="brand-name">{config.salon.name}</span>
              <span className="brand-sub">Unisex Salon &amp; Beauty Spa</span>
            </span>
          </Link>

          <nav className="nav-links d-none d-lg-flex">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `nav-link-item ${isActive ? 'active' : ''}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <a
              href={whatsappLink('Hello Glamour World! I would like to know more about your services.')}
              target="_blank"
              rel="noreferrer"
              className="nav-icon-btn"
              aria-label="WhatsApp"
            >
              <FaWhatsapp />
            </a>
            <a href={telLink()} className="nav-icon-btn d-none d-sm-inline-flex" aria-label="Call">
              <FaPhoneAlt />
            </a>
            <Link to="/booking" className="btn btn-gold d-none d-md-inline-flex">
              Book Now
            </Link>
            <button
              className="navbar-toggler d-lg-none"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle navigation"
            >
              {open ? <FaTimes size={22} /> : <FaBars size={22} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="d-lg-none"
            style={{
              position: 'fixed',
              top: 'var(--navbar-h)',
              left: 0,
              right: 0,
              zIndex: 1040,
              background: 'rgba(13, 11, 16, 0.97)',
              backdropFilter: 'blur(16px)',
              borderBottom: '1px solid rgba(245,198,216,0.14)',
              overflow: 'hidden',
            }}
          >
            <div className="container py-3 d-flex flex-column gap-1">
              {LINKS.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `nav-link-item px-3 py-2 ${isActive ? 'active' : ''}`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <Link
                to="/booking"
                onClick={() => setOpen(false)}
                className="btn btn-gold mt-2 text-center"
              >
                Book Now
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}
