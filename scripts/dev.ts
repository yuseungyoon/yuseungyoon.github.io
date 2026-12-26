import path from 'node:path'
import { build } from './build'
import '../client/main.ts' with { type: 'file' } //bun --watch
import '../client/search.ts' with { type: 'file' }
import '../styles/global.css' with { type: 'file' }

const RELOAD = `<script>{let up;const s=new EventSource('/__reload');s.onopen=()=>up?location.reload():(up=true)}</script>`

await build()
const server = Bun.serve({
  port: Number(process.env.PORT ?? 3000),
  idleTimeout: 0,
  async fetch(request) {
    const pathname = decodeURIComponent(new URL(request.url).pathname)
    if (pathname === '/__reload') {
      const stream = new ReadableStream({ start: controller => controller.enqueue('retry: 200\n\n') })
      return new Response(stream, { headers: { 'Content-Type': 'text/event-stream' } })
    }

    const file = path.join('dist', pathname === '/' ? 'index.html' : pathname)
    if (path.extname(file) !== '.html' && (await Bun.file(file).exists())) return new Response(Bun.file(file))
    const html = Bun.file(path.extname(file) === '.html' ? file : `${file}.html`)
    const found = await html.exists()
    return new Response((await (found ? html : Bun.file('dist/404.html')).text()) + RELOAD, {
      status: found ? 200 : 404,
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    })
  },
})
console.log(`http://localhost:${server.port}`)
