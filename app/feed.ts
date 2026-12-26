import siteMeta from 'assets/meta'
import { getPostPath } from 'features/notion/getPostPath'
import type { PostIndex } from 'features/notion/types'
import RSS from 'rss'
import { SITE_URL } from 'static/site'

export function renderFeed(posts: PostIndex[]) {
  const feed = new RSS({
    title: siteMeta.title,
    description: siteMeta.description,
    site_url: SITE_URL,
    feed_url: `${SITE_URL}/feed.xml`,
    copyright: siteMeta.author,
    language: 'ko',
  })

  for (const post of posts) {
    feed.item({
      title: post.title,
      description: post.summary,
      url: `${SITE_URL}${getPostPath(post)}`,
      date: post.date,
      author: siteMeta.author,
    })
  }

  return feed.xml()
}
