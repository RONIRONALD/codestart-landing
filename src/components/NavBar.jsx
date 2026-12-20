import { useState } from 'react'

const navLinks = [
  { href: '#features', label: 'Features' },
  { href: '#benefits', label: 'Benefits' },
  { href: '#about', label: 'About' },
  { href: '#signup', label: 'Sign up' },
]

function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  function toggleMenu() {
    setIsMenuOpen((currentValue) => !currentValue)
  }

  function closeMenu() {
    setIsMenuOpen(false)
  }

  return (
    <nav
      className="navbar navbar-expand-md bg-dark"
      data-bs-theme="dark"
      aria-label="Main navigation"
    >
      <div className="container">
        <a className="navbar-brand fw-bold" href="#home" onClick={closeMenu}>
          CodeStart
        </a>
        <button
          className="navbar-toggler"
          type="button"
          aria-controls="main-menu"
          aria-expanded={isMenuOpen}
          aria-label={
            isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
          }
          onClick={toggleMenu}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div
          id="main-menu"
          className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`}
        >
          <ul className="navbar-nav ms-auto">
            {navLinks.map((link) => (
              <li className="nav-item" key={link.href}>
                <a className="nav-link" href={link.href} onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default NavBar