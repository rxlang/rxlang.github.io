<script setup>
import { ref, computed, watch, onMounted, nextTick } from 'vue'
import MarkdownIt from 'markdown-it'
import hljs from 'highlight.js/lib/core'
import python from 'highlight.js/lib/languages/python'
import bash from 'highlight.js/lib/languages/bash'
import json from 'highlight.js/lib/languages/json'
import cpp from 'highlight.js/lib/languages/cpp'
import javascript from 'highlight.js/lib/languages/javascript'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import AuroraBg from './components/AuroraBg.vue'

// 注册高亮语言（按需，控制体积）
hljs.registerLanguage('python', python)
hljs.registerLanguage('bash', bash)
hljs.registerLanguage('json', json)
hljs.registerLanguage('cpp', cpp)
hljs.registerLanguage('javascript', javascript)

const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: false,
  highlight(str, lang) {
    // x-lang 代码按 python 近似高亮
    const resolved = (lang === 'x' || lang === 'xlang') ? 'python' : lang
    if (resolved && hljs.getLanguage(resolved)) {
      try { return hljs.highlight(str, { language: resolved }).value } catch (_) { /* noop */ }
    }
    return md.utils.escapeHtml(str)
  },
})

// 用 Vite glob 一次性加载全部 markdown（构建期内联，运行时零请求）
const modules = import.meta.glob('./content/docs/**/*.md', { query: '?raw', import: 'default', eager: true })

function pathToId(p) {
  return p.replace('./content/docs/', '').replace(/\.md$/, '')
}
function titleFrom(path, content) {
  const m = content.match(/^#\s+(.+)$/m)
  return m ? m[1].trim() : path.split('/').pop()
}

const docs = Object.entries(modules).map(([path, content]) => {
  const id = pathToId(path)
  return { id, title: titleFrom(id, content), content, path: id.split('/').slice(0, -1).join('/') }
}).sort((a, b) => a.id.localeCompare(b.id))
const byId = Object.fromEntries(docs.map(d => [d.id, d]))

const GROUPS = [
  { label: '开始', ids: ['README'] },
  { label: '总览文档', ids: ['FEATURES', 'ARCHITECTURE', 'PERF'] },
  { label: 'API 接口文档', prefix: 'api/' },
  { label: 'API 实现文档', prefix: 'Achieve/' },
  { label: '贡献者文档', ids: ['CONTRIBUTING'] },
]
function groupDocs(g) {
  return docs.filter(d => (g.ids && g.ids.includes(d.id)) || (g.prefix && d.id.startsWith(g.prefix)))
}
const grouped = GROUPS.map(g => ({ ...g, items: groupDocs(g) })).filter(g => g.items.length)

const currentId = ref('README')
const query = ref('')
const sidebarOpen = ref(false)

// 搜索：按标题 + 正文关键词
const results = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return []
  return docs.filter(d =>
    d.title.toLowerCase().includes(q) || d.id.toLowerCase().includes(q) || d.content.toLowerCase().includes(q)
  ).slice(0, 8)
})

const currentDoc = computed(() => byId[currentId.value] || docs[0])
const renderedHtml = computed(() => {
  const html = md.render(currentDoc.value.content)
  let i = 0
  return html.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_, n, inner) => {
    const id = `sec-${i++}`
    return `<h${n} id="${id}">${inner}<a class="anchor" href="#${id}" aria-label="本小节锚点">#</a></h${n}>`
  })
})

function navigate(id, closeSidebar = true) {
  if (!byId[id]) return
  currentId.value = id
  query.value = ''
  if (closeSidebar) sidebarOpen.value = false
  window.location.hash = id
  window.scrollTo({ top: 0 })
}

// 内部 .md 链接改为站内 hash 跳转；外链新标签打开
// 手动拼 <a> 标签，避免依赖 markdown-it 的 self.renderToken 上下文
md.renderer.rules.link_open = function (tokens, idx) {
  const token = tokens[idx]
  const href = token.attrGet('href') || ''
  if (/^https?:\/\//.test(href)) {
    token.attrSet('target', '_blank')
    token.attrSet('rel', 'noopener noreferrer')
  } else if (href.endsWith('.md')) {
    // 相对当前文档目录解析目标 id
    let target = href.replace(/\.md$/, '').replace(/#.*$/, '')
    if (target && !target.startsWith('/')) {
      const dir = currentDoc.value.id.includes('/') ? currentDoc.value.id.slice(0, currentDoc.value.id.lastIndexOf('/')) : ''
      const parts = (dir ? dir + '/' + target : target).split('/')
      const stack = []
      for (const seg of parts) {
        if (!seg || seg === '.') continue
        if (seg === '..') stack.pop()
        else stack.push(seg)
      }
      target = stack.join('/')
    } else {
      target = target.replace(/^\//, '')
    }
    if (byId[target]) token.attrSet('href', '#' + target)
  }
  const attrs = (token.attrs || []).map(([k, v]) => ` ${k}="${md.utils.escapeHtml(v)}"`).join('')
  return `<a${attrs}>`
}

function syncHash() {
  const id = decodeURIComponent(window.location.hash.replace(/^#/, ''))
  if (byId[id] && id !== currentId.value) currentId.value = id
}

onMounted(() => {
  syncHash()
  window.addEventListener('hashchange', syncHash)
})
watch(currentId, () => nextTick(() => {
  // 给无 id 的标题补 id，供目录锚点使用
  document.querySelectorAll('.md-body h2, .md-body h3').forEach((el, i) => {
    if (!el.id) el.id = 'sec-' + i
  })
}))
</script>

<template>
  <AuroraBg />
  <SiteHeader active="docs" />

  <div class="wrap flex gap-8 py-8 items-start">
    <!-- 桌面侧边栏 -->
    <aside class="hidden lg:block w-64 shrink-0 sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-2 doc-aside">
      <div class="mb-5 relative">
        <i class="bx bx-search absolute left-3.5 top-3 text-muted"></i>
        <input v-model="query" type="text" placeholder="搜文档，比如 JIT / socket…"
          class="w-full pl-10 pr-3 py-2.5 rounded-xl text-sm bg-surface text-fg outline-none border border-line focus:border-purple-400 transition-colors" />
        <div v-if="results.length" class="absolute z-30 left-0 right-0 top-full mt-2 rounded-xl overflow-y-auto shadow-floating doc-pop"
          style="max-height:min(420px,60vh)">
          <button v-for="r in results" :key="r.id" @click="navigate(r.id)"
            class="block w-full text-left px-3.5 py-2.5 text-sm hover:bg-accent-muted text-fg bg-transparent border-0 cursor-pointer border-b border-line">
            <span class="block font-semibold">{{ r.title }}</span>
            <span class="block text-muted text-xs font-mono mt-0.5">{{ r.id }}</span>
          </button>
        </div>
      </div>

      <nav class="text-sm space-y-5">
        <div v-for="g in grouped" :key="g.label">
          <div class="text-muted text-[11px] font-mono font-bold uppercase tracking-widest mb-2 px-2">{{ g.label }}</div>
          <button v-for="d in g.items" :key="d.id" @click="navigate(d.id)"
            class="block w-full text-left px-3 py-1.5 rounded-lg transition-all bg-transparent border-0 cursor-pointer"
            :class="currentId === d.id ? 'text-link font-bold bg-accent-muted' : 'text-muted hover:text-fg hover:bg-white/5'">
            {{ d.title }}
          </button>
        </div>
      </nav>
    </aside>

    <!-- 正文 -->
    <main class="flex-1 min-w-0 pb-16">
      <div class="flex items-center gap-3 mb-4 lg:hidden">
        <button @click="sidebarOpen = !sidebarOpen" class="btn-secondary !py-2 !px-3.5 text-xs">
          <i class="bx bx-list-ul"></i> 目录 / 搜索
        </button>
        <span class="text-muted text-xs truncate">{{ currentDoc.title }}</span>
      </div>

      <div v-if="sidebarOpen" class="lg:hidden mb-5 p-4 rounded-2xl card-surface !p-4">
        <div class="relative mb-3">
          <i class="bx bx-search absolute left-3 top-2.5 text-muted"></i>
          <input v-model="query" type="text" placeholder="搜索文档…"
            class="w-full pl-9 pr-3 py-2 rounded-lg text-sm bg-inset text-fg outline-none border border-line" />
        </div>
        <div v-if="query.trim()" class="max-h-72 overflow-y-auto">
          <div class="text-muted text-xs font-mono uppercase mb-2 px-1">匹配 {{ results.length }} 篇</div>
          <button v-for="r in results" :key="r.id" @click="navigate(r.id)"
            class="block w-full text-left px-2 py-2 rounded-md text-sm text-fg bg-transparent border-0 cursor-pointer">
            <span class="block font-semibold">{{ r.title }}</span>
            <span class="block text-muted text-xs font-mono">{{ r.id }}</span>
          </button>
          <p v-if="!results.length" class="text-muted text-sm px-2 py-3">没搜到，换个词试试？</p>
        </div>
        <div v-else class="max-h-72 overflow-y-auto">
          <div v-for="g in grouped" :key="g.label" class="mb-3">
            <div class="text-muted text-[11px] font-mono font-bold uppercase mb-1">{{ g.label }}</div>
            <button v-for="d in g.items" :key="d.id" @click="navigate(d.id)"
              class="block w-full text-left px-2 py-1 text-sm bg-transparent border-0 cursor-pointer"
              :class="currentId === d.id ? 'text-link font-bold' : 'text-muted'">{{ d.title }}</button>
          </div>
        </div>
      </div>

      <div class="flex items-center justify-between text-xs text-muted mb-3 font-mono px-1">
        <span>docs/{{ currentDoc.id }}.md</span>
        <span class="hidden sm:inline">x-lang docs · MIT</span>
      </div>
      <article class="md-body card-surface !p-5 sm:!p-8 md:!p-10" v-html="renderedHtml"></article>

      <div class="mt-6 flex flex-wrap gap-3 text-xs">
        <a href="https://github.com/rxlang/x-lang/tree/master/docs" target="_blank" rel="noopener" class="btn-secondary !py-2 !px-3.5">
          <i class="bx bx-edit"></i> 文档写错了？去改
        </a>
        <a href="/fqa/" class="btn-secondary !py-2 !px-3.5"><i class="bx bx-help-circle"></i> 问题与边界</a>
      </div>
    </main>
  </div>

  <SiteFooter />
</template>

<style scoped>
.doc-pop { background: var(--glass-strong); border: 1px solid var(--borderColor-default); backdrop-filter: blur(20px); }
.doc-aside::-webkit-scrollbar { width: 5px; }
</style>
