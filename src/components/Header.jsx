import { Link, NavLink } from 'react-router-dom'

const navItems = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/services', 'Services'],
  ['/resources', 'Resources'],
  ['/blog', 'Blog'],
  ['/events', 'Events'],
  ['/screener', 'Screener'],
  ['/contact', 'Contact']
]

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="brand brand-with-logo">
          <img
            src="/care-beyond-logo.png"
            alt="Care Beyond the Visit logo"
            className="brand-logo"
          />
          <div className="brand-text">
            <span className="brand-title">Care Beyond the Visit</span>
            <span className="brand-subtitle">Hospice Education & Family Guidance</span>
          </div>
        </Link>

        <nav className="nav">
          {navItems.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <Link to="/contact" className="button button-primary header-cta">
          Request Support
        </Link>
      </div>
    </header>
  )
}