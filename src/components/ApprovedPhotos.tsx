import Image from 'next/image'

import { pressPhotos } from '@/lib/press-kit'

const portraits = pressPhotos.filter((photo) => photo.width <= photo.height)
const stagePhoto = pressPhotos.find((photo) => photo.width > photo.height)

export function ApprovedPhotos({ showDownloads = false }: { showDownloads?: boolean }) {
  return (
    <div>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-5 md:grid-cols-4">
        {portraits.map((photo) => (
          <li key={photo.id} className="min-w-0">
            <figure>
              <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-neutral-200">
                <Image
                  src={photo.previewSrc}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 768px) 22vw, 45vw"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className={showDownloads ? 'mt-3' : 'mt-3 text-xs leading-5 font-semibold text-neutral-700'}>
                <span className={showDownloads ? 'block text-sm font-semibold leading-6' : undefined}>{photo.caption}</span>
                {showDownloads ? (
                  <a
                    href={photo.downloadSrc}
                    download={photo.downloadName}
                    className="inline-flex min-h-12 items-center font-semibold underline decoration-[var(--color-orange)] underline-offset-4"
                  >
                    Download high-resolution JPEG
                  </a>
                ) : null}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {stagePhoto ? (
        <figure className="mx-auto mt-8 w-full max-w-3xl">
          <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-neutral-200">
            <Image
              src={stagePhoto.previewSrc}
              alt={stagePhoto.alt}
              fill
              sizes="(min-width: 768px) 48rem, 100vw"
              className="object-contain"
            />
          </div>
          <figcaption className={showDownloads ? 'mt-3' : 'mt-3 text-xs leading-5 font-semibold text-neutral-700'}>
            <span className={showDownloads ? 'block text-sm font-semibold leading-6' : undefined}>{stagePhoto.caption}</span>
            {showDownloads ? (
              <a
                href={stagePhoto.downloadSrc}
                download={stagePhoto.downloadName}
                className="inline-flex min-h-12 items-center font-semibold underline decoration-[var(--color-orange)] underline-offset-4"
              >
                Download high-resolution JPEG
              </a>
            ) : null}
          </figcaption>
        </figure>
      ) : null}
    </div>
  )
}
