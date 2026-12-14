import { cn } from '@/lib/cn'

/** Wordmark until a logo is chosen. Black on light, white on dark. */
export function Logo({
  className,
  invert = false,
  priority: _priority,
}: {
  className?: string
  invert?: boolean
  priority?: boolean
}) {
  return (
    <span
      className={cn(
        'font-display block text-[1.05rem] leading-none font-semibold tracking-tight whitespace-nowrap sm:text-lg',
        invert ? 'text-white' : 'text-[var(--color-ink)]',
        className,
      )}
    >
      Dominic J. Jones
    </span>
  )
}
