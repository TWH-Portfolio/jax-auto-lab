import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
]

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-steel-deep/95 backdrop-blur-sm border-b border-steel-light/30">
      <nav aria-label="Main navigation" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3">
            <span className="font-display text-xl font-bold uppercase tracking-tight text-bone">
              Jax Auto Lab
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-ui text-sm uppercase tracking-wider transition-colors duration-200 ${
                  location.pathname === link.path
                    ? 'text-brass'
                    : 'text-bone/70 hover:text-brass'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:+19049936224"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-brass text-steel-deep font-ui font-semibold text-xs uppercase tracking-wider hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[3px_3px_0_0_hsl(40_30%_92%)] transition-all duration-200"
            >
              (904) 993-6224
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-bone"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {menuOpen ? (
                <path strokeLinecap="square" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="square" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-steel-light/30 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={`block py-3 font-ui text-sm uppercase tracking-wider ${
                  location.pathname === link.path
                    ? 'text-brass'
                    : 'text-bone/70'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:+19049936224"
              className="block mt-4 py-3 px-5 bg-brass text-steel-deep font-ui font-semibold text-sm uppercase tracking-wider text-center"
            >
              Call (904) 993-6224
            </a>
          </div>
        )}
      </nav>
    </header>
  )
}
