import { proofItems, type ProofItem } from '@/lib/proof'

/**
 * Renders nothing until at least three approved quotes exist.
 * Never invents a testimonial and never ships an empty band.
 */
export function ProofBand({
  items = proofItems,
  heading = 'What people are saying',
}: {
  items?: readonly ProofItem[]
  heading?: string
}) {
  const real = items.filter((item) => item.approved && item.quote.trim() && item.name.trim())
  if (real.length < 3) return null

  return (
    <section aria-labelledby="proof-heading" className="bg-[var(--color-band-2)] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl gutter-x">
        <h2
          id="proof-heading"
          className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
        >
          {heading}
        </h2>
        <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {real.map((item) => (
            <li key={`${item.name}-${item.quote.slice(0, 24)}`}>
              <figure className="h-full rounded-xl bg-white p-6 ring-1 ring-black/10">
                <blockquote className="font-serif text-lg leading-relaxed">{item.quote}</blockquote>
                <figcaption className="mt-4 text-sm font-semibold">
                  {item.name}
                  {item.detail ? (
                    <span className="mt-1 block font-normal text-neutral-600">{item.detail}</span>
                  ) : null}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
