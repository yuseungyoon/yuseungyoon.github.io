import siteMeta from 'assets/meta'
import { PathContext } from 'features/notion/components/richText/RTLink'
import { RenderNotion } from 'features/notion/containers/_RenderNotion'
import { getPostPath } from 'features/notion/getPostPath'
import type { PostResponse } from 'features/notion/types'
import { Top } from 'features/post/containers/Top'
import { Document, type Assets } from '../Document'

export function Post({ assets, post }: { assets: Assets; post: PostResponse }) {
  return (
    <Document
      assets={assets}
      title={`${post.title} – ${siteMeta.title}`}
      description={post.summary}
      keywords={post.tags.map(tag => tag.name).join(', ')}>
      <Top meta={post} />
      <section className="max-w-180 mt-12">
        <PathContext value={getPostPath(post)}>
          <RenderNotion blocks={post.content} />
        </PathContext>
      </section>
    </Document>
  )
}
