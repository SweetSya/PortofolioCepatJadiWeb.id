import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

function prefixPublicAssets(base) {
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  return {
    name: 'prefix-public-assets',
    enforce: 'pre',
    transform(code, id) {
      if (normalizedBase === '/') return null
      if (!id.includes('/src/') || !/\.(vue|js|ts|css)(\?.*)?$/.test(id)) return null
      if (!code.includes('/images/') && !code.includes('/videos/') && !code.includes('/brochures/')) {
        return null
      }
      return code.replace(/(["'])\/(images|videos|brochures)\//g, `$1${normalizedBase}$2/`)
    },
    transformIndexHtml(html) {
      if (normalizedBase === '/') return html
      return html.replace(/(["'])\/(images|videos|brochures)\//g, `$1${normalizedBase}$2/`)
    },
  }
}

export default defineConfig(({ command }) => {
  const base = process.env.VITE_BASE_PATH || (command === 'build' ? '/dealer-jaecoo/' : '/')

  return {
    base,
    plugins: [prefixPublicAssets(base), vue(), tailwindcss()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  }
})
