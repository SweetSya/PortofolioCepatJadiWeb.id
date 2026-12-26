import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

function prefixPublicAssets(base) {
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  return {
    name: 'prefix-public-assets',
    renderChunk(code) {
      if (normalizedBase === '/') return null
      if (!code.includes('/images/') && !code.includes('/videos/') && !code.includes('/brochures/')) {
        return null
      }
      return {
        code: code.replace(/(["'])\/(images|videos|brochures)\//g, `$1${normalizedBase}$2/`),
        map: null,
      }
    },
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        if (normalizedBase === '/') return html
        return html.replace(/(["'])\/(images|videos|brochures)\//g, `$1${normalizedBase}$2/`)
      },
    },
  }
}

export default defineConfig(({ command }) => {
  const base = process.env.VITE_BASE_PATH || (command === 'build' ? '/dealer-jaecoo/' : '/')

  return {
    base,
    plugins: [vue(), tailwindcss(), prefixPublicAssets(base)],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  }
})
