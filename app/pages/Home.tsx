import { About } from 'features/about/About'
import type { PostIndex } from 'features/notion/types'
import { PostListView } from 'features/postList'
import { Document, type Assets } from '../Document'

export function Home({ assets, posts }: { assets: Assets; posts: PostIndex[] }) {
  return (
    <Document assets={assets}>
      <About />
      <PostListView posts={posts} />
    </Document>
  )
}
