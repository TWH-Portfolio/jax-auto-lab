import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('twh-consent')
    if (!consent) {
      setVisible(true)
    }
  }, [])

  function accept() {
    localStorage.setItem('twh-consent', 'all')
    setVisible(false)
  }

  function necessary() {
    localStorage.setItem('twh-consent', 'necessary')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-16 md:bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-sm z-50 bg-steel-mid border border-steel-light/30 p-4 shadow-lg">
      <p className="font-body text-sm text-bone/80 mb-3">
        We use cookies to improve your experience.{' '}
        <Link to="/legal" className="text-brass underline">
          Learn more
        </Link>
      </p>
      <div className="flex gap-2">
        <button
          onClick={accept}
          className="flex-1 py-2 px-3 bg-brass text-steel-deep font-ui text-xs uppercase tracking-wider font-semibold hover:bg-brass-dim transition-colors"
        >
          Accept All
        </button>
        <button
          onClick={necessary}
          className="flex-1 py-2 px-3 border border-steel-light/30 text-bone/70 font-ui text-xs uppercase tracking-wider hover:border-brass hover:text-brass transition-colors"
        >
          Necessary Only
        </button>
      </div>
    </div>
  )
}
