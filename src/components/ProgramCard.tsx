import Link from 'next/link'

import type { Program } from '@/lib/programs'

/**
 * Renders nothing until a program is marked ready.
 * Ready means Dominic has supplied a real offer: name, a public line, and a price or an explicit free flag in `price`.
 */
export function ProgramCard({ program }: { program: Program }) {
  if (!program.ready || !program.name.trim() || !program.line.trim() || !program.price) {
    return null
  }

  return (
    <article className="flex h-full flex-col rounded-xl border border-[var(--color-ink)] bg-white p-6 sm:p-7">
      <h3 className="font-display text-xl font-semibold tracking-tight">{program.name}</h3>
      <p className="font-serif mt-3 flex-auto text-[1.0625rem] leading-relaxed text-neutral-800">{program.line}</p>
      {program.who ? <p className="mt-3 text-sm text-neutral-600">{program.who}</p> : null}
      <p className="mt-4 text-sm font-semibold">{program.price}</p>
      {program.status ? (
        <p className="mt-2 inline-flex w-fit rounded-md bg-[var(--color-band-2)] px-2 py-1 text-xs font-semibold tracking-wide uppercase">
          {program.status}
        </p>
      ) : null}
      <Link
        href={program.href}
        className="mt-6 inline-flex min-h-12 items-center text-sm font-semibold underline decoration-[var(--color-orange)] underline-offset-4"
      >
        See this program
      </Link>
    </article>
  )
}

export function ProgramList({ programs }: { programs: readonly Program[] }) {
  const visible = programs.filter((program) => program.ready && program.price)
  if (visible.length === 0) return null

  return (
    <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {visible.map((program) => (
        <li key={program.id}>
          <ProgramCard program={program} />
        </li>
      ))}
    </ul>
  )
}
