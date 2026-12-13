<script setup>
import { ref } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'

const features = [
  { icon: 'bx-code-alt', title: '现代语法', desc: '缩进块、模式匹配、推导式、生成器、闭包、装饰器、上下文管理、del，以及 try/except/finally 异常体系。' },
  { icon: 'bx-shape-square', title: '类型系统', desc: 'class / interface（编译期检查）/ enum、类型注解与泛型、联合与可选类型、运算符重载。' },
  { icon: 'bx-git-branch', title: '并发原语', desc: 'async/await 协程、go goroutine、chan 通道、select 非阻塞收发、defer 与 Lock()。' },
  { icon: 'bx-chip', title: '四平台 JIT', desc: '基于 SLJIT 的函数级热点 JIT，x86-64 / x86-32 / arm64 / arm32 全覆盖；内联缓存、Shape 等优化。' },
  { icon: 'bx-library', title: '满血标准库', desc: '30 个内置模块：满血 JSON、哈希编码、网络解析，以及内嵌 SQLite 的 sql 与注册表 registry。' },
  { icon: 'bx-cog', title: '工程化', desc: '统一 CLI xen：包管理（.xe）、import 2、xen build 单文件打包、C/C++ 扩展 ABI、一键安装与自更新。' },
]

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
const dlBase = 'https://github.com/rxlang/x-lang/releases/download/v1.0.0/'

const ecosystem = [
  { icon: 'bx-code-block', title: 'rxlang/x-lang', desc: '语言实现主仓库：编译器、VM、JIT、标准库、xen CLI 与完整文档。', href: 'https://github.com/rxlang/x-lang' },
  { icon: 'bx-paint', title: 'rxlang/x-lang-syntax', desc: '语法高亮：TextMate（VS Code 等）+ MT 管理器（Android），覆盖全部语法要素。', href: 'https://github.com/rxlang/x-lang-syntax' },
  { icon: 'bx-book-open', title: '文档中心', desc: '按「对外 API / 内部实现」分层：语言参考、标准库、CLI、架构与性能记录。', href: '/docs/' },
  { icon: 'bx-globe', title: 'Gitee 镜像', desc: '国内代码镜像与 release 附件，安装与自更新自动优先走此源。', href: 'https://gitee.com/gitrtcn/x-lang' },
]
</script>

<template>
  <SiteHeader active="home" />

  <header class="border-b border-line">
    <div class="wrap py-16 md:py-20">
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-5"
            style="background:var(--bgColor-success-muted);color:var(--fgColor-success);border:1px solid var(--borderColor-success-muted)">
            <span class="w-1.5 h-1.5 rounded-full" style="background:var(--fgColor-success)"></span>
            v1.0.0 正式发布
          </span>
          <h1 class="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight mb-5">
            一门会<span class="text-success">编译与 JIT</span><br />的脚本语言
          </h1>
          <p class="text-muted text-base md:text-lg max-w-xl mb-7">
            x-lang 是 Python 风格、图灵完备的动态脚本语言。<code>xen</code> 把编译器、虚拟机与 JIT 装进单个可执行文件——开箱即用，无需运行时环境。
          </p>
          <div class="flex flex-wrap gap-3">
            <a href="#quickstart" class="btn-primary">快速开始 <i class="bx bx-right-arrow-alt"></i></a>
            <a href="https://github.com/rxlang/x-lang" class="btn-secondary"><i class="bx bx-star"></i> GitHub</a>
          </div>
        </div>

        <div class="rounded-xl overflow-hidden shadow-floating text-[13px]"
          style="background:var(--bgColor-inset);border:1px solid var(--borderColor-default)">
          <div class="flex items-center gap-1.5 px-4 py-3" style="background:var(--bgColor-muted);border-bottom:1px solid var(--borderColor-default)">
            <i class="w-2.5 h-2.5 rounded-full block" style="background:#ff5f56"></i>
            <i class="w-2.5 h-2.5 rounded-full block" style="background:#ffbd2e"></i>
            <i class="w-2.5 h-2.5 rounded-full block" style="background:#27c93f"></i>
            <span class="ml-auto text-muted text-xs font-mono">hello.x</span>
          </div>
<pre class="p-5 overflow-x-auto leading-relaxed"><span class="hljs-comment"># 递归 + 类型注解 + JIT</span>
<span class="hljs-keyword">def</span> <span class="hljs-title function_">fib</span>(n: <span class="hljs-built_in">int</span>) -&gt; <span class="hljs-built_in">int</span>:
    <span class="hljs-keyword">if</span> n &lt; <span class="hljs-number">2</span>:
        <span class="hljs-keyword">return</span> n
    <span class="hljs-keyword">return</span> <span class="hljs-title function_">fib</span>(n-<span class="hljs-number">1</span>) + <span class="hljs-title function_">fib</span>(n-<span class="hljs-number">2</span>)

<span class="hljs-built_in">print</span>(<span class="hljs-title function_">fib</span>(<span class="hljs-number">10</span>))   <span class="hljs-comment"># 55</span>

<span class="hljs-comment"># 并发：go + chan</span>
ch = <span class="hljs-title function_">chan</span>()
<span class="hljs-keyword">go</span> <span class="hljs-keyword">lambda</span>: <span class="hljs-title function_">ch</span>&lt;-<span class="hljs-title function_">fib</span>(<span class="hljs-number">20</span>)
<span class="hljs-built_in">print</span>(&lt;-<span class="hljs-title function_">ch</span>)</pre>
        </div>
      </div>
    </div>
  </header>

  <section id="features" class="py-16">
    <div class="wrap">
      <div class="sec-head">
        <h2>一门语言，应有尽有</h2>
        <p>从现代语法到高性能执行引擎，再到完整的工程化工具链</p>
      </div>
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div v-for="f in features" :key="f.title" class="card-surface">
          <div class="icon-box"><i :class="`bx ${f.icon}`"></i></div>
          <h3 class="font-bold mb-2">{{ f.title }}</h3>
          <p class="text-muted text-sm leading-relaxed">{{ f.desc }}</p>
        </div>
      </div>
    </div>
  </section>

  <section id="quickstart" class="py-16 border-y border-line" style="background:var(--bgColor-muted)">
    <div class="wrap">
      <div class="sec-head">
        <h2>三十秒跑起来</h2>
        <p>一条命令安装，多源自动回退 + SHA256 校验</p>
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

  <section id="download" class="py-16">
    <div class="wrap">
      <div class="sec-head">
        <h2>预编译下载</h2>
        <p>六平台产物，每个 <code>.tar.gz</code> 均带 <code>.sha256</code> 校验 · 当前版本 v1.0.0</p>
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
        滚动开发构建见 <a href="https://github.com/rxlang/x-lang/releases/tag/latest">latest release</a>
        · 国内镜像见 <a href="https://gitee.com/gitrtcn/x-lang/releases/tag/latest">Gitee</a>
      </p>
    </div>
  </section>

  <section id="ecosystem" class="py-16 border-t border-line" style="background:var(--bgColor-muted)">
    <div class="wrap">
      <div class="sec-head">
        <h2>生态</h2>
        <p>语言、工具与文档，一起构成完整的 x-lang</p>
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
</template>
