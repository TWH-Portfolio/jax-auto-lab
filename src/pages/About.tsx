import { Helmet } from 'react-helmet-async'

const credentials = [
  'ASE Certified Technicians',
  'Bosch Authorized Service Center',
  'All Makes, Foreign & Domestic',
]

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Jax Auto Lab | Owner-Operated Auto Repair, Jacksonville FL</title>
        <meta name="description" content="Owner-operated since 2012. ASE-certified team on Jacksonville's Southside. We fix it right the first time, explain what we found, and charge what we quoted." />
      </Helmet>

      {/* Hero */}
      <section className="pt-16 bg-steel-deep">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <p className="font-ui text-xs uppercase tracking-[0.22em] text-brass mb-3">About the Shop</p>
          <h1 className="font-display text-[clamp(2.5rem,1rem+6vw,5rem)] font-bold uppercase leading-[0.88] text-bone mb-6">
            SAME SHOP.<br />SAME STANDARD.
          </h1>
          <p className="font-body text-bone/70 text-lg max-w-2xl leading-relaxed">
            Jax Auto Lab has been on Corporate Square since 2012. We started with two bays and one lift. Today we have four bays, three technicians, and the same approach: find the real problem, explain it in plain English, fix it right.
          </p>
        </div>
      </section>

      {/* Owner Block */}
      <section className="bg-steel-mid py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800&q=80&fit=crop&auto=format"
              alt="Auto shop team at work"
              width={800}
              height={1000}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-steel-deep/50 via-transparent to-transparent pointer-events-none" />
          </div>
          <div>
            <p className="font-ui text-xs uppercase tracking-[0.22em] text-brass mb-3">Meet the Owner</p>
            <h2 className="font-display text-[clamp(2rem,1rem+3vw,3rem)] font-bold uppercase text-bone mb-6">
              OWNER-OPERATED. EVERY DAY.
            </h2>
            <div className="space-y-4 font-body text-bone/70 leading-relaxed">
              <p>
                I opened Jax Auto Lab because I was tired of watching shops charge customers for parts they did not need. I had been turning wrenches since high school, worked at three dealerships, and kept seeing the same thing: a $200 diagnostic fee for 10 minutes with a code reader.
              </p>
              <p>
                We do it differently here. Every vehicle gets a full hands-on inspection, not just a scan tool readout. If the repair is straightforward, I will tell you. If it is not worth fixing, I will tell you that too.
              </p>
              <p>
                I am in the shop every day. I handle the diagnostics, review every estimate, and road-test every vehicle before it goes back to you. Your car is not a ticket number here.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {credentials.map((c) => (
                <span
                  key={c}
                  className="px-3 py-1.5 border border-brass/40 font-ui text-[10px] uppercase tracking-wider text-brass"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-steel-deep py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-[clamp(2rem,1rem+3vw,3rem)] font-bold uppercase text-bone mb-12">
            HOW WE WORK.
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="border-l-2 border-brass pl-6">
              <h3 className="font-display text-xl font-semibold uppercase text-bone mb-3">Straight Talk</h3>
              <p className="font-body text-sm text-bone/60 leading-relaxed">
                Written estimate before we turn a wrench. We show you the worn part, explain what it does, and give you options. No pressure, no upsell script.
              </p>
            </div>
            <div className="border-l-2 border-brass pl-6">
              <h3 className="font-display text-xl font-semibold uppercase text-bone mb-3">All Makes</h3>
              <p className="font-body text-sm text-bone/60 leading-relaxed">
                Honda, Toyota, Ford, BMW, Hyundai, Chevy. Domestic and import. We carry OEM-spec parts from Bosch, ACDelco, and Motorcraft.
              </p>
            </div>
            <div className="border-l-2 border-brass pl-6">
              <h3 className="font-display text-xl font-semibold uppercase text-bone mb-3">Warranty</h3>
              <p className="font-body text-sm text-bone/60 leading-relaxed">
                12-month / 12,000-mile warranty on parts and labor. If something we fixed fails, bring it back. We stand behind the work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Credibility Strip */}
      <section className="bg-steel-mid border-t border-b border-brass/20 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-brass flex items-center justify-center">
              <span className="font-display text-xl font-bold text-steel-deep">JAL</span>
            </div>
            <div>
              <p className="font-display text-lg font-semibold uppercase text-bone">Owner-operated since 2012</p>
              <p className="font-body text-sm text-bone/50">1,247 repairs. 130 five-star reviews. Same location, same standard.</p>
            </div>
          </div>
          <a
            href="tel:+19049936224"
            className="inline-flex items-center gap-2 px-6 py-3 bg-brass text-steel-deep font-ui font-semibold text-xs uppercase tracking-wider hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[3px_3px_0_0_hsl(40_30%_92%)] transition-all duration-200"
          >
            Call the Shop Direct
          </a>
        </div>
      </section>
    </>
  )
}
