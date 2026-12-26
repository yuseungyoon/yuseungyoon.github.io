import type { PostIndex } from 'features/notion/types'
import { PostInfo } from '../components/PostInfo'
import { PostTitle } from '../components/PostTitle'

export function Top({ meta }: { meta: PostIndex }) {
  const title = meta.title
  return (
    <div>
      <PostTitle title={title} />
      <PostInfo meta={meta} />
    </div>
  )
}
