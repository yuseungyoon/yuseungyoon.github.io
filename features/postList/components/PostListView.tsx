import type { PostIndex } from 'features/notion/types'
import { Link } from '@tanstack/react-router'

interface PostListViewProps {
  posts: PostIndex[]
}

export function PostListView({ posts }: PostListViewProps) {
  return (
    <ul>
      {posts.map(p => (
        <PostListView.Row key={p.id} meta={p} />
      ))}
    </ul>
  )
}

PostListView.Row = ({ meta }: { meta: PostIndex }) => {
  const year = meta.date.slice(0, 4)
  return (
    <li>
      <Link to="/$year/$slug" params={{ year, slug: meta.slug }}>
        <span>{`${meta.title}`}</span> <span>{meta.date.split('-')[0]}</span>
      </Link>
    </li>
  )
}
