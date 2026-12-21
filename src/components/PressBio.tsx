import { CopyBioButton } from '@/components/CopyBioButton'
import { bookTitle, pressBioText } from '@/lib/press-kit'

function BioText({ text }: { text: string }) {
  const parts = text.split(bookTitle)
  return parts.map((part, index) => (
    <span key={`${index}-${part.slice(0, 12)}`}>
      {part}
      {index < parts.length - 1 ? <em>{bookTitle}</em> : null}
    </span>
  ))
}

export function PressBio({
  id,
  label,
  paragraphs,
}: {
  id: string
  label: string
  paragraphs: readonly string[]
}) {
  return (
    <section id={id} className="scroll-mt-28">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6">
        <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{label}</h2>
        <CopyBioButton text={pressBioText(paragraphs)} label={label} />
      </div>
      {paragraphs.map((paragraph) => (
        <p
          key={paragraph.slice(0, 40)}
          className="font-serif mt-4 text-[1.0625rem] leading-[1.65] sm:text-[1.1875rem]"
        >
          <BioText text={paragraph} />
        </p>
      ))}
    </section>
  )
}
