'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

/** One mobile action, same target as the header YES button. */
export function StickyYes() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!show) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/15 bg-black px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <Link
        href="/devotional"
        aria-label="YES, start here"
        className="flex min-h-12 w-full items-center justify-center rounded-md bg-[var(--color-cta)] px-6 text-base font-semibold text-[var(--color-cta-ink)]"
      >
        YES
      </Link>
    </div>
  )
}
