export function PageShell({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string
  title: string
  lede?: string
  children?: React.ReactNode
}) {
  return (
    <>
      <section className="bg-[var(--color-ink)] text-white">
        <div className="mx-auto max-w-7xl gutter-x py-16 sm:py-20 lg:py-28">
          <p className="text-xs font-semibold tracking-[0.16em] text-[var(--color-orange)] uppercase sm:text-sm">
            {eyebrow}
          </p>
          <h1 className="font-display mt-4 max-w-3xl text-[2rem] leading-[1.08] font-semibold tracking-tight text-balance text-white sm:text-5xl">
            {title}
          </h1>
          {lede ? (
            <p className="font-serif mt-6 max-w-2xl text-[1.0625rem] leading-[1.65] text-white/85 sm:text-[1.1875rem] sm:leading-[1.7]">
              {lede}
            </p>
          ) : null}
        </div>
      </section>
      <div className="bg-white">
        <div className="mx-auto max-w-3xl gutter-x py-14 sm:max-w-7xl sm:py-20">{children}</div>
      </div>
    </>
  )
}
