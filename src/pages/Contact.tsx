import { Helmet } from 'react-helmet-async'
import { useState } from 'react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const honeypot = (form.elements.namedItem('company_website') as HTMLInputElement)?.value
    if (honeypot) return
    setSubmitted(true)
  }

  return (
    <>
      <Helmet>
        <title>Contact Jax Auto Lab | Schedule Auto Repair in Jacksonville FL</title>
        <meta name="description" content="Call (904) 993-6224 or drop by 8802 Corporate Square Ct #205, Jacksonville, FL 32216. Mon-Fri 7AM-6PM, Saturday 8AM-2PM. Written estimate before we start." />
      </Helmet>

      {/* Hero */}
      <section className="pt-16 bg-steel-deep">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <p className="font-ui text-xs uppercase tracking-[0.22em] text-brass mb-3">Get In Touch</p>
          <h1 className="font-display text-[clamp(2.5rem,1rem+6vw,5rem)] font-bold uppercase leading-[0.88] text-bone mb-4">
            CALL OR DROP IN.
          </h1>
          <p className="font-body text-bone/70 text-lg max-w-xl">
            Describe the symptom. We will tell you what to expect before you drive over.
          </p>
        </div>
      </section>

      <section className="bg-steel-mid py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            <h2 className="font-display text-2xl font-bold uppercase text-bone mb-6">Send a Message</h2>
            {submitted ? (
              <div role="status" aria-live="polite" className="bg-brass/10 border border-brass/30 p-6">
                <p className="font-display text-xl font-semibold text-brass mb-2">Message received.</p>
                <p className="font-body text-bone/70 text-sm">We will get back to you within one business day. For faster service, call us directly at (904) 993-6224.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Honeypot */}
                <input
                  type="text"
                  name="company_website"
                  tabIndex={-1}
                  autoComplete="off"
                  className="absolute opacity-0 pointer-events-none h-0 w-0"
                  aria-hidden="true"
                />

                <div>
                  <label htmlFor="name" className="block font-ui text-xs uppercase tracking-wider text-bone/60 mb-1">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full bg-steel-deep border border-steel-light/30 px-4 py-3 font-body text-bone text-sm focus:border-brass focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block font-ui text-xs uppercase tracking-wider text-bone/60 mb-1">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="w-full bg-steel-deep border border-steel-light/30 px-4 py-3 font-body text-bone text-sm focus:border-brass focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="vehicle" className="block font-ui text-xs uppercase tracking-wider text-bone/60 mb-1">Vehicle (Year, Make, Model)</label>
                  <input
                    type="text"
                    id="vehicle"
                    name="vehicle"
                    placeholder="e.g. 2019 Honda Accord"
                    className="w-full bg-steel-deep border border-steel-light/30 px-4 py-3 font-body text-bone text-sm placeholder:text-bone/30 focus:border-brass focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block font-ui text-xs uppercase tracking-wider text-bone/60 mb-1">What is happening with the car?</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Describe the symptom: noise, warning light, behavior change"
                    className="w-full bg-steel-deep border border-steel-light/30 px-4 py-3 font-body text-bone text-sm placeholder:text-bone/30 focus:border-brass focus:outline-none transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 bg-brass text-steel-deep font-ui font-semibold text-xs uppercase tracking-wider hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[3px_3px_0_0_hsl(40_30%_92%)] transition-all duration-200"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Info + Map */}
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-2xl font-bold uppercase text-bone mb-4">Shop Info</h2>
              <div className="space-y-3">
                <p className="font-body text-bone/70">
                  <span className="font-ui text-xs uppercase tracking-wider text-brass block mb-1">Address</span>
                  8802 Corporate Square Ct #205<br />Jacksonville, FL 32216
                </p>
                <p className="font-body text-bone/70">
                  <span className="font-ui text-xs uppercase tracking-wider text-brass block mb-1">Phone</span>
                  <a href="tel:+19049936224" className="hover:text-brass transition-colors">(904) 993-6224</a>
                </p>
                <div>
                  <span className="font-ui text-xs uppercase tracking-wider text-brass block mb-1">Hours</span>
                  <ul className="font-body text-sm text-bone/70 space-y-1">
                    <li>Monday - Friday: 7:00 AM - 6:00 PM</li>
                    <li>Saturday: 8:00 AM - 2:00 PM</li>
                    <li>Sunday: Closed</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="aspect-video border border-steel-light/20 overflow-hidden">
              <iframe
                title="Jax Auto Lab location on Google Maps"
                src="https://maps.google.com/maps?q=8802+Corporate+Square+Ct+%23205+Jacksonville+FL+32216&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Booking placeholder */}
            <div className="bg-steel-deep border border-steel-light/20 p-6">
              <p className="font-ui text-xs uppercase tracking-wider text-brass mb-2">Online Scheduling</p>
              <p className="font-body text-sm text-bone/60">
                Prefer to book online? Appointment scheduling coming soon. For now, call us at (904) 993-6224 and we will get you on the calendar same day.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
