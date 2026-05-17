import { Helmet } from 'react-helmet-async'

const photos = [
  {
    src: 'https://images.unsplash.com/photo-1597404294360-feeeda04612e?w=800&q=80&fit=crop&auto=format',
    alt: 'Jax Auto Lab garage interior with vehicle on lift',
    label: 'Bay 2, afternoon service',
  },
  {
    src: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80&fit=crop&auto=format',
    alt: 'Auto repair shop floor with equipment',
    label: 'Shop floor, main bay',
  },
  {
    src: 'https://images.unsplash.com/photo-1567808291548-fc3ee04dbcf0?w=800&q=80&fit=crop&auto=format',
    alt: 'Brake rotor and caliper during service',
    label: 'Brake service, front axle',
  },
  {
    src: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=800&q=80&fit=crop&auto=format',
    alt: 'Organized tool board with wrenches and sockets',
    label: 'Tool station, Bay 1',
  },
  {
    src: 'https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=800&q=80&fit=crop&auto=format',
    alt: 'Mechanic tools laid out for engine work',
    label: 'Diagnostic toolkit',
  },
  {
    src: 'https://images.unsplash.com/photo-1580014317999-e9f1936787a5?w=800&q=80&fit=crop&auto=format',
    alt: 'Wheel alignment machine in use',
    label: 'Four-wheel alignment',
  },
  {
    src: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&q=80&fit=crop&auto=format',
    alt: 'Mechanic working under vehicle hood',
    label: 'Engine diagnostics in progress',
  },
  {
    src: 'https://images.unsplash.com/photo-1504222490345-c075b6008014?w=800&q=80&fit=crop&auto=format',
    alt: 'Detailed auto repair work in progress',
    label: 'Detail work, customer vehicle',
  },
]

export default function Gallery() {
  return (
    <>
      <Helmet>
        <title>Shop Gallery | Jax Auto Lab & Repair Shop, Jacksonville FL</title>
        <meta name="description" content="Inside Jax Auto Lab. See our bays, equipment, and the work in progress. Four bays, ASE-certified techs, and a clean, organized shop." />
      </Helmet>

      {/* Hero */}
      <section className="pt-16 bg-steel-deep">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <p className="font-ui text-xs uppercase tracking-[0.22em] text-brass mb-3">The Shop</p>
          <h1 className="font-display text-[clamp(2.5rem,1rem+6vw,5rem)] font-bold uppercase leading-[0.88] text-bone mb-4">
            INSIDE THE BAY.
          </h1>
          <p className="font-body text-bone/70 text-lg max-w-xl">
            Four bays. Three techs. Every tool in its place. This is where the work happens.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="bg-steel-mid py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {photos.map((photo, i) => (
              <figure
                key={i}
                className="relative aspect-[4/3] overflow-hidden group bg-steel-deep"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={800}
                  height={600}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                />
                <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-steel-deep/90 to-transparent p-4 pt-10 translate-y-full group-hover:translate-y-0 transition-transform duration-200">
                  <p className="font-ui text-xs uppercase tracking-wider text-brass">{photo.label}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-steel-deep py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-body text-bone/60 mb-4">Want to see the shop in person?</p>
          <a
            href="tel:+19049936224"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-brass text-steel-deep font-ui font-semibold text-xs uppercase tracking-wider hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[3px_3px_0_0_hsl(40_30%_92%)] transition-all duration-200"
          >
            Call to Schedule a Visit
          </a>
        </div>
      </section>
    </>
  )
}
