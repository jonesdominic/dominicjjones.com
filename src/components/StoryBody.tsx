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

export function StoryBody({ body }: { body: string }) {
  const blocks = parseStoryBody(body)

  return (
    <div className="story-body">
      {blocks.map((block, index) => {
        if (block.type === 'epigraph') {
          return (
            <blockquote key={`epigraph-${index}`} className="story-epigraph">
              <p>
                <EpigraphText text={block.text} />
              </p>
            </blockquote>
          )
        }

        if (block.type === 'heading') {
          return (
            <h2 key={`heading-${index}`} className="story-heading">
              {block.text}
            </h2>
          )
        }

        return (
          <p key={`paragraph-${index}`} className="story-paragraph">
            {block.text}
          </p>
        )
      })}
    </div>
  )
}
