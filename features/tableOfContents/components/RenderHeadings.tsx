import type { TableOfContentBlock } from '../util/processHeadings'
import { HeadingItem } from './HeadingItem'

export function RenderHeadings({ headings }: { headings: TableOfContentBlock[] }) {
  return (
    <ul>
      {headings.map(h => (
        <HeadingItem key={h.id} heading={h} />
      ))}
    </ul>
  )
}
