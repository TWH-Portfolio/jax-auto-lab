import { useLocation } from 'react-router-dom'

export default function StickyCallBar() {
  const location = useLocation()
  if (location.pathname === '/contact') return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-brass border-t-2 border-brass-dim">
      <a
        href="tel:+19049936224"
        className="flex items-center justify-center gap-3 py-4 px-4 text-steel-deep font-ui font-bold text-sm uppercase tracking-wider"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
        Call (904) 993-6224
      </a>
    </div>
  )
}
