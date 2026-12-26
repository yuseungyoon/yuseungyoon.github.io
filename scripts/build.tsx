import { cp, mkdir, rm } from 'node:fs/promises'
import path from 'node:path'
import { $ } from 'bun'
import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import type { Assets } from '../app/Document'
import { renderFeed } from '../app/feed'
import { renderManifest } from '../app/manifest'
import { Home } from '../app/pages/Home'
import { NotFound } from '../app/pages/NotFound'
import { Post } from '../app/pages/Post'
import { renderSitemap } from '../app/sitemap'
import { getPostPath } from '../features/notion/getPostPath'
import { SNAPSHOT_PATH } from '../features/notion/remote/snapshotPath'
import type { NotionSnapshot } from '../features/notion/types'

const DIST = path.join(process.cwd(), 'dist')

async function bundle(...entrypoints: string[]) {
  const { outputs } = await Bun.build({ entrypoints, target: 'browser', minify: true })
  return (await Promise.all(outputs.map(output => output.text()))).join('')
}

export async function build() {
  const { index, posts }: NotionSnapshot = await Bun.file(SNAPSHOT_PATH).json()
  const [css, js, searchJs] = await Promise.all([
    $`bunx @tailwindcss/cli -i styles/global.css --minify`.quiet().text(),
    bundle('./client/main.ts'),
    bundle('./client/search.ts'),
  ])
  const assets: Assets = { css, js }

  await rm(DIST, { recursive: true, force: true })
  await mkdir(DIST)
  await cp('public', DIST, { recursive: true })

  const write = (file: string, content: string) => Bun.write(path.join(DIST, file), content)
  const page = (element: ReactElement) => `<!DOCTYPE html>${renderToStaticMarkup(element)}`

  await Promise.all([
    write('index.html', page(<Home assets={{ css, js: searchJs }} posts={index} />)),
    write('404.html', page(<NotFound assets={assets} />)),
    ...index.map(post => write(`${decodeURIComponent(getPostPath(post))}.html`, page(<Post assets={assets} post={posts[post.slug]} />))),
    write('feed.xml', renderFeed(index)),
    write('sitemap.xml', renderSitemap(index)),
    write('manifest.webmanifest', renderManifest()),
  ])
  console.log(`Built ${index.length + 2} pages in ${Math.round(performance.now())}ms`)
}

if (import.meta.main) await build()
