import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { nav } from './data.js'

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    setOpen(false)
    if (hash) document.querySelector(hash)?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <>
      <header className="header">
        <div className="wrap bar">
          <Link to="/" className="logo">FITNESS<span>FREAK</span></Link>
          <button className="burger" aria-label="Toggle menu" aria-expanded={open}
            onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
          <nav className={open ? 'menu open' : 'menu'}>
            {nav.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
            <NavLink to="/login">Login</NavLink>
            <Link to="/signup" className="btn small">Sign Up</Link>
          </nav>
        </div>
      </header>
      <main><Outlet /></main>
      <footer className="footer">
        <div className="wrap grid">
          <div>
            <b className="logo">FITNESS<span>FREAK</span></b>
            <p>Gamified fitness and transformation.</p>
          </div>
          <div className="col"><h4>Explore</h4>{nav.map(([to, l]) => <Link key={to} to={to}>{l}</Link>)}</div>
          <div className="col"><h4>Policies</h4>
            <Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link><Link to="/disclaimer">Health Disclaimer</Link>
          </div>
          <div className="col"><h4>Connect</h4>
            {/* Add real social URLs and contact details before launch */}
            <span>Instagram, YouTube, X: coming soon</span>
            <span>Email and phone: to be announced</span>
            <Link to="/contact">Send us a message</Link>
          </div>
        </div>
        <p className="copy">© {new Date().getFullYear()} Fitness Freak</p>
      </footer>
    </>
  )
}
