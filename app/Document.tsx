import meta from 'assets/meta'
import { Navigation } from 'features/navigation/containers/Navigation'
import type { ReactNode } from 'react'
import { SITE_URL } from 'static/site'

export type Assets = { css: string; js: string }

type Props = {
  assets: Assets
  title?: string
  description?: string
  keywords?: string
  children: ReactNode
}

export function Document({ assets, title = meta.title, description = meta.description, keywords, children }: Props) {
  return (
    <html lang="ko">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{title}</title>
        <meta name="description" content={description} />
        {keywords !== undefined && <meta name="keywords" content={keywords} />}
        <meta name="author" content={meta.author} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={`${SITE_URL}/favicon.svg`} />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="manifest" href="/manifest.webmanifest" />
        <link rel="alternate" href="/feed.xml" title={meta.title} type="application/rss+xml" />
        <style dangerouslySetInnerHTML={{ __html: assets.css }} />
      </head>
      <body className="max-w-screen overflow-x-hidden px-4">
        <Navigation />
        <main className="mx-auto wrap-break-word mb-50">{children}</main>
        <script type="module" dangerouslySetInnerHTML={{ __html: assets.js }} />
      </body>
    </html>
  )
}
