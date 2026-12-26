<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import AuroraBg from './components/AuroraBg.vue'
import { featureTabs } from './data/features'

const BIRTH = Date.UTC(2026, 11, 8)
const now = ref(Date.now())
let clockTimer = null
clockTimer = setInterval(() => { now.value = Date.now() }, 1000)
const ageMs = computed(() => Math.max(0, now.value - BIRTH))
const daysAlive = computed(() => Math.floor(ageMs.value / 86400000))
const ageClock = computed(() => {
  const s = Math.floor(ageMs.value / 1000)
  const d = Math.floor(s / 86400)
  const h = String(Math.floor(s % 86400 / 3600)).padStart(2, '0')
  const m = String(Math.floor(s % 3600 / 60)).padStart(2, '0')
  const sec = String(s % 60).padStart(2, '0')
  return `${d} 天 ${h}:${m}:${sec}`
})

const INSTALL_CMD = 'curl -fsSL https://raw.githubusercontent.com/rxlang/x-lang/master/x.install.sh | sh'
const copiedKey = ref('')
let copyTimer = null
async function copyText(text, key) {
  try {
    await navigator.clipboard.writeText(text)
    copiedKey.value = key
    clearTimeout(copyTimer)
    copyTimer = setTimeout(() => { copiedKey.value = '' }, 2000)
  } catch (_) {}
}

function plainCode(html) {
  const div = document.createElement('div')
  div.innerHTML = html
  return div.textContent || ''
}

// 首屏终端打字动画
const heroCmd = ref('')
const heroShowOut = ref(false)
let heroTypeTimer = null
let heroOutTimer = null
onMounted(() => {
  const full = 'xen run demo.x'
  let i = 0
  heroTypeTimer = setInterval(() => {
    i++
    heroCmd.value = full.slice(0, i)
    if (i >= full.length) {
      clearInterval(heroTypeTimer)
      heroOutTimer = setTimeout(() => { heroShowOut.value = true }, 240)
    }
  }, 75)

  const el = document.getElementById('bench')
  if (el) {
    const obs = new IntersectionObserver((entries) => {
      if (entries.some(e => e.isIntersecting)) {
        barReady.value = true
        obs.disconnect()
      }
    }, { threshold: 0.2 })
    obs.observe(el)
  }
})
onUnmounted(() => {
  clearInterval(clockTimer); clearInterval(heroTypeTimer); clearTimeout(heroOutTimer); clearTimeout(copyTimer)
})

// 性能 Bento：数据来自 docs/PERF.md §11（2026-12-24，31 轮中位数扣除启动）
const barReady = ref(false)
const benchBars = [
  { name: 'closure 闭包调用', xen: 5.07, py: 9.56, ratio: '1.88×' },
  { name: 'exc 异常抛出捕获', xen: 6.88, py: 12.42, ratio: '1.81×' },
  { name: 'strcat 字符串拼接', xen: 17.44, py: 22.16, ratio: '1.27×' },
]

const marqueeItems = [
  'SLJIT 四架构原生机器码', 'x86_64 / aarch64 / armv7 / i686', 'chan + go 通道并发',
  '35 个内置模块', 'sql 内嵌 SQLite', 'C++ 原生 .so 直接 import', '零外部运行时',
  '单文件独立打包', 'MIT 开源', '出生 18 天，拒绝装老成',
]

const activeFeature = ref(featureTabs[0].key)
const currentFeature = computed(() => featureTabs.find(f => f.key === activeFeature.value))

const nativePkgs = [
  {
    name: 'socket', color: '#22D3EE', bg: 'rgba(34,211,238,.12)', icon: 'bx-globe',
    tagline: 'TCP / UDP / TLS / WebSocket / SSE / FTP 全包圆，HTTP 客户端直接发请求。',
    cmd: 'xen add @rxlang/socket', archs: 'x86_64 · aarch64 · armv7 · x86',
  },
  {
    name: 'openssl', color: '#A78BFA', bg: 'rgba(167,139,250,.12)', icon: 'bx-shield-quarter',
    tagline: 'OpenSSL 纯 C++ 封装：证书、RSA/EC、AES-GCM、ChaCha20、哈希签名全套。',
    cmd: 'xen add @rxlang/openssl', archs: 'x86_64 · aarch64 · armv7 · x86',
  },
  {
    name: 'fiso', color: '#B6F34A', bg: 'rgba(182,243,74,.1)', icon: 'bx-transfer',
    tagline: '进程间通信一把梭：管道、共享内存、消息队列、信号量、Unix socket。',
    cmd: 'xen add @rxlang/fiso', archs: 'x86_64 · aarch64 · armv7 · x86',
  },
]

const quickTabs = [
  {
    key: 'install', label: '01 安装', file: 'sh',
    raw: `${INSTALL_CMD}\n\n# 国内免代理走 Gitee 镜像\n# curl -fsSL https://gitee.com/gitrtcn/x-lang/raw/master/x.install.sh | sh`,
    html: `<span class="c"># 一条命令，自动识别架构、校验 sha256，装到 ~/.x/bin</span>\n<span class="p">curl -fsSL https://raw.githubusercontent.com/rxlang/x-lang/master/x.install.sh | sh</span>\n\n<span class="c"># 国内免代理走 Gitee 镜像</span>\n<span class="c"># curl -fsSL https://gitee.com/gitrtcn/x-lang/raw/master/x.install.sh | sh</span>`,
  },
  {
    key: 'run', label: '02 跑起来', file: 'sh',
    raw: `xen init myapp && cd myapp\nxen run main.x\n\n# 想看它编译成啥样：\nxen ast main.x --disasm`,
    html: `<span class="c"># 新建个项目直接跑（xen 内含编译器 + VM + JIT）</span>\n<span class="p">xen init myapp &amp;&amp; cd myapp</span>\n<span class="p">xen run main.x</span>\n\n<span class="c"># 想看它编译成啥样：</span>\n<span class="p">xen ast main.x --disasm</span>`,
  },
  {
    key: 'build', label: '03 独立可执行', file: 'sh',
    raw: `xen build main.x -o myapp\n./myapp\n\n# 整个项目连依赖一起焊进一个文件：\nxen build . -o myapp`,
    html: `<span class="c"># 打完就是个独立二进制，拷走就能跑，不用目标机器装 xen</span>\n<span class="p">xen build main.x -o myapp</span>\n<span class="p">./myapp</span>\n\n<span class="c"># 整个项目连依赖一起焊进一个文件：</span>\n<span class="p">xen build . -o myapp</span>`,
  },
  {
    key: 'pkg', label: '04 装包 / 发包', file: 'sh',
    raw: `xen add @rxlang/socket\n\n# 发个自己的包（先去包仓库控制台领 token）：\nxen publish . --scope 你的用户名`,
    html: `<span class="c"># 官方包源一行装，sha256 不对直接拒装</span>\n<span class="p">xen add @rxlang/socket</span>\n\n<span class="c"># 发个自己的包（先去包仓库控制台领 token）：</span>\n<span class="p">xen publish . --scope 你的用户名</span>`,
  },
]
const activeQuick = ref('install')
const currentQuick = computed(() => quickTabs.find(t => t.key === activeQuick.value))

const dlChannel = ref('latest')
const dlChannels = [
  { key: 'latest', label: '滚动构建 latest（推荐）', tag: 'latest', note: '跟着 master 走，最新 JIT 与原生 ABI 2 都在这' },
  { key: 'v1', label: '稳定版 v1.0.0', tag: 'v1.0.0', note: '2026-12-13 封版的稳定快照' },
]
const curChannel = computed(() => dlChannels.find(c => c.key === dlChannel.value))
function dlUrl(file) {
  return `https://github.com/rxlang/x-lang/releases/download/${curChannel.value.tag}/${file}`
}
const downloads = [
  { chip: 'x64', name: 'Linux x86-64', note: '动态链接 · 扩展可用', file: 'xen-linux-x86_64.tar.gz', g: 'from-[#22D3EE] to-[#3B82F6]' },
  { chip: 'ARM64', name: 'Linux ARM64', note: '静态 glibc', file: 'xen-linux-aarch64.tar.gz', g: 'from-[#A78BFA] to-[#8B5CF6]' },
  { chip: 'ARMv7', name: 'Linux ARMv7', note: '静态 glibc · 硬浮点', file: 'xen-linux-armv7.tar.gz', g: 'from-[#B6F34A] to-[#4ADE80]' },
  { chip: 'x86', name: 'Linux i686', note: '静态链接 · 32 位', file: 'xen-linux-i686.tar.gz', g: 'from-[#F472B6] to-[#EC4899]' },
  { chip: 'A64', name: 'ARM64 bionic', note: 'Termux / Android', file: 'xen-linux-aarch64-bionic.tar.gz', g: 'from-[#38BDF8] to-[#818CF8]' },
  { chip: 'A32', name: 'ARMv7 bionic', note: 'Termux / Android', file: 'xen-linux-armv7-bionic.tar.gz', g: 'from-[#FB923C] to-[#F43F5E]' },
]
</script>

<template>
  <div>
    <AuroraBg />
    <SiteHeader active="home" />

    <!-- Hero -->
    <header class="relative overflow-hidden">
      <div class="wrap py-14 md:py-24 grid lg:grid-cols-[1.08fr_1fr] gap-14 items-center">
        <div class="min-w-0">
          <div class="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 px-3.5 py-2 rounded-2xl text-xs font-mono border border-line mb-7"
            style="background:var(--glass-bg)">
            <span class="pulse-dot"></span>
            <span class="whitespace-nowrap">2026-12-08 出生</span>
            <span class="whitespace-nowrap font-bold text-fg">第 {{ daysAlive }} 天</span>
            <span class="text-muted whitespace-nowrap">· 还没满月，装什么稳重</span>
          </div>

          <h1 class="font-black tracking-tighter mb-6" style="font-size: clamp(3.1rem, 7.4vw, 5.7rem); line-height: 1.02">
            Python 的皮，<br /><span class="grad-text">机器码的骨。</span>
          </h1>

          <p class="text-muted text-base md:text-lg leading-relaxed max-w-xl mb-9">
            这门语言刚写了十几天。语法怎么顺手怎么来，底下塞的是自己写的编译器、VM 和 SLJIT JIT——编译、运行、打包全在一个 <code class="font-mono text-link">xen</code> 文件里，不拖外部运行时，也能把 C++ 原生 <code class="font-mono text-link">.so</code> 拉进来直接用。
          </p>

          <div class="flex flex-wrap items-center gap-3.5 mb-9">
            <button class="btn-primary !py-3.5 !px-6 !text-base" @click="copyText(INSTALL_CMD, 'hero-install')">
              <i :class="copiedKey === 'hero-install' ? 'bx bx-check' : 'bx bx-copy'"></i>
              {{ copiedKey === 'hero-install' ? '已复制！去终端粘贴吧' : '复制一行安装命令' }}
            </button>
            <a href="#bench" class="btn-secondary !py-3.5 !px-6 !text-base">
              <i class="bx bx-line-chart"></i> 看实测速度
            </a>
            <a href="https://github.com/rxlang/x-lang" target="_blank" rel="noopener" class="text-sm font-semibold text-muted hover:text-link px-2 py-2">
              GitHub ↗
            </a>
          </div>

          <div class="rounded-2xl p-4 border border-line inline-flex flex-wrap items-center gap-x-6 gap-y-2" style="background:var(--glass-bg)">
            <div>
              <div class="text-[11px] font-mono text-muted">出生时长（每秒都在长）</div>
              <div class="font-mono font-bold text-lg text-fg tabular-nums">{{ ageClock }}</div>
            </div>
            <div class="h-9 w-px bg-white/10 hidden sm:block"></div>
            <div class="flex items-center gap-5 text-center">
              <div><div class="font-mono font-black text-xl text-fg">35</div><div class="text-[11px] text-muted">内置模块</div></div>
              <div><div class="font-mono font-black text-xl text-fg">4</div><div class="text-[11px] text-muted">JIT 架构</div></div>
              <div><div class="font-mono font-black text-xl text-fg">0</div><div class="text-[11px] text-muted">外部运行时</div></div>
            </div>
          </div>
        </div>

        <div class="relative min-w-0">
          <div class="spin-frame tilt-card transition-transform duration-200 will-change-transform">
            <div class="spin-inner code-dark overflow-hidden">
              <div class="code-dark-bar flex items-center justify-between px-5 py-3.5 border-b">
                <div class="flex items-center gap-3">
                  <div class="flex gap-1.5">
                    <span class="w-3 h-3 rounded-full bg-[#FB7185]"></span>
                    <span class="w-3 h-3 rounded-full bg-[#FBBF24]"></span>
                    <span class="w-3 h-3 rounded-full bg-[#B6F34A]"></span>
                  </div>
                  <span class="text-xs font-mono text-slate-400">demo.x — xen</span>
                  <span class="text-[10px] font-mono px-2 py-0.5 rounded border border-purple-500/30 text-purple-300">JIT ON</span>
                </div>
              </div>
<pre class="p-5 md:p-6 text-[12.5px] md:text-[13px] leading-7 overflow-x-auto m-0"><code><span class="c"># 看着像 Python，跑起来是机器码</span>
<span class="k">def</span> <span class="f">worker</span>(ch, n):
    ch &lt;- n * n

ch = <span class="b">make</span>(<span class="t">chan int</span>, <span class="n">4</span>)
<span class="k">for</span> i <span class="k">in</span> <span class="b">range</span>(<span class="n">1</span>, <span class="n">5</span>):
    <span class="k">go</span> <span class="f">worker</span>(ch, i)

total = <span class="n">0</span>
<span class="k">for</span> i <span class="k">in</span> <span class="b">range</span>(<span class="n">4</span>):
    total += &lt;-ch
<span class="b">print</span>(<span class="s">"sum ="</span>, total)</code></pre>
              <div class="code-dark-bar px-5 py-4 border-t font-mono text-xs md:text-[13px]">
                <div><span class="text-[#B6F34A] font-bold">$</span> <span class="text-slate-100">{{ heroCmd }}</span><span v-if="!heroShowOut" class="inline-block w-2 h-4 bg-[#22D3EE] ml-0.5 animate-pulse"></span></div>
                <div v-if="heroShowOut" class="mt-2 text-[#B6F34A] font-semibold flex items-center justify-between">
                  <span>{{ heroShowOut ? 'sum = 30' : '' }}</span>
                  <span></span>
                </div>
              </div>
            </div>
          </div>

          <div class="hidden xl:block absolute -right-8 -bottom-6 float-anim rounded-2xl px-4 py-3 border border-line shadow-floating" style="background:var(--glass-strong)">
            <div class="text-[10px] font-mono text-muted">冷启动中位数</div>
            <div class="font-mono font-black text-xl text-fg">1.32 <span class="text-xs font-normal text-success">ms</span></div>
          </div>
          <div class="hidden xl:block absolute -right-6 -top-7 float-anim rounded-2xl px-4 py-3 border border-line shadow-floating" style="background:var(--glass-strong); animation-delay:-2s">
            <div class="text-[10px] font-mono text-muted">对 CPython 3.12 基准</div>
            <div class="font-mono font-black text-xl grad-text">11 / 11 胜</div>
          </div>
        </div>
      </div>

      <!-- 跑马灯 -->
      <div class="border-y border-line py-3.5 marquee-mask" style="background: linear-gradient(90deg, rgba(34,211,238,.06), rgba(139,92,246,.09), rgba(244,114,182,.06))">
        <div class="marquee-track">
          <div v-for="n in 2" :key="n" class="flex shrink-0">
            <span v-for="(m, i) in marqueeItems" :key="i" class="mx-7 text-xs font-mono tracking-wider flex items-center gap-3 text-muted">
              <i class="bx bx-bolt text-accent"></i> {{ m }}
            </span>
          </div>
        </div>
      </div>
    </header>

    <!-- 性能 Bento -->
    <section id="bench" class="wrap py-20 md:py-28">
      <div class="flex items-end justify-between flex-wrap gap-4 mb-10" data-reveal>
        <div>
          <div class="text-xs font-mono text-accent uppercase tracking-widest mb-2">// benchmark, no hype</div>
          <h2 class="font-black tracking-tight m-0" style="font-size:clamp(1.9rem,4.2vw,3.1rem)">嘴上快不算快，<span class="grad-text">计时器说了算</span></h2>
        </div>
        <a href="/docs/#PERF" class="btn-secondary !py-2 !px-4 text-xs">翻完整 PERF.md <i class="bx bx-up-right-arrow-alt"></i></a>
      </div>

      <div class="grid lg:grid-cols-12 gap-5">
        <!-- 对比条形图 -->
        <div class="lg:col-span-8 card-surface spot-card !p-6 md:!p-8" data-reveal>
          <div class="flex items-center justify-between flex-wrap gap-2 mb-6">
            <div>
              <h3 class="font-bold text-lg m-0">净耗时对比（越短越快）</h3>
              <p class="text-xs text-muted mt-1 mb-0">同机 31 轮交替取中位数，已扣掉各自启动耗时；条形长度 = 耗时</p>
            </div>
            <div class="flex items-center gap-4 text-xs font-mono text-muted">
              <span class="inline-flex items-center gap-1.5"><i class="w-2.5 h-2.5 rounded-sm inline-block bg-[#B6F34A]"></i>xen</span>
              <span class="inline-flex items-center gap-1.5"><i class="w-2.5 h-2.5 rounded-sm inline-block bg-slate-500"></i>CPython 3.12</span>
            </div>
          </div>

          <div class="space-y-6">
            <div v-for="b in benchBars" :key="b.name">
              <div class="flex items-center justify-between text-sm font-semibold mb-2">
                <span class="font-mono text-fg">{{ b.name }}</span>
                <span class="ratio-badge font-mono text-xs px-2.5 py-0.5 rounded-full font-bold">快 {{ b.ratio }}</span>
              </div>
              <div class="space-y-1.5">
                <div class="flex items-center gap-3">
                  <div class="flex-1 h-5 rounded-md bg-white/5 overflow-hidden">
                    <div class="h-full rounded-md bar-grad transition-all duration-1000 ease-out"
                      :style="{ width: (barReady ? (b.xen / b.py * 100) : 0) + '%' }"></div>
                  </div>
                  <span class="font-mono text-xs text-fg w-20 text-right">{{ b.xen }} ms</span>
                </div>
                <div class="flex items-center gap-3">
                  <div class="flex-1 h-3 rounded-md bg-white/5 overflow-hidden">
                    <div class="h-full bg-slate-500/70 rounded-md transition-all duration-1000 ease-out"
                      :style="{ width: (barReady ? 100 : 0) + '%' }"></div>
                  </div>
                  <span class="font-mono text-xs text-muted w-20 text-right">{{ b.py }} ms</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 11/11 大数字 -->
        <div class="lg:col-span-4 card-surface spot-card !p-6 md:!p-8 flex flex-col justify-between overflow-hidden" data-reveal style="--reveal-delay:80ms">
          <div>
            <div class="text-xs font-mono text-accent uppercase tracking-widest">scoreboard</div>
            <div class="font-black tracking-tighter mt-3 grad-text" style="font-size:clamp(4.5rem,9vw,7rem);line-height:1">11/11</div>
            <h3 class="font-bold text-xl mt-3 mb-2">纯 Python 兼容基准全胜</h3>
            <p class="text-sm text-muted leading-relaxed mb-5">
              这 11 个基准的代码 CPython 也能原样跑，输出逐字节一致。扣掉启动后几何平均快 <b class="text-fg">2.06×</b>，其中 <code class="text-link font-mono">str</code> 快 1.57×。
            </p>
          </div>
          <div class="text-[11px] text-muted font-mono border-t border-line pt-4">测于 2026-12-24 · bench/*.x 输出四种执行模式逐字节一致</div>
        </div>

        <!-- 启动速度 -->
        <div class="lg:col-span-4 card-surface spot-card !p-6 md:!p-8" data-reveal>
          <div class="flex items-center gap-2 text-xs font-mono text-accent uppercase tracking-widest mb-4"><i class="bx bx-timer"></i> startup</div>
          <div class="flex items-baseline gap-3">
            <span class="font-black font-mono text-4xl md:text-5xl text-fg">1.32</span>
            <span class="text-lg font-mono text-success font-bold">ms</span>
          </div>
          <p class="text-xs text-muted mt-2 mb-5">xen 启动中位数 vs CPython 3.12 的 8.24 ms</p>
          <div class="space-y-2.5">
            <div class="h-3 rounded-full overflow-hidden bg-white/5"><div class="h-full bar-grad rounded-full" style="width:16%"></div></div>
            <div class="h-3 rounded-full overflow-hidden bg-white/5"><div class="h-full bg-slate-500/70 rounded-full" style="width:100%"></div></div>
          </div>
          <p class="text-xs text-muted mt-5 mb-0 leading-relaxed">写个小脚本跑一下，不用先等解释器热身。冷启动快约 <b class="text-fg">6.2×</b>。</p>
        </div>

        <!-- 丑话说前面 -->
        <div class="lg:col-span-8 card-surface spot-card !p-6 md:!p-8 border-l-4" style="border-left-color:#F472B6;--reveal-delay:120ms" data-reveal>
          <div class="flex items-center gap-2.5 mb-3">
            <span class="px-2.5 py-1 rounded-md text-[11px] font-mono font-bold text-[#F472B6]" style="background:rgba(244,114,182,.12)">HONEST TALK</span>
            <h3 class="font-bold text-lg m-0">丑话也说在前面</h3>
          </div>
          <p class="text-sm md:text-[15px] text-muted leading-relaxed m-0">
            我们不兼容 pip 那一大堆轮子，生态刚开张（架子上目前就几个包，数得过来），也没到能闭眼替换生产环境 CPython 的年纪。想写脚本工具、折腾 JIT 与并发原语、或者直接拿 C++ 写原生扩展——现在就能玩得很爽；想原封不动搬十年前的老项目，劝你再观望两个月。性能数据全部公开方法步骤，不服可以自己复测。
          </p>
        </div>
      </div>
    </section>

    <!-- 特性代码 Tab -->
    <section id="features" class="py-20 border-y border-line" style="background: rgba(139,92,246,.03)">
      <div class="wrap">
        <div class="mb-10" data-reveal>
          <div class="text-xs font-mono text-accent uppercase tracking-widest mb-2">// code that actually ran</div>
          <h2 class="font-black tracking-tight m-0" style="font-size:clamp(1.9rem,4.2vw,3.1rem)">下面每段代码，<span class="grad-text">都真跑过</span></h2>
          <p class="text-muted text-sm md:text-base mt-3 mb-0">不是网上抄来摆着好看的伪代码——窗口底下的输出就是本机 xen 跑出来的原话。</p>
        </div>

        <div class="grid lg:grid-cols-[280px_1fr] gap-5 items-start min-w-0" data-reveal>
          <div class="grid sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
            <button v-for="f in featureTabs" :key="f.key"
              class="feat-tab text-left rounded-xl px-4 py-3.5 border transition-all cursor-pointer flex items-center gap-3.5"
              :class="activeFeature === f.key ? 'feat-tab-on' : 'border-line bg-surface text-muted hover:text-fg'"
              @click="activeFeature = f.key">
              <span class="w-9 h-9 rounded-lg flex items-center justify-center text-lg shrink-0 feat-ico">
                <i :class="`bx ${f.icon}`"></i>
              </span>
              <span class="min-w-0">
                <span class="block font-bold text-sm text-fg">{{ f.title }}</span>
                <span class="block text-[11px] font-mono text-muted mt-0.5">{{ f.short }}</span>
              </span>
            </button>
          </div>

          <div class="spin-frame min-w-0">
            <div class="spin-inner code-dark overflow-hidden">
              <div class="code-dark-bar flex items-center justify-between px-5 py-3.5 border-b">
                <div class="flex items-center gap-3 min-w-0">
                  <span class="font-mono text-xs text-slate-300 truncate">{{ currentFeature.file }}</span>
                  <span class="hidden sm:inline-block text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/15 text-purple-300">已实测</span>
                </div>
                <button class="text-xs font-mono text-slate-400 hover:text-white flex items-center gap-1 bg-transparent border-0 cursor-pointer"
                  @click="copyText(plainCode(currentFeature.code), 'feat')">
                  <i :class="copiedKey === 'feat' ? 'bx bx-check text-[#B6F34A]' : 'bx bx-copy'"></i>
                  {{ copiedKey === 'feat' ? '已复制' : '复制代码' }}
                </button>
              </div>

              <Transition name="fade" mode="out-in">
                <div :key="currentFeature.key">
                  <pre class="p-5 md:p-6 text-[12.5px] md:text-[13.5px] leading-7 overflow-x-auto m-0 min-h-[320px]"><code v-html="currentFeature.code"></code></pre>
                  <div class="term-strip px-5 md:px-6 py-4 border-t border-white/10 font-mono text-xs">
                    <div class="text-slate-400 mb-1.5">$ xen run {{ currentFeature.file }}</div>
                    <pre class="m-0 text-[#B6F34A] whitespace-pre-wrap font-mono">{{ currentFeature.output }}</pre>
                  </div>
                </div>
              </Transition>

              <div class="code-dark-bar px-5 py-3 border-t text-xs text-slate-400 flex items-center gap-2">
                <i :class="`bx ${currentFeature.icon} text-cyan-300`"></i>{{ currentFeature.desc }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 原生包推荐 -->
    <section id="native" class="wrap py-20 md:py-24">
      <div class="flex items-end justify-between flex-wrap gap-4 mb-10" data-reveal>
        <div>
          <div class="text-xs font-mono text-accent uppercase tracking-widest mb-2">// fresh from the oven</div>
          <h2 class="font-black tracking-tight m-0" style="font-size:clamp(1.9rem,4.2vw,3.1rem)">刚出锅的原生包，<span class="grad-text">纯 C++ 写的</span></h2>
          <p class="text-muted text-sm md:text-base mt-3 mb-0">走 x-lang ABI 2 编成 .so，四个架构全齐。装完直接 import，跟内置模块一样使。</p>
        </div>
        <a href="https://registry.rtcnnavext.de5.net/packages" target="_blank" rel="noopener" class="btn-secondary !py-2 !px-4 text-xs">去包仓库翻全部 <i class="bx bx-up-right-arrow-alt"></i></a>
      </div>

      <div class="grid md:grid-cols-3 gap-5">
        <div v-for="(p, i) in nativePkgs" :key="p.name" class="card-surface spot-card !p-6 flex flex-col" :style="{ '--reveal-delay': `${i * 80}ms` }" data-reveal>
          <div class="flex items-center justify-between mb-5">
            <span class="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl" :style="{ background: p.bg, color: p.color }">
              <i :class="`bx ${p.icon}`"></i>
            </span>
            <span class="text-[10px] font-mono text-muted">C++ · ABI 2</span>
          </div>
          <h3 class="font-mono font-black text-xl m-0 text-fg">@rxlang/<span :style="{ color: p.color }">{{ p.name }}</span></h3>
          <p class="text-sm text-muted leading-relaxed mt-2.5 mb-5 flex-1">{{ p.tagline }}</p>
          <div class="rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-2 font-mono text-xs mb-4" style="background:#0B1022;border-color:rgba(148,163,220,.16)">
            <code class="text-cyan-300 truncate">{{ p.cmd }}</code>
            <button class="bg-transparent border-0 text-slate-400 hover:text-white cursor-pointer shrink-0" @click="copyText(p.cmd, p.name)" :aria-label="'复制 ' + p.name + ' 安装命令'">
              <i :class="copiedKey === p.name ? 'bx bx-check text-[#B6F34A]' : 'bx bx-copy'"></i>
            </button>
          </div>
          <div class="flex items-center justify-between text-xs">
            <span class="text-muted font-mono text-[10px]">{{ p.archs }}</span>
            <a :href="`https://registry.rtcnnavext.de5.net/pkg/rxlang/${p.name}`" target="_blank" rel="noopener" class="font-semibold">详情 ↗</a>
          </div>
        </div>
      </div>
      <p class="text-center text-xs text-muted mt-6 font-mono" data-reveal>
        架上还有 @rxlang/tcc（运行时编译 C）和 @rxlang/vapor（TUI 引擎）——想看源码、CI 配置也能去 GitHub 翻。
      </p>
    </section>

    <!-- 快速开始 -->
    <section id="quickstart" class="py-20 border-y border-line" style="background: rgba(34,211,238,.03)">
      <div class="wrap">
        <div class="mb-10" data-reveal>
          <div class="text-xs font-mono text-accent uppercase tracking-widest mb-2">// zero to xen</div>
          <h2 class="font-black tracking-tight m-0" style="font-size:clamp(1.9rem,4.2vw,3.1rem)">别光看，<span class="grad-text">一分钟跑起来</span></h2>
          <p class="text-muted text-sm md:text-base mt-3 mb-0">不用先装 Python、不用配构建链。拉下来一个二进制就是全部家当。</p>
        </div>

        <div class="grid lg:grid-cols-[1fr_1.15fr] gap-8 items-start">
          <div class="space-y-4 min-w-0" data-reveal>
            <div class="spin-frame">
              <div class="spin-inner code-dark overflow-hidden">
                <div class="code-dark-bar flex items-center justify-between px-3 py-2 border-b gap-2 flex-wrap">
                  <div class="flex flex-wrap gap-1">
                    <button v-for="t in quickTabs" :key="t.key"
                      class="px-3 py-1.5 rounded-lg text-xs font-semibold border-0 cursor-pointer transition-all"
                      :class="activeQuick === t.key ? 'bg-purple-500/25 text-white' : 'bg-transparent text-slate-400 hover:text-white'"
                      @click="activeQuick = t.key">{{ t.label }}</button>
                  </div>
                  <button class="text-xs font-mono text-slate-400 hover:text-white bg-transparent border-0 cursor-pointer px-2"
                    @click="copyText(currentQuick.raw, 'quick')">
                    <i :class="copiedKey === 'quick' ? 'bx bx-check text-[#B6F34A]' : 'bx bx-copy'"></i>
                    {{ copiedKey === 'quick' ? '已复制' : '复制' }}
                  </button>
                </div>
                <pre class="p-5 md:p-6 text-xs md:text-[13px] leading-7 overflow-x-auto m-0 min-h-[230px] whitespace-pre"><code v-html="currentQuick.html"></code></pre>
              </div>
            </div>
            <p class="text-xs text-muted leading-relaxed m-0 px-1">
              装完默认在 <code class="font-mono text-link">~/.x/bin/xen</code>（可用 <code class="font-mono text-link">X_HOME</code> 改）。更新敲 <code class="font-mono text-link">xen update</code>，安装脚本自带多源回退与 SHA256 校验。
            </p>
          </div>

          <!-- 平台下载 -->
          <div class="min-w-0" data-reveal style="--reveal-delay:100ms">
            <div class="flex items-center justify-between gap-3 flex-wrap mb-4">
              <div class="inline-flex p-1 rounded-xl border border-line bg-surface">
                <button v-for="c in dlChannels" :key="c.key"
                  class="px-3 py-1.5 rounded-lg text-xs font-semibold border-0 cursor-pointer transition-all"
                  :class="dlChannel === c.key ? 'btn-primary !py-1.5 !px-3' : 'bg-transparent text-muted hover:text-fg'"
                  @click="dlChannel = c.key">{{ c.label }}</button>
              </div>
            </div>
            <p class="text-xs text-muted mb-4">{{ curChannel.note }} · 每个包都附 <code class="font-mono">.sha256</code></p>

            <div class="grid sm:grid-cols-2 gap-3">
              <div v-for="d in downloads" :key="d.file" class="card-surface spot-card !p-4 flex items-center gap-3 group">
                <a :href="dlUrl(d.file)" class="chip font-mono !text-[11px] !border-0 bg-gradient-to-br shrink-0" :class="d.g" :title="'下载 ' + d.name" style="color:#070A14">{{ d.chip }}</a>
                <div class="min-w-0 flex-1">
                  <a :href="dlUrl(d.file)" class="font-bold text-[13.5px] text-fg block whitespace-nowrap">{{ d.name }}</a>
                  <div class="flex items-center justify-between gap-2 mt-0.5">
                    <span class="text-[11px] text-muted truncate">{{ d.note }}</span>
                    <a :href="dlUrl(d.file + '.sha256')" class="text-[10px] font-mono text-muted hover:text-link shrink-0" title="下载 sha256 校验文件">sha256</a>
                  </div>
                </div>
                <a :href="dlUrl(d.file)" class="w-9 h-9 rounded-xl bg-accent-muted text-link flex items-center justify-center shrink-0" :aria-label="'下载 ' + d.name">
                  <i class="bx bx-download"></i>
                </a>
              </div>
            </div>
            <p class="text-xs text-muted mt-4 mb-0">
              国内直连慢就去 <a href="https://gitee.com/gitrtcn/x-lang/releases" target="_blank" rel="noopener">Gitee Release</a> 拉，或者直接用上面 Gitee 安装脚本。
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 底部 CTA -->
    <section class="wrap py-20">
      <div class="rounded-3xl p-8 md:p-14 text-center relative overflow-hidden border border-line spot-card" data-reveal
        style="background: radial-gradient(80% 140% at 50% 0%, rgba(139,92,246,.2), rgba(34,211,238,.05) 60%, transparent), var(--glass-bg)">
        <div class="text-xs font-mono text-accent tracking-widest uppercase mb-3">18 days old · still this fast</div>
        <h2 class="font-black tracking-tight mb-4" style="font-size:clamp(2rem,5vw,3.4rem)">趁它还没长大，<span class="grad-text">来给它提个 bug</span></h2>
        <p class="text-muted text-sm md:text-base max-w-xl mx-auto mb-8">
          文档、源码、测试全部公开。发现一个坑、觉得哪段语法别扭，或者想给包仓库再添个包，都直接来。
        </p>
        <div class="flex flex-wrap justify-center gap-3">
          <a href="/docs/" class="btn-primary !py-3 !px-6"><i class="bx bx-book-open"></i> 翻文档</a>
          <a href="https://github.com/rxlang/x-lang/issues" target="_blank" rel="noopener" class="btn-secondary !py-3 !px-6"><i class="bx bxl-github"></i> 去 GitHub 开 Issue</a>
          <a href="https://registry.rtcnnavext.de5.net" target="_blank" rel="noopener" class="btn-secondary !py-3 !px-6"><i class="bx bx-package"></i> 逛包仓库</a>
        </div>
      </div>
    </section>

    <SiteFooter />
  </div>
</template>

<style scoped>
.bar-grad { background: linear-gradient(90deg, #22D3EE, #B6F34A); box-shadow: 0 0 20px rgba(182,243,74,.3); }
.ratio-badge { background: rgba(182,243,74,.12); border: 1px solid rgba(182,243,74,.3); color: #B6F34A; }
[data-color-mode='light'] .ratio-badge { background: rgba(101,163,13,.12); border-color: rgba(101,163,13,.35); color: #3F6212; }
.feat-tab { border-width: 1px; }
.feat-tab-on {
  border-color: var(--borderColor-accent-muted);
  background: linear-gradient(90deg, rgba(139,92,246,.16), rgba(34,211,238,.08));
  box-shadow: 0 8px 24px -12px rgba(139,92,246,.45);
}
.feat-ico { background: var(--bgColor-accent-muted); color: var(--fgColor-accent); }
.feat-tab-on .feat-ico { background: linear-gradient(135deg, #B6F34A, #22D3EE); color: #04111A; }
</style>
