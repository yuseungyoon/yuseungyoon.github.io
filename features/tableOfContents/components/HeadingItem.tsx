import { getHeadingId } from 'features/notion/components/heading/getHeadingId'
import { getPlainText } from 'features/notion/components/richText/getPlainText'
import type { TableOfContentBlock } from '../util/processHeadings'

export function HeadingItem({ heading }: { heading: TableOfContentBlock }) {
  const richText = (() => {
    switch (heading.type) {
      case 'heading_1':
        return heading.heading_1.rich_text
      case 'heading_2':
        return heading.heading_2.rich_text
      case 'heading_3':
        return heading.heading_3.rich_text
      default:
        return []
    }
  })()

  const text = getPlainText(richText)
  const href = `#${getHeadingId(richText)}`

  return (
    <li>
      <a href={href} target="_self">
        <span>{text}</span>
      </a>
      {heading.childrenHeadings.length > 0 && (
        <ul>
          {heading.childrenHeadings.map(child => (
            <HeadingItem key={child.id} heading={child} />
          ))}
        </ul>
      )}
    </li>
  )
}
