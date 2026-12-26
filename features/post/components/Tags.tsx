import type { PostIndex } from 'features/notion/types'

type Tag = PostIndex['tags'][number]
export function Tags({ tags }: { tags: Tag[] }) {
  return (
    <div>
      {tags.map(t => (
        <Tag key={t.id} tag={t} />
      ))}
    </div>
  )
}

function Tag({ tag }: { tag: Tag }) {
  return <span>{tag.name}</span>
}
