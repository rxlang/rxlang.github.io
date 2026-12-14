<script setup>
import { ref, computed, onMounted, watch, nextTick } from 'vue'
import MarkdownIt from 'markdown-it'
import hljs from 'highlight.js/lib/core'
import bash from 'highlight.js/lib/languages/bash'
import json from 'highlight.js/lib/languages/json'
import cpp from 'highlight.js/lib/languages/cpp'
import python from 'highlight.js/lib/languages/python'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'

hljs.registerLanguage('bash', bash)
hljs.registerLanguage('json', json)
hljs.registerLanguage('cpp', cpp)
hljs.registerLanguage('python', python)

const md = new MarkdownIt({
  html: true, linkify: true, typographer: false,
  highlight(str, lang) {
    const resolved = (lang === 'x' || lang === 'xlang') ? 'python' : lang
    if (resolved && hljs.getLanguage(resolved)) {
      try { return hljs.highlight(str, { language: resolved }).value } catch (_) {}
    }
    return md.utils.escapeHtml(str)
  },
})

// 协议文档构建期内联
import protocolRaw from './content/registry/PROTOCOL.md?raw'

const REGISTRY = 'https://registry.rtcnnavext.de5.net'
const API = 'https://api.rtcnnavext.de5.net'
const GITHUB = 'https://github.com/rxlang/x-lang'

const rendered = computed(() => md.render(protocolRaw))
// 从 markdown 抽取 h2 作为目录
const toc = computed(() => {
  const out = []
  const re = /^##\s+(.+)$/gm
  let m
  while ((m = re.exec(protocolRaw))) {
    const title = m[1].trim()
    const id = 'sec-' + out.length
    out.push({ title, id })
  }
  return out
})
const active = ref('')
function scrollTo(id) {
  const el = document.getElementById(id)
  if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); active.value = id }
}
onMounted(() => {
  const obs = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) active.value = e.target.id
  }, { rootMargin: '-80px 0px -70% 0px' })
  document.querySelectorAll('.md-body h2').forEach((el, i) => { el.id = 'sec-' + i; obs.observe(el) })
})
watch(rendered, () => nextTick(() => {
  document.querySelectorAll('.md-body h2').forEach((el, i) => { el.id = 'sec-' + i })
}))
</script>

<template>
  <SiteHeader active="registry" />

  <!-- 文档头 -->
  <header class="doc-hero">
    <div class="wrap">
      <a :href="REGISTRY" target="_blank" rel="noopener" class="badge">
        <span class="dot"></span> registry 协议 1.0 <i class="bx bx-chevron-right"></i>
      </a>
      <h1>xen Registry 协议</h1>
      <p>包元信息契约、鉴权、发布流程与 CLI 子命令的权威参考。客户端与服务端按此实现即可互操作。</p>
      <div class="quick">
        <a :href="REGISTRY" target="_blank" rel="noopener" class="btn-primary"><i class="bx bx-layout-dashboard"></i> 打开 Registry</a>
        <a :href="API + '/v1/meta'" target="_blank" rel="noopener" class="btn-secondary"><i class="bx bx-plug"></i> 查看 API meta</a>
        <a :href="GITHUB" target="_blank" rel="noopener" class="btn-secondary"><i class="bx bx-github"></i> 源码</a>
      </div>
    </div>
  </header>

  <div class="wrap doc-layout">
    <!-- 侧栏目录 -->
    <aside class="toc">
      <div class="toc-title">本页目录</div>
      <nav>
        <button v-for="t in toc" :key="t.id" @click="scrollTo(t.id)"
          :class="active === t.id ? 'active' : ''">{{ t.title }}</button>
      </nav>
      <div class="toc-foot">
        <a :href="GITHUB + '/blob/master/docs/REGISTRY_PROTOCOL.md'" target="_blank" rel="noopener">
          <i class="bx bx-edit"></i> 在 GitHub 编辑
        </a>
      </div>
    </aside>

    <!-- 正文 -->
    <main class="doc-main">
      <article class="md-body" v-html="rendered"></article>
      <div class="doc-bottom">
        <a :href="REGISTRY" target="_blank" rel="noopener"><i class="bx bx-package"></i> 前往 registry 浏览与发布</a>
        <a href="/docs/"><i class="bx bx-book-open"></i> x-lang 语言文档</a>
      </div>
    </main>
  </div>

  <SiteFooter />
</template>

<style scoped>
.doc-hero {
  padding: 4rem 0 3rem; border-bottom: 1px solid var(--borderColor-default);
  background: radial-gradient(60% 120% at 80% 0%, var(--bgColor-accent-muted), transparent 60%);
}
.badge {
  display: inline-flex; align-items: center; gap: .5rem; padding: .3rem .8rem;
  border-radius: 999px; font-size: .78rem; font-weight: 600; text-decoration: none;
  color: var(--fgColor-link); background: var(--bgColor-accent-muted);
  border: 1px solid var(--borderColor-accent-muted);
}
.badge:hover { text-decoration: none; filter: brightness(1.1); }
.badge .dot { width: .45rem; height: .45rem; border-radius: 50%; background: var(--fgColor-success); }
.doc-hero h1 { font-size: clamp(2.2rem, 5vw, 3.4rem); font-weight: 800; letter-spacing: -.03em; margin: 1.2rem 0 .8rem; }
.doc-hero p { color: var(--fgColor-muted); font-size: 1.02rem; max-width: 38rem; line-height: 1.7; }
.quick { display: flex; flex-wrap: wrap; gap: .7rem; margin-top: 1.8rem; }

.doc-layout { display: grid; grid-template-columns: 1fr; gap: 2rem; padding-top: 2.5rem; }
@media (min-width: 960px) { .doc-layout { grid-template-columns: 240px 1fr; } }
.toc { display: none; }
@media (min-width: 960px) {
  .toc {
    display: block; position: sticky; top: 5rem; align-self: start;
    max-height: calc(100vh - 7rem); overflow-y: auto; padding-right: 1rem;
  }
}
.toc-title { font-size: .72rem; font-weight: 700; text-transform: uppercase; letter-spacing: .06em; color: var(--fgColor-muted); margin-bottom: .75rem; }
.toc nav { display: flex; flex-direction: column; gap: .15rem; }
.toc button {
  display: block; width: 100%; text-align: left; padding: .4rem .6rem; border-radius: 6px;
  font-size: .82rem; color: var(--fgColor-muted); background: none; border: 0; cursor: pointer;
  transition: background .15s, color .15s;
}
.toc button:hover { color: var(--fgColor-default); background: var(--bgColor-muted); }
.toc button.active { color: var(--fgColor-link); font-weight: 600; background: var(--bgColor-accent-muted); }
.toc-foot { margin-top: 1.25rem; padding-top: 1rem; border-top: 1px solid var(--borderColor-default); }
.toc-foot a { display: inline-flex; align-items: center; gap: .4rem; font-size: .8rem; color: var(--fgColor-link); }

.doc-main { min-width: 0; padding-bottom: 4rem; }
.doc-bottom { display: flex; flex-wrap: wrap; gap: 1rem; margin-top: 3rem; padding-top: 1.5rem; border-top: 1px solid var(--borderColor-default); }
.doc-bottom a { display: inline-flex; align-items: center; gap: .4rem; font-size: .9rem; color: var(--fgColor-link); font-weight: 600; }
</style>
