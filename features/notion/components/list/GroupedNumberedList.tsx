import type { NotionComponentProps } from 'features/notion/types'
import { NumberedListItem } from './NumberedListItem'

export function NumberedListWrapper({ block }: NotionComponentProps<'grouped_numbered_list_item'>) {
  return (
    <ol className="my-4 pl-8 [li_&]:my-1">
      {block.grouped_numbered_list_item.children.map(item => (
        <NumberedListItem key={item.id} block={item} />
      ))}
    </ol>
  )
}
