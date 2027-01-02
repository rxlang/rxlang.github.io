import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'
import { markdownHighlightPlugin } from './plugins/md-highlight.js'

const root = fileURLToPath(new URL('.', import.meta.url))

// 多页应用：首页 /、文档 /docs、常见问题 /fqa、registry 协议文档 /registry
// 构建后 dist 目录结构天然对应 GitHub Pages 的子路径，无需 SPA 404 技巧。
export default defineConfig({
  base: '/',
  plugins: [vue(), markdownHighlightPlugin()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        home: `${root}index.html`,
        docs: `${root}docs/index.html`,
        fqa: `${root}fqa/index.html`,
        registry: `${root}registry/index.html`,
      },
    },
  },
})
