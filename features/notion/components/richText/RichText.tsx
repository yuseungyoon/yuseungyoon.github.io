import type { RichTextItemResponse } from '@notionhq/client/build/src/api-endpoints'
import { Annotations } from './RTAnnotations'
import { RTLink } from './RTLink'

export function RichText({ richText }: { richText: RichTextItemResponse }) {
  const href = richText.href

  if (href) {
    return (
      <RTLink href={href}>
        <Annotations richText={richText}>{richText.plain_text}</Annotations>
      </RTLink>
    )
  }

  return <Annotations richText={richText}>{richText.plain_text}</Annotations>
}
