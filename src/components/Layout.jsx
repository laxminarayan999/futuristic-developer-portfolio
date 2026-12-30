import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { navLinks, profile } from '../data/profile'

function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link to="/" className="brand" aria-label={`${profile.name} — ${profile.initials} Home`}>
          <span className="brand-mark">{profile.initials}</span>
          <span className="brand-text">
            <span className="brand-name">{profile.name}</span>
            <span className="brand-sub">{profile.initials} Portfolio</span>
          </span>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span />
        </button>

        <nav aria-label="Main navigation">
          <ul className={`nav-links${open ? ' open' : ''}`}>
            {navLinks.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) => (isActive ? 'active' : undefined)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <span className="footer-brand">{profile.name}</span> · {profile.initials} · ©{' '}
          {new Date().getFullYear()}
        </div>
        <div className="footer-links">
          <a href={profile.githubUrl} target="_blank" rel="noreferrer noopener">
            GitHub (@{profile.githubUsername})
          </a>
          <Link to="/resume">Resume</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  )
}

export default function Layout() {
  const location = useLocation()

  useEffect(() => {
    const titles = {
      '/': 'Home',
      '/about': 'About Me',
      '/skills': 'Skills',
      '/projects': 'Projects',
      '/resume': 'Resume',
      '/contact': 'Contact',
    }
    document.title = `${profile.name} (${profile.initials}) | ${
      titles[location.pathname] || 'Page Not Found'
    }`
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className="portfolio-shell">
      <div className="ambient" aria-hidden="true" />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
