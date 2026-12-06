import { defineConfig, type Plugin } from 'vite'
import { resolve } from 'node:path'
import { projectSlugs, resolvePage } from './src/lib/pages'
import { esc } from './src/lib/loc'

const ROOT = import.meta.dirname

/** Cloudflare Web Analytics：手动模式的 beacon，仅构建期注入。 */
const BEACON_SRC = 'https://static.cloudflareinsights.com/beacon.min.js'
const TRACKED_HOST = 'app.jove-rina.top'

function beaconSnippet(token: string): string {
  // JSON.stringify 两次：外层是内联脚本里的 JS 字符串字面量，内容才是 data-cf-beacon 需要的 JSON。
  const payload = JSON.stringify(JSON.stringify({ token }))
  return `<script>
(function () {
  if (location.hostname !== '${TRACKED_HOST}') return
  var beacon = document.createElement('script')
  beacon.defer = true
  beacon.src = '${BEACON_SRC}'
  beacon.setAttribute('data-cf-beacon', ${payload})
  document.body.appendChild(beacon)
})()
</script>`
}

function analyticsPlugin(): Plugin {
  const token = (process.env.CF_BEACON_TOKEN ?? '').trim()
  return {
    name: 'jove-rina-analytics',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        if (!token) return html
        return html.replace('</body>', `${beaconSnippet(token)}\n</body>`)
      },
    },
  }
}

function pagePlugin(): Plugin {
  return {
    name: 'jove-rina-pages',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const relative = ctx.filename.replace(ROOT + '/', '')
        const page = resolvePage(relative)
        if (!page) return html
        return html
          .replaceAll('<!--TITLE-->', esc(page.title))
          .replaceAll('<!--DESC-->', esc(page.description))
          .replace('<!--APP-->', page.markup ?? '')
      },
    },
  }
}

export default defineConfig({
  plugins: [pagePlugin(), analyticsPlugin()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        home: resolve(ROOT, 'index.html'),
        ...Object.fromEntries(projectSlugs.map((slug) => [slug, resolve(ROOT, `projects/${slug}/index.html`)])),
      },
    },
  },
})
