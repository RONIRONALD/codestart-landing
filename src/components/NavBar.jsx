const navLinks = [
  { href: '#features', label: 'Features' },
  { href: '#benefits', label: 'Benefits' },
  { href: '#about', label: 'About' },
  { href: '#signup', label: 'Sign up' },
]

function NavBar() {
  return (
    <nav
      className="navbar navbar-expand bg-dark"
      data-bs-theme="dark"
      aria-label="Main navigation"
    >
      <div className="container flex-wrap">
        <a className="navbar-brand fw-bold" href="#home">
          CodeStart
        </a>
        <ul className="navbar-nav flex-wrap ms-auto">
          {navLinks.map((link) => (
            <li className="nav-item" key={link.href}>
              <a className="nav-link" href={link.href}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default NavBar