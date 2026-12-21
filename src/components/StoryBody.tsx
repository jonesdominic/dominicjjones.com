type StoryBlock =
  | { type: 'epigraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; text: string }

function parseStoryBody(body: string): StoryBlock[] {
  const chunks = body
    .split(/\n{2,}/)
    .map((chunk) => chunk.trim())
    .filter(Boolean)

  return chunks.map((chunk, index) => {
    if (chunk.startsWith('## ')) {
      return { type: 'heading', text: chunk.replace(/^##\s+/, '') }
    }
    if (index === 0 && chunk.includes('Proverbs 3:5')) {
      return { type: 'epigraph', text: chunk }
    }
    return { type: 'paragraph', text: chunk.replace(/\n/g, ' ') }
  })
}

function EpigraphText({ text }: { text: string }) {
  const marker = 'LORD'
  const at = text.indexOf(marker)
  if (at === -1) return text

  return (
    <>
      {text.slice(0, at)}
      <span className="story-small-caps">Lord</span>
      {text.slice(at + marker.length)}
    </>
  )
}

function StoryBlockView({ block }: { block: StoryBlock }) {
  if (block.type === 'epigraph') {
    return (
      <blockquote className="story-epigraph">
        <p>
          <EpigraphText text={block.text} />
        </p>
      </blockquote>
    )
  }

  if (block.type === 'heading') {
    return <h2 className="story-heading">{block.text}</h2>
  }

  return <p className="story-paragraph">{block.text}</p>
}

export function StoryBody({
  body,
  pullQuote,
}: {
  body: string
  pullQuote?: { match: string; text: string }
}) {
  const blocks = parseStoryBody(body)
  let row = 0
  let placed = false

  return (
    <div className={pullQuote ? 'story-layout' : 'story-body mx-auto max-w-3xl'}>
      {blocks.flatMap((block, index) => {
        row += 1
        const showPull = Boolean(
          pullQuote && !placed && block.type === 'paragraph' && block.text.includes(pullQuote.match),
        )
        if (showPull) placed = true
        const nodes = [<StoryBlockView key={`block-${index}`} block={block} />]
        if (showPull && pullQuote) {
          nodes.push(
            <blockquote
              key="story-pull"
              className="story-pull"
              style={{ ['--pull-row' as string]: String(row) }}
              aria-hidden="true"
            >
              <p>{pullQuote.text}</p>
            </blockquote>,
          )
        }
        return nodes
      })}
    </div>
  )
}
