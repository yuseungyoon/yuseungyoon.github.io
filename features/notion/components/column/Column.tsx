import { hasChildren, type NotionComponentProps } from 'features/notion/types'
import { ChildrenBlocks } from '../../containers/ChildrenBlocks'

export function Column({ block }: NotionComponentProps<'column'>) {
  if (!hasChildren(block)) return null

  return (
    <div>
      <ChildrenBlocks childrenBlocks={block.column.children} />
    </div>
  )
}
