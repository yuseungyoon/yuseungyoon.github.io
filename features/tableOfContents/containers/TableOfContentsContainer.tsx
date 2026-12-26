import { RenderHeadings } from '../components/RenderHeadings'
import { processHeadings } from '../util/processHeadings'
import { TraversableBlock } from 'features/notion/types'

export function TableOfContentsContainer({ blocks }: { blocks: TraversableBlock[] }) {
  const headings = processHeadings(blocks)

  return (
    headings.length > 0 && (
      <aside>
        <div>
          <h2>목차</h2>
          <div>
            <RenderHeadings headings={headings} />
          </div>
        </div>
      </aside>
    )
  )
}
