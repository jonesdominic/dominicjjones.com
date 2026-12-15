'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'

const POSTER = '/media/hero/hero-loop-poster.webp'
const POSTER_MOBILE = '/media/hero/hero-loop-mobile-poster.webp'
const ALT =
  'Dominic J. Jones, retired Navy Captain, author and speaker, smiling on stage with a microphone'

export function HeroVideo() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const apply = () => setReduced(media.matches)
    apply()
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [])

  return (
    <div className="absolute inset-0">
      <Image
        src={POSTER_MOBILE}
        alt={ALT}
        fill
        priority
        sizes="100vw"
        className="object-cover md:hidden"
      />
      <Image
        src={POSTER}
        alt={ALT}
        fill
        priority
        sizes="100vw"
        className="hidden object-cover md:block"
      />
      {reduced ? null : (
        <video
          className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          poster={POSTER}
        >
          <source src="/media/hero/hero-loop-mobile-720x1280.webm" type="video/webm" media="(max-width: 767px)" />
          <source src="/media/hero/hero-loop-mobile-720x1280.mp4" type="video/mp4" media="(max-width: 767px)" />
          <source src="/media/hero/hero-loop-1080.webm" type="video/webm" />
          <source src="/media/hero/hero-loop-1080.mp4" type="video/mp4" />
        </video>
      )}
    </div>
  )
}
