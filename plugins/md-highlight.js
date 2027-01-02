// 构建期 Markdown 渲染 + Shiki 高亮插件。
// 直接复用 x-lang-syntax 的 TextMate 语法（src/highlight/x-lang.tmLanguage.json，
// 可用 scripts/sync-syntax.sh 同步），运行时零高亮库、零 WASM。
//
// 约定：官网文档中的 ```python / ```x / ```xlang 围栏均为 x-lang 代码，
// 统一用 source.xlang 语法高亮；其余语言使用 Shiki 内建语法。
import fs from 'node:fs'
import path from 'node:path'
import MarkdownIt from 'markdown-it'
import { createHighlighter } from 'shiki'
import { themes, THEME_NAMES } from '../src/highlight/themes.js'

const root = path.resolve(import.meta.dirname, '..')
const docsRoot = path.join(root, 'src/content/docs')
const grammar = JSON.parse(fs.readFileSync(path.join(root, 'src/highlight/x-lang.tmLanguage.json'), 'utf8'))
grammar.name = 'xlang'

const BUNDLED = ['bash', 'json', 'cpp', 'javascript', 'c', 'sql', 'yaml', 'makefile']
const ALIAS = {
  x: 'xlang', xlang: 'xlang', python: 'xlang', py: 'xlang',
  sh: 'bash', shell: 'bash', js: 'javascript', ts: 'javascript',
  yml: 'yaml', mk: 'makefile',
}

let highlighterPromise = null
function getHighlighter() {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({ themes, langs: [grammar, ...BUNDLED] })
  }
  return highlighterPromise
}

function makeMd(docId, highlighter) {
  const md = new MarkdownIt({
    html: true,
    linkify: true,
    typographer: false,
    highlight(str, lang) {
      const info = (lang || '').trim().split(/\s+/)[0].toLowerCase()
      const target = ALIAS[info] || info
      if (!target || target === 'text' || target === 'plaintext') return null
      if (!highlighter.getLoadedLanguages().includes(target)) return null
      return highlighter.codeToHtml(str, {
        lang: target,
        themes: THEME_NAMES,
        defaultColor: false,
      })
    },
  })

  // 与旧运行时逻辑一致：外链新标签打开；相对 .md 链接改写为站内 hash
  md.renderer.rules.link_open = function (tokens, idx) {
    const token = tokens[idx]
    const href = token.attrGet('href') || ''
    if (/^https?:\/\//.test(href)) {
      token.attrSet('target', '_blank')
      token.attrSet('rel', 'noopener noreferrer')
    } else if (href.endsWith('.md')) {
      let target = href.replace(/\.md$/, '').replace(/#.*$/, '')
      if (target && !target.startsWith('/')) {
        const dir = docId.includes('/') ? docId.slice(0, docId.lastIndexOf('/')) : ''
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
      if (fs.existsSync(path.join(docsRoot, target + '.md'))) {
        token.attrSet('href', '#' + target)
      }
    }
    const attrs = (token.attrs || []).map(([k, v]) => ` ${k}="${md.utils.escapeHtml(v)}"`).join('')
    return `<a${attrs}>`
  }
  return md
}

function addAnchors(html) {
  let i = 0
  return html.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_, n, inner) => {
    const id = `sec-${i++}`
    return `<h${n} id="${id}">${inner}<a class="anchor" href="#${id}" aria-label="本小节锚点">#</a></h${n}>`
  })
}

export function markdownHighlightPlugin() {
  return {
    name: 'xlang-markdown-highlight',
    enforce: 'pre',
    async transform(code, id) {
      // 只接管无 query 的 .md 导入；?raw 仍按 Vite 原样返回原始文本
      if (id.includes('?') || !id.endsWith('.md')) return null
      const raw = code
      const docId = path.relative(docsRoot, id).replace(/\\/g, '/').replace(/\.md$/, '')
      const highlighter = await getHighlighter()
      const md = makeMd(docId, highlighter)
      const html = addAnchors(md.render(raw))
      return { code: `export default ${JSON.stringify({ html, raw })}`, map: null }
    },
  }
}
