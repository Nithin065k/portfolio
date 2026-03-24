import { useState, useEffect } from 'react'
import './Navbar.css'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState("")

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const handleNav = (href) => {
    setActive(href)
    setMenuOpen(false)
  }

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-inner">
        <a href="#hero" className="nav-logo">
          <span className="logo-bracket">&lt;</span>
          <span className="logo-name">N</span>
          <span className="logo-dot">.</span>
          <span className="logo-bracket">/&gt;</span>
        </a>
        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navLinks.map((link, i) => (
            <li key={i} style={{ animationDelay: `${i * 0.05}s` }}>
              <a
                href={link.href}
                className={active === link.href ? "active" : ""}
                onClick={() => handleNav(link.href)}
              >
                <span className="link-num">0{i + 1}.</span> {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href="https://mail.google.com/mail/?view=cm&to=nnithin065k@gmail.com&su=Hiring%20Opportunity" target="_blank" rel="noreferrer" className="nav-cta">Hire Me</a>
          </li>
        </ul>
        <button
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}
