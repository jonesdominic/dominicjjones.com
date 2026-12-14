/**
 * Painted orange underline. The fill is a literal hex because Safari will not
 * read a CSS variable inside an SVG presentation attribute. Keep it in step
 * with --color-orange (#F26B1D).
 */
export function BrushUnderline({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 14"
      aria-hidden="true"
      className={`pointer-events-none absolute -bottom-1 left-0 h-[0.45em] w-full ${className}`}
      preserveAspectRatio="none"
    >
      <path
        d="M2 9c18-6 28-8 46-4 14 3 22 2 34-2 10-3 22-1 36 3"
        fill="none"
        stroke="#F26B1D"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  )
}
