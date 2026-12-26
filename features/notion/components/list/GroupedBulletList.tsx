import type { NotionComponentProps } from 'features/notion/types'
import { BulletedListItem } from './BulletedListItem'

export function BulletedListWrapper({ block }: NotionComponentProps<'grouped_bulleted_list_item'>) {
  return (
    <ul className="my-4 pl-4 [li_&]:my-1">
      {block.grouped_bulleted_list_item.children.map(item => (
        <BulletedListItem key={item.id} block={item} />
      ))}
    </ul>
  )
}
