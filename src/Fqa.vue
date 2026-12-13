<script setup>
import { ref, computed } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'

const categories = [
  {
    key: 'start', icon: 'bx-rocket', label: '入门与安装',
    items: [
      {
        q: 'x-lang 是什么？和 Python 是什么关系？',
        a: `x-lang 是一门 Python 风格、图灵完备的动态脚本语言。它借鉴 Python 的缩进块与直观语法，但实现完全不同：<code>xen</code> 是编译器、虚拟机与 JIT 一体化实现，把整套运行时装进单个可执行文件。它保留 Python 别名与 <code>__builtins__</code> 反射接口以降低迁移成本，但不依赖 CPython，也不兼容其庞大的第三方生态。`,
      },
      {
        q: '如何安装？需要预先装运行时吗？',
        a: `不需要。一条命令即可，脚本会自动识别平台、多源回退并校验 SHA256：
<pre><code>curl -fsSL https://raw.githubusercontent.com/rxlang/x-lang/master/x.install.sh | sh
# 国内镜像（无需代理）
curl -fsSL https://gitee.com/gitrtcn/x-lang/raw/master/x.install.sh | sh</code></pre>
安装后 <code>xen</code> 位于 <code>~/.x/bin</code>（可用 <code>X_HOME</code> 覆盖）。`,
      },
      {
        q: '如何更新到最新版本？',
        a: `运行 <code>xen update</code> 即可。它会从 Gitee release → 镜像前缀 → GitHub 依次尝试下载并校验哈希。滚动开发构建见 <a href="https://github.com/rxlang/x-lang/releases/tag/latest" target="_blank" rel="noopener">latest release</a>；稳定版见 <a href="https://github.com/rxlang/x-lang/releases/tag/v1.0.0" target="_blank" rel="noopener">v1.0.0</a>。`,
      },
      {
        q: '支持哪些操作系统和架构？',
        a: `提供六平台预编译产物：Linux x86-64、ARM64、ARMv7、i686（32 位），以及面向 Termux / Android 的 ARM64-bionic 与 ARMv7-bionic 版本。JIT 基于 SLJIT，覆盖 x86-64 / x86-32 / arm64 / arm32 四种架构。`,
      },
    ],
  },
  {
    key: 'lang', icon: 'bx-code-alt', label: '语言特性',
    items: [
      {
        q: 'x-lang 支持静态类型吗？',
        a: `x-lang 是动态语言，但提供渐进式的类型能力：<code>class</code> / <code>interface</code>（编译期检查）/ <code>enum</code>、类型注解、泛型、联合与可选类型，以及运算符重载。类型注解既服务于可读性，也参与编译期接口校验。详见 <a href="/docs/#api/LANGUAGE">语言参考</a>。`,
      },
      {
        q: '支持哪些并发模型？',
        a: `同时提供协程与轻量级线程两种风格：<code>async/await</code> 协程、<code>go</code> 启动 goroutine、<code>chan</code> 通道、<code>select</code> 非阻塞收发，以及 <code>defer</code> 与 <code>Lock()</code>。运行时为这些原语提供了专门的调度与同步支撑。`,
      },
      {
        q: '有 try/except 异常处理吗？',
        a: `有。完整的 <code>try/except/finally</code> 异常体系，VM 内建异常传播与回溯（traceback），JIT 路径也保留了异常通道，保证解释执行与 JIT 执行行为一致。`,
      },
      {
        q: '标准库里都有什么？',
        a: `共 30 个内置模块，涵盖 <code>sys</code> <code>os</code> <code>math</code> <code>json</code> <code>time</code> <code>random</code> <code>re</code> <code>hashlib</code> <code>base64</code> <code>uuid</code> <code>pathlib</code> <code>collections</code> 等。其中 <code>sql</code> 内嵌 SQLite amalgamation，<code>registry</code> 提供类 Windows 键值树（WAL 持久化、项目级注册表编译期焊入）。完整清单见 <a href="/docs/#api/STDLIB">标准库文档</a>。`,
      },
    ],
  },
  {
    key: 'pkg', icon: 'bx-package', label: '包与工程化',
    items: [
      {
        q: '如何组织一个可分发的项目？',
        a: `<code>xen init myapp</code> 生成项目模板，<code>xen pack build .</code> 生成 <code>.xe</code> 包，<code>xen install pkg.xe</code> 安装到全局模块目录（<code>$X_HOME/module</code>）。包解析顺序为：内置模块 → 内嵌包 → 项目源码 → 项目 <code>.x/module/</code> → 全局模块目录。`,
      },
      {
        q: 'import 2 是什么？为什么导出重名会报错？',
        a: `import 2 是重构后的模块系统，支持导出 function / class / interface / boxing / const。为保证依赖确定性与可追踪性，导出重名与导入冲突都会在编译期直接报错，而不是静默覆盖。详见 <a href="/docs/#api/PACKAGES">包机制文档</a>。`,
      },
      {
        q: '能把程序打包成单个可执行文件吗？',
        a: `可以。<code>xen build hello.x -o hello</code> 生成无需 xen 即可运行的独立可执行；<code>xen build . -o myapp</code> 可把整个项目连同内嵌依赖打成一个文件。原理是 IR 序列化后与运行时自拼接。`,
      },
      {
        q: '<code>_x_/</code> 目录是做什么的？',
        a: `它存放编译后的 <code>.e</code> 缓存。缓存以源码路径、修改时间与大小为指纹，命中时跳过重复解析与编译，加快大型项目的迭代。该目录已在 <code>.gitignore</code> 中忽略。`,
      },
    ],
  },
  {
    key: 'perf', icon: 'bx-chip', label: '性能与实现',
    items: [
      {
        q: 'JIT 是如何工作的？',
        a: `采用函数级热点探测：频繁执行的函数会被 JIT 编译为本地机器码，覆盖指令子集并配合内联缓存（IC）、Shape 与开放寻址等优化。JIT 与解释执行共享同一套对象模型与异常通道，保证语义一致。基准数据见 <a href="/docs/#PERF">性能记录</a>。`,
      },
      {
        q: 'IR v4 相比之前有什么变化？',
        a: `IR v4 以 <code>LAXIR\\0</code> 为魔数、版本号 4，新增 <code>exports</code>、<code>registrySeed</code>、<code>pkgName/pkgVersion</code> 与 <code>embeddedPkgs</code> 字段，同时兼容读取 v3，遇到更高版本会明确报错。`,
      },
      {
        q: '可以用 C/C++ 写扩展吗？',
        a: `可以。通过扩展 ABI（<code>lax_extension_register</code> 等接口）编译 <code>.so</code> 并由 xen 加载/内嵌；扩展还可以用 <code>lax_register_command</code> 向 xen 注册全局命令，由 xen 统一管理。详见 <a href="/docs/#api/EXTENSION">扩展 ABI</a>。`,
      },
    ],
  },
  {
    key: 'more', icon: 'bx-book-open', label: '文档与贡献',
    items: [
      {
        q: '文档在哪里？如何区分 API 文档和实现文档？',
        a: `<code>api/</code> 目录是接口文档，只描述调用者可见的行为（签名、参数、返回值、用法）；<code>Achieve/</code> 目录是实现文档，讲数据结构、算法与工程取舍。两者同名时以 API 文档为使用依据。直接进入 <a href="/docs/">文档中心</a>。`,
      },
      {
        q: '如何参与贡献？',
        a: `欢迎从 <a href="https://github.com/rxlang/x-lang/issues" target="_blank" rel="noopener">Issue</a> 入手：报告 bug、提特性建议，或认领标记了 good-first-issue 的任务。提交前请阅读 <a href="/docs/#CONTRIBUTING">贡献者文档</a>，并确保 <code>make test</code> 全绿。`,
      },
      {
        q: 'x-lang 使用什么许可证？',
        a: `MIT 许可证。仓库、官网与门面仓库均开源，可自由使用、修改与分发，保留版权声明即可。`,
      },
    ],
  },
]

const active = ref({ start: -1, lang: -1, pkg: -1, perf: -1, more: -1 })
function toggle(key, i) {
  active.value[key] = active.value[key] === i ? -1 : i
}
const total = computed(() => categories.reduce((n, c) => n + c.items.length, 0))
</script>

<template>
  <SiteHeader active="fqa" />

  <header class="border-b border-line">
    <div class="wrap py-14 md:py-16 text-center">
      <span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-4"
        style="background:var(--bgColor-accent-muted);color:var(--fgColor-accent);border:1px solid var(--borderColor-accent-muted)">
        <i class="bx bx-help-circle"></i> {{ total }} 个常见问题
      </span>
      <h1 class="text-3xl md:text-5xl font-extrabold tracking-tight mb-3">常见问题</h1>
      <p class="text-muted max-w-2xl mx-auto">
        关于安装、语言、包机制、性能与贡献的高频疑问。没找到答案？去 <a href="https://github.com/rxlang/x-lang/issues" target="_blank" rel="noopener">GitHub Issues</a> 提问。
      </p>
    </div>
  </header>

  <div class="wrap py-12">
    <div class="grid lg:grid-cols-[220px_1fr] gap-10 items-start">
      <!-- 分类锚点 -->
      <aside class="hidden lg:block sticky top-20">
        <div class="text-muted text-xs font-bold uppercase tracking-wide mb-3 px-3">分类</div>
        <nav class="flex flex-col gap-1 text-sm">
          <a v-for="c in categories" :key="c.key" :href="`#${c.key}`"
            class="flex items-center gap-2.5 px-3 py-2 rounded-lg no-underline hover:no-underline text-muted hover:text-fg transition-colors"
            style="border:1px solid transparent">
            <i :class="`bx ${c.icon}`" class="text-accent text-lg"></i>{{ c.label }}
            <span class="ml-auto text-xs">{{ c.items.length }}</span>
          </a>
        </nav>
        <div class="mt-6 p-4 rounded-lg text-sm" style="background:var(--bgColor-muted);border:1px solid var(--borderColor-default)">
          <div class="font-semibold text-fg mb-1">还没解决？</div>
          <p class="text-muted text-xs leading-relaxed mb-3">查阅完整文档或在社区提问。</p>
          <a href="/docs/" class="text-link text-xs no-underline">阅读文档 →</a>
        </div>
      </aside>

      <!-- 问答手风琴 -->
      <main>
        <section v-for="c in categories" :key="c.key" :id="c.key" class="mb-10 scroll-mt-20">
          <h2 class="text-xl font-bold mb-4 flex items-center gap-2.5">
            <i :class="`bx ${c.icon}`" class="text-accent text-2xl"></i>{{ c.label }}
          </h2>
          <div class="space-y-3">
            <div v-for="(item, i) in c.items" :key="i" class="rounded-lg overflow-hidden"
              style="background:var(--bgColor-default);border:1px solid var(--borderColor-default)">
              <button
                class="w-full flex items-center gap-3 text-left px-5 py-4 font-semibold text-sm md:text-base text-fg"
                @click="toggle(c.key, i)"
                :aria-expanded="active[c.key] === i">
                <span class="w-6 h-6 rounded-md flex items-center justify-center shrink-0 text-xs font-bold"
                  style="background:var(--bgColor-accent-muted);color:var(--fgColor-accent)">Q</span>
                <span class="flex-1" v-html="item.q"></span>
                <i :class="active[c.key] === i ? 'bx bx-minus' : 'bx bx-plus'" class="text-muted text-lg shrink-0"></i>
              </button>
              <div v-if="active[c.key] === i" class="px-5 pb-5 pl-14 text-sm leading-relaxed md-body answer"
                v-html="item.a"></div>
            </div>
          </div>
        </section>

        <div class="mt-10 p-6 rounded-xl text-center" style="background:var(--bgColor-muted);border:1px solid var(--borderColor-default)">
          <div class="font-bold text-fg mb-2">还有其他问题？</div>
          <p class="text-muted text-sm mb-4">去 GitHub 提 Issue，或在讨论区交流。</p>
          <a href="https://github.com/rxlang/x-lang/issues" target="_blank" rel="noopener" class="btn-primary">
            <i class="bx bx-bug"></i> 提交 Issue
          </a>
        </div>
      </main>
    </div>
  </div>

  <SiteFooter />
</template>

<style scoped>
.answer :deep(p) { margin: 0 0 .8em; }
.answer :deep(a) { color: var(--fgColor-link); }
.answer :deep(code) {
  font-family: theme('fontFamily.mono'); font-size: .88em;
  background: var(--bgColor-muted); border: 1px solid var(--borderColor-muted);
  padding: .12em .4em; border-radius: 5px;
}
.answer :deep(pre) {
  margin: .8em 0; padding: 14px 16px; overflow-x: auto; border-radius: 8px;
  background: var(--bgColor-inset); border: 1px solid var(--borderColor-default); font-size: 13px;
}
.answer :deep(pre code) { background: none; border: 0; padding: 0; font-size: inherit; }
</style>
