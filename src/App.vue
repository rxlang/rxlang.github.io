<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import AuroraBg from './components/AuroraBg.vue'
import { featureTabs } from './data/features'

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
      heroOutTimer = setTimeout(() => { heroShowOut.value = true }, 260)
    }
  }, 70)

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
  clearInterval(heroTypeTimer); clearTimeout(heroOutTimer); clearTimeout(copyTimer)
})

// 性能 Bento：数据来自 docs/PERF.md §11（2026-12-24，31 轮中位数扣除启动）
const barReady = ref(false)
const benchBars = [
  { name: 'closure 闭包调用', xen: 5.07, py: 9.56, ratio: '1.88×' },
  { name: 'exc 异常抛出捕获', xen: 6.88, py: 12.42, ratio: '1.81×' },
  { name: 'strcat 字符串拼接', xen: 17.44, py: 22.16, ratio: '1.27×' },
]

const marqueeItems = [
  'SLJIT 四架构机器码后端', 'x86_64 / aarch64 / armv7 / i686', '内建 chan / go 并发原语',
  '35 个内置模块', 'sql 内嵌 SQLite', 'C++ 原生扩展直连',
  '无外部运行时依赖', '单文件独立构建', 'MIT 许可',
]

const activeFeature = ref(featureTabs[0].key)
const currentFeature = computed(() => featureTabs.find(f => f.key === activeFeature.value))

const nativePkgs = [
  {
    name: 'socket', color: '#22D3EE', bg: 'rgba(34,211,238,.10)', icon: 'bx-globe',
    tagline: 'TCP / UDP / TLS / WebSocket / SSE / FTP 与 HTTP 客户端，作为内置模块直接可用。',
    cmd: 'import socket', repo: 'https://github.com/rxlang/socket',
  },
  {
    name: 'openssl', color: '#B6F34A', bg: 'rgba(182,243,74,.08)', icon: 'bx-shield-quarter',
    tagline: '基于 OpenSSL 3 的证书、RSA/EC、AES-GCM、ChaCha20、哈希与签名，随 xen 链接。',
    cmd: 'import openssl', repo: 'https://github.com/rxlang/openssl',
  },
  {
    name: 'fiso', color: '#FB923C', bg: 'rgba(251,146,60,.10)', icon: 'bx-transfer',
    tagline: '管道、共享内存与信号量、消息队列、Unix socket 等进程间通信能力。',
    cmd: 'import fiso', repo: 'https://github.com/rxlang/fiso',
  },
]

const quickTabs = [
  {
    key: 'install', label: '01 安装', file: 'sh',
    raw: `${INSTALL_CMD}\n\n# 国内网络可使用 Gitee 镜像\n# curl -fsSL https://gitee.com/gitrtcn/x-lang/raw/master/x.install.sh | sh`,
    html: `<span class="c"># 自动识别架构、校验 SHA256，安装至 ~/.x/bin</span>\n<span class="p">curl -fsSL https://raw.githubusercontent.com/rxlang/x-lang/master/x.install.sh | sh</span>\n\n<span class="c"># 国内网络可使用 Gitee 镜像</span>\n<span class="c"># curl -fsSL https://gitee.com/gitrtcn/x-lang/raw/master/x.install.sh | sh</span>`,
  },
  {
    key: 'run', label: '02 运行', file: 'sh',
    raw: `xen init myapp && cd myapp\nxen run main.x\n\n# 查看反汇编输出：\nxen ast main.x --disasm`,
    html: `<span class="c"># xen 内含编译器、虚拟机与 JIT 后端</span>\n<span class="p">xen init myapp &amp;&amp; cd myapp</span>\n<span class="p">xen run main.x</span>\n\n<span class="c"># 查看反汇编输出：</span>\n<span class="p">xen ast main.x --disasm</span>`,
  },
  {
    key: 'build', label: '03 独立构建', file: 'sh',
    raw: `xen build main.x -o myapp\n./myapp\n\n# 连同项目依赖一并内嵌：\nxen build . -o myapp`,
    html: `<span class="c"># 产出独立二进制，目标机器无需安装 xen</span>\n<span class="p">xen build main.x -o myapp</span>\n<span class="p">./myapp</span>\n\n<span class="c"># 连同项目依赖一并内嵌：</span>\n<span class="p">xen build . -o myapp</span>`,
  },
  {
    key: 'pkg', label: '04 包管理', file: 'sh',
    raw: `xen add @rxlang/tcc\n\n# 发布自有包（需先在包仓库控制台取得 token）：\nxen publish . --scope 你的用户名`,
    html: `<span class="c"># 通过 registry 获取包并校验 SHA256</span>\n<span class="p">xen add @rxlang/tcc</span>\n\n<span class="c"># 发布自有包（需先在包仓库控制台取得 token）：</span>\n<span class="p">xen publish . --scope 你的用户名</span>`,
  },
]
const activeQuick = ref('install')
const currentQuick = computed(() => quickTabs.find(t => t.key === activeQuick.value))

const dlChannel = ref('latest')
const dlChannels = [
  { key: 'latest', label: '滚动构建 latest', tag: 'latest', note: '跟随 master 分支，包含最新 JIT 与内置原生库' },
  { key: 'v1', label: '稳定快照 v1.0.0', tag: 'v1.0.0', note: '2026-12-13 封版的稳定快照' },
]
const curChannel = computed(() => dlChannels.find(c => c.key === dlChannel.value))
function dlUrl(file) {
  return `https://github.com/rxlang/x-lang/releases/download/${curChannel.value.tag}/${file}`
}
const downloads = [
  { chip: 'x64', name: 'Linux x86-64', note: '动态链接 · 扩展可用', file: 'xen-linux-x86_64.tar.gz', g: 'from-[#22D3EE] to-[#0E7490]' },
  { chip: 'ARM64', name: 'Linux ARM64', note: '静态 glibc', file: 'xen-linux-aarch64.tar.gz', g: 'from-[#67E8F9] to-[#0284C7]' },
  { chip: 'ARMv7', name: 'Linux ARMv7', note: '静态 glibc · 硬浮点', file: 'xen-linux-armv7.tar.gz', g: 'from-[#B6F34A] to-[#4D7C0F]' },
  { chip: 'x86', name: 'Linux i686', note: '静态链接 · 32 位', file: 'xen-linux-i686.tar.gz', g: 'from-[#FB923C] to-[#C2410C]' },
  { chip: 'A64', name: 'ARM64 bionic', note: 'Termux / Android', file: 'xen-linux-aarch64-bionic.tar.gz', g: 'from-[#38BDF8] to-[#0369A1]' },
  { chip: 'A32', name: 'ARMv7 bionic', note: 'Termux / Android', file: 'xen-linux-armv7-bionic.tar.gz', g: 'from-[#FBBF24] to-[#B45309]' },
]
</script>

<template>
  <div>
    <AuroraBg />
    <SiteHeader active="home" />

    <!-- Hero -->
    <header class="relative overflow-hidden">
      <div class="wrap py-16 md:py-24 grid lg:grid-cols-[1.08fr_1fr] gap-14 items-center">
        <div class="min-w-0">
          <div class="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 px-3.5 py-2 rounded-xl text-xs font-mono border border-line mb-7"
            style="background:var(--glass-bg)">
            <span class="pulse-dot"></span>
            <span class="whitespace-nowrap text-fg">x-lang / xen</span>
            <span class="text-muted whitespace-nowrap">独立实现 · 单一可执行文件</span>
          </div>

          <h1 class="font-black tracking-tight mb-6" style="font-size: clamp(3rem, 7vw, 5.4rem); line-height: 1.06">
            缩进为形，<br /><span class="grad-text">机器码为实。</span>
          </h1>

          <p class="text-muted text-base md:text-lg leading-relaxed max-w-xl mb-5">
            x-lang 的编译器、字节码虚拟机与 SLJIT 机器码后端均为独立实现，随一个 <code class="font-mono text-link">xen</code> 可执行文件交付，不依赖外部运行时。缩进式语法降低阅读成本，但不构成对任何既有语言运行时的兼容承诺。
          </p>

          <div class="border-l-2 pl-4 mb-8 max-w-xl text-[13px] leading-relaxed text-muted" style="border-left-color:var(--fgColor-accent)">
            <b class="text-fg font-semibold">边界声明：</b>x-lang 不是 CPython 的分支、方言或替代实现；不兼容 pip 与 CPython C 扩展。语言语义、对象模型与标准库以本语言文档为准。
          </div>

          <div class="flex flex-wrap items-center gap-3.5 mb-9">
            <button class="btn-primary !py-3.5 !px-6 !text-base" @click="copyText(INSTALL_CMD, 'hero-install')">
              <i :class="copiedKey === 'hero-install' ? 'bx bx-check' : 'bx bx-copy'"></i>
              {{ copiedKey === 'hero-install' ? '已复制到剪贴板' : '复制安装命令' }}
            </button>
            <a href="#bench" class="btn-secondary !py-3.5 !px-6 !text-base">
              <i class="bx bx-line-chart"></i> 查看实测数据
            </a>
            <a href="https://github.com/rxlang/x-lang" target="_blank" rel="noopener" class="text-sm font-semibold text-muted hover:text-link px-2 py-2">
              源码仓库 ↗
            </a>
          </div>

          <div class="rounded-xl p-4 border border-line inline-flex flex-wrap items-center gap-x-6 gap-y-2" style="background:var(--glass-bg)">
            <div>
              <div class="text-[11px] font-mono text-muted">首次公开</div>
              <div class="font-mono font-bold text-base text-fg tabular-nums">2026-12-08</div>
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
                  <span class="text-[10px] font-mono px-2 py-0.5 rounded border border-cyan-400/30 text-cyan-300">SLJIT · 机器码</span>
                </div>
              </div>
<pre class="p-5 md:p-6 text-[12.5px] md:text-[13px] leading-7 overflow-x-auto m-0"><code><span class="c"># 缩进块；chan / go 为内建并发原语</span>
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

          <div class="hidden xl:block absolute -right-8 -bottom-6 float-anim rounded-xl px-4 py-3 border border-line shadow-floating" style="background:var(--glass-strong)">
            <div class="text-[10px] font-mono text-muted">冷启动中位数</div>
            <div class="font-mono font-black text-xl text-fg">1.32 <span class="text-xs font-normal text-success">ms</span></div>
          </div>
          <div class="hidden xl:block absolute -right-6 -top-7 float-anim rounded-xl px-4 py-3 border border-line shadow-floating" style="background:var(--glass-strong); animation-delay:-2s">
            <div class="text-[10px] font-mono text-muted">对照 CPython 3.12 · 净耗时</div>
            <div class="font-mono font-black text-xl text-success">11 / 11</div>
          </div>
        </div>
      </div>

      <!-- 跑马灯 -->
      <div class="border-y border-line py-3.5 marquee-mask" style="background: linear-gradient(90deg, rgba(34,211,238,.05), rgba(79,70,229,.05), rgba(182,243,74,.04))">
        <div class="marquee-track">
          <div v-for="n in 2" :key="n" class="flex shrink-0">
            <span v-for="(m, i) in marqueeItems" :key="i" class="mx-7 text-xs font-mono tracking-wider flex items-center gap-3 text-muted">
              <i class="bx bx-diamond text-accent"></i> {{ m }}
            </span>
          </div>
        </div>
      </div>
    </header>

    <!-- 性能 Bento -->
    <section id="bench" class="wrap py-20 md:py-28">
      <div class="flex items-end justify-between flex-wrap gap-4 mb-10" data-reveal>
        <div>
          <div class="text-xs font-mono text-accent uppercase tracking-widest mb-2">// 可复现测量</div>
          <h2 class="font-black tracking-tight m-0" style="font-size:clamp(1.9rem,4.2vw,3.1rem)">性能结论，<span class="grad-text">以可复现测量为准</span></h2>
        </div>
        <a href="/docs/#PERF" class="btn-secondary !py-2 !px-4 text-xs">完整方法与原始数据 <i class="bx bx-up-right-arrow-alt"></i></a>
      </div>

      <div class="grid lg:grid-cols-12 gap-5">
        <!-- 对比条形图 -->
        <div class="lg:col-span-8 card-surface spot-card !p-6 md:!p-8" data-reveal>
          <div class="flex items-center justify-between flex-wrap gap-2 mb-6">
            <div>
              <h3 class="font-bold text-lg m-0">净耗时对比（越短越快）</h3>
              <p class="text-xs text-muted mt-1 mb-0">同机交替 31 轮取中位数，已扣除各自启动耗时；条形长度表示耗时</p>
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
                <span class="ratio-badge font-mono text-xs px-2.5 py-0.5 rounded-full font-bold">速度比 {{ b.ratio }}</span>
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

        <!-- 11/11 对照记录 -->
        <div class="lg:col-span-4 card-surface spot-card !p-6 md:!p-8 flex flex-col justify-between overflow-hidden" data-reveal style="--reveal-delay:80ms">
          <div>
            <div class="text-xs font-mono text-accent uppercase tracking-widest">对照记录</div>
            <div class="font-black tracking-tighter mt-3 text-success" style="font-size:clamp(4.5rem,9vw,7rem);line-height:1">11/11</div>
            <h3 class="font-bold text-xl mt-3 mb-2">十一项基准净耗时占优</h3>
            <p class="text-sm text-muted leading-relaxed mb-5">
              十一项基准在两种实现下均可运行且输出逐字节一致；扣除启动耗时后，几何平均速度比为 <b class="text-fg">2.06×</b>。此项为对照测量，不构成对 CPython 生态的兼容声明。
            </p>
          </div>
          <div class="text-[11px] text-muted font-mono border-t border-line pt-4">测于 2026-12-24 · 四种执行模式输出逐字节一致</div>
        </div>

        <!-- 启动速度 -->
        <div class="lg:col-span-4 card-surface spot-card !p-6 md:!p-8" data-reveal>
          <div class="flex items-center gap-2 text-xs font-mono text-accent uppercase tracking-widest mb-4"><i class="bx bx-timer"></i> 启动耗时</div>
          <div class="flex items-baseline gap-3">
            <span class="font-black font-mono text-4xl md:text-5xl text-fg">1.32</span>
            <span class="text-lg font-mono text-success font-bold">ms</span>
          </div>
          <p class="text-xs text-muted mt-2 mb-5">xen 冷启动中位数；同机 CPython 3.12 为 8.24 ms</p>
          <div class="space-y-2.5">
            <div class="h-3 rounded-full overflow-hidden bg-white/5"><div class="h-full bar-grad rounded-full" style="width:16%"></div></div>
            <div class="h-3 rounded-full overflow-hidden bg-white/5"><div class="h-full bg-slate-500/70 rounded-full" style="width:100%"></div></div>
          </div>
          <p class="text-xs text-muted mt-5 mb-0 leading-relaxed">冷启动约为对照组的 <b class="text-fg">六分之一</b>，适合短生命周期的命令行任务。</p>
        </div>

        <!-- 范围与边界 -->
        <div class="lg:col-span-8 card-surface spot-card !p-6 md:!p-8 border-l-4" style="border-left-color:#FB923C;--reveal-delay:120ms" data-reveal>
          <div class="flex items-center gap-2.5 mb-3">
            <span class="px-2.5 py-1 rounded-md text-[11px] font-mono font-bold text-[#FB923C]" style="background:rgba(251,146,60,.10)">BOUNDARIES</span>
            <h3 class="font-bold text-lg m-0">适用范围与已知边界</h3>
          </div>
          <p class="text-sm md:text-[15px] text-muted leading-relaxed m-0">
            x-lang 不提供 CPython 包生态兼容，也不加载 CPython C 扩展；内置模块与官方包数量有限。当前适用于独立脚本、命令行工具、并发服务及原生扩展开发；涉及既有 Python 轮子或需长期生产验证的系统，应另行评估。全部性能数据附测量方法与原始轮次，可自行复核。
          </p>
        </div>
      </div>
    </section>

    <!-- 特性代码 Tab -->
    <section id="features" class="py-20 border-y border-line" style="background: rgba(34,211,238,.02)">
      <div class="wrap">
        <div class="mb-10" data-reveal>
          <div class="text-xs font-mono text-accent uppercase tracking-widest mb-2">// 实际执行记录</div>
          <h2 class="font-black tracking-tight m-0" style="font-size:clamp(1.9rem,4.2vw,3.1rem)">示例与输出，<span class="grad-text">取自实际执行</span></h2>
          <p class="text-muted text-sm md:text-base mt-3 mb-0">下列片段由本机 xen 原样执行；终端区为实际标准输出，未作修饰或补全。</p>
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
                  <span class="hidden sm:inline-block text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-400/15 text-cyan-300">本机执行</span>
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

    <!-- 内置原生能力 -->
    <section id="native" class="wrap py-20 md:py-24">
      <div class="flex items-end justify-between flex-wrap gap-4 mb-10" data-reveal>
        <div>
          <div class="text-xs font-mono text-accent uppercase tracking-widest mb-2">// 内置原生能力</div>
          <h2 class="font-black tracking-tight m-0" style="font-size:clamp(1.9rem,4.2vw,3.1rem)">系统级能力，<span class="grad-text">随 xen 一并交付</span></h2>
          <p class="text-muted text-sm md:text-base mt-3 mb-0">socket、openssl、fiso 已并入内置标准库，直接 import；无需 xen add，不经过动态扩展 ABI。三个库同时以纯 C++17 静态库独立维护，可供 C++ 工程链接。</p>
        </div>
        <a href="https://registry.rtcnnavext.de5.net/packages" target="_blank" rel="noopener" class="btn-secondary !py-2 !px-4 text-xs">浏览包仓库 <i class="bx bx-up-right-arrow-alt"></i></a>
      </div>

      <div class="grid md:grid-cols-3 gap-5">
        <div v-for="(p, i) in nativePkgs" :key="p.name" class="card-surface spot-card !p-6 flex flex-col" :style="{ '--reveal-delay': `${i * 80}ms` }" data-reveal>
          <div class="flex items-center justify-between mb-5">
            <span class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" :style="{ background: p.bg, color: p.color }">
              <i :class="`bx ${p.icon}`"></i>
            </span>
            <span class="text-[10px] font-mono text-muted">C++17 · 内置</span>
          </div>
          <h3 class="font-mono font-black text-xl m-0 text-fg">{{ p.name }}</h3>
          <p class="text-sm text-muted leading-relaxed mt-2.5 mb-5 flex-1">{{ p.tagline }}</p>
          <div class="rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-2 font-mono text-xs mb-4" style="background:#070A10;border-color:rgba(148,163,184,.14)">
            <code class="text-cyan-300 truncate">{{ p.cmd }}</code>
            <button class="bg-transparent border-0 text-slate-400 hover:text-white cursor-pointer shrink-0" @click="copyText(p.cmd, p.name)" :aria-label="'复制 ' + p.name + ' 导入语句'">
              <i :class="copiedKey === p.name ? 'bx bx-check text-[#B6F34A]' : 'bx bx-copy'"></i>
            </button>
          </div>
          <div class="flex items-center justify-between text-xs">
            <span class="text-muted font-mono text-[10px]">x86_64 · aarch64 · armv7 · x86</span>
            <a :href="p.repo" target="_blank" rel="noopener" class="font-semibold">C++ 源码 ↗</a>
          </div>
        </div>
      </div>
      <p class="text-center text-xs text-muted mt-6 font-mono" data-reveal>
        扩展包与协议细则见 <a href="https://registry.rtcnnavext.de5.net" target="_blank" rel="noopener">包仓库</a> 与 <a href="/registry/">Registry 协议</a>。
      </p>
    </section>

    <!-- 快速开始 -->
    <section id="quickstart" class="py-20 border-y border-line" style="background: rgba(34,211,238,.02)">
      <div class="wrap">
        <div class="mb-10" data-reveal>
          <div class="text-xs font-mono text-accent uppercase tracking-widest mb-2">// 安装与交付</div>
          <h2 class="font-black tracking-tight m-0" style="font-size:clamp(1.9rem,4.2vw,3.1rem)">安装、运行、<span class="grad-text">独立构建</span></h2>
          <p class="text-muted text-sm md:text-base mt-3 mb-0">安装脚本校验 SHA256 并识别目标架构；xen 内含编译器、虚拟机与机器码后端，无需预装其他运行时。</p>
        </div>

        <div class="grid lg:grid-cols-[1fr_1.15fr] gap-8 items-start">
          <div class="space-y-4 min-w-0" data-reveal>
            <div class="spin-frame">
              <div class="spin-inner code-dark overflow-hidden">
                <div class="code-dark-bar flex items-center justify-between px-3 py-2 border-b gap-2 flex-wrap">
                  <div class="flex flex-wrap gap-1">
                    <button v-for="t in quickTabs" :key="t.key"
                      class="px-3 py-1.5 rounded-lg text-xs font-semibold border-0 cursor-pointer transition-all"
                      :class="activeQuick === t.key ? 'bg-cyan-400/20 text-white' : 'bg-transparent text-slate-400 hover:text-white'"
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
              默认安装至 <code class="font-mono text-link">~/.x/bin/xen</code>（可通过 <code class="font-mono text-link">X_HOME</code> 指定）。执行 <code class="font-mono text-link">xen update</code> 更新；安装脚本具备多源回退与 SHA256 校验。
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
            <p class="text-xs text-muted mb-4">{{ curChannel.note }} · 每个发布包均附 <code class="font-mono">.sha256</code></p>

            <div class="grid sm:grid-cols-2 gap-3">
              <div v-for="d in downloads" :key="d.file" class="card-surface spot-card !p-4 flex items-center gap-3 group">
                <a :href="dlUrl(d.file)" class="chip font-mono !text-[11px] !border-0 bg-gradient-to-br shrink-0" :class="d.g" :title="'下载 ' + d.name" style="color:#04100C">{{ d.chip }}</a>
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
              国内直连缓慢可使用 <a href="https://gitee.com/gitrtcn/x-lang/releases" target="_blank" rel="noopener">Gitee Release</a> 或上述 Gitee 安装脚本。
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 底部 -->
    <section class="wrap py-20">
      <div class="rounded-2xl p-8 md:p-14 text-center relative overflow-hidden border border-line spot-card" data-reveal
        style="background: radial-gradient(80% 140% at 50% 0%, rgba(34,211,238,.10), rgba(182,243,74,.03) 60%, transparent), var(--glass-bg)">
        <div class="text-xs font-mono text-accent tracking-widest uppercase mb-3">PUBLIC BUILD · 2026 · MIT</div>
        <h2 class="font-black tracking-tight mb-4" style="font-size:clamp(2rem,5vw,3.4rem)">文档与源码<span class="grad-text">全部公开</span></h2>
        <p class="text-muted text-sm md:text-base max-w-xl mx-auto mb-8">
          语法规范、标准库签名、扩展 ABI 与性能测量方法均载于文档。若发现可复现的问题，请附复现步骤与输出提交 Issue。
        </p>
        <div class="flex flex-wrap justify-center gap-3">
          <a href="/docs/" class="btn-primary !py-3 !px-6"><i class="bx bx-book-open"></i> 阅读文档</a>
          <a href="https://github.com/rxlang/x-lang/issues" target="_blank" rel="noopener" class="btn-secondary !py-3 !px-6"><i class="bx bxl-github"></i> 提交 Issue</a>
          <a href="https://registry.rtcnnavext.de5.net" target="_blank" rel="noopener" class="btn-secondary !py-3 !px-6"><i class="bx bx-package"></i> 包仓库</a>
        </div>
      </div>
    </section>

    <SiteFooter />
  </div>
</template>

<style scoped>
.bar-grad { background: linear-gradient(90deg, #22D3EE, #B6F34A); box-shadow: 0 0 18px rgba(182,243,74,.18); }
.ratio-badge { background: rgba(182,243,74,.09); border: 1px solid rgba(182,243,74,.28); color: #B6F34A; }
[data-color-mode='light'] .ratio-badge { background: rgba(77,124,15,.10); border-color: rgba(77,124,15,.32); color: #3F6212; }
.feat-tab { border-width: 1px; }
.feat-tab-on {
  border-color: var(--borderColor-accent-muted);
  background: linear-gradient(90deg, rgba(34,211,238,.12), rgba(182,243,74,.05));
  box-shadow: 0 8px 24px -14px rgba(34,211,238,.35);
}
.feat-ico { background: var(--bgColor-accent-muted); color: var(--fgColor-accent); }
.feat-tab-on .feat-ico { background: linear-gradient(135deg, #B6F34A, #22D3EE); color: #04100C; }
</style>
