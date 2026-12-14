<script setup>
import { ref, computed } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import { featureTabs } from './data/features'

// 特性演示：切换 tab 展示对应语言的演示代码（数据来自 src/data/features.js）
const activeFeature = ref(featureTabs[0].key)
const currentFeature = computed(() => featureTabs.find(f => f.key === activeFeature.value))

const tabs = [
  {
    key: 'install', label: '安装',
    html: `<span class="c"># GitHub（海外 / 有代理）</span>\n<span class="p">curl -fsSL https://raw.githubusercontent.com/rxlang/x-lang/master/x.install.sh | sh</span>\n\n<span class="c"># Gitee 国内镜像（无需代理，自动优先）</span>\n<span class="p">curl -fsSL https://gitee.com/gitrtcn/x-lang/raw/master/x.install.sh | sh</span>`,
  },
  {
    key: 'run', label: '运行',
    html: `<span class="c"># 解释执行（含 JIT）</span>\n<span class="p">xen run hello.x</span>\n\n<span class="c"># 查看 AST / IR 反汇编</span>\n<span class="p">xen ast hello.x --disasm</span>\n\n<span class="c"># 版本与帮助</span>\n<span class="p">xen version &amp;&amp; xen help</span>`,
  },
  {
    key: 'build', label: '打包',
    html: `<span class="c"># 打包为独立可执行（无需 xen）</span>\n<span class="p">xen build hello.x -o hello</span>\n<span class="p">./hello</span>\n\n<span class="c"># 项目整包（含内嵌依赖）</span>\n<span class="p">xen init myapp &amp;&amp; cd myapp</span>\n<span class="p">xen build . -o myapp</span>`,
  },
]
const activeTab = ref('install')

const downloads = [
  { chip: 'x64', name: 'Linux x86-64', note: '动态链接 · 扩展可用', file: 'xen-linux-x86_64.tar.gz' },
  { chip: 'ARM64', name: 'Linux ARM64', note: '静态 glibc', file: 'xen-linux-aarch64.tar.gz' },
  { chip: 'ARMv7', name: 'Linux ARMv7', note: '静态 glibc · 硬浮点', file: 'xen-linux-armv7.tar.gz' },
  { chip: 'x86', name: 'Linux i686', note: '静态链接 · 32 位', file: 'xen-linux-i686.tar.gz' },
  { chip: 'A64', name: 'ARM64 bionic', note: 'Termux / Android', file: 'xen-linux-aarch64-bionic.tar.gz' },
  { chip: 'A32', name: 'ARMv7 bionic', note: 'Termux / Android', file: 'xen-linux-armv7-bionic.tar.gz' },
]
const dlBase = 'https://github.com/rxlang/x-lang/releases/download/v1.0.0'

const ecosystem = [
  { icon: 'bxl-github', title: 'x-lang', desc: '语言核心：编译器、虚拟机与 JIT。', href: 'https://github.com/rxlang/x-lang' },
  { icon: 'bx-package', title: 'Registry', desc: '包注册中心：发布、发现、安装模块，附协议文档。', href: 'https://registry.rtcnnavext.de5.net' },
  { icon: 'bx-book-open', title: '在线文档', href: '/docs/', desc: '27 篇语言与工具文档，站内全文搜索。' },
  { icon: 'bx-code-block', title: 'x-lang-syntax', href: 'https://github.com/rxlang/x-lang-syntax', desc: '编辑器语法高亮：VS Code / TextMate / Sublime。' },
  { icon: 'bx-question-mark', title: '常见问题', href: '/fqa/', desc: '从安装到语言的常见疑问解答。' },
]
</script>

<template>
  <div>
    <SiteHeader active="home" />

    <!-- Hero -->
    <header class="hero">
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <a href="https://github.com/rxlang/x-lang/releases/tag/v1.0.0" class="hero-badge">
            <span class="dot"></span> v1.0.0 现已发布 <i class="bx bx-chevron-right"></i>
          </a>
          <h1>脚本语言，<span class="text-success">原生速度</span></h1>
          <p>
            x-lang 是一门 Python 风格的脚本语言。单个 <code>xen</code> 可执行文件内置编译器、虚拟机与 JIT——无需安装运行时，写完即跑，也能打包成独立程序。
          </p>
          <div class="hero-actions">
            <a href="#download" class="btn-primary"><i class="bx bx-download"></i> 下载 v1.0.0</a>
            <a href="#quickstart" class="btn-secondary"><i class="bx bx-play"></i> 快速开始</a>
          </div>
          <p class="hero-note">开源 · 免费 · 跨平台（Linux / macOS / Windows / Android）</p>
        </div>

        <div class="hero-code">
          <div class="code-bar">
            <span class="dots"><i></i><i></i><i></i></span>
            <span class="code-name">hello.x</span>
          </div>
<pre><code><span class="c"># 写起来像 Python</span>
<span class="k">def</span> <span class="f">fib</span>(n):
    <span class="k">if</span> n &lt; <span class="n">2</span>:
        <span class="k">return</span> n
    <span class="k">return</span> <span class="f">fib</span>(n-<span class="n">1</span>) + <span class="f">fib</span>(n-<span class="n">2</span>)

<span class="b">print</span>(<span class="f">fib</span>(<span class="n">10</span>))   <span class="c"># 55</span>

<span class="c"># 并发只多一个关键字</span>
ch = <span class="b">chan</span>()
<span class="k">go</span> <span class="k">lambda</span>: ch &lt;- <span class="f">fib</span>(<span class="n">20</span>)
<span class="b">print</span>(&lt;-ch)</code></pre>
        </div>
      </div>
    </header>

    <!-- 特性 -->
    <section id="features" class="py-16 border-b border-line">
      <div class="wrap">
        <div class="sec-head">
          <h2>一门语言，应有尽有</h2>
          <p>现代语法、原生速度、完整标准库与工程化工具链 —— 点选查看代码</p>
        </div>

        <div class="feature-demo">
          <!-- 可切换的特性 tab -->
          <div class="feature-tabs" role="tablist">
            <button
              v-for="f in featureTabs" :key="f.key"
              class="feature-tab"
              :class="activeFeature === f.key ? 'is-active' : ''"
              role="tab"
              :aria-selected="activeFeature === f.key"
              @click="activeFeature = f.key"
            >
              <i :class="`bx ${f.icon}`"></i>
              <span>{{ f.title }}</span>
            </button>
          </div>

          <!-- 演示代码窗口 -->
          <div class="feature-code">
            <div class="code-bar">
              <span class="dots"><i></i><i></i><i></i></span>
              <span class="code-name">{{ currentFeature.file }}</span>
              <span class="code-lang">x-lang</span>
            </div>
            <pre><code v-html="currentFeature.code"></code></pre>
            <p class="feature-desc"><i :class="`bx ${currentFeature.icon}`"></i>{{ currentFeature.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 快速开始（标签页代码） -->
    <section id="quickstart" class="py-16 border-y border-line" style="background:var(--bgColor-muted)">
      <div class="wrap">
        <div class="sec-head">
          <h2>三十秒跑起来</h2>
          <p>一条命令安装，多源自动回退与 SHA256 校验</p>
        </div>
        <div class="max-w-3xl mx-auto rounded-xl overflow-hidden shadow-floating"
          style="background:var(--bgColor-default);border:1px solid var(--borderColor-default)">
          <div class="flex" style="background:var(--bgColor-muted);border-bottom:1px solid var(--borderColor-default)">
            <button
              v-for="t in tabs" :key="t.key"
              class="px-5 py-3 text-sm font-semibold transition-colors"
              :class="activeTab === t.key ? 'text-fg' : 'text-muted hover:text-fg'"
              :style="activeTab === t.key ? 'box-shadow:inset 0 -2px 0 var(--bgColor-accent-emphasis)' : ''"
              @click="activeTab = t.key"
            >{{ t.label }}</button>
          </div>
          <div class="p-6 overflow-x-auto font-mono text-[13px] leading-loose whitespace-pre-wrap"
            style="background:var(--bgColor-inset)"
            v-html="tabs.find(t => t.key === activeTab).html"></div>
        </div>
      </div>
    </section>

    <!-- 下载 -->
    <section id="download" class="py-16">
      <div class="wrap">
        <div class="sec-head">
          <h2>预编译下载</h2>
          <p>六平台产物，均带 <code>.sha256</code> 校验 · 当前版本 v1.0.0</p>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <a v-for="d in downloads" :key="d.file" :href="dlBase + d.file"
            class="flex items-center gap-3 p-4 rounded-lg no-underline hover:no-underline transition-colors"
            style="background:var(--bgColor-default);border:1px solid var(--borderColor-default)"
            @mouseenter="$event.currentTarget.style.borderColor='var(--borderColor-success-muted)'"
            @mouseleave="$event.currentTarget.style.borderColor='var(--borderColor-default)'">
            <span class="chip font-mono">{{ d.chip }}</span>
            <span><b class="text-fg text-sm">{{ d.name }}</b><small class="block text-muted text-xs">{{ d.note }}</small></span>
          </a>
        </div>
        <p class="text-center text-muted text-sm mt-6">
          滚动构建见 <a href="https://github.com/rxlang/x-lang/releases/tag/latest">latest release</a>
          · 国内镜像见 <a href="https://gitee.com/gitrtcn/x-lang/releases/tag/latest">Gitee</a>
        </p>
      </div>
    </section>

    <!-- 生态 -->
    <section id="ecosystem" class="py-16 border-t border-line" style="background:var(--bgColor-muted)">
      <div class="wrap">
        <div class="sec-head">
          <h2>生态</h2>
          <p>语言、工具与文档</p>
        </div>
        <div class="grid md:grid-cols-2 gap-4">
          <a v-for="e in ecosystem" :key="e.title" :href="e.href"
            class="block p-6 rounded-xl no-underline hover:no-underline transition-colors"
            style="background:var(--bgColor-default);border:1px solid var(--borderColor-default)">
            <h3 class="font-bold mb-2 flex items-center gap-2 text-fg">
              <i :class="`bx ${e.icon}`" class="text-accent text-xl"></i>{{ e.title }}
            </h3>
            <p class="text-muted text-sm">{{ e.desc }}</p>
          </a>
        </div>
      </div>
    </section>

    <SiteFooter />
  </div>
</template>

<style scoped>
/* Hero —— 参考 nodejs.org：大留白 + 一句标语 + 代码窗口 */
.hero {
  position: relative;
  border-bottom: 1px solid var(--borderColor-default);
  background: radial-gradient(60% 120% at 15% 0%, var(--bgColor-success-muted), transparent 60%);
}
.hero-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  align-items: center;
  padding-top: 5rem;
  padding-bottom: 5rem;
}
@media (min-width: 900px) {
  .hero-grid { grid-template-columns: 1.05fr 1fr; padding-top: 6.5rem; padding-bottom: 6.5rem; }
}
.hero-copy h1 {
  font-size: clamp(2.75rem, 6vw, 4.5rem);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.03em;
  margin: 1.5rem 0 1.25rem;
}
.hero-copy > p:not(.hero-note) {
  color: var(--fgColor-muted);
  font-size: 1.05rem;
  line-height: 1.75;
  max-width: 34rem;
}
.hero-copy code {
  font-size: .9em;
  background: var(--bgColor-muted);
  border: 1px solid var(--borderColor-muted);
  padding: .1em .45em;
  border-radius: 6px;
}
.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: .5rem;
  padding: .35rem .8rem;
  border: 1px solid var(--borderColor-success-muted);
  border-radius: 999px;
  background: var(--bgColor-success-muted);
  color: var(--fgColor-success);
  font-size: .8rem;
  font-weight: 600;
  text-decoration: none;
}
.hero-badge:hover { text-decoration: none; filter: brightness(1.08); }
.hero-badge .dot { width: .45rem; height: .45rem; border-radius: 50%; background: var(--fgColor-success); }
.hero-actions { display: flex; flex-wrap: wrap; gap: .75rem; margin-top: 2rem; }
.hero-note { color: var(--fgColor-muted); font-size: .8rem; margin-top: 1.5rem; }

/* 代码窗口：固定深色，配色稳定 */
.hero-code {
  border-radius: 12px;
  overflow: hidden;
  background: #0d1117;
  border: 1px solid #30363d;
  box-shadow: var(--shadow-floating);
}
.code-bar {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: .7rem 1rem;
  background: #161b22;
  border-bottom: 1px solid #30363d;
}
.code-bar .dots { display: flex; gap: .4rem; }
.code-bar .dots i { width: .65rem; height: .65rem; border-radius: 50%; background: #484f58; }
.code-bar .dots i:first-child { background: #f85149; }
.code-bar .dots i:nth-child(2) { background: #d29922; }
.code-bar .dots i:nth-child(3) { background: #3fb950; }
.code-bar .code-name { color: #8b949e; font-size: .8rem; font-family: theme('fontFamily.mono'); }
.hero-code pre {
  margin: 0;
  padding: 1.4rem 1.5rem;
  overflow-x: auto;
  font-size: .85rem;
  line-height: 1.8;
  font-family: theme('fontFamily.mono');
  color: #e6edf3;
}
.hero-code .c { color: #8b949e; }
.hero-code .k { color: #ff7b72; }
.hero-code .f { color: #d2a8ff; }
.hero-code .n { color: #79c0ff; }
.hero-code .b { color: #7ee787; }

/* 特性演示区：tab + 代码窗口 */
.feature-demo {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}
@media (min-width: 900px) {
  .feature-demo { grid-template-columns: 220px 1fr; gap: 1.25rem; }
}
.feature-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: .4rem;
}
@media (min-width: 900px) {
  .feature-tabs { flex-direction: column; flex-wrap: nowrap; }
}
.feature-tab {
  display: flex;
  align-items: center;
  gap: .6rem;
  padding: .7rem .9rem;
  border: 1px solid var(--borderColor-default);
  border-radius: 8px;
  background: var(--bgColor-default);
  color: var(--fgColor-muted);
  font-size: .9rem;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
  transition: border-color .15s, background .15s, color .15s;
}
.feature-tab i { font-size: 1.2rem; color: var(--fgColor-accent); }
.feature-tab:hover { border-color: var(--borderColor-accent-muted); color: var(--fgColor-default); }
.feature-tab.is-active {
  border-color: var(--borderColor-success-muted);
  background: var(--bgColor-success-muted);
  color: var(--fgColor-default);
}
.feature-tab.is-active i { color: var(--fgColor-success); }

.feature-code {
  border-radius: 12px;
  overflow: hidden;
  background: #0d1117;
  border: 1px solid #30363d;
  box-shadow: var(--shadow-floating);
  min-height: 340px;
  display: flex;
  flex-direction: column;
}
.feature-code .code-bar {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: .7rem 1rem;
  background: #161b22;
  border-bottom: 1px solid #30363d;
}
.feature-code .code-lang {
  margin-left: auto;
  color: #6e7681;
  font-size: .75rem;
  font-family: theme('fontFamily.mono');
  text-transform: uppercase;
}
.feature-code pre {
  margin: 0;
  padding: 1.4rem 1.5rem;
  overflow-x: auto;
  font-size: .85rem;
  line-height: 1.8;
  font-family: theme('fontFamily.mono');
  color: #e6edf3;
  flex: 1;
}
/* v-html 注入的 token span：scoped 样式无法命中，需用 :deep() */
.feature-code :deep(.c) { color: #8b949e; }
.feature-code :deep(.k) { color: #ff7b72; }
.feature-code :deep(.f) { color: #d2a8ff; }
.feature-code :deep(.n) { color: #79c0ff; }
.feature-code :deep(.s) { color: #a5d6ff; }
.feature-code :deep(.b) { color: #7ee787; }
.feature-code :deep(.t) { color: #ffa657; }
.feature-desc {
  margin: 0;
  padding: .8rem 1.2rem;
  background: #161b22;
  border-top: 1px solid #30363d;
  color: #9198a1;
  font-size: .85rem;
  display: flex;
  align-items: center;
  gap: .5rem;
}
.feature-desc i { color: #7ee787; font-size: 1.1rem; }
</style>
