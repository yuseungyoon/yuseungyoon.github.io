import type { PostIndex } from 'features/notion/types'
import { PostTitle } from '../components/PostTitle'

export function Top({ meta }: { meta: PostIndex }) {
  const title = meta.title
  return (
    <div className="mt-4">
      <PostTitle title={title} />
    </div>
  )
}
