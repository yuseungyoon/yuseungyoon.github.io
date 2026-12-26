import { getPostPath } from 'features/notion/getPostPath'
import type { PostIndex } from 'features/notion/types'

interface PostListViewProps {
  posts: PostIndex[]
}

export function PostListView({ posts }: PostListViewProps) {
  return (
    <ul className="list-none">
      {posts.map(p => (
        <PostListView.Row key={p.id} meta={p} />
      ))}
    </ul>
  )
}

PostListView.Row = ({ meta }: { meta: PostIndex }) => {
  return (
    <li data-search={[meta.title, meta.summary, ...meta.tags.map(t => t.name)].join('\n').toLowerCase()}>
      <a href={getPostPath(meta)}>
        <span>{`${meta.title}`}</span> <span>{meta.date.split('-')[0]}</span>
      </a>
    </li>
  )
}
