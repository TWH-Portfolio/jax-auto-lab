import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function Legal() {
  return (
    <>
      <Helmet>
        <title>Privacy & Terms | Jax Auto Lab & Repair Shop</title>
        <meta name="description" content="Privacy policy and terms of service for Jax Auto Lab & Repair Shop website." />
      </Helmet>

      <section className="pt-12 pb-20 bg-steel-deep min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-ui text-xs uppercase tracking-wider text-brass mb-8 hover:text-bone transition-colors"
          >
            &larr; Back to Home
          </Link>

          <h1 className="font-display text-4xl font-bold uppercase text-bone mb-12">Privacy & Terms</h1>

          <div className="space-y-10 font-body text-bone/70 text-sm leading-relaxed">
            <section>
              <h2 className="font-display text-xl font-semibold uppercase text-bone mb-4">Privacy Policy</h2>
              <p className="mb-3">
                Jax Auto Lab & Repair Shop ("we," "us") respects your privacy. This policy describes how we collect, use, and protect information submitted through this website.
              </p>
              <h3 className="font-ui text-xs uppercase tracking-wider text-brass mt-6 mb-2">Information We Collect</h3>
              <p className="mb-3">
                We collect information you voluntarily provide via our contact form: name, phone number, vehicle information, and message content. We also use Google Analytics to collect anonymous usage data (pages visited, time on site, device type).
              </p>
              <h3 className="font-ui text-xs uppercase tracking-wider text-brass mt-6 mb-2">How We Use Information</h3>
              <p className="mb-3">
                Contact form submissions are used solely to respond to your inquiry and schedule service. We do not sell, rent, or share your personal information with third parties for marketing purposes.
              </p>
              <h3 className="font-ui text-xs uppercase tracking-wider text-brass mt-6 mb-2">Cookies</h3>
              <p>
                This site uses cookies for analytics (Google Analytics) and to remember your cookie consent preference. You may disable cookies in your browser settings. Analytics data is only collected if you consent.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold uppercase text-bone mb-4">Terms of Service</h2>
              <p className="mb-3">
                By using this website, you agree to these terms. This site is provided as an informational resource for Jax Auto Lab & Repair Shop customers and prospective customers.
              </p>
              <p className="mb-3">
                Service estimates, pricing, and availability described on this site are subject to change. A written estimate will be provided before any repair work begins.
              </p>
              <p>
                All content on this site is the property of Jax Auto Lab & Repair Shop. Unauthorized reproduction is prohibited.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold uppercase text-bone mb-4">Contact</h2>
              <p>
                Questions about this policy? Call us at{' '}
                <a href="tel:+19049936224" className="text-brass hover:underline">(904) 993-6224</a>{' '}
                or visit us at 8802 Corporate Square Ct #205, Jacksonville, FL 32216.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  )
}
