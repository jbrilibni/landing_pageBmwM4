import { useEffect, useState } from 'react'

const navItems = ['Performance', 'Design', 'Technology', 'Gallery']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    setMenuOpen(false)
    const el = document.getElementById(id.toLowerCase())
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        {/* Logo */}
        <div className="nav-logo">
          <svg width="32" height="32" viewBox="0 0 200 200" fill="none">
            <circle cx="100" cy="100" r="95" fill="none" stroke="white" strokeWidth="8"/>
            <path d="M100 15 A85 85 0 0 1 185 100 L100 100 Z" fill="#0066CC"/>
            <path d="M185 100 A85 85 0 0 1 100 185 L100 100 Z" fill="white"/>
            <path d="M100 185 A85 85 0 0 1 15 100 L100 100 Z" fill="#0066CC"/>
            <path d="M15 100 A85 85 0 0 1 100 15 L100 100 Z" fill="white"/>
            <circle cx="100" cy="100" r="95" fill="none" stroke="#00d4ff" strokeWidth="1" opacity="0.6"/>
          </svg>
          BMW <span>M4</span>
        </div>

        {/* Desktop Nav Links */}
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                onClick={(e) => { e.preventDefault(); scrollTo(item) }}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <button className="nav-cta" onClick={() => scrollTo('contact')}>
            Book Test Drive
          </button>

          {/* Mobile hamburger */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            style={{
              display: 'none',
              flexDirection: 'column',
              gap: 5,
              background: 'none',
              border: 'none',
              cursor: 'none',
              padding: '8px'
            }}
          >
            <span style={{
              display: 'block', width: 24, height: 1.5,
              background: menuOpen ? '#00d4ff' : 'rgba(255,255,255,0.7)',
              transition: 'all 0.3s ease',
              transform: menuOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none'
            }} />
            <span style={{
              display: 'block', width: 24, height: 1.5,
              background: menuOpen ? 'transparent' : 'rgba(255,255,255,0.7)',
              transition: 'all 0.3s ease',
              opacity: menuOpen ? 0 : 1
            }} />
            <span style={{
              display: 'block', width: 24, height: 1.5,
              background: menuOpen ? '#00d4ff' : 'rgba(255,255,255,0.7)',
              transition: 'all 0.3s ease',
              transform: menuOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none'
            }} />
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.97)',
          zIndex: 999,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 40,
          backdropFilter: 'blur(20px)'
        }}>
          {/* Close */}
          <button
            onClick={() => setMenuOpen(false)}
            style={{
              position: 'absolute',
              top: 24,
              right: 24,
              background: 'none',
              border: 'none',
              color: '#00d4ff',
              fontSize: 28,
              cursor: 'none'
            }}
          >
            ✕
          </button>

          {/* BMW Logo */}
          <svg width="60" height="60" viewBox="0 0 200 200" fill="none">
            <circle cx="100" cy="100" r="95" fill="none" stroke="white" strokeWidth="8"/>
            <path d="M100 15 A85 85 0 0 1 185 100 L100 100 Z" fill="#0066CC"/>
            <path d="M185 100 A85 85 0 0 1 100 185 L100 100 Z" fill="white"/>
            <path d="M100 185 A85 85 0 0 1 15 100 L100 100 Z" fill="#0066CC"/>
            <path d="M15 100 A85 85 0 0 1 100 15 L100 100 Z" fill="white"/>
          </svg>

          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              style={{
                fontFamily: 'Orbitron, sans-serif',
                fontSize: 24,
                fontWeight: 600,
                letterSpacing: 6,
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.8)',
                background: 'none',
                border: 'none',
                cursor: 'none',
                transition: 'color 0.3s ease'
              }}
            >
              {item}
            </button>
          ))}

          <button
            className="btn-primary"
            onClick={() => scrollTo('contact')}
            style={{ marginTop: 20 }}
          >
            <span>Book Test Drive</span>
          </button>
        </div>
      )}
    </>
  )
}
