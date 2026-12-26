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
        q: 'x-lang 到底是个啥？就是套壳 Python？',
        a: `不是套壳。语法借用了 Python 的缩进块和顺手劲儿，但解释器一行 CPython 代码都没用：<code>xen</code> 是我们自己写的编译器 + 虚拟机 + SLJIT JIT，全塞进一个二进制里。保留了 <code>__builtins__</code> 之类的别名降低上手成本，但它从出生起就不依赖 Python 运行时。`,
      },
      {
        q: '怎么装？要先装一堆依赖吗？',
        a: `不用，目标机器只要是个能跑 Linux 的环境就行。一条命令下去，自动认架构、校验 sha256，GitHub 拉不动会自动换镜像和 Gitee：
<pre><code># GitHub
curl -fsSL https://raw.githubusercontent.com/rxlang/x-lang/master/x.install.sh | sh

# 国内免代理直接走 Gitee
curl -fsSL https://gitee.com/gitrtcn/x-lang/raw/master/x.install.sh | sh</code></pre>
装完二进制在 <code>~/.x/bin/xen</code>（想换地方设 <code>X_HOME</code>），把路径加进 PATH 就能敲 <code>xen</code> 了。`,
      },
      {
        q: '想升级或回退版本怎么办？',
        a: `升级敲 <code>xen update</code>。日常玩推荐滚动构建 <a href="https://github.com/rxlang/x-lang/releases/tag/latest" target="_blank" rel="noopener">latest</a>（跟 master 走，最新 JIT 和原生 ABI 2 都在里面）；求稳可以下 <a href="https://github.com/rxlang/x-lang/releases/tag/v1.0.0" target="_blank" rel="noopener">v1.0.0</a> 快照。安装脚本支持 <code>XEN_TAG=v1.0.0</code> 指定版本。`,
      },
      {
        q: '支持 Windows 和 macOS 吗？',
        a: `<b>目前没有官方预编译包，不忽悠你。</b>现在发的 6 个包全是 Linux 系：x86_64、aarch64、armv7、i686（32 位），外加 Termux / Android 用的 aarch64-bionic、armv7-bionic。JIT 覆盖 x86-64 / x86-32 / arm64 / arm32 四种架构。macOS 和 Windows 想用得自己折腾源码构建，踩坑了欢迎来 Issue 里交流。`,
      },
    ],
  },
  {
    key: 'truth', icon: 'bx-bulb', label: '实话与边界', color: '#F472B6',
    items: [
      {
        q: '出生才十几天，能拉去公司项目用吗？',
        a: `<b>核心生产系统先别梭哈。</b>现在最适合拿它写日常小工具、自动化脚本、并发小服务，或者纯粹研究编译器 / VM / JIT。它还没经过大规模生产捶打，包生态也刚开张——你敢用，我们敢修，发现问题直接甩 <a href="https://github.com/rxlang/x-lang/issues" target="_blank" rel="noopener">Issue</a>。`,
      },
      {
        q: '能 pip install numpy / requests 吗？',
        a: `不能。我们不跑 CPython，自然加载不了 CPython 的 C 扩展轮子，这是硬边界。常见需求有自己的解法：HTTP / WebSocket / FTP 用官方 <code>@rxlang/socket</code>（C++ 原生实现），加解密和 TLS 用 <code>@rxlang/openssl</code>，进程间通信用 <code>@rxlang/fiso</code>，数据库直接上内置 <code>sql</code>（内嵌 SQLite）。别的 C 库想用，就按 ABI 2 写个原生扩展包一层，比纯 Python 还快。`,
      },
      {
        q: '官方包仓库现在有多少货？',
        a: `刚开张，货架不长，但摆上去的都是能直接跑的硬货：<code>@rxlang/socket</code>、<code>@rxlang/openssl</code>、<code>@rxlang/fiso</code>（这三个纯 C++ 原生库，四个架构全带 CI 测试）、<code>@rxlang/tcc</code>（运行时编 C）和 <code>@rxlang/vapor</code>（终端 UI 引擎）。去 <a href="https://registry.rtcnnavext.de5.net" target="_blank" rel="noopener">包仓库</a> 自己看，也欢迎你来填满它。`,
      },
      {
        q: '标准库有哪些东西？',
        a: `内置 <b>35 个模块</b>：常用的 <code>sys</code> <code>os</code> <code>math</code> <code>json</code> <code>time</code> <code>random</code> <code>re</code> <code>hashlib</code> <code>base64</code> <code>uuid</code> <code>pathlib</code> <code>collections</code> 都有。两个比较特别的：<code>sql</code> 把 SQLite amalgamation 直接焊了进去；<code>registry</code> 提供一棵带 WAL 持久化的类 Windows 键值树。完整签名看 <a href="/docs/#api/STDLIB">标准库文档</a>。`,
      },
    ],
  },
  {
    key: 'lang', icon: 'bx-code-alt', label: '语法与并发', color: '#A78BFA',
    items: [
      {
        q: '并发到底怎么写？给个能跑的',
        a: `网上不少老示例把 <code>chan()</code> 和 <code>go lambda</code> 乱写一通，跑不起来。下面这段是本机实测跑通的（输出 <code>sum = 30</code>）：
<pre><code>def worker(ch, n):
    ch <- n * n

ch = make(chan int, 4)
for i in range(1, 5):
    go worker(ch, i)

total = 0
for i in range(4):
    total += <-ch
print("sum =", total)</code></pre>
除此之外还有 <code>async/await</code> 协程、<code>select</code> 非阻塞收发、<code>defer</code> 和 <code>Lock()</code>。`,
      },
      {
        q: '有类型检查吗，还是全靠运行时炸？',
        a: `动态语言打底，但加了渐进式类型：<code>class</code> / <code>interface</code> 在编译期校验接口实现，还支持类型注解、泛型、联合与可选类型、枚举和运算符重载。interface 少实现一个方法，编译阶段就给你拦下来，不拖到上线才炸。详见 <a href="/docs/#api/LANGUAGE">语言参考</a>。`,
      },
      {
        q: 'f-string 能写 :.2f 保留两位小数吗？',
        a: `<b>目前不能。</b>实测 <code>f"{c.area():.2f}"</code> 会直接编译报「f-string 表达式后有多余内容」。先写普通插值 <code>f"{x}"</code> 或者提前把数值处理好再拼进去，格式化说明符这个坑我们记下了。`,
      },
      {
        q: '异常处理是残废还是全乎的？',
        a: `全乎的 <code>try/except/finally</code>，带完整 traceback。而且 12 月 24 日那轮优化之后，带异常表的函数也能直接进 JIT 编成机器码了——抛异常（<code>exc</code> 基准）比之前自己快了 2.74 倍，跟 CPython 3.12 比净快 1.81×。`,
      },
    ],
  },
  {
    key: 'pkg', icon: 'bx-package', label: '包与扩展', color: '#B6F34A',
    items: [
      {
        q: '装包、打包、发包一条龙怎么走？',
        a: `装别人的：<code>xen add @rxlang/socket</code>（走 registry 查元数据、多源下载、校验 sha256）。发自己的：先去 <a href="https://registry.rtcnnavext.de5.net/dashboard" target="_blank" rel="noopener">控制台</a> 用 GitHub/Gitee 登录领一个 token，设进 <code>XEN_REGISTRY_TOKEN</code>，然后 <code>xen publish . --scope 你的用户名</code>。纯本地包用 <code>xen pack build .</code> 产出 <code>.xe</code> 再 <code>xen install</code>。`,
      },
      {
        q: 'import 2 是啥？为什么重名直接报错？',
        a: `import 2 是现在的模块系统，支持导出 function / class / interface / boxing / const。我们故意让导出重名、导入冲突在编译期直接报错，而不是后 import 的把前面的悄悄盖掉——代码出 bug 时能少抓半小时头发。详见 <a href="/docs/#api/PACKAGES">包机制文档</a>。`,
      },
      {
        q: '能打成单个可执行文件，拷给别人直接跑吗？',
        a: `能。<code>xen build hello.x -o hello</code> 生成独立二进制，对方机器<b>不用装 xen</b>。整个目录用 <code>xen build . -o myapp</code>，会把入口、内嵌包和 IR 一起拼进去。`,
      },
      {
        q: '想用 C++ 写个原生扩展难吗？',
        a: `有现成脚手架：<code>xen init 名字 --cpp</code> 直接生成 C++ 工程。按扩展 ABI（<code>lax_extension_register</code> 等）编译出 <code>.so</code>，运行时加载或内嵌进二进制都行，还能用 <code>lax_register_command</code> 往 xen 里塞命令。懒得从零写就看刚开源的三个纯 C++ 库：<a href="https://github.com/rxlang/socket" target="_blank" rel="noopener">socket</a>、<a href="https://github.com/rxlang/openssl" target="_blank" rel="noopener">openssl</a>、<a href="https://github.com/rxlang/fiso" target="_blank" rel="noopener">fiso</a>，代码和四架构 CI 随便抄。详见 <a href="/docs/#api/EXTENSION">扩展 ABI 文档</a>。`,
      },
    ],
  },
  {
    key: 'perf', icon: 'bx-chip', label: '性能与内部', color: '#38BDF8',
    items: [
      {
        q: '吹的「比 CPython 快」是真数据还是挑的？',
        a: `测试方法和每一轮原始数据都写在仓库 <a href="/docs/#PERF">docs/PERF.md</a> 里。2026-12-24 那轮：同机随机交替跑 31 轮取中位数，扣掉各自启动耗时（xen 1.32ms / CPython 3.12 8.24ms），11 个纯 Python 兼容且输出逐字节一致的基准拿 <b>11/11</b>，净耗时几何平均快 <b>2.06×</b>。但也不是每项都碾压——像 <code>arith</code> 0.98×、<code>call</code> 1.00× 基本就是打平，表里同样照实写。`,
      },
      {
        q: 'JIT 是怎么触发的？',
        a: `函数级热点探测：跑够次数的函数交给 SLJIT 生成 x86_64 / aarch64 / armv7 / x86 机器码，配合内联缓存（IC）、Shape 和开放寻址优化。JIT 和解释器共用同一套对象模型与异常通道，所以同一份代码开不开 JIT 输出必须一模一样（测试里 <code>--no-jit</code>、默认 JIT、<code>--jit-threshold 1</code> 输出逐字节比对）。`,
      },
      {
        q: '_x_/ 目录是干嘛的，能删吗？',
        a: `能删，那是编译缓存目录，里面放编译后的 <code>.e</code> 文件。按源码路径、修改时间和大小算指纹，命中就跳过重复解析编译。删了下次跑只是重新编一遍，不会丢东西（记得别提交进 git）。`,
      },
      {
        q: 'IR v4 改了什么？',
        a: `IR 魔数是 <code>LAXIR\\0</code>、版本号 4，新增了 <code>exports</code>、<code>registrySeed</code>、<code>pkgName/pkgVersion</code> 和 <code>embeddedPkgs</code> 字段。兼容读 v3，遇到更高版本会明确报错而不是硬解出错乱结果。`,
      },
    ],
  },
  {
    key: 'more', icon: 'bx-book-open', label: '文档与贡献', color: '#FB923C',
    items: [
      {
        q: 'api/ 和 Achieve/ 两套文档看哪个？',
        a: `想调接口看 <code>api/</code>（只写签名、参数、返回值和行为）；想改编译器/VM 源码看 <code>Achieve/</code>（讲数据结构、算法和为什么这么取舍）。同名文件以 API 文档为使用准绳。直接去 <a href="/docs/">文档中心</a>，支持站内全文搜索。`,
      },
      {
        q: '想提代码或报 bug，走什么流程？',
        a: `先去 <a href="https://github.com/rxlang/x-lang/issues" target="_blank" rel="noopener">GitHub Issues</a> 翻有没有同款问题，没有就直接开。提 PR 前读一眼 <a href="/docs/#CONTRIBUTING">贡献者文档</a>，本地跑 <code>make test</code> 确保全绿。哪怕只是来吐槽一句文案难听也很有用。`,
      },
      {
        q: '许可证是什么？能商用吗？',
        a: `MIT 许可证。源码、文档、官网全开源，拿去用、改、闭源分发你的产品都行，保留版权声明即可。`,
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
        <i class="bx bx-bulb"></i> {{ total }} 条问答 · 不念官腔
      </span>
      <h1 class="font-black tracking-tight mb-4" style="font-size:clamp(2.4rem,6vw,4.2rem);line-height:1.06">
        有疑问？<br /><span class="grad-text">先把丑话听明白。</span>
      </h1>
      <p class="text-muted text-base md:text-lg leading-relaxed m-0">
        能干什么、不能干什么、哪里还没长好，全写在这了。看完还不爽，<a href="https://github.com/rxlang/x-lang/issues" target="_blank" rel="noopener" class="text-link font-semibold">去 GitHub 直接开喷</a>。
      </p>
    </div>
  </header>

  <div class="wrap pb-16">
    <div class="grid lg:grid-cols-[240px_1fr] gap-8 items-start">
      <aside class="hidden lg:block sticky top-24">
        <div class="text-muted text-xs font-mono font-bold uppercase tracking-widest mb-3 px-3">// 分类直达</div>
        <nav class="flex flex-col gap-1.5 text-sm">
          <a v-for="c in categories" :key="c.key" :href="`#${c.key}`"
            class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl no-underline text-muted hover:text-fg transition-all border border-transparent hover:border-line hover:bg-surface">
            <i :class="`bx ${c.icon}`" class="text-lg" :style="{ color: c.color }"></i>{{ c.label }}
            <span class="ml-auto text-xs font-mono opacity-70">{{ c.items.length }}</span>
          </a>
        </nav>
        <div class="mt-6 p-5 rounded-2xl card-surface !p-5">
          <div class="font-bold text-fg text-sm mb-1.5">还没找到答案？</div>
          <p class="text-muted text-xs leading-relaxed mb-3">全文检索所有语言与实现文档。</p>
          <a href="/docs/" class="text-link text-xs font-semibold no-underline">去文档中心搜 →</a>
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
                  :style="active[c.key] === i ? `background:${c.color};color:#070A14` : `background:${c.color}22;color:${c.color}`">Q</span>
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

        <div class="card-surface spot-card text-center !p-8 md:!p-12 mt-8" style="background:radial-gradient(80% 140% at 50% 0%, rgba(139,92,246,.2), transparent),var(--glass-bg)">
          <div class="font-black text-2xl text-fg mb-2">没找到你想问的？</div>
          <p class="text-muted text-sm mb-6">开一个 Issue，不用写八股模板，把报错贴上来就行。</p>
          <a href="https://github.com/rxlang/x-lang/issues" target="_blank" rel="noopener" class="btn-primary !py-3 !px-6">
            <i class="bx bx-bug"></i> 去 GitHub 提 Issue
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
  background: #090D1D; border: 1px solid rgba(148,163,220,.18); font-size: 13px; color: #E2E8F0;
}
.answer :deep(pre code) { background: none; border: 0; padding: 0; font-size: inherit; color: inherit; }
</style>
