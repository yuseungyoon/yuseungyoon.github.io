import { hasChildren, type NotionComponentProps } from 'features/notion/types'
import { ChildrenBlocks } from '../../containers/ChildrenBlocks'

export function ColumnList({ block }: NotionComponentProps<'column_list'>) {
  if (!hasChildren(block)) return null

  return (
    <div>
      <ChildrenBlocks childrenBlocks={block.column_list.children} />
    </div>
  )
}
