import { getPostPath } from 'features/notion/getPostPath'
import type { PostIndex } from 'features/notion/types'
import { SITE_URL } from 'static/site'

export function renderSitemap(posts: PostIndex[]) {
  const pages = [
    { path: '/', lastmod: new Date().toISOString() },
    ...posts.map(post => ({ path: getPostPath(post), lastmod: post.last_edited_time })),
  ]
  const urls = pages.map(
    ({ path, lastmod }) => `  <url>
    <loc>${SITE_URL}${path}</loc>
    <lastmod>${lastmod.slice(0, 10)}</lastmod>
    <priority>1</priority>
  </url>`
  )

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`
}
