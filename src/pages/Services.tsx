import { Helmet } from 'react-helmet-async'

const services = [
  {
    id: 'diagnostics',
    name: 'Engine Diagnostics',
    desc: 'Full OBD-II scan plus hands-on evaluation. We read the codes, then we look at the actual system. Most check-engine lights diagnosed same day.',
    details: ['OBD-II code scan', 'Live data stream analysis', 'Component-level testing', 'Electrical fault tracing', 'Written report with findings'],
    ideal: 'Check engine light, rough idle, stalling, poor fuel economy',
  },
  {
    id: 'brakes',
    name: 'Brake Service',
    desc: 'Pads, rotors, calipers, fluid flush, brake lines. We measure rotor thickness and inspect hardware before quoting. No guesswork.',
    details: ['Pad and rotor replacement', 'Caliper rebuild or replacement', 'Brake fluid flush (DOT 3/4)', 'ABS diagnostics', 'Parking brake adjustment'],
    ideal: 'Squealing, grinding, soft pedal, pulling to one side',
  },
  {
    id: 'oil-change',
    name: 'Oil & Filter Change',
    desc: 'Conventional, synthetic blend, or full synthetic. We check tire pressure, top off fluids, and inspect the air filter while we are under there.',
    details: ['Conventional (3,000-5,000 mi)', 'Synthetic blend (5,000-7,500 mi)', 'Full synthetic (7,500-10,000 mi)', 'Filter replacement', 'Multi-point inspection included'],
    ideal: 'Routine maintenance, mileage-based intervals',
  },
  {
    id: 'transmission',
    name: 'Transmission Service',
    desc: 'Fluid exchange, filter replacement, solenoid repair, shift quality diagnosis. We evaluate before recommending a rebuild.',
    details: ['Transmission fluid exchange', 'Filter replacement', 'Solenoid testing and replacement', 'Shift quality diagnosis', 'Torque converter evaluation'],
    ideal: 'Slipping, hard shifts, delayed engagement, fluid leak',
  },
  {
    id: 'ac',
    name: 'AC Repair & Service',
    desc: 'Leak detection, compressor replacement, condenser, evaporator, and refrigerant recharge. Jacksonville heat demands a working AC.',
    details: ['Refrigerant recharge (R-134a / R-1234yf)', 'Leak detection with UV dye', 'Compressor replacement', 'Condenser and evaporator service', 'Cabin air filter replacement'],
    ideal: 'Warm air, weak airflow, unusual noise from vents',
  },
  {
    id: 'alignment',
    name: 'Wheel Alignment',
    desc: 'Four-wheel computerized alignment. We print the before-and-after spec sheet so you can see exactly what we adjusted.',
    details: ['Four-wheel computerized alignment', 'Camber, caster, toe adjustment', 'Steering angle reset', 'Tire wear inspection', 'Printed before/after spec sheet'],
    ideal: 'Pulling, uneven tire wear, steering wheel off-center',
  },
  {
    id: 'electrical',
    name: 'Battery & Electrical',
    desc: 'Load testing, alternator output, starter draw, parasitic drain diagnosis. We trace the circuit, not just swap parts.',
    details: ['Battery load test', 'Alternator output test', 'Starter current draw', 'Parasitic drain diagnosis', 'Wiring repair and connector service'],
    ideal: 'No start, slow crank, dead battery, dimming lights',
  },
  {
    id: 'suspension',
    name: 'Steering & Suspension',
    desc: 'Tie rods, ball joints, control arms, struts, shocks. We inspect the full system and quote only what is actually worn.',
    details: ['Strut and shock replacement', 'Ball joint and tie rod service', 'Control arm replacement', 'Sway bar links', 'Power steering service'],
    ideal: 'Clunking over bumps, loose steering, bouncy ride',
  },
  {
    id: 'cooling',
    name: 'Radiator & Cooling',
    desc: 'Thermostat, water pump, radiator, hoses, coolant flush. Overheating in Florida traffic is engine damage waiting to happen.',
    details: ['Coolant flush and fill', 'Thermostat replacement', 'Water pump service', 'Radiator replacement', 'Hose and clamp inspection'],
    ideal: 'Overheating, coolant leak, temperature gauge high',
  },
  {
    id: 'maintenance',
    name: 'Scheduled Maintenance',
    desc: 'Factory-interval service for all makes. We follow the manufacturer schedule, not the parts-store upsell chart.',
    details: ['30/60/90K mile service', 'Timing belt replacement', 'Spark plug service', 'Fuel system cleaning', 'Drive belt inspection and replacement'],
    ideal: 'Mileage milestones, manufacturer-recommended intervals',
  },
]

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Auto Repair Services | Jax Auto Lab, Jacksonville FL</title>
        <meta name="description" content="Full-service auto repair in Jacksonville. Engine diagnostics, brakes, transmission, AC, oil changes, alignment, electrical, and scheduled maintenance. ASE certified." />
      </Helmet>

      {/* Hero */}
      <section className="relative pt-16 bg-steel-deep overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1504222490345-c075b6008014?w=1200&q=80&fit=crop&auto=format"
            alt="Auto repair work in progress"
            width={1200}
            height={600}
            loading="eager"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-steel-deep/60 to-steel-deep" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <p className="font-ui text-xs uppercase tracking-[0.22em] text-brass mb-3">What We Fix</p>
          <h1 className="font-display text-[clamp(2.5rem,1rem+6vw,5rem)] font-bold uppercase leading-[0.88] text-bone mb-4">
            EVERY SYSTEM.<br />EVERY MAKE.
          </h1>
          <p className="font-body text-bone/70 text-lg max-w-xl">
            ASE-certified technicians. Bosch, ACDelco, and Motorcraft parts. Written estimate before we start.
          </p>
        </div>
      </section>

      {/* Service quick-nav */}
      <div className="sticky top-16 z-30 bg-steel-mid border-b border-steel-light/20 py-3 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-3">
          {services.slice(0, 6).map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="whitespace-nowrap px-3 py-1.5 border border-steel-light/30 font-ui text-[10px] uppercase tracking-wider text-bone/60 hover:border-brass hover:text-brass transition-colors flex-shrink-0"
            >
              {s.name}
            </a>
          ))}
        </div>
      </div>

      {/* Services List */}
      <section className="bg-steel-deep py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {services.map((service) => (
            <div
              key={service.id}
              id={service.id}
              className="scroll-mt-32 bg-steel-mid border border-steel-light/20 p-6 md:p-8 hover:border-l-2 hover:border-l-brass transition-all duration-200"
            >
              <div className="md:flex md:justify-between md:items-start gap-8">
                <div className="flex-1">
                  <h2 className="font-display text-2xl md:text-3xl font-bold uppercase text-bone mb-3">
                    {service.name}
                  </h2>
                  <p className="font-body text-bone/70 leading-relaxed mb-4">{service.desc}</p>
                  <p className="font-ui text-xs uppercase tracking-wider text-brass mb-2">Ideal for:</p>
                  <p className="font-body text-sm text-bone/50 italic">{service.ideal}</p>
                </div>
                <div className="mt-4 md:mt-0 md:w-64 flex-shrink-0">
                  <p className="font-ui text-xs uppercase tracking-wider text-bone/40 mb-2">Includes</p>
                  <ul className="space-y-1.5">
                    {service.details.map((d) => (
                      <li key={d} className="font-body text-sm text-bone/60 flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-brass mt-1.5 flex-shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brass py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl font-bold uppercase text-steel-deep mb-4">
            NOT SURE WHAT YOU NEED?
          </h2>
          <p className="font-body text-steel-deep/80 mb-6">
            Describe the symptom. We will tell you what to expect before you drive in.
          </p>
          <a
            href="tel:+19049936224"
            className="inline-flex items-center gap-2 px-8 py-4 bg-steel-deep text-brass font-ui font-semibold text-sm uppercase tracking-wider hover:bg-steel-mid transition-colors"
          >
            Call (904) 993-6224
          </a>
        </div>
      </section>
    </>
  )
}
