import type { PostIndex } from 'features/notion/types'

export function PostInfo({ meta }: { meta: PostIndex }) {
  return (
    <div>
      <span>{meta.date}</span>
    </div>
  )
}
