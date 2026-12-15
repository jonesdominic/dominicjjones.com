/**
 * Hand-drawn orange arc swipe under the hero "yes": a gentle upward curve,
 * full in the middle and tapering to fine tips at both ends. The fill is a
 * literal hex because Safari will not read a CSS variable inside an SVG
 * presentation attribute. Keep it in step with --color-orange (#F26B1D).
 *
 * The SVG box is pulled up so the top of the stroke sits about 0.08em below
 * the baseline of "e" and "s". It may pass just under or behind the tail of
 * the "y" descender, but it never covers the body of any letter. Its width is set to the width of "yes"
 * alone (about 76% of "yes?"), so the swipe stays under the word.
 */
export function BrushUnderline({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 16"
      aria-hidden="true"
      className={`pointer-events-none absolute top-[calc(100%-0.17em)] left-0 h-[0.3em] w-[76%] ${className}`}
      preserveAspectRatio="none"
    >
      <path
        d="M1.5 13.4C26 10.6 52 5.6 78 3.4 94 2.1 107 2.6 118.5 4.6 107 6.2 94 6.8 79 8.6 53 11.6 27 14.2 1.5 13.4Z"
        fill="#F26B1D"
      />
    </svg>
  )
}
