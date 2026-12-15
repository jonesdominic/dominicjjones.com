import { getImageProps } from 'next/image'

/**
 * Pre-sized stills. Below 768px the browser takes the 960 file.
 * From 768px up it takes the 1920 file. next/image still builds the srcset.
 */
export function Still({
  name,
  alt,
  priority = false,
  className = '',
  sizes = '(min-width: 1280px) 640px, (min-width: 768px) 50vw, 100vw',
}: {
  name: string
  alt: string
  priority?: boolean
  className?: string
  sizes?: string
}) {
  const mobileSizes = '100vw'
  const {
    props: { srcSet: desktop },
  } = getImageProps({
    alt,
    src: `/media/stills/${name}-1920.webp`,
    width: 1920,
    height: 1080,
    sizes,
    priority,
  })
  const {
    props: { srcSet: mobile, ...rest },
  } = getImageProps({
    alt,
    src: `/media/stills/${name}-960.webp`,
    width: 960,
    height: 540,
    sizes: mobileSizes,
    priority,
  })

  return (
    <picture className="block w-full max-w-full">
      <source media="(max-width: 767px)" srcSet={mobile} sizes={mobileSizes} />
      <source media="(min-width: 768px)" srcSet={desktop} sizes={sizes} />
      <img {...rest} alt={alt} className={`h-auto max-w-full ${className}`} />
    </picture>
  )
}
