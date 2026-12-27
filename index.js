import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

export const inject = ['webServer']

/**
 * Host half of dsh-milky-way.
 *
 * The immersive 3D app is a single self-contained HTML file. The Host only
 * serves that file to same-origin clients; all rendering and data stay in
 * the browser and no external network requests are needed.
 */
export function apply(ctx) {
  const here = dirname(fileURLToPath(import.meta.url))
  const appFile = join(here, 'app', 'milky-way.htm')
  let cached
  const readApp = () => {
    if (!cached) cached = readFileSync(appFile)
    return cached
  }

  const handler = (req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { Allow: 'GET, HEAD', 'Content-Type': 'text/plain; charset=utf-8' })
      res.end('Method Not Allowed')
      return
    }
    try {
      const body = readApp()
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Length': body.length,
        'Cache-Control': 'no-cache',
        'X-Content-Type-Options': 'nosniff',
      })
      res.end(req.method === 'HEAD' ? undefined : body)
    } catch (error) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' })
      res.end(`dsh-milky-way: cannot read bundled app: ${error?.message || error}`)
    }
  }

  ctx.effect(() => {
    const disposePage = ctx.webServer.register({
      kind: 'exact',
      path: '/dsh-milky-way/app.html',
      auth: 'anonymous',
      handler,
    })
    const disposeRoot = ctx.webServer.register({
      kind: 'exact',
      path: '/dsh-milky-way/',
      auth: 'anonymous',
      handler,
    })
    return () => {
      disposePage()
      disposeRoot()
    }
  })
}
