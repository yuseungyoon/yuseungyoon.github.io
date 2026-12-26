import type { RichTextItemResponse } from '@notionhq/client/build/src/api-endpoints'
import type { NotionComponentProps } from 'features/notion/types'
import { hasChildren } from 'features/notion/types'
import { ChildrenBlocks } from '../../containers/ChildrenBlocks'
import { RichText } from '../richText/RichText'

export function Quote({ block }: NotionComponentProps<'quote'>) {
  return (
    <div className="my-6">
      <blockquote className="border-l-[1.5] border-l-green-500 border-base-content/30 pl-4 text-base-content/70">
        {block.quote.rich_text.map((txt: RichTextItemResponse, idx: number) => (
          <RichText key={`${txt.type}${idx}`} richText={txt} />
        ))}
        {hasChildren(block) && <ChildrenBlocks childrenBlocks={block.quote.children} />}
      </blockquote>
    </div>
  )
}
