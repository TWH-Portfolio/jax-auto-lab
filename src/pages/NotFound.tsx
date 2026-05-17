import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | Jax Auto Lab & Repair Shop</title>
        <meta name="description" content="This page does not exist. Head back to the Jax Auto Lab homepage." />
      </Helmet>

      <section className="pt-16 min-h-screen flex items-center justify-center bg-steel-deep">
        <div className="text-center px-4">
          <p className="font-display text-[8rem] font-bold text-brass/20 leading-none">404</p>
          <h1 className="font-display text-3xl font-bold uppercase text-bone mt-4 mb-4">
            WRONG TURN.
          </h1>
          <p className="font-body text-bone/60 mb-8">
            This page does not exist. Let us get you back on track.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-brass text-steel-deep font-ui font-semibold text-xs uppercase tracking-wider hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[3px_3px_0_0_hsl(40_30%_92%)] transition-all duration-200"
          >
            Back to Home
          </Link>
        </div>
      </section>
    </>
  )
}
