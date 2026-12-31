<script setup>
import { ref, computed } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import AuroraBg from './components/AuroraBg.vue'

const categories = [
  {
    key: 'start', icon: 'bx-rocket', label: '安装与平台', color: '#22D3EE',
    items: [
      {
        q: 'x-lang 与 Python 是什么关系？',
        a: `除缩进式块结构与若干关键字形式外，二者没有实现上的继承关系。x-lang 的编译器、字节码虚拟机与 SLJIT 机器码后端均为独立编写，不包含任何 CPython 源码或运行时依赖。为降低阅读成本保留的惯用写法，不意味着语义一致：字符串与二进制数据的处理、对象模型、标准库与包生态均以 <a href="/docs/">x-lang 文档</a> 为准。`,
      },
      {
        q: '安装的前置条件是什么？',
        a: `目标环境为 Linux 即可。安装脚本自动识别架构、校验 SHA256，并在主源不可用时切换镜像：
<pre><code># GitHub
curl -fsSL https://raw.githubusercontent.com/rxlang/x-lang/master/x.install.sh | sh

# 国内网络可使用 Gitee 镜像
curl -fsSL https://gitee.com/gitrtcn/x-lang/raw/master/x.install.sh | sh</code></pre>
默认安装路径为 <code>~/.x/bin/xen</code>（可通过 <code>X_HOME</code> 指定），将其加入 PATH 后即可调用 <code>xen</code>。`,
      },
      {
        q: '如何升级或选用固定版本？',
        a: `执行 <code>xen update</code> 更新。滚动构建 <a href="https://github.com/rxlang/x-lang/releases/tag/latest" target="_blank" rel="noopener">latest</a> 跟随 master 分支；需要固定版本时可选用 <a href="https://github.com/rxlang/x-lang/releases/tag/v1.0.0" target="_blank" rel="noopener">v1.0.0</a> 快照，或在安装时指定 <code>XEN_TAG=v1.0.0</code>。`,
      },
      {
        q: '是否提供 Windows 与 macOS 预编译包？',
        a: `目前没有。已发布的六个归档均面向 Linux 系：x86_64、aarch64、armv7、i686（32 位），以及 Termux / Android 使用的 aarch64-bionic 与 armv7-bionic；JIT 后端覆盖 x86-64、x86-32、arm64、armv7 四种架构。其他操作系统需自行从源码构建。`,
      },
    ],
  },
  {
    key: 'truth', icon: 'bx-bulb', label: '语义与边界', color: '#FB7185',
    items: [
      {
        q: '是否适用于核心生产系统？',
        a: `尚未经过大规模、长周期的生产验证。当前适用于独立脚本、命令行工具、并发服务与原生扩展开发；涉及既有 Python 轮子或要求长期稳定性的核心系统，应先作独立评估。发现缺陷时，请附复现步骤与输出提交 <a href="https://github.com/rxlang/x-lang/issues" target="_blank" rel="noopener">Issue</a>。`,
      },
      {
        q: '能否使用 pip 与 CPython C 扩展？',
        a: `不能。x-lang 不运行 CPython，故无法加载 CPython 的 C 扩展轮子，这是实现层面的硬边界。常见需求由内置模块承担：<code>socket</code>（TCP/UDP/TLS/HTTP/WS/SSE/FTP）、<code>openssl</code>（密码学与 X.509）、<code>fiso</code>（IPC）均已编入 xen 本体；数据库使用内置 <code>sql</code>（内嵌 SQLite）。其余本地库可按扩展 ABI 编写原生模块接入，或直接在 C++ 工程中链接上述三个库的纯 C++17 静态库。`,
      },
      {
        q: '内置模块与官方包现状如何？',
        a: `随 xen 交付 <b>35 个内置模块</b>，包括 <code>sys</code> <code>os</code> <code>math</code> <code>json</code> <code>time</code> <code>random</code> <code>re</code> <code>hashlib</code> <code>base64</code> <code>uuid</code> <code>pathlib</code> <code>collections</code> <code>sql</code> <code>socket</code> <code>openssl</code> <code>fiso</code> 等；其中 <code>socket</code> / <code>openssl</code> / <code>fiso</code> 直连宿主虚拟机，直接 <code>import</code>，无需 <code>xen add</code>。其他扩展包可通过 <a href="https://registry.rtcnnavext.de5.net" target="_blank" rel="noopener">包仓库</a> 获取与发布。`,
      },
      {
        q: '字符串与二进制数据如何区分？',
        a: `字符串以 UTF-8 存储，按码点计数；<code>bytearray</code> / <code>bytes</code> 按字节计数。<code>open(path, "rb").read()</code> 与 <code>socket.http_request</code> 的 <code>body</code> 返回 <code>bytearray</code>；文本模式（默认 / <code>"r"</code>）严格按 UTF-8 解码，非法字节抛 <code>UnicodeDecodeError</code> 并提示改用 <code>"rb"</code>，不会静默产出乱码；<code>open(path, "wb").write(data)</code> 对 <code>bytearray</code> 按原始字节写入，<code>hashlib</code> 与 <code>openssl.hash</code> 同样对原始字节计算摘要。<code>str</code> 与 <code>bytearray</code> 均提供 <code>decode()</code>（<code>str.decode()</code> 为幂等），<code>str.encode()</code> 返回 <code>bytearray</code>。详见 <a href="/docs/#api/TYPES">类型参考</a>。`,
      },
    ],
  },
  {
    key: 'lang', icon: 'bx-code-alt', label: '语法与并发', color: '#B6F34A',
    items: [
      {
        q: '并发原语如何书写？',
        a: `以下片段经本机 xen 执行验证，输出为 <code>sum = 30</code>：
<pre><code>def worker(ch, n):
    ch <- n * n

ch = make(chan int, 4)
for i in range(1, 5):
    go worker(ch, i)

total = 0
for i in range(4):
    total += <-ch
print("sum =", total)</code></pre>
此外提供 <code>async/await</code> 协程、<code>select</code> 非阻塞收发、<code>defer</code> 与 <code>Lock()</code> 同步原语。`,
      },
      {
        q: '类型系统提供哪些编译期检查？',
        a: `语言以动态类型为基础，并引入渐进式类型：<code>class</code> / <code>interface</code> 在编译期校验方法签名与实现完整性，另支持类型注解、泛型、联合与可选类型、枚举与运算符重载。接口实现缺失在编译阶段报错，不延后至运行时。详见 <a href="/docs/#api/LANGUAGE">语言参考</a>。`,
      },
      {
        q: '是否支持 f-string 格式化说明符？',
        a: `目前不支持形如 <code>f"{x:.2f}"</code> 的格式说明符，编译器会对表达式后的内容报错。可在插值前完成数值格式化，再使用普通插值或字符串拼接。`,
      },
      {
        q: '异常处理机制是否完整？',
        a: `提供 <code>try/except/finally</code> 与完整 traceback；包含异常表的函数亦可进入 JIT 编译路径。2026-12-24 的优化后，<code>exc</code> 基准较此前版本提升 2.74 倍，相对 CPython 3.12 的净耗时比为 1.81×。`,
      },
    ],
  },
  {
    key: 'pkg', icon: 'bx-package', label: '包与扩展', color: '#38BDF8',
    items: [
      {
        q: '安装与发布包的流程是什么？',
        a: `安装：<code>xen add @rxlang/tcc</code>（查询 registry 元数据、多源下载、校验 SHA256）。发布：在 <a href="https://registry.rtcnnavext.de5.net/dashboard" target="_blank" rel="noopener">控制台</a> 通过 GitHub / Gitee 登录取得 token，写入 <code>XEN_REGISTRY_TOKEN</code>，再执行 <code>xen publish . --scope 用户名</code>。纯本地分发可用 <code>xen pack build .</code> 生成 <code>.xe</code> 后由 <code>xen install</code> 安装。`,
      },
      {
        q: 'import 2 模块系统有哪些约束？',
        a: `import 2 为当前模块系统，支持导出 function / class / interface / boxing / const。导出重名与导入冲突在编译期直接报错，不允许后加载的声明静默覆盖既有声明。详见 <a href="/docs/#api/PACKAGES">包机制文档</a>。`,
      },
      {
        q: '能否构建为单个可执行文件？',
        a: `可以。<code>xen build hello.x -o hello</code> 生成独立二进制，目标机器无需安装 xen。构建整个项目使用 <code>xen build . -o myapp</code>，入口、内嵌包与 IR 一并写入产物。`,
      },
      {
        q: '如何编写原生扩展？',
        a: `执行 <code>xen init 名称 --cpp</code> 可生成 C++ 工程脚手架；按扩展 ABI 编译出 <code>.so</code>，可在运行时加载或于构建期内嵌，亦可通过 <code>lax_register_command</code> 注册 xen 命令。作为参考，<a href="https://github.com/rxlang/socket" target="_blank" rel="noopener">socket</a>、<a href="https://github.com/rxlang/openssl" target="_blank" rel="noopener">openssl</a>、<a href="https://github.com/rxlang/fiso" target="_blank" rel="noopener">fiso</a> 三个仓库提供纯 C++17 静态库实现与测试。详见 <a href="/docs/#api/EXTENSION">扩展 ABI 文档</a>。`,
      },
    ],
  },
  {
    key: 'perf', icon: 'bx-chip', label: '性能与内部', color: '#FBBF24',
    items: [
      {
        q: '与 CPython 的对照数据如何取得？',
        a: `测量方法、脚本与逐轮原始数据均载于 <a href="/docs/#PERF">docs/PERF.md</a>。2026-12-24 一轮：同机随机交替 31 轮取中位数，扣除启动耗时（xen 1.32 ms / CPython 3.12 8.24 ms），11 项输出逐字节一致的基准净耗时几何平均速度比为 <b>2.06×</b>；其中 <code>arith</code> 0.98×、<code>call</code> 1.00× 基本持平。对照仅用于量纲比较，不构成生态兼容声明。`,
      },
      {
        q: 'JIT 如何触发，与解释器如何保持一致？',
        a: `采用函数级热点探测：达到调用阈值的函数交由 SLJIT 生成 x86_64 / aarch64 / armv7 / x86 机器码，配合内联缓存（IC）、Shape 与开放寻址优化。JIT 与解释器共用同一对象模型与异常通道；测试中 <code>--no-jit</code>、默认 JIT 与 <code>--jit-threshold 1</code> 三种执行路径的输出逐字节比对。`,
      },
      {
        q: '_x_/ 目录的用途是什么？',
        a: `编译缓存目录，存放编译后的 <code>.e</code> 文件。指纹由源码路径、修改时间与文件大小计算，命中则跳过重复解析与编译。删除后仅触发重新编译，不影响源码与构建产物；不应提交至版本控制。`,
      },
      {
        q: 'IR v4 有哪些变更？',
        a: `魔数为 <code>LAXIR\\0</code>、版本号 4，新增 <code>exports</code>、<code>registrySeed</code>、<code>pkgName/pkgVersion</code> 与 <code>embeddedPkgs</code> 字段。兼容读取 v3；遇到更高版本时明确报错，而非尝试解析未知布局。`,
      },
    ],
  },
  {
    key: 'more', icon: 'bx-book-open', label: '文档与贡献', color: '#FB923C',
    items: [
      {
        q: 'api/ 与 Achieve/ 两套文档应如何选用？',
        a: `调用接口查阅 <code>api/</code>（签名、参数、返回值与行为）；研究编译器与虚拟机实现查阅 <code>Achieve/</code>（数据结构、算法与取舍依据）。同名条目以 API 文档为使用准绳。可前往 <a href="/docs/">文档中心</a> 按全文检索。`,
      },
      {
        q: '提交代码或缺陷报告的流程是什么？',
        a: `先在 <a href="https://github.com/rxlang/x-lang/issues" target="_blank" rel="noopener">GitHub Issues</a> 检索是否存在同类问题，无则新建并附复现步骤。提交 PR 前请阅读 <a href="/docs/#CONTRIBUTING">贡献者文档</a>，并在本地执行 <code>make test</code> 确认全部通过。`,
      },
      {
        q: '许可证是什么？',
        a: `MIT 许可证。源码、文档与站点均公开；在保留版权声明的前提下，可用于商业与闭源分发。`,
      },
    ],
  },
]

const active = ref({ start: 0, truth: -1, lang: -1, pkg: -1, perf: -1, more: -1 })
function toggle(key, i) {
  active.value[key] = active.value[key] === i ? -1 : i
}
const total = computed(() => categories.reduce((n, c) => n + c.items.length, 0))
</script>

<template>
  <AuroraBg />
  <SiteHeader active="fqa" />

  <header class="wrap pt-14 md:pt-20 pb-10">
    <div class="max-w-3xl" data-reveal>
      <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold mb-5 border border-line bg-accent-muted text-accent">
        <i class="bx bx-bulb"></i> {{ total }} 条问答 · 定义与边界
      </span>
      <h1 class="font-black tracking-tight mb-4" style="font-size:clamp(2.4rem,6vw,4.2rem);line-height:1.06">
        常见问题与<br /><span class="grad-text">明确边界</span>
      </h1>
      <p class="text-muted text-base md:text-lg leading-relaxed m-0">
        安装条件、语言语义、标准库构成、性能方法与已知限制。若仍有未覆盖之处，请附复现步骤与输出<a href="https://github.com/rxlang/x-lang/issues" target="_blank" rel="noopener" class="text-link font-semibold">提交 Issue</a>。
      </p>
    </div>
  </header>

  <div class="wrap pb-16">
    <div class="grid lg:grid-cols-[240px_1fr] gap-8 items-start">
      <aside class="hidden lg:block sticky top-24">
        <div class="text-muted text-xs font-mono font-bold uppercase tracking-widest mb-3 px-3">// 分类索引</div>
        <nav class="flex flex-col gap-1.5 text-sm">
          <a v-for="c in categories" :key="c.key" :href="`#${c.key}`"
            class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl no-underline text-muted hover:text-fg transition-all border border-transparent hover:border-line hover:bg-surface">
            <i :class="`bx ${c.icon}`" class="text-lg" :style="{ color: c.color }"></i>{{ c.label }}
            <span class="ml-auto text-xs font-mono opacity-70">{{ c.items.length }}</span>
          </a>
        </nav>
        <div class="mt-6 p-5 rounded-2xl card-surface !p-5">
          <div class="font-bold text-fg text-sm mb-1.5">未找到对应条目？</div>
          <p class="text-muted text-xs leading-relaxed mb-3">可全文检索全部语言与实现文档。</p>
          <a href="/docs/" class="text-link text-xs font-semibold no-underline">前往文档中心 →</a>
        </div>
      </aside>

      <main class="min-w-0">
        <section v-for="c in categories" :key="c.key" :id="c.key" class="mb-12 scroll-mt-24">
          <h2 class="text-xl font-black mb-4 flex items-center gap-2.5">
            <i :class="`bx ${c.icon}`" class="text-2xl" :style="{ color: c.color }"></i>{{ c.label }}
          </h2>
          <div class="space-y-3">
            <div v-for="(item, i) in c.items" :key="i" class="faq-card card-surface !p-0 overflow-hidden"
              :class="{ 'faq-open': active[c.key] === i }">
              <button
                class="w-full flex items-center gap-3.5 text-left px-5 py-4 md:py-5 font-bold text-sm md:text-base text-fg bg-transparent border-0 cursor-pointer"
                @click="toggle(c.key, i)"
                :aria-expanded="active[c.key] === i">
                <span class="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-xs font-mono font-black"
                  :style="active[c.key] === i ? `background:${c.color};color:#05070B` : `background:${c.color}22;color:${c.color}`">Q</span>
                <span class="flex-1" v-html="item.q"></span>
                <i :class="active[c.key] === i ? 'bx bx-minus' : 'bx bx-plus'" class="text-muted text-xl shrink-0 transition-transform"></i>
              </button>
              <div class="faq-wrap" :class="{ open: active[c.key] === i }">
                <div class="overflow-hidden" style="min-height:0">
                  <div class="px-5 pb-5 sm:pl-[4.1rem] text-sm md:text-[15px] leading-relaxed md-body answer" v-html="item.a"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div class="card-surface spot-card text-center !p-8 md:!p-12 mt-8" style="background:radial-gradient(80% 140% at 50% 0%, rgba(34,211,238,.10), transparent),var(--glass-bg)">
          <div class="font-black text-2xl text-fg mb-2">未找到对应条目？</div>
          <p class="text-muted text-sm mb-6">请附复现步骤、期望输出与实际输出提交 Issue。</p>
          <a href="https://github.com/rxlang/x-lang/issues" target="_blank" rel="noopener" class="btn-primary !py-3 !px-6">
            <i class="bx bx-bug"></i> 提交 Issue
          </a>
        </div>
      </main>
    </div>
  </div>

  <SiteFooter />
</template>

<style scoped>
.faq-card { transition: border-color .25s, box-shadow .25s; }
.faq-card.faq-open { border-color: var(--borderColor-accent-muted); box-shadow: var(--shadow-floating); }
.faq-wrap { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .32s cubic-bezier(.22,1,.36,1); }
.faq-wrap.open { grid-template-rows: 1fr; }
.answer :deep(p) { margin: 0 0 .8em; color: var(--fgColor-muted); }
.answer :deep(a) { color: var(--fgColor-link); font-weight: 600; }
.answer :deep(code) {
  font-family: theme('fontFamily.mono'); font-size: .88em; color: var(--fgColor-link);
  background: var(--bgColor-muted); border: 1px solid var(--borderColor-default);
  padding: .12em .4em; border-radius: 6px;
}
.answer :deep(pre) {
  margin: .8em 0; padding: 14px 16px; overflow-x: auto; border-radius: 12px;
  background: #070A10; border: 1px solid rgba(148,163,184,.14); font-size: 13px; color: #DDE6EF;
}
.answer :deep(pre code) { background: none; border: 0; padding: 0; font-size: inherit; color: inherit; }
</style>
