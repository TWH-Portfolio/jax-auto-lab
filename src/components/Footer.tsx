import { Link } from 'react-router-dom'

const serviceLinks = [
  { label: 'Engine Diagnostics', href: '/services#diagnostics' },
  { label: 'Brake Service', href: '/services#brakes' },
  { label: 'Oil & Filter Change', href: '/services#oil-change' },
  { label: 'AC Service', href: '/services#ac' },
  { label: 'Transmission', href: '/services#transmission' },
  { label: 'Wheel Alignment', href: '/services#alignment' },
]

export default function Footer() {
  return (
    <footer className="bg-steel-deep border-t-2 border-brass/30 pt-16 pb-24 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl font-bold uppercase text-bone mb-4">
              Jax Auto Lab
            </h3>
            <p className="font-body text-bone/60 text-sm leading-relaxed mb-4">
              Diagnose. Fix. Verify. Every vehicle leaves with a written report of what we did and why.
            </p>
            <p className="font-ui text-xs uppercase tracking-wider text-brass">
              8802 Corporate Square Ct #205, Jacksonville, FL 32216
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-ui text-xs uppercase tracking-[0.22em] text-brass mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="font-body text-sm text-bone/60 hover:text-brass transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Legal */}
          <div>
            <h4 className="font-ui text-xs uppercase tracking-[0.22em] text-brass mb-4">
              Contact
            </h4>
            <ul className="space-y-2 mb-6">
              <li>
                <a
                  href="tel:+19049936224"
                  className="font-body text-sm text-bone/60 hover:text-brass transition-colors"
                >
                  (904) 993-6224
                </a>
              </li>
              <li className="font-body text-sm text-bone/60">
                Mon-Fri: 7:00 AM - 6:00 PM
              </li>
              <li className="font-body text-sm text-bone/60">
                Saturday: 8:00 AM - 2:00 PM
              </li>
              <li className="font-body text-sm text-bone/60">
                Sunday: Closed
              </li>
            </ul>
            <Link
              to="/legal"
              className="font-ui text-xs uppercase tracking-wider text-bone/40 hover:text-brass transition-colors"
            >
              Privacy & Terms
            </Link>
          </div>
        </div>

        <div className="border-t border-steel-light/20 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-body text-xs text-bone/40">
            &copy; {new Date().getFullYear()} Jax Auto Lab & Repair Shop. All rights reserved.
          </p>
          <a
            href="https://maps.google.com/?cid=13564548275456867923"
            target="_blank"
            rel="noopener noreferrer"
            className="font-ui text-xs uppercase tracking-wider text-bone/40 hover:text-brass transition-colors"
          >
            Find us on Google Maps
          </a>
        </div>
      </div>
    </footer>
  )
}
