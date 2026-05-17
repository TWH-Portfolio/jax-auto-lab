import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

const stats = [
  { value: '130', label: 'Five-Star Reviews' },
  { value: '1,247', label: 'Repairs Completed' },
  { value: 'ASE', label: 'Certified Techs' },
]

const services = [
  { name: 'Engine Diagnostics', desc: 'OBD-II + hands-on inspection. We find what the code reader misses.' },
  { name: 'Brake Service', desc: 'Pads, rotors, fluid flush, calipers. Quoted before we pull a wheel.' },
  { name: 'Transmission', desc: 'Fluid service, solenoid repair, rebuild evaluation. No guesswork.' },
  { name: 'AC Repair', desc: 'Leak detection, compressor, condenser, refrigerant recharge.' },
  { name: 'Oil & Filter', desc: 'Conventional, synthetic blend, full synthetic. 20-minute service.' },
  { name: 'Steering & Suspension', desc: 'Tie rods, ball joints, struts, alignment. We check it all.' },
]

const testimonials = [
  {
    text: 'Dealership wanted $2,800 for a transmission flush and solenoid replacement. Jax diagnosed it as a wiring harness issue. $340 fix. Saved me over two grand.',
    name: 'Marcus T.',
    date: 'March 2026',
    role: 'Fleet Manager',
  },
  {
    text: 'Check engine light came on during my commute on I-95. Dropped it off at 7 AM, got the call by 10. Oxygen sensor, $180 parts and labor. Back on the road same day.',
    name: 'Rachel K.',
    date: 'January 2026',
    role: 'Homeowner',
  },
  {
    text: 'Third shop I tried for a persistent vibration at highway speed. They found a bent rim the other two missed. Honest, thorough, fair.',
    name: 'James L.',
    date: 'November 2025',
    role: 'Rideshare Driver',
  },
]

const processSteps = [
  { num: '01', title: 'Drop Off', desc: 'Drive in or schedule a drop. Keys in the lockbox if you arrive before 7.' },
  { num: '02', title: 'Inspect', desc: 'Full diagnostic with OBD-II scan and hands-on evaluation. We look at the whole system.' },
  { num: '03', title: 'Call You', desc: 'Written estimate before we turn a wrench. No surprises on the invoice.' },
  { num: '04', title: 'Fix & Verify', desc: 'Repair, road test, final check. You get a written report of what we did and why.' },
]

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Jax Auto Lab & Repair Shop | Trusted Auto Repair in Jacksonville, FL</title>
        <meta name="description" content="5-star rated auto repair in Jacksonville's Southside. ASE-certified diagnostics, brakes, engine, transmission, AC. Owner-operated. (904) 993-6224." />
      </Helmet>

      {/* Hero */}
      <section className="relative pt-16 min-h-[90vh] flex items-center bg-steel-deep overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Copy */}
          <div className="animate-fade-up">
            <p className="font-ui text-xs uppercase tracking-[0.22em] text-brass mb-4">
              Jacksonville's Southside. Off Baymeadows.
            </p>
            <h1 className="font-display text-[clamp(2.75rem,1rem+7vw,5.5rem)] font-bold uppercase leading-[0.88] text-bone mb-6">
              DIAGNOSE.<br />FIX.<br />DRIVE.
            </h1>
            <p className="font-body text-bone/70 text-lg leading-relaxed mb-8 max-w-md">
              Owner-operated auto repair off Baymeadows. ASE-certified diagnostics. Written estimates before we touch anything. 130 five-star reviews and counting.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="tel:+19049936224"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-brass text-steel-deep font-ui font-semibold text-xs uppercase tracking-wider hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[3px_3px_0_0_hsl(40_30%_92%)] transition-all duration-200"
              >
                Call (904) 993-6224
              </a>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-steel-light/40 text-bone font-ui font-semibold text-xs uppercase tracking-wider hover:border-brass hover:text-brass hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all duration-200"
              >
                View Services
              </Link>
            </div>
          </div>

          {/* Right - Photo */}
          <div className="hidden md:block relative aspect-[4/5] overflow-hidden animate-fade-up-2">
            <img
              src="https://images.unsplash.com/photo-1597404294360-feeeda04612e?w=800&q=80&fit=crop&auto=format"
              alt="Jax Auto Lab garage interior with vehicle on lift"
              width={800}
              height={1000}
              loading="eager"
              fetchPriority="high"
              className="w-full h-full object-cover animate-ken-burns"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-steel-deep/70 via-transparent to-transparent pointer-events-none" />
            {/* Floating trust badge */}
            <div className="absolute bottom-6 right-6 bg-steel-deep/90 border border-brass/40 px-4 py-3">
              <p className="font-display text-2xl font-bold text-brass">5.0</p>
              <p className="font-ui text-[10px] uppercase tracking-wider text-bone/70">from 130 Reviews</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-brass py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-display text-3xl md:text-4xl font-bold text-steel-deep">{stat.value}</p>
                <p className="font-ui text-[10px] uppercase tracking-wider text-steel-deep/70 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section id="services-preview" className="bg-steel-deep py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-ui text-xs uppercase tracking-[0.22em] text-brass mb-3">What We Fix</p>
          <h2 className="font-display text-[clamp(2rem,1rem+4vw,4rem)] font-bold uppercase text-bone mb-12">
            YOUR ENGINE. OUR EXPERTISE.
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div
                key={service.name}
                className="bg-steel-mid border border-steel-light/20 p-6 hover:border-l-2 hover:border-l-brass hover:translate-y-[-2px] transition-all duration-200 group"
              >
                <h3 className="font-display text-xl font-semibold uppercase text-bone mb-2 group-hover:text-brass transition-colors">
                  {service.name}
                </h3>
                <p className="font-body text-sm text-bone/60 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-steel-light/40 text-bone font-ui font-semibold text-xs uppercase tracking-wider hover:border-brass hover:text-brass transition-all duration-200"
            >
              All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Process - THE JAX METHOD */}
      <section className="bg-steel-mid py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-ui text-xs uppercase tracking-[0.22em] text-brass mb-3">How It Works</p>
          <h2 className="font-display text-[clamp(2rem,1rem+4vw,3.5rem)] font-bold uppercase text-bone mb-12">
            THE JAX METHOD
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step) => (
              <div key={step.num} className="border border-steel-light/20 p-6">
                <span className="font-display text-5xl font-bold text-brass/20">{step.num}</span>
                <h3 className="font-display text-lg font-semibold uppercase text-bone mt-4 mb-2">{step.title}</h3>
                <p className="font-body text-sm text-bone/60 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-steel-deep py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-ui text-xs uppercase tracking-[0.22em] text-brass mb-3">What Customers Say</p>
          <h2 className="font-display text-[clamp(2rem,1rem+4vw,3.5rem)] font-bold uppercase text-bone mb-12">
            130 REVIEWS. ZERO PAID.
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="border-l-2 border-brass pl-6 py-4">
                <p className="font-body text-sm text-bone/80 leading-relaxed mb-4 italic">
                  "{t.text}"
                </p>
                <p className="font-ui text-xs uppercase tracking-wider text-brass">{t.name}</p>
                <p className="font-body text-xs text-bone/40 mt-1">{t.role} · {t.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brass py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-[clamp(2rem,1rem+4vw,3.5rem)] font-bold uppercase text-steel-deep mb-4">
            READY WHEN YOU ARE.
          </h2>
          <p className="font-body text-steel-deep/80 text-lg mb-8">
            Drop-offs start at 7 AM. Written estimate before we start. Call or swing by the shop on Corporate Square, just off Baymeadows.
          </p>
          <a
            href="tel:+19049936224"
            className="inline-flex items-center gap-2 px-8 py-4 bg-steel-deep text-brass font-ui font-semibold text-sm uppercase tracking-wider hover:bg-steel-mid transition-colors duration-200"
          >
            Call (904) 993-6224
          </a>
        </div>
      </section>
    </>
  )
}
